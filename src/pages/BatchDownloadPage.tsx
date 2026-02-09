import { useBatchDownloadStore } from "@/stores/batch-download-store";
import { useBatchDownloadEvents } from "@/hooks/use-batch-download-events";
import { BatchFilterForm } from "@/components/batch/BatchFilterForm";
import { BatchProgressPanel } from "@/components/batch/BatchProgressPanel";
import { AlertCircle } from "lucide-react";

export function BatchDownloadPage() {
  const {
    mode,
    status,
    beforeDate,
    phase,
    fetchProgress,
    batchProgress,
    error,
    setMode,
    setStatus,
    setBeforeDate,
    startBatch,
    cancelBatch,
  } = useBatchDownloadStore();

  // Subscribe to batch progress events
  useBatchDownloadEvents();

  const isDisabled = phase === "fetching" || phase === "downloading";

  return (
    <div className="flex flex-col h-full gap-4">
      <h1 className="text-lg font-semibold text-[#ECEFF4] animate-[page-enter_0.3s_ease-out]">
        批量下载
      </h1>

      <BatchFilterForm
        mode={mode}
        status={status}
        beforeDate={beforeDate}
        isDisabled={isDisabled}
        onModeChange={setMode}
        onStatusChange={setStatus}
        onDateChange={setBeforeDate}
        onStart={startBatch}
      />

      {error && (
        <div className="bg-[#3B4252] border border-[#BF616A]/30 rounded-xl p-3 flex items-center gap-2">
          <AlertCircle size={16} className="text-red-400 flex-shrink-0" />
          <span className="text-sm text-red-400">{error}</span>
        </div>
      )}

      <BatchProgressPanel
        phase={phase}
        fetchProgress={fetchProgress}
        batchProgress={batchProgress}
        onCancel={cancelBatch}
      />

      {/* Info panel */}
      {phase === "idle" && (
        <div className="flex-1 flex flex-col items-center justify-center text-[#81A1C1] gap-2">
          <p className="text-sm">选择筛选条件后点击"开始批量下载"</p>
          <p className="text-xs">单次最多下载 500 个谱面</p>
        </div>
      )}
    </div>
  );
}
