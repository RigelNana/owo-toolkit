import { create } from "zustand";
import type { DownloadTask, DownloadProgressEvent } from "@/lib/types";

interface DownloadState {
  downloads: Map<number, DownloadTask>;

  // Actions
  addDownload: (task: DownloadTask) => void;
  updateProgress: (event: DownloadProgressEvent) => void;
  removeDownload: (sid: number) => void;
  clearCompleted: () => void;
}

export const useDownloadStore = create<DownloadState>((set) => ({
  downloads: new Map(),

  addDownload: (task) =>
    set((state) => {
      const newMap = new Map(state.downloads);
      newMap.set(task.sid, task);
      return { downloads: newMap };
    }),

  updateProgress: (event) =>
    set((state) => {
      const newMap = new Map(state.downloads);
      const existing = newMap.get(event.sid);
      if (existing) {
        newMap.set(event.sid, {
          ...existing,
          status: event.status,
          progress: event.progress,
          speed: event.speed,
          totalSize: event.total_size,
          downloaded: event.downloaded,
          error: event.error,
        });
      }
      return { downloads: newMap };
    }),

  removeDownload: (sid) =>
    set((state) => {
      const newMap = new Map(state.downloads);
      newMap.delete(sid);
      return { downloads: newMap };
    }),

  clearCompleted: () =>
    set((state) => {
      const newMap = new Map(state.downloads);
      for (const [sid, task] of newMap) {
        if (task.status === "completed") {
          newMap.delete(sid);
        }
      }
      return { downloads: newMap };
    }),
}));
