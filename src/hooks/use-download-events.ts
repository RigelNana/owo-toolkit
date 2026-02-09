import { useEffect } from "react";
import { onDownloadProgress } from "@/hooks/use-tauri";
import { useDownloadStore } from "@/stores/download-store";

/**
 * Hook to listen for download progress events from the Rust backend
 * and update the download store accordingly.
 */
export function useDownloadEvents() {
  const updateProgress = useDownloadStore((s) => s.updateProgress);

  useEffect(() => {
    const unlisten = onDownloadProgress((event) => {
      updateProgress(event);
    });

    return () => {
      unlisten.then((fn) => fn());
    };
  }, [updateProgress]);
}
