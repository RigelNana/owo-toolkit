use crate::models::BeatmapListResponse;
use crate::services::SayobotApi;

#[tauri::command]
pub async fn search_beatmaps(
    keyword: String,
    mode: u32,
    class: u32,
    offset: i64,
    limit: i64,
) -> Result<BeatmapListResponse, String> {
    let api = SayobotApi::new();
    api.search_beatmaps(&keyword, mode, class, offset, limit)
        .await
}
