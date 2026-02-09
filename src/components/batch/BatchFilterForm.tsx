import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { MODE_OPTIONS, STATUS_OPTIONS } from "@/lib/constants";
import { Loader2, Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface BatchFilterFormProps {
  mode: number;
  status: number;
  beforeDate: number;
  isDisabled: boolean;
  onModeChange: (mode: number) => void;
  onStatusChange: (status: number) => void;
  onDateChange: (date: number) => void;
  onStart: () => void;
  className?: string;
}

export function BatchFilterForm({
  mode,
  status,
  beforeDate,
  isDisabled,
  onModeChange,
  onStatusChange,
  onDateChange,
  onStart,
  className,
}: BatchFilterFormProps) {
  // Convert unix timestamp to date string for input
  const dateStr = new Date(beforeDate * 1000).toISOString().split("T")[0];

  const handleDateInput = (val: string) => {
    const ts = Math.floor(new Date(val).getTime() / 1000);
    if (!isNaN(ts)) {
      onDateChange(ts);
    }
  };

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <h2 className="text-sm font-medium text-[#ECEFF4]">
        批量下载条件
      </h2>

      <div className="flex flex-wrap items-end gap-3">
        {/* Mode */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs text-[#D8DEE9]">游戏模式</label>
          <Select
            value={String(mode)}
            onValueChange={(val) => onModeChange(Number(val))}
            disabled={isDisabled}
          >
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {MODE_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={String(opt.value)}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Status */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs text-[#D8DEE9]">谱面状态</label>
          <Select
            value={String(status)}
            onValueChange={(val) => onStatusChange(Number(val))}
            disabled={isDisabled}
          >
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={String(opt.value)}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Date */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs text-[#D8DEE9]">截止日期</label>
          <Input
            type="date"
            value={dateStr}
            onChange={(e) => handleDateInput(e.target.value)}
            disabled={isDisabled}
            className="w-[160px]"
          />
        </div>

        {/* Start button */}
        <Button
          variant="accent"
          onClick={onStart}
          disabled={isDisabled}
          className="h-9"
        >
          {isDisabled ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Play className="h-4 w-4" />
          )}
          开始批量下载
        </Button>
      </div>
    </div>
  );
}
