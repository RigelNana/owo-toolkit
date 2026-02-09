import { Progress } from "@/components/ui/progress";
import { formatSpeed, formatSize } from "@/lib/utils";
import type { DownloadTask } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Check, AlertCircle, Loader2 } from "lucide-react";

interface DownloadProgressProps {
  task: DownloadTask;
  className?: string;
}

export function DownloadProgress({ task, className }: DownloadProgressProps) {
  const pct = Math.min(100, Math.max(0, task.progress));

  return (
    <div className={cn("flex items-center gap-3 py-2", className)}>
      {/* Status icon */}
      <div className="flex-shrink-0">
        {task.status === "downloading" && (
          <Loader2 size={16} className="animate-spin text-[#88C0D0]" />
        )}
        {task.status === "completed" && (
          <Check size={16} className="text-green-400" />
        )}
        {task.status === "failed" && (
          <AlertCircle size={16} className="text-red-400" />
        )}
        {task.status === "queued" && (
          <div className="w-4 h-4 rounded-full border-2 border-[#4C566A]" />
        )}
      </div>

      {/* Progress bar and info */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between text-xs mb-1">
          <span className="truncate text-[#D8DEE9]">
            {task.title}
          </span>
          <span className="text-[#81A1C1] flex-shrink-0 ml-2 whitespace-nowrap">
            {task.status === "downloading" && (
              <>
                {pct.toFixed(1)}%
                {task.totalSize > 0 && (
                  <> · {formatSize(task.downloaded)}/{formatSize(task.totalSize)}</>
                )}
                {" · "}{formatSpeed(task.speed)}
              </>
            )}
            {task.status === "completed" && (
              <>{task.totalSize > 0 ? formatSize(task.totalSize) : ""} 完成</>
            )}
            {task.status === "failed" && (task.error ?? "失败")}
            {task.status === "queued" && "等待中"}
          </span>
        </div>
        <Progress value={pct} />
      </div>
    </div>
  );
}
