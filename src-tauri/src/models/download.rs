use serde::{Deserialize, Serialize};

/// Download task status
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "lowercase")]
pub enum DownloadStatus {
    Queued,
    Downloading,
    Completed,
    Failed,
}

/// Download progress event sent to frontend
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DownloadProgress {
    pub sid: i64,
    pub progress: f64,
    pub speed: f64,
    pub total_size: u64,
    pub downloaded: u64,
    pub status: DownloadStatus,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub error: Option<String>,
}

/// Batch download progress event sent to frontend
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct BatchProgress {
    pub completed: i64,
    pub total: i64,
    pub current_sid: i64,
    pub current_title: String,
    pub speed: f64,
    pub status: BatchStatus,
}

/// Batch download status
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "lowercase")]
pub enum BatchStatus {
    Running,
    Paused,
    Completed,
    Cancelled,
}
