use crate::models::BeatmapInfoResponse;
use crate::services::SayobotApi;

#[tauri::command]
pub async fn get_beatmap_info(sid: i64) -> Result<BeatmapInfoResponse, String> {
    let api = SayobotApi::new();
    api.get_beatmap_info(sid).await
}
