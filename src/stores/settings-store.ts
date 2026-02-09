import { create } from "zustand";
import type { UserSettings } from "@/lib/types";
import { loadSettings, saveSettings, selectDirectory } from "@/hooks/use-tauri";
import { DEFAULT_CONCURRENCY } from "@/lib/constants";

interface SettingsState {
  settings: UserSettings;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;

  // Actions
  load: () => Promise<void>;
  save: () => Promise<void>;
  setDownloadDir: (dir: string) => void;
  setConcurrency: (n: number) => void;
  setDefaultMode: (mode: number) => void;
  setDefaultStatus: (status: number) => void;
  pickDirectory: () => Promise<void>;
}

const defaultSettings: UserSettings = {
  downloadDir: "",
  concurrency: DEFAULT_CONCURRENCY,
  defaultMode: 0xffffffff,
  defaultStatus: 0xffffffff,
};

export const useSettingsStore = create<SettingsState>((set, get) => ({
  settings: { ...defaultSettings },
  isLoading: false,
  isSaving: false,
  error: null,

  load: async () => {
    set({ isLoading: true, error: null });
    try {
      const s = await loadSettings();
      set({
        settings: {
          downloadDir: s.downloadDir ?? "",
          concurrency: s.concurrency ?? DEFAULT_CONCURRENCY,
          defaultMode: s.defaultMode ?? 0xffffffff,
          defaultStatus: s.defaultStatus ?? 0xffffffff,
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

  save: async () => {
    const { settings } = get();
    set({ isSaving: true, error: null });
    try {
      await saveSettings(settings);
      set({ isSaving: false });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : String(err),
        isSaving: false,
      });
    }
  },

  setDownloadDir: (dir) =>
    set((s) => ({ settings: { ...s.settings, downloadDir: dir } })),

  setConcurrency: (n) =>
    set((s) => ({ settings: { ...s.settings, concurrency: n } })),

  setDefaultMode: (mode) =>
    set((s) => ({ settings: { ...s.settings, defaultMode: mode } })),

  setDefaultStatus: (status) =>
    set((s) => ({ settings: { ...s.settings, defaultStatus: status } })),

  pickDirectory: async () => {
    try {
      const dir = await selectDirectory();
      set((s) => ({ settings: { ...s.settings, downloadDir: dir } }));
    } catch {
      // User cancelled directory picker - no action needed
    }
  },
}));
