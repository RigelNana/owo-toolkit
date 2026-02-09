// ── Sayobot API Response Types ──

/** Beatmap set from beatmaplist API */
export interface BeatmapSetSummary {
  sid: number;
  title: string;
  titleU: string;
  artist: string;
  artistU: string;
  creator: string;
  approved: number;
  modes: number;
  favourite_count: number;
  play_count: number;
  lastupdate: number;
  order: number;
}

/** Response from beatmaplist API */
export interface BeatmapListResponse {
  status: number;
  data: BeatmapSetSummary[];
  endid: number;
  results: number;
  time_cost: number;
  match_title_results?: number;
  match_artist_results?: number;
  match_creator_results?: number;
  match_version_results?: number;
  match_tags_results?: number;
}

/** Single difficulty data from v2/beatmapinfo */
export interface BeatmapDifficulty {
  bid: number;
  mode: number;
  version: string;
  length: number;
  CS: number;
  AR: number;
  OD: number;
  HP: number;
  star: number;
  aim: number;
  speed: number;
  hit300window: number;
  pp: number;
  pp_aim: number;
  pp_speed: number;
  pp_acc: number;
  circles: number;
  sliders: number;
  spinners: number;
  maxcombo: number;
  playcount: number;
  passcount: number;
  bg: string;
  audio: string;
}

/** Full beatmap set detail from v2/beatmapinfo */
export interface BeatmapSetDetail {
  sid: number;
  title: string;
  titleU: string;
  artist: string;
  artistU: string;
  creator: string;
  creator_id: number;
  approved: number;
  approved_date: number;
  last_update: number;
  bpm: number;
  source: string;
  tags: string;
  genre: number;
  language: number;
  favourite_count: number;
  video: number;
  storyboard: number;
  bids_amount: number;
  bid_data: BeatmapDifficulty[];
}

/** Response from v2/beatmapinfo API */
export interface BeatmapInfoResponse {
  status: number;
  data: BeatmapSetDetail;
}

// ── Frontend Application Types ──

/** Search parameters for beatmaplist API */
export interface SearchParams {
  keyword: string;
  mode: number;
  status: number;
  offset: number;
  limit: number;
}

/** Pagination state */
export interface PaginationState {
  currentPage: number;
  offset: number;
  endid: number;
  totalResults: number;
  hasMore: boolean;
}

/** Download task status */
export type DownloadStatus = "queued" | "downloading" | "completed" | "failed";

/** Single download task */
export interface DownloadTask {
  sid: number;
  title: string;
  status: DownloadStatus;
  progress: number;
  speed: number;
  totalSize: number;
  downloaded: number;
  retryCount: number;
  error?: string;
}

/** Download progress event from Tauri backend */
export interface DownloadProgressEvent {
  sid: number;
  progress: number;
  speed: number;
  total_size: number;
  downloaded: number;
  status: DownloadStatus;
  error?: string;
}

/** Batch download progress event from Tauri backend */
export interface BatchProgressEvent {
  completed: number;
  total: number;
  currentSid: number;
  currentTitle: string;
  speed: number;
  status: "running" | "paused" | "completed" | "cancelled";
}

/** User settings persisted via Tauri Store */
export interface UserSettings {
  downloadDir: string;
  concurrency: number;
  defaultMode: number;
  defaultStatus: number;
}

/** Batch download filter parameters */
export interface BatchDownloadParams {
  mode: number;
  status: number;
  beforeDate: number; // Unix timestamp
}
