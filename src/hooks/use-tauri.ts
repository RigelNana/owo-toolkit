import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import type {
  BeatmapListResponse,
  BeatmapInfoResponse,
  DownloadProgressEvent,
  BatchProgressEvent,
  UserSettings,
} from "@/lib/types";

/**
 * Search beatmaps via Sayobot API
 */
export async function searchBeatmaps(
  keyword: string,
  mode: number,
  classType: number,
  offset: number,
  limit: number
): Promise<BeatmapListResponse> {
  return invoke<BeatmapListResponse>("search_beatmaps", {
    keyword,
    mode,
    class: classType,
    offset,
    limit,
  });
}

/**
 * Get detailed beatmap info by sid
 */
export async function getBeatmapInfo(
  sid: number
): Promise<BeatmapInfoResponse> {
  return invoke<BeatmapInfoResponse>("get_beatmap_info", { sid });
}

/**
 * Download a beatmap by sid to the specified directory
 */
export async function downloadBeatmap(
  sid: number,
  downloadDir: string
): Promise<void> {
  return invoke<void>("download_beatmap", { sid, downloadDir });
}

/**
 * Batch download multiple beatmaps
 */
export async function batchDownload(
  sids: number[],
  downloadDir: string,
  concurrency: number
): Promise<void> {
  return invoke<void>("batch_download", { sids, downloadDir, concurrency });
}

/**
 * Cancel the current batch download
 */
export async function cancelBatchDownload(): Promise<void> {
  return invoke<void>("cancel_batch_download");
}

/**
 * Listen for download progress events from the Rust backend
 */
export function onDownloadProgress(
  callback: (event: DownloadProgressEvent) => void
) {
  return listen<DownloadProgressEvent>("download-progress", (event) => {
    callback(event.payload);
  });
}

/**
 * Listen for batch download progress events
 */
export function onBatchProgress(
  callback: (event: BatchProgressEvent) => void
) {
  return listen<BatchProgressEvent>("batch-progress", (event) => {
    callback(event.payload);
  });
}

/**
 * Load app settings from Tauri store
 */
export async function loadSettings(): Promise<UserSettings> {
  return invoke<UserSettings>("load_settings");
}

/**
 * Save app settings to Tauri store
 */
export async function saveSettings(settings: UserSettings): Promise<void> {
  return invoke<void>("save_settings", { settings });
}

/**
 * Open a directory picker dialog
 */
export async function selectDirectory(): Promise<string> {
  return invoke<string>("select_directory");
}
