import type { Media } from "@/data/types";

export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** URL for a photo: local files are prefixed with the base path, Commons files are resized by Wikimedia. */
export function imageUrl(m: Media, width = 1280): string {
  if (m.local) return `${BASE}${m.local}`;
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(m.file!)}?width=${width}`;
}

export function mediaPage(m: Media): string | undefined {
  return m.file ? `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(m.file)}` : undefined;
}
