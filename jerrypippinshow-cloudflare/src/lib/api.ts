// The only data access layer for pages. Content comes from Cloudflare D1 through server functions
// (see src/server/store.server.ts); without a D1 binding it falls back to src/data/mock.ts.
import { createServerFn } from "@tanstack/react-start";
import type { Column, Collection, Highlight, Show } from "@/data/mock";

const loadSnapshot = createServerFn({ method: "GET" }).handler(async () => {
  const { readSnapshot } = await import("@/server/store.server");
  return readSnapshot();
});

const loadTranscript = createServerFn({ method: "GET" })
  .inputValidator((slug: string) => slug)
  .handler(async ({ data }) => {
    const { readTranscript } = await import("@/server/store.server");
    return readTranscript(data);
  });

// One small snapshot (a few hundred rows, no transcripts) cached for a minute per isolate/tab.
// Pages filter and sort it in memory, so search, filters and facets cost one D1 round trip.
const SNAPSHOT_TTL_MS = 60_000;
let snapshotCache: { at: number; value: ReturnType<typeof loadSnapshot> } | undefined;
function snapshot() {
  if (!snapshotCache || Date.now() - snapshotCache.at > SNAPSHOT_TTL_MS) {
    const value = loadSnapshot();
    value.catch(() => { snapshotCache = undefined; });
    snapshotCache = { at: Date.now(), value };
  }
  return snapshotCache.value;
}

export type ShowSort = "newest" | "oldest" | "az";

export interface ShowFilter {
  q?: string;
  collection?: string;
  year?: string;
  guest?: string;
  sort?: ShowSort;
}

const time = (s: Show) => (s.airDate ? Date.parse(s.airDate) : null);

export async function getShows(filter: ShowFilter = {}): Promise<Show[]> {
  const q = filter.q?.trim().toLowerCase() ?? "";
  const { shows } = await snapshot();
  const list = shows.filter(
    (s) =>
      (!filter.collection || s.collection === filter.collection) &&
      (!filter.year || s.airDate?.slice(0, 4) === filter.year) &&
      (!filter.guest || s.guest === filter.guest) &&
      (!q || [s.title, s.guest ?? "", s.host ?? "", s.description, s.collection].some((f) => f.toLowerCase().includes(q))),
  );
  const sort = filter.sort ?? "newest";
  return [...list].sort((a, b) => {
    if (sort === "az") return a.title.localeCompare(b.title);
    const ta = time(a);
    const tb = time(b);
    // Undated shows always sort last.
    if (ta === null && tb === null) return a.title.localeCompare(b.title);
    if (ta === null) return 1;
    if (tb === null) return -1;
    return sort === "oldest" ? ta - tb : tb - ta;
  });
}

export async function searchShows(query: string, filter: Omit<ShowFilter, "q"> = {}): Promise<Show[]> {
  return getShows({ ...filter, q: query });
}

export async function getShow(slug: string): Promise<Show | null> {
  const snap = await snapshot();
  const show = snap.shows.find((s) => s.slug === slug);
  if (!show) return null;
  if (show.transcript !== undefined || !snap.transcriptSlugs.includes(slug)) return show;
  const transcript = await loadTranscript({ data: slug });
  return transcript ? { ...show, transcript } : show;
}

export async function getFeaturedShow(): Promise<Show | null> {
  const { featuredShowSlug } = await snapshot();
  return getShow(featuredShowSlug);
}

export async function getRelatedShows(show: Show, limit = 3): Promise<Show[]> {
  return (await getShows({ collection: show.collection })).filter((s) => s.id !== show.id).slice(0, limit);
}

export async function getCollections(): Promise<Collection[]> {
  return (await snapshot()).collections;
}

export async function getShowFacets(): Promise<{ years: string[]; guests: string[] }> {
  const { shows } = await snapshot();
  const years = [...new Set(shows.flatMap((s) => (s.airDate ? [s.airDate.slice(0, 4)] : [])))].sort().reverse();
  const guests = [...new Set(shows.flatMap((s) => (s.guest ? [s.guest] : [])))].sort();
  return { years, guests };
}

export async function getHighlights(limit?: number): Promise<Highlight[]> {
  const { highlights } = await snapshot();
  return limit ? highlights.slice(0, limit) : highlights;
}

export type { Column } from "@/data/mock";
export interface ColumnFilter {
  q?: string;
  year?: string;
  sort?: "newest" | "oldest";
}

export async function getColumns(filter: ColumnFilter = {}): Promise<Column[]> {
  const q = filter.q?.trim().toLowerCase() ?? "";
  const { columns } = await snapshot();
  return columns.filter((column) =>
    (!filter.year || column.publishedAt.slice(0, 4) === filter.year) &&
    (!q || [column.title, column.excerpt, ...column.body].some((text) => text.toLowerCase().includes(q))),
  ).sort((a, b) => filter.sort === "oldest"
    ? a.publishedAt.localeCompare(b.publishedAt)
    : b.publishedAt.localeCompare(a.publishedAt));
}

export async function getColumn(slug: string): Promise<Column | null> {
  return (await snapshot()).columns.find((column) => column.slug === slug) ?? null;
}
