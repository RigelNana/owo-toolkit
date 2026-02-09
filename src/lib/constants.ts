// ── Game Mode Bitmask Values (for API requests) ──
export const MODE_ALL = 0xffffffff;
export const MODE_STD = 1;
export const MODE_TAIKO = 2;
export const MODE_CTB = 4;
export const MODE_MANIA = 8;

export const MODE_OPTIONS = [
  { value: MODE_ALL, label: "全部模式" },
  { value: MODE_STD, label: "osu!std" },
  { value: MODE_TAIKO, label: "osu!taiko" },
  { value: MODE_CTB, label: "osu!catch" },
  { value: MODE_MANIA, label: "osu!mania" },
] as const;

// ── Beatmap Status Bitmask Values (for API requests) ──
export const STATUS_ALL = 0xffffffff;
export const STATUS_RANKED = 1; // Ranked & Approved
export const STATUS_QUALIFIED = 2;
export const STATUS_LOVED = 4;
export const STATUS_PENDING = 8; // Pending & WIP
export const STATUS_GRAVEYARD = 16;

export const STATUS_OPTIONS = [
  { value: STATUS_ALL, label: "全部状态" },
  { value: STATUS_RANKED, label: "Ranked" },
  { value: STATUS_QUALIFIED, label: "Qualified" },
  { value: STATUS_LOVED, label: "Loved" },
  { value: STATUS_PENDING, label: "Pending" },
  { value: STATUS_GRAVEYARD, label: "Graveyard" },
] as const;

// ── Approved status code mapping (from API response) ──
export const APPROVED_LABELS: Record<number, string> = {
  [-2]: "Graveyard",
  [-1]: "WIP",
  0: "Pending",
  1: "Ranked",
  2: "Approved",
  3: "Qualified",
  4: "Loved",
};

export const APPROVED_COLORS: Record<number, string> = {
  [-2]: "bg-zinc-500/60",
  [-1]: "bg-yellow-500/60",
  0: "bg-orange-500/60",
  1: "bg-blue-500/60",
  2: "bg-green-500/60",
  3: "bg-cyan-500/60",
  4: "bg-pink-500/60",
};

// ── Game Mode Labels (from API response mode field) ──
export const MODE_LABELS: Record<number, string> = {
  0: "osu!",
  1: "taiko",
  2: "catch",
  3: "mania",
};

// ── API Defaults ──
export const DEFAULT_PAGE_SIZE = 20;
export const DEFAULT_CONCURRENCY = 3;
export const MAX_RETRY_COUNT = 3;

// ── Sayobot Asset URLs ──
export const SAYOBOT_COVER_URL = "https://a.sayobot.cn/beatmaps";
export const SAYOBOT_DOWNLOAD_URL =
  "https://dl.sayobot.cn/beatmaps/download/novideo";
export const SAYOBOT_PREVIEW_URL = "https://a.sayobot.cn/preview";

/** Get beatmap cover image URL */
export function getCoverUrl(sid: number): string {
  return `${SAYOBOT_COVER_URL}/${sid}/covers/cover.jpg`;
}

/** Get beatmap thumbnail URL */
export function getThumbnailUrl(sid: number): string {
  return `${SAYOBOT_COVER_URL}/${sid}/covers/cover.jpg`;
}
