import { Heart, Play } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { BeatmapSetSummary } from "@/lib/types";
import { getDisplayTitle, getDisplayArtist, getApprovedLabel } from "@/lib/utils";
import { getCoverUrl } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface BeatmapCardProps {
  beatmap: BeatmapSetSummary;
  onClick?: () => void;
  className?: string;
}

function getApprovedBadgeVariant(
  approved: number
): "ranked" | "approved" | "qualified" | "loved" | "pending" | "graveyard" | "default" {
  switch (approved) {
    case 1:
      return "ranked";
    case 2:
      return "approved";
    case 3:
      return "qualified";
    case 4:
      return "loved";
    case 0:
    case -1:
      return "pending";
    case -2:
      return "graveyard";
    default:
      return "default";
  }
}

export function BeatmapCard({ beatmap, onClick, className }: BeatmapCardProps) {
  const title = getDisplayTitle(beatmap.title, beatmap.titleU);
  const artist = getDisplayArtist(beatmap.artist, beatmap.artistU);
  const approvedLabel = getApprovedLabel(beatmap.approved);
  const badgeVariant = getApprovedBadgeVariant(beatmap.approved);
  const coverUrl = getCoverUrl(beatmap.sid);

  return (
    <Card
      className={cn(
        "flex flex-row items-center gap-4 p-4 cursor-pointer group overflow-hidden shrink-0",
        "hover:bg-[#434C5E] hover:shadow-xl transition-all duration-200",
        className
      )}
      onClick={onClick}
    >
      {/* Cover thumbnail */}
      <div className="relative h-16 w-16 flex-shrink-0 rounded-lg overflow-hidden bg-[#2E3440]">
        <img
          src={coverUrl}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 min-w-0 gap-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold truncate text-[#ECEFF4]">
            {title}
          </h3>
          <Badge variant={badgeVariant} className="flex-shrink-0 text-xs">
            {approvedLabel}
          </Badge>
        </div>
        <p className="text-sm truncate text-[#D8DEE9]">
          {artist}
        </p>
        <div className="flex items-center gap-3 text-xs text-[#81A1C1]">
          <span className="truncate">by {beatmap.creator}</span>
          <span className="flex items-center gap-1 flex-shrink-0">
            <Heart size={12} />
            {beatmap.favourite_count.toLocaleString()}
          </span>
          <span className="flex items-center gap-1 flex-shrink-0">
            <Play size={12} />
            {beatmap.play_count.toLocaleString()}
          </span>
        </div>
      </div>
    </Card>
  );
}
