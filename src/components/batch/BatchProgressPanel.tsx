import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import type { BatchProgressEvent } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Square, CheckCircle, XCircle } from "lucide-react";

interface BatchProgressPanelProps {
  phase: string;
  fetchProgress: string;
  batchProgress: BatchProgressEvent | null;
  onCancel: () => void;
  className?: string;
}

export function BatchProgressPanel({
  phase,
  fetchProgress,
  batchProgress,
  onCancel,
  className,
}: BatchProgressPanelProps) {
  if (phase === "idle") return null;

  const progressPercent =
    batchProgress && batchProgress.total > 0
      ? (batchProgress.completed / batchProgress.total) * 100
      : 0;

  return (
    <div className={cn("bg-[#3B4252] border border-[#4C566A] rounded-xl p-4 flex flex-col gap-3", className)}>
      {/* Fetching phase */}
      {phase === "fetching" && (
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 border-2 border-[#88C0D0] border-t-transparent rounded-full animate-spin" />
          <span className="text-sm text-[#D8DEE9]">
            {fetchProgress}
          </span>
        </div>
      )}

      {/* Downloading phase */}
      {(phase === "downloading" || phase === "completed" || phase === "cancelled") &&
        batchProgress && (
          <>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#ECEFF4]">
                {phase === "completed" && (
                  <span className="flex items-center gap-1.5">
                    <CheckCircle size={16} className="text-green-400" />
                    下载完成
                  </span>
                )}
                {phase === "cancelled" && (
                  <span className="flex items-center gap-1.5">
                    <XCircle size={16} className="text-yellow-400" />
                    已取消
                  </span>
                )}
                {phase === "downloading" && "正在下载..."}
              </span>
              <span className="text-xs text-[#81A1C1]">
                {batchProgress.completed} / {batchProgress.total}
              </span>
            </div>

            <Progress value={progressPercent} />

            {phase === "downloading" && (
              <div className="flex justify-end">
                <Button variant="ghost" size="sm" onClick={onCancel}>
                  <Square size={14} />
                  取消
                </Button>
              </div>
            )}
          </>
        )}
    </div>
  );
}
