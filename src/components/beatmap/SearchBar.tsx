import { Search as SearchIcon, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MODE_OPTIONS, STATUS_OPTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  keyword: string;
  mode: number;
  status: number;
  isLoading: boolean;
  onKeywordChange: (keyword: string) => void;
  onModeChange: (mode: number) => void;
  onStatusChange: (status: number) => void;
  onSearch: () => void;
  className?: string;
}

export function SearchBar({
  keyword,
  mode,
  status,
  isLoading,
  onKeywordChange,
  onModeChange,
  onStatusChange,
  onSearch,
  className,
}: SearchBarProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      onSearch();
    }
  };

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {/* Search input */}
      <div className="relative flex-1 min-w-[200px]">
        <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#81A1C1] pointer-events-none" />
        <Input
          placeholder="搜索谱面名称、艺术家、Mapper..."
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
          onKeyDown={handleKeyDown}
          className="pl-10"
        />
      </div>

      {/* Mode filter */}
      <Select
        value={String(mode)}
        onValueChange={(val) => onModeChange(Number(val))}
      >
        <SelectTrigger className="w-[130px]">
          <SelectValue placeholder="模式" />
        </SelectTrigger>
        <SelectContent>
          {MODE_OPTIONS.map((opt) => (
            <SelectItem key={opt.value} value={String(opt.value)}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Status filter */}
      <Select
        value={String(status)}
        onValueChange={(val) => onStatusChange(Number(val))}
      >
        <SelectTrigger className="w-[130px]">
          <SelectValue placeholder="状态" />
        </SelectTrigger>
        <SelectContent>
          {STATUS_OPTIONS.map((opt) => (
            <SelectItem key={opt.value} value={String(opt.value)}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Search button */}
      <Button variant="accent" size="lg" onClick={onSearch} disabled={isLoading}>
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <SearchIcon className="h-4 w-4" />
        )}
        搜索
      </Button>
    </div>
  );
}
