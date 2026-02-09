use serde::{Deserialize, Serialize};

/// Summary of a beatmap set from beatmaplist API
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct BeatmapSetSummary {
    pub sid: i64,
    pub title: String,
    #[serde(rename = "titleU", default)]
    pub title_u: String,
    pub artist: String,
    #[serde(rename = "artistU", default)]
    pub artist_u: String,
    pub creator: String,
    pub approved: i32,
    pub modes: i32,
    pub favourite_count: i64,
    pub play_count: i64,
    pub lastupdate: i64,
    #[serde(default)]
    pub order: f64,
}

/// Response from beatmaplist API
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct BeatmapListResponse {
    pub status: i32,
    #[serde(default)]
    pub data: Vec<BeatmapSetSummary>,
    #[serde(default)]
    pub endid: i64,
    #[serde(default)]
    pub results: i64,
    #[serde(default)]
    pub time_cost: i64,
    #[serde(default)]
    pub match_title_results: i64,
    #[serde(default)]
    pub match_artist_results: i64,
    #[serde(default)]
    pub match_creator_results: i64,
    #[serde(default)]
    pub match_version_results: i64,
    #[serde(default)]
    pub match_tags_results: i64,
}

/// Single difficulty from v2/beatmapinfo
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct BeatmapDifficulty {
    pub bid: i64,
    pub mode: i32,
    pub version: String,
    pub length: i64,
    #[serde(rename = "CS")]
    pub cs: f64,
    #[serde(rename = "AR")]
    pub ar: f64,
    #[serde(rename = "OD")]
    pub od: f64,
    #[serde(rename = "HP")]
    pub hp: f64,
    pub star: f64,
    #[serde(default)]
    pub aim: f64,
    #[serde(default)]
    pub speed: f64,
    #[serde(default)]
    pub hit300window: f64,
    #[serde(default)]
    pub pp: f64,
    #[serde(default)]
    pub pp_aim: f64,
    #[serde(default)]
    pub pp_speed: f64,
    #[serde(default)]
    pub pp_acc: f64,
    #[serde(default)]
    pub circles: i64,
    #[serde(default)]
    pub sliders: i64,
    #[serde(default)]
    pub spinners: i64,
    #[serde(default)]
    pub maxcombo: i64,
    #[serde(default)]
    pub playcount: i64,
    #[serde(default)]
    pub passcount: i64,
    #[serde(default)]
    pub bg: String,
    #[serde(default)]
    pub audio: String,
    #[serde(default)]
    pub img: String,
    #[serde(default)]
    pub strain_aim: String,
    #[serde(default)]
    pub strain_speed: String,
}

/// Full beatmap set detail from v2/beatmapinfo
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct BeatmapSetDetail {
    pub sid: i64,
    pub title: String,
    #[serde(rename = "titleU", default)]
    pub title_u: String,
    pub artist: String,
    #[serde(rename = "artistU", default)]
    pub artist_u: String,
    pub creator: String,
    #[serde(default)]
    pub creator_id: i64,
    pub approved: i32,
    #[serde(default)]
    pub approved_date: i64,
    #[serde(default)]
    pub last_update: i64,
    #[serde(default)]
    pub bpm: f64,
    #[serde(default)]
    pub source: String,
    #[serde(default)]
    pub tags: String,
    #[serde(default)]
    pub genre: i32,
    #[serde(default)]
    pub language: i32,
    #[serde(default)]
    pub favourite_count: i64,
    #[serde(default)]
    pub video: i32,
    #[serde(default)]
    pub storyboard: i32,
    #[serde(default)]
    pub preview: i32,
    #[serde(default)]
    pub local_update: i64,
    #[serde(default)]
    pub bids_amount: i32,
    #[serde(default)]
    pub bid_data: Vec<BeatmapDifficulty>,
}

/// Response from v2/beatmapinfo API
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct BeatmapInfoResponse {
    pub status: i32,
    pub data: BeatmapSetDetail,
}
