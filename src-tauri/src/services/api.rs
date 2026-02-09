use reqwest::Client;
use std::time::Duration;

use crate::models::{BeatmapInfoResponse, BeatmapListResponse};

const BEATMAPLIST_URL: &str = "https://api.sayobot.cn/beatmaplist";
const BEATMAPINFO_URL: &str = "https://api.sayobot.cn/v2/beatmapinfo";
const REQUEST_TIMEOUT: Duration = Duration::from_secs(15);

/// Sayobot API client
pub struct SayobotApi {
    client: Client,
}

impl SayobotApi {
    pub fn new() -> Self {
        let client = Client::builder()
            .timeout(REQUEST_TIMEOUT)
            .build()
            .expect("Failed to create HTTP client");
        Self { client }
    }

    /// Search beatmaps using beatmaplist API (GET)
    pub async fn search_beatmaps(
        &self,
        keyword: &str,
        mode: u32,
        class: u32,
        offset: i64,
        limit: i64,
    ) -> Result<BeatmapListResponse, String> {
        let mut params: Vec<(&str, String)> = vec![
            ("T", "4".to_string()), // type = search
            ("L", limit.to_string()),
            ("O", offset.to_string()),
        ];

        if !keyword.is_empty() {
            params.push(("K", keyword.to_string()));
        }

        if mode != 0xFFFFFFFF {
            params.push(("M", mode.to_string()));
        }

        if class != 0xFFFFFFFF {
            params.push(("C", class.to_string()));
        }

        let response = self
            .client
            .get(BEATMAPLIST_URL)
            .query(&params)
            .send()
            .await
            .map_err(|e| format!("网络请求失败: {}", e))?;

        if !response.status().is_success() {
            return Err(format!("API 返回错误状态码: {}", response.status()));
        }

        let result: BeatmapListResponse = response
            .json()
            .await
            .map_err(|e| format!("解析响应失败: {}", e))?;

        // status=-1 means no results found, still return normally
        Ok(result)
    }

    /// Get beatmap set detail by sid
    pub async fn get_beatmap_info(&self, sid: i64) -> Result<BeatmapInfoResponse, String> {
        let response = self
            .client
            .get(BEATMAPINFO_URL)
            .query(&[("K", sid.to_string())])
            .send()
            .await
            .map_err(|e| format!("网络请求失败: {}", e))?;

        if !response.status().is_success() {
            return Err(format!("API 返回错误状态码: {}", response.status()));
        }

        let result: BeatmapInfoResponse = response
            .json()
            .await
            .map_err(|e| format!("解析响应失败: {}", e))?;

        if result.status != 0 {
            return Err(format!("API 返回错误: status={}", result.status));
        }

        Ok(result)
    }

    /// Fetch hot beatmaps (for default page)
    pub async fn get_hot_beatmaps(
        &self,
        offset: i64,
        limit: i64,
    ) -> Result<BeatmapListResponse, String> {
        let params = [
            ("T", "1".to_string()), // type = hot
            ("L", limit.to_string()),
            ("O", offset.to_string()),
        ];

        let response = self
            .client
            .get(BEATMAPLIST_URL)
            .query(&params)
            .send()
            .await
            .map_err(|e| format!("网络请求失败: {}", e))?;

        if !response.status().is_success() {
            return Err(format!("API 返回错误状态码: {}", response.status()));
        }

        let result: BeatmapListResponse = response
            .json()
            .await
            .map_err(|e| format!("解析响应失败: {}", e))?;

        Ok(result)
    }
}

impl Default for SayobotApi {
    fn default() -> Self {
        Self::new()
    }
}
