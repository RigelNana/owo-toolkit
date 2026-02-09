import { BeatmapCard } from "./BeatmapCard";
import type { BeatmapSetSummary } from "@/lib/types";
import { cn } from "@/lib/utils";
import { SearchX, Music } from "lucide-react";

interface SearchResultListProps {
  results: BeatmapSetSummary[];
  isLoading: boolean;
  hasSearched: boolean;
  error: string | null;
  onCardClick?: (beatmap: BeatmapSetSummary) => void;
  className?: string;
}

function SkeletonCard() {
  return (
    <div className="bg-[#3B4252] border border-[#4C566A] rounded-xl shadow-lg flex gap-4 p-4 animate-pulse w-full shrink-0">
      <div className="h-16 w-16 rounded-lg bg-[#2E3440] flex-shrink-0" />
      <div className="flex flex-col flex-1 gap-2 justify-center">
        <div className="h-4 w-3/4 rounded bg-[#434C5E]" />
        <div className="h-3.5 w-1/2 rounded bg-[#434C5E]" />
        <div className="h-3 w-1/3 rounded bg-[#434C5E]" />
      </div>
    </div>
  );
}

export function SearchResultList({
  results,
  isLoading,
  hasSearched,
  error,
  onCardClick,
  className,
}: SearchResultListProps) {
  // Error state
  if (error) {
    return (
      <div className={cn("flex flex-col items-center justify-center flex-1 gap-3", className)}>
        <SearchX size={48} className="text-red-400/60" />
        <p className="text-sm text-red-400">{error}</p>
      </div>
    );
  }

  // Loading skeleton
  if (isLoading && results.length === 0) {
    return (
      <div className={cn("flex flex-col gap-2 overflow-y-auto pr-1", className)}>
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  // Empty state
  if (results.length === 0) {
    return (
      <div className={cn("flex flex-col items-center justify-center flex-1 gap-3", className)}>
        {hasSearched ? (
          <>
            <SearchX size={48} className="text-[#4C566A]" />
            <p className="text-sm text-[#81A1C1]">未找到相关谱面</p>
          </>
        ) : (
          <>
            <Music size={48} className="text-[#4C566A]" />
            <p className="text-sm text-[#81A1C1]">输入关键词搜索 osu! 谱面</p>
          </>
        )}
      </div>
    );
  }

  // Results list
  return (
    <div className={cn("flex flex-col gap-3 overflow-y-auto pr-1 w-full", className)}>
      {results.map((beatmap) => (
        <BeatmapCard
          key={beatmap.sid}
          beatmap={beatmap}
          onClick={() => onCardClick?.(beatmap)}
        />
      ))}
    </div>
  );
}
