import { create } from "zustand";
import type { BeatmapSetSummary, BatchProgressEvent } from "@/lib/types";
import { searchBeatmaps, batchDownload, cancelBatchDownload, loadSettings } from "@/hooks/use-tauri";
import { DEFAULT_PAGE_SIZE, DEFAULT_CONCURRENCY } from "@/lib/constants";

type BatchPhase = "idle" | "fetching" | "downloading" | "completed" | "cancelled";

interface BatchDownloadState {
  // Filter params
  mode: number;
  status: number;
  beforeDate: number; // Unix timestamp (seconds)

  // State
  phase: BatchPhase;
  fetchedSids: number[];
  fetchProgress: string;
  batchProgress: BatchProgressEvent | null;
  failedSids: number[];
  error: string | null;

  // Settings
  downloadDir: string;
  concurrency: number;

  // Actions
  setMode: (mode: number) => void;
  setStatus: (status: number) => void;
  setBeforeDate: (date: number) => void;
  setDownloadDir: (dir: string) => void;
  setConcurrency: (n: number) => void;
  updateBatchProgress: (event: BatchProgressEvent) => void;
  startBatch: () => Promise<void>;
  cancelBatch: () => void;
  reset: () => void;
}

export const useBatchDownloadStore = create<BatchDownloadState>((set, get) => ({
  mode: 0xffffffff,
  status: 1, // Ranked by default
  beforeDate: Math.floor(Date.now() / 1000),
  phase: "idle",
  fetchedSids: [],
  fetchProgress: "",
  batchProgress: null,
  failedSids: [],
  error: null,
  downloadDir: "",
  concurrency: DEFAULT_CONCURRENCY,

  setMode: (mode) => set({ mode }),
  setStatus: (status) => set({ status }),
  setBeforeDate: (date) => set({ beforeDate: date }),
  setDownloadDir: (dir) => set({ downloadDir: dir }),
  setConcurrency: (n) => set({ concurrency: n }),

  updateBatchProgress: (event) => {
    set({ batchProgress: event });
    if (event.status === "completed") {
      set({ phase: "completed" });
    } else if (event.status === "cancelled") {
      set({ phase: "cancelled" });
    }
  },

  startBatch: async () => {
    let { mode, status, beforeDate, downloadDir, concurrency } = get();

    // If no downloadDir set locally, try loading from saved settings
    if (!downloadDir) {
      try {
        const saved = await loadSettings();
        if (saved.downloadDir) {
          downloadDir = saved.downloadDir;
          set({ downloadDir });
        }
      } catch { /* ignore */ }
    }

    if (!downloadDir) {
      set({ error: "请先在设置中选择下载目录" });
      return;
    }

    set({
      phase: "fetching",
      fetchedSids: [],
      fetchProgress: "正在获取谱面列表...",
      error: null,
      batchProgress: null,
      failedSids: [],
    });

    try {
      // Fetch all matching beatmap sids page by page
      const allSids: number[] = [];
      let offset = 0;
      let hasMore = true;

      while (hasMore) {
        const response = await searchBeatmaps("", mode, status, offset, DEFAULT_PAGE_SIZE);

        if (response.status !== 0 || !response.data || response.data.length === 0) {
          hasMore = false;
          break;
        }

        // Filter by date
        const filtered = response.data.filter(
          (b: BeatmapSetSummary) => b.lastupdate <= beforeDate
        );

        allSids.push(...filtered.map((b: BeatmapSetSummary) => b.sid));
        offset += response.data.length;

        set({ fetchProgress: `已获取 ${allSids.length} 个谱面...` });

        if (response.data.length < DEFAULT_PAGE_SIZE) {
          hasMore = false;
        }

        // Safety limit: max 500 beatmaps per batch
        if (allSids.length >= 500) {
          hasMore = false;
        }
      }

      if (allSids.length === 0) {
        set({ phase: "idle", error: "没有找到符合条件的谱面" });
        return;
      }

      set({ fetchedSids: allSids, phase: "downloading" });

      // Start batch download
      await batchDownload(allSids, downloadDir, concurrency);
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : String(err),
        phase: "idle",
      });
    }
  },

  cancelBatch: () => {
    cancelBatchDownload();
    set({ phase: "cancelled" });
  },

  reset: () =>
    set({
      phase: "idle",
      fetchedSids: [],
      fetchProgress: "",
      batchProgress: null,
      failedSids: [],
      error: null,
    }),
}));
