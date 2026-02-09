use crate::services::downloader;

#[tauri::command]
pub async fn download_beatmap(
    app_handle: tauri::AppHandle,
    sid: i64,
    download_dir: String,
) -> Result<(), String> {
    downloader::download_beatmap(&app_handle, sid, &download_dir).await
}

#[tauri::command]
pub async fn batch_download(
    app_handle: tauri::AppHandle,
    sids: Vec<i64>,
    download_dir: String,
    concurrency: u32,
) -> Result<(), String> {
    downloader::batch_download(&app_handle, sids, &download_dir, concurrency).await
}

#[tauri::command]
pub async fn cancel_batch_download() -> Result<(), String> {
    downloader::cancel_batch();
    Ok(())
}
