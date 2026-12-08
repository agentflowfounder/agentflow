import { collections, type Show } from "@/data/mock";

export const TBD = "[TBD]";

export function collectionName(slug: string): string {
  if (slug === "highlights") return "Highlights";
  return collections.find((c) => c.slug === slug)?.name ?? slug;
}

export function collectionImageId(slug: string): string {
  return collections.find((c) => c.slug === slug)?.imageId ?? "IMG-SHOW-02";
}

export function formatAirDate(iso: string | null): string {
  if (!iso) return TBD;
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y ?? 0, (m ?? 1) - 1, d ?? 1)).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export function formatDuration(sec: number | null): string {
  if (sec === null) return TBD;
  const min = Math.round(sec / 60);
  return min >= 60 ? `${Math.floor(min / 60)} hr ${min % 60} min` : `${min} min`;
}

export const orTbd = (v: string | null) => v ?? TBD;

export function isoDuration(show: Show): string | undefined {
  return show.durationSec === null ? undefined : `PT${Math.round(show.durationSec / 60)}M`;
}
