import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DifficultyList } from "./DifficultyList";
import { DownloadProgress } from "./DownloadProgress";
import { getBeatmapInfo, downloadBeatmap } from "@/hooks/use-tauri";
import { useDownloadStore } from "@/stores/download-store";
import { useDownloadEvents } from "@/hooks/use-download-events";
import type { BeatmapSetDetail, BeatmapSetSummary } from "@/lib/types";
import {
  getDisplayTitle,
  getDisplayArtist,
  getApprovedLabel,
  formatDate,
} from "@/lib/utils";
import { getCoverUrl } from "@/lib/constants";
import { Download, Loader2, AlertCircle } from "lucide-react";

interface BeatmapDetailProps {
  beatmap: BeatmapSetSummary | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BeatmapDetail({
  beatmap,
  open,
  onOpenChange,
}: BeatmapDetailProps) {
  const [detail, setDetail] = useState<BeatmapSetDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const downloads = useDownloadStore((s) => s.downloads);
  const addDownload = useDownloadStore((s) => s.addDownload);

  // Subscribe to download progress events
  useDownloadEvents();

  useEffect(() => {
    if (!open || !beatmap) {
      // Delay clearing so close animation finishes before content disappears
      const timer = setTimeout(() => {
        setDetail(null);
        setError(null);
      }, 200);
      return () => clearTimeout(timer);
    }

    const fetchDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await getBeatmapInfo(beatmap.sid);
        if (response.status === 0) {
          setDetail(response.data);
        } else {
          setError(`API 错误: status ${response.status}`);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [open, beatmap]);

  if (!beatmap) return null;

  const title = detail
    ? getDisplayTitle(detail.title, detail.titleU)
    : getDisplayTitle(beatmap.title, beatmap.titleU);
  const artist = detail
    ? getDisplayArtist(detail.artist, detail.artistU)
    : getDisplayArtist(beatmap.artist, beatmap.artistU);

  const currentDownload = downloads.get(beatmap.sid);
  const isDownloading =
    currentDownload?.status === "downloading" ||
    currentDownload?.status === "queued";

  const handleDownload = async () => {
    if (isDownloading) return;

    // Add to download store
    addDownload({
      sid: beatmap.sid,
      title,
      status: "queued",
      progress: 0,
      speed: 0,
      totalSize: 0,
      downloaded: 0,
      retryCount: 0,
    });

    try {
      // Use a default directory - will be configurable in settings
      await downloadBeatmap(beatmap.sid, "");
    } catch (err) {
      // Error will be reported via progress events
      console.error("Download error:", err);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="pr-8">{title}</DialogTitle>
          <DialogDescription>{artist}</DialogDescription>
        </DialogHeader>

        {/* Loading state */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-[#88C0D0]" />
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="flex flex-col items-center justify-center py-8 gap-3">
            <AlertCircle size={32} className="text-red-400" />
            <p className="text-sm text-red-400">{error}</p>
            <Button variant="ghost" size="sm" onClick={() => {
              if (beatmap) {
                setLoading(true);
                setError(null);
                getBeatmapInfo(beatmap.sid)
                  .then((r) => {
                    if (r.status === 0) setDetail(r.data);
                    else setError(`API 错误: status ${r.status}`);
                  })
                  .catch((e) => setError(String(e)))
                  .finally(() => setLoading(false));
              }
            }}>
              重试
            </Button>
          </div>
        )}

        {/* Detail content */}
        {detail && !loading && !error && (
          <div className="flex flex-col gap-4 max-h-[70vh]">
            {/* Cover + metadata */}
            <div className="flex gap-4 shrink-0">
              <div className="w-32 h-32 rounded-xl overflow-hidden flex-shrink-0 bg-[#2E3440]">
                <img
                  src={getCoverUrl(detail.sid)}
                  alt={title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
              <div className="flex flex-col gap-1.5 min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="accent">
                    {getApprovedLabel(detail.approved)}
                  </Badge>
                  <span className="text-xs text-[#81A1C1]">
                    BPM {detail.bpm}
                  </span>
                </div>
                <p className="text-xs text-[#D8DEE9]">
                  by <span className="text-[#ECEFF4]">{detail.creator}</span>
                </p>
                <p className="text-xs text-[#81A1C1]">
                  更新于 {formatDate(detail.last_update)}
                </p>
                {detail.source && (
                  <p className="text-xs text-[#81A1C1] truncate">
                    来源: {detail.source}
                  </p>
                )}
                <p className="text-xs text-[#81A1C1]">
                  {detail.bids_amount} 个难度 · ❤ {detail.favourite_count.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Difficulty list */}
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
              <h4 className="text-sm font-medium mb-2 text-[#ECEFF4] shrink-0">
                难度列表
              </h4>
              <DifficultyList difficulties={detail.bid_data} className="flex-1 min-h-0" />
            </div>

            {/* Download section */}
            <div className="flex flex-col gap-2 pt-2 border-t border-[#4C566A] shrink-0">
              {currentDownload && <DownloadProgress task={currentDownload} />}

              <Button
                variant="accent"
                onClick={handleDownload}
                disabled={isDownloading}
                className="w-full"
              >
                {isDownloading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    下载中...
                  </>
                ) : currentDownload?.status === "completed" ? (
                  <>
                    <Download className="h-4 w-4" />
                    重新下载
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    下载谱面
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
