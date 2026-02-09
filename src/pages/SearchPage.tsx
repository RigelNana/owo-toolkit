import { useState } from "react";
import { useSearchStore } from "@/stores/search-store";
import { SearchBar } from "@/components/beatmap/SearchBar";
import { SearchResultList } from "@/components/beatmap/SearchResultList";
import { BeatmapDetail } from "@/components/beatmap/BeatmapDetail";
import { Pagination } from "@/components/ui/pagination";
import type { BeatmapSetSummary } from "@/lib/types";

export function SearchPage() {
  const {
    keyword,
    mode,
    status,
    pageSize,
    results,
    pagination,
    isLoading,
    hasSearched,
    error,
    setKeyword,
    setMode,
    setStatus,
    setPageSize,
    search,
    goToPage,
  } = useSearchStore();

  const [selectedBeatmap, setSelectedBeatmap] = useState<BeatmapSetSummary | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const handleCardClick = (beatmap: BeatmapSetSummary) => {
    setSelectedBeatmap(beatmap);
    setDetailOpen(true);
  };

  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    // Re-search from page 1 with new page size
    if (results.length > 0 || pagination.totalResults > 0) {
      // Trigger a fresh search after page size change
      setTimeout(() => useSearchStore.getState().search(), 0);
    }
  };

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Header */}
      <div className="flex-shrink-0">
        <h1 className="text-lg font-semibold mb-3 text-[#ECEFF4] animate-[page-enter_0.3s_ease-out]">
          搜索谱面
        </h1>
        <SearchBar
          keyword={keyword}
          mode={mode}
          status={status}
          isLoading={isLoading}
          onKeywordChange={setKeyword}
          onModeChange={setMode}
          onStatusChange={setStatus}
          onSearch={search}
        />
      </div>

      {/* Results — takes all remaining space */}
      <SearchResultList
        results={results}
        isLoading={isLoading}
        hasSearched={hasSearched}
        error={error}
        onCardClick={handleCardClick}
        className="flex-1 min-h-0"
      />

      {/* Pagination bar — fixed at bottom */}
      {(pagination.totalResults > 0 || results.length > 0) && (
        <div className="flex-shrink-0 border-t border-[#4C566A] pt-3">
          <Pagination
            currentPage={pagination.currentPage}
            totalResults={pagination.totalResults}
            pageSize={pageSize}
            isLoading={isLoading}
            onPageChange={goToPage}
            onPageSizeChange={handlePageSizeChange}
          />
        </div>
      )}

      {/* Detail dialog */}
      <BeatmapDetail
        beatmap={selectedBeatmap}
        open={detailOpen}
        onOpenChange={setDetailOpen}
      />
    </div>
  );
}
