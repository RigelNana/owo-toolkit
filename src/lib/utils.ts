import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { APPROVED_LABELS, MODE_LABELS } from "./constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format unix timestamp to locale date string */
export function formatDate(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

/** Format seconds to mm:ss */
export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/** Format download speed (bytes/s) to human readable */
export function formatSpeed(bytesPerSec: number): string {
  if (bytesPerSec < 1024) return `${bytesPerSec.toFixed(0)} B/s`;
  if (bytesPerSec < 1024 * 1024)
    return `${(bytesPerSec / 1024).toFixed(1)} KB/s`;
  return `${(bytesPerSec / (1024 * 1024)).toFixed(1)} MB/s`;
}

/** Format file size (bytes) to human readable */
export function formatSize(bytes: number): string {
  if (bytes <= 0) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

/** Get approved status label from code */
export function getApprovedLabel(code: number): string {
  return APPROVED_LABELS[code] ?? "Unknown";
}

/** Get game mode label from mode index */
export function getModeLabel(mode: number): string {
  return MODE_LABELS[mode] ?? "Unknown";
}

/** Get display title: prefer Unicode title, fallback to ASCII */
export function getDisplayTitle(title: string, titleU: string): string {
  return titleU && titleU.trim() !== "" ? titleU : title;
}

/** Get display artist: prefer Unicode artist, fallback to ASCII */
export function getDisplayArtist(artist: string, artistU: string): string {
  return artistU && artistU.trim() !== "" ? artistU : artist;
}

/** Parse modes bitmask to array of mode indices */
export function parseModeBitmask(modes: number): number[] {
  const result: number[] = [];
  if (modes & 1) result.push(0); // osu!
  if (modes & 2) result.push(1); // taiko
  if (modes & 4) result.push(2); // catch
  if (modes & 8) result.push(3); // mania
  return result;
}
