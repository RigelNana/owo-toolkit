use reqwest::Client;
use std::path::PathBuf;
use std::sync::atomic::{AtomicBool, Ordering};
use std::time::Duration;
use tauri::Emitter;

use crate::models::download::{BatchProgress, BatchStatus, DownloadProgress, DownloadStatus};

const DOWNLOAD_BASE_URL: &str = "https://txy1.sayobot.cn/beatmaps/download/full";
const MAX_RETRIES: u32 = 3;
const USER_AGENT: &str = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const REFERER: &str = "https://osu.sayobot.cn";

static BATCH_CANCELLED: AtomicBool = AtomicBool::new(false);

/// Cancel the current batch download
pub fn cancel_batch() {
    BATCH_CANCELLED.store(true, Ordering::SeqCst);
}

/// Download a single beatmap set by sid
pub async fn download_beatmap<R: tauri::Runtime>(
    app_handle: &tauri::AppHandle<R>,
    sid: i64,
    download_dir: &str,
) -> Result<(), String> {
    let client = Client::builder()
        .timeout(Duration::from_secs(300))
        .user_agent(USER_AGENT)
        .redirect(reqwest::redirect::Policy::none())
        .build()
        .map_err(|e| format!("创建下载客户端失败: {}", e))?;

    let url = format!("{}/{}?server=auto", DOWNLOAD_BASE_URL, sid);
    let file_path = PathBuf::from(download_dir).join(format!("{}.osz", sid));

    let mut retries = 0;
    loop {
        match try_download(&client, &url, &file_path, app_handle, sid).await {
            Ok(()) => return Ok(()),
            Err(e) => {
                retries += 1;
                if retries >= MAX_RETRIES {
                    let _ = app_handle.emit(
                        "download-progress",
                        DownloadProgress {
                            sid,
                            progress: 0.0,
                            speed: 0.0,
                            total_size: 0,
                            downloaded: 0,
                            status: DownloadStatus::Failed,
                            error: Some(format!("下载失败 (已重试{}次): {}", MAX_RETRIES, e)),
                        },
                    );
                    return Err(format!("下载失败: {}", e));
                }
                // Exponential backoff: 1s, 2s, 4s
                let delay = Duration::from_secs(1 << (retries - 1));
                tokio::time::sleep(delay).await;
            }
        }
    }
}

async fn try_download<R: tauri::Runtime>(
    client: &Client,
    url: &str,
    file_path: &PathBuf,
    app_handle: &tauri::AppHandle<R>,
    sid: i64,
) -> Result<(), String> {
    use futures::StreamExt;
    use tokio::io::AsyncWriteExt;

    // First request — may return 302
    let response = client
        .get(url)
        .header("Referer", REFERER)
        .send()
        .await
        .map_err(|e| format!("请求失败: {}", e))?;

    // Manually follow redirects to handle unencoded spaces in Location header
    let response = if response.status().is_redirection() {
        let location = response
            .headers()
            .get("location")
            .and_then(|v| v.to_str().ok())
            .ok_or("302 重定向但无 Location 头")?;

        // Encode spaces and other unsafe chars in the redirect URL
        let encoded_url = location.replace(' ', "%20");

        client
            .get(&encoded_url)
            .header("Referer", REFERER)
            .send()
            .await
            .map_err(|e| format!("重定向请求失败: {}", e))?
    } else {
        response
    };

    let status = response.status();
    if !status.is_success() {
        return Err(format!("HTTP {} {}", status.as_u16(), status.canonical_reason().unwrap_or("")));
    }

    let total_size = response.content_length().unwrap_or(0);
    let mut file = tokio::fs::File::create(&file_path)
        .await
        .map_err(|e| format!("创建文件失败: {}", e))?;

    let mut downloaded: u64 = 0;
    let mut stream = response.bytes_stream();
    let start = std::time::Instant::now();

    while let Some(chunk) = stream.next().await {
        let chunk = chunk.map_err(|e| format!("下载中断: {}", e))?;
        file.write_all(&chunk)
            .await
            .map_err(|e| format!("写入失败: {}", e))?;

        downloaded += chunk.len() as u64;
        let elapsed = start.elapsed().as_secs_f64();
        let speed = if elapsed > 0.0 {
            downloaded as f64 / elapsed
        } else {
            0.0
        };
        let progress = if total_size > 0 {
            (downloaded as f64 / total_size as f64) * 100.0
        } else {
            0.0
        };

        let _ = app_handle.emit(
            "download-progress",
            DownloadProgress {
                sid,
                progress,
                speed,
                total_size,
                downloaded,
                status: DownloadStatus::Downloading,
                error: None,
            },
        );
    }

    file.flush()
        .await
        .map_err(|e| format!("刷新文件失败: {}", e))?;

    let _ = app_handle.emit(
        "download-progress",
        DownloadProgress {
            sid,
            progress: 100.0,
            speed: 0.0,
            total_size,
            downloaded,
            status: DownloadStatus::Completed,
            error: None,
        },
    );

    Ok(())
}

/// Batch download multiple beatmaps with concurrency limit
pub async fn batch_download<R: tauri::Runtime>(
    app_handle: &tauri::AppHandle<R>,
    sids: Vec<i64>,
    download_dir: &str,
    concurrency: u32,
) -> Result<(), String> {
    use futures::stream::{self, StreamExt};

    BATCH_CANCELLED.store(false, Ordering::SeqCst);

    let total = sids.len();
    let completed = std::sync::Arc::new(std::sync::atomic::AtomicUsize::new(0));
    let failed = std::sync::Arc::new(std::sync::atomic::AtomicUsize::new(0));

    // Emit initial batch progress
    let _ = app_handle.emit(
        "batch-progress",
        BatchProgress {
            completed: 0,
            total: total as i64,
            current_sid: 0,
            current_title: String::new(),
            speed: 0.0,
            status: BatchStatus::Running,
        },
    );

    let download_dir = download_dir.to_string();
    let concurrency = concurrency.max(1) as usize;

    stream::iter(sids)
        .for_each_concurrent(concurrency, |sid| {
            let app = app_handle.clone();
            let dir = download_dir.clone();
            let comp = completed.clone();
            let fail = failed.clone();

            async move {
                // Check cancellation
                if BATCH_CANCELLED.load(Ordering::SeqCst) {
                    return;
                }

                // Emit current item
                let _ = app.emit(
                    "batch-progress",
                    BatchProgress {
                        completed: comp.load(Ordering::SeqCst) as i64,
                        total: total as i64,
                        current_sid: sid,
                        current_title: String::new(),
                        speed: 0.0,
                        status: BatchStatus::Running,
                    },
                );

                match download_beatmap(&app, sid, &dir).await {
                    Ok(()) => {
                        comp.fetch_add(1, Ordering::SeqCst);
                    }
                    Err(_) => {
                        fail.fetch_add(1, Ordering::SeqCst);
                        comp.fetch_add(1, Ordering::SeqCst);
                    }
                }

                // Emit updated progress
                let done = comp.load(Ordering::SeqCst);
                let _ = app.emit(
                    "batch-progress",
                    BatchProgress {
                        completed: done as i64,
                        total: total as i64,
                        current_sid: sid,
                        current_title: String::new(),
                        speed: 0.0,
                        status: if BATCH_CANCELLED.load(Ordering::SeqCst) {
                            BatchStatus::Cancelled
                        } else {
                            BatchStatus::Running
                        },
                    },
                );
            }
        })
        .await;

    let final_completed = completed.load(Ordering::SeqCst);
    let final_status = if BATCH_CANCELLED.load(Ordering::SeqCst) {
        BatchStatus::Cancelled
    } else {
        BatchStatus::Completed
    };

    let _ = app_handle.emit(
        "batch-progress",
        BatchProgress {
            completed: final_completed as i64,
            total: total as i64,
            current_sid: 0,
            current_title: String::new(),
            speed: 0.0,
            status: final_status,
        },
    );

    Ok(())
}
