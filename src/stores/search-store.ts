import { create } from "zustand";
import type {
  BeatmapSetSummary,
  PaginationState,
} from "@/lib/types";
import { searchBeatmaps } from "@/hooks/use-tauri";
import { DEFAULT_PAGE_SIZE } from "@/lib/constants";

interface SearchState {
  // Search params
  keyword: string;
  mode: number;
  status: number;
  pageSize: number;

  // Results
  results: BeatmapSetSummary[];
  pagination: PaginationState;
  isLoading: boolean;
  hasSearched: boolean;
  error: string | null;

  // Actions
  setKeyword: (keyword: string) => void;
  setMode: (mode: number) => void;
  setStatus: (status: number) => void;
  setPageSize: (size: number) => void;
  search: () => Promise<void>;
  goToPage: (page: number) => Promise<void>;
  reset: () => void;
}

const initialPagination: PaginationState = {
  currentPage: 1,
  offset: 0,
  endid: 0,
  totalResults: 0,
  hasMore: false,
};

export const useSearchStore = create<SearchState>((set, get) => ({
  keyword: "",
  mode: 0,
  status: 0,
  pageSize: DEFAULT_PAGE_SIZE,
  results: [],
  pagination: initialPagination,
  isLoading: false,
  hasSearched: false,
  error: null,

  setKeyword: (keyword) => set({ keyword }),
  setMode: (mode) => set({ mode }),
  setStatus: (status) => set({ status }),
  setPageSize: (size) => set({ pageSize: size }),

  search: async () => {
    const { keyword, mode, status, pageSize } = get();
    set({ isLoading: true, error: null, results: [], hasSearched: true });

    try {
      const response = await searchBeatmaps(keyword, mode, status, 0, pageSize);

      if (response.status === -1) {
        // No results found
        set({ results: [], pagination: initialPagination, isLoading: false });
        return;
      }
      if (response.status !== 0) {
        set({ error: `API 返回错误状态: ${response.status}`, isLoading: false });
        return;
      }

      const hasMore = (response.data?.length ?? 0) >= pageSize;
      set({
        results: response.data ?? [],
        pagination: {
          currentPage: 1,
          offset: response.data?.length ?? 0,
          endid: response.endid,
          totalResults: response.results,
          hasMore,
        },
        isLoading: false,
      });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : String(err),
        isLoading: false,
      });
    }
  },

  goToPage: async (page: number) => {
    const { keyword, mode, status, pageSize, pagination, isLoading } = get();
    if (isLoading) return;

    const offset = (page - 1) * pageSize;
    // Keep totalResults so pagination component stays visible during loading
    set({
      isLoading: true,
      error: null,
      pagination: { ...pagination, currentPage: page },
    });

    try {
      const response = await searchBeatmaps(keyword, mode, status, offset, pageSize);

      if (response.status === -1) {
        set({ results: [], pagination: initialPagination, isLoading: false });
        return;
      }
      if (response.status !== 0) {
        set({ error: `API 返回错误状态: ${response.status}`, isLoading: false, pagination: initialPagination });
        return;
      }

      const hasMore = (response.data?.length ?? 0) >= pageSize;
      // Keep the original totalResults from the first search —
      // subsequent pages may return a different/smaller `results` count from the API
      const prevTotal = get().pagination.totalResults;
      set({
        results: response.data ?? [],
        pagination: {
          currentPage: page,
          offset: offset + (response.data?.length ?? 0),
          endid: response.endid,
          totalResults: prevTotal > 0 ? prevTotal : response.results,
          hasMore,
        },
        isLoading: false,
      });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : String(err),
        isLoading: false,
      });
    }
  },

  reset: () =>
    set({
      keyword: "",
      mode: 0,
      status: 0,
      pageSize: DEFAULT_PAGE_SIZE,
      results: [],
      pagination: initialPagination,
      isLoading: false,
      hasSearched: false,
      error: null,
    }),
}));
