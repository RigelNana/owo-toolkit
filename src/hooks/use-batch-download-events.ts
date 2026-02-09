import { useEffect } from "react";
import { onBatchProgress } from "@/hooks/use-tauri";
import { useBatchDownloadStore } from "@/stores/batch-download-store";

export function useBatchDownloadEvents() {
  const updateBatchProgress = useBatchDownloadStore((s) => s.updateBatchProgress);

  useEffect(() => {
    const unlisten = onBatchProgress((event) => {
      updateBatchProgress(event);
    });

    return () => {
      unlisten.then((fn) => fn());
    };
  }, [updateBatchProgress]);
}
