// The only data access layer. Reads mock data now; swap bodies for fetch("/api/...") calls to the Worker later.
import { columns, type Column, collections, featuredShowSlug, highlights, shows, type Collection, type Highlight, type Show } from "@/data/mock";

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
  return shows.find((s) => s.slug === slug) ?? null;
}

export async function getFeaturedShow(): Promise<Show | null> {
  return getShow(featuredShowSlug);
}

export async function getRelatedShows(show: Show, limit = 3): Promise<Show[]> {
  return (await getShows({ collection: show.collection })).filter((s) => s.id !== show.id).slice(0, limit);
}

export async function getCollections(): Promise<Collection[]> {
  return collections;
}

export async function getShowFacets(): Promise<{ years: string[]; guests: string[] }> {
  const years = [...new Set(shows.flatMap((s) => (s.airDate ? [s.airDate.slice(0, 4)] : [])))].sort().reverse();
  const guests = [...new Set(shows.flatMap((s) => (s.guest ? [s.guest] : [])))].sort();
  return { years, guests };
}

export async function getHighlights(limit?: number): Promise<Highlight[]> {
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
  return columns.filter((column) =>
    (!filter.year || column.publishedAt.slice(0, 4) === filter.year) &&
    (!q || [column.title, column.excerpt, ...column.body].some((text) => text.toLowerCase().includes(q))),
  ).sort((a, b) => filter.sort === "oldest"
    ? a.publishedAt.localeCompare(b.publishedAt)
    : b.publishedAt.localeCompare(a.publishedAt));
}

export async function getColumn(slug: string): Promise<Column | null> {
  return columns.find((column) => column.slug === slug) ?? null;
}
