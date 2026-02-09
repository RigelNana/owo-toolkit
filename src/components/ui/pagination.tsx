import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalResults: number;
  pageSize: number;
  isLoading: boolean;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  className?: string;
}

const PAGE_SIZE_OPTIONS = [10, 20, 30, 50];

/** Generate page numbers with ellipsis: [1, '...', 4, 5, 6, '...', 20] */
function getPageNumbers(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | "ellipsis")[] = [1];

  if (current > 3) {
    pages.push("ellipsis");
  }

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (current < total - 2) {
    pages.push("ellipsis");
  }

  pages.push(total);
  return pages;
}

export function Pagination({
  currentPage,
  totalResults,
  pageSize,
  isLoading,
  onPageChange,
  onPageSizeChange,
  className,
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalResults / pageSize));
  const pages = getPageNumbers(currentPage, totalPages);

  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      {/* Left: result count */}
      <span className="text-xs text-[#81A1C1] whitespace-nowrap">
        共 {totalResults} 条结果
      </span>

      {/* Center: page numbers */}
      <div className="flex items-center gap-1">
        {/* Prev */}
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-[#D8DEE9] hover:bg-[#434C5E] hover:text-[#ECEFF4]"
          disabled={currentPage <= 1 || isLoading}
          onClick={() => onPageChange(currentPage - 1)}
        >
          <ChevronLeft size={16} />
        </Button>

        {/* Page buttons */}
        {pages.map((page, i) =>
          page === "ellipsis" ? (
            <span key={`e${i}`} className="flex items-center justify-center h-8 w-8 text-[#4C566A]">
              <MoreHorizontal size={14} />
            </span>
          ) : (
            <Button
              key={page}
              variant={page === currentPage ? "default" : "ghost"}
              size="icon"
              className={cn(
                "h-8 w-8 text-xs font-medium",
                page === currentPage
                  ? "bg-[#5E81AC] text-[#ECEFF4] hover:bg-[#81A1C1]"
                  : "text-[#D8DEE9] hover:bg-[#434C5E] hover:text-[#ECEFF4]"
              )}
              disabled={isLoading}
              onClick={() => onPageChange(page)}
            >
              {page}
            </Button>
          )
        )}

        {/* Next */}
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-[#D8DEE9] hover:bg-[#434C5E] hover:text-[#ECEFF4]"
          disabled={currentPage >= totalPages || isLoading}
          onClick={() => onPageChange(currentPage + 1)}
        >
          <ChevronRight size={16} />
        </Button>
      </div>

      {/* Right: page size selector */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-[#81A1C1] whitespace-nowrap">每页</span>
        <Select
          value={String(pageSize)}
          onValueChange={(val) => onPageSizeChange(Number(val))}
        >
          <SelectTrigger className="h-8 w-[90px] text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PAGE_SIZE_OPTIONS.map((size) => (
              <SelectItem key={size} value={String(size)} className="text-xs">
                {size} 条
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
