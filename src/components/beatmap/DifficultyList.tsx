import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import type { BeatmapDifficulty } from "@/lib/types";
import { getModeLabel, formatDuration } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface DifficultyListProps {
  difficulties: BeatmapDifficulty[];
  className?: string;
}

function getStarColor(star: number): string {
  if (star < 2) return "text-green-400";
  if (star < 3) return "text-cyan-400";
  if (star < 4) return "text-blue-400";
  if (star < 5) return "text-yellow-400";
  if (star < 6) return "text-orange-400";
  if (star < 7) return "text-red-400";
  return "text-purple-400";
}

export function DifficultyList({ difficulties, className }: DifficultyListProps) {
  const sorted = [...difficulties].sort((a, b) => a.star - b.star);

  return (
    <ScrollArea className={cn("h-full", className)}>
      <div className="flex flex-col gap-1.5 pr-3">
        {sorted.map((diff) => (
          <div
            key={diff.bid}
            className="bg-[#434C5E] border border-[#4C566A] rounded-lg flex items-center gap-3 p-2.5"
          >
            {/* Star rating */}
            <div className={cn("text-sm font-bold w-12 text-right tabular-nums", getStarColor(diff.star))}>
              ★ {diff.star.toFixed(2)}
            </div>

            {/* Version name */}
            <div className="flex-1 min-w-0">
              <p className="text-sm truncate text-[#ECEFF4]">
                {diff.version}
              </p>
              <p className="text-xs text-[#81A1C1]">
                {getModeLabel(diff.mode)} · {formatDuration(diff.length)}
              </p>
            </div>

            {/* Stats */}
            <div className="flex gap-2 flex-shrink-0">
              <Badge variant="default" className="text-[10px] px-1.5">
                CS {diff.CS.toFixed(1)}
              </Badge>
              <Badge variant="default" className="text-[10px] px-1.5">
                AR {diff.AR.toFixed(1)}
              </Badge>
              <Badge variant="default" className="text-[10px] px-1.5">
                OD {diff.OD.toFixed(1)}
              </Badge>
              <Badge variant="default" className="text-[10px] px-1.5">
                HP {diff.HP.toFixed(1)}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
