import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getCollections, getShowFacets, getShows, type ShowSort } from "@/lib/api";
import { SpecImage } from "@/components/site/SpecImage";
import { ShowCard } from "@/components/shows/ShowCard";
import { Switch } from "@/components/ui/switch";

interface ShowsSearch {
  q?: string;
  collection?: string;
  year?: string;
  guest?: string;
  sort?: ShowSort;
}
type FilterKey = "q" | "collection" | "year" | "guest" | "sort";

const PAGE = 12;
const SORTS: { value: ShowSort; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "az", label: "A-Z" },
];

export const Route = createFileRoute("/shows/")({
  validateSearch: (search: Record<string, unknown>): ShowsSearch => {
    const out: ShowsSearch = {};
    for (const key of ["q", "collection", "year", "guest"] as const) {
      const v = search[key];
      if (typeof v === "string" && v) out[key] = v;
      else if (typeof v === "number") out[key] = String(v);
    }
    const sort = search["sort"];
    if (sort === "oldest" || sort === "az" || sort === "newest") out.sort = sort;
    return out;
  },
  loaderDeps: ({ search }) => search,
  loader: async ({ deps }) => {
    const [results, collections, facets] = await Promise.all([getShows(deps), getCollections(), getShowFacets()]);
    return { results, collections, facets };
  },
  head: () => ({
    meta: [
      { title: "Browse the archive - The Jerry Pippin Show" },
      { name: "description", content: "Search and browse every Jerry Pippin Show episode by collection, year, guest and topic." },
      { property: "og:title", content: "Browse the archive - The Jerry Pippin Show" },
      { property: "og:description", content: "Search and browse every Jerry Pippin Show episode by collection, year, guest and topic." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ShowsPage,
});

const field = "min-h-12 w-full rounded-md border border-input bg-card px-3 text-base text-foreground";

function ShowsPage() {
  const { results, collections, facets } = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [q, setQ] = useState(search.q ?? "");
  const [plain, setPlain] = useState(false);
  const [visible, setVisible] = useState(PAGE);

  useEffect(() => setQ(search.q ?? ""), [search.q]);
  useEffect(() => setVisible(PAGE), [search.q, search.collection, search.year, search.guest, search.sort]);

  const update = (key: FilterKey, value: string) =>
    void navigate({
      to: ".",
      replace: true,
      search: (prev) => {
        const next: Record<string, string> = {};
        for (const [k, v] of Object.entries(prev)) if (typeof v === "string") next[k] = v;
        if (value) next[key] = value;
        else delete next[key];
        return next as ShowsSearch;
      },
    });

  const hasFilters = Boolean(search.q || search.collection || search.year || search.guest);
  const clear = () => {
    setQ("");
    void navigate({ to: ".", search: {} });
  };

  return (
    <>
      <section className="relative overflow-hidden bg-navy text-navy-foreground">
        <div className="absolute inset-0" aria-hidden>
          <SpecImage id="IMG-SHOW-01" priority className="h-full rounded-none border-0 opacity-60" />
          <div className="absolute inset-0 bg-navy/70" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-14">
          <h1>Browse the archive</h1>
          <p className="mt-4 max-w-2xl text-xl">
            Every show Jerry recorded, free to stream. Search by topic or guest, or narrow down by collection and year.
          </p>
        </div>
      </section>

      <div className="sticky top-0 z-30 border-b border-border bg-background">
        <form
          role="search"
          aria-label="Filter shows"
          onSubmit={(e) => {
            e.preventDefault();
            update("q", q.trim());
          }}
          className="mx-auto grid max-w-6xl gap-3 px-4 py-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_repeat(4,minmax(0,1fr))]"
        >
          <div className="sm:col-span-2 lg:col-span-1">
            <label htmlFor="shows-q" className="text-sm font-semibold">Search</label>
            <input
              id="shows-q"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onBlur={() => q.trim() !== (search.q ?? "") && update("q", q.trim())}
              placeholder="Search shows, guests or topics"
              className={field}
            />
          </div>
          <div>
            <label htmlFor="shows-collection" className="text-sm font-semibold">Collection</label>
            <select id="shows-collection" value={search.collection ?? ""} onChange={(e) => update("collection", e.target.value)} className={field}>
              <option value="">All collections</option>
              {collections.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="shows-year" className="text-sm font-semibold">Year</label>
            <select id="shows-year" value={search.year ?? ""} onChange={(e) => update("year", e.target.value)} className={field}>
              <option value="">All years</option>
              {facets.years.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="shows-guest" className="text-sm font-semibold">Guest</label>
            <select id="shows-guest" value={search.guest ?? ""} onChange={(e) => update("guest", e.target.value)} className={field}>
              <option value="">All guests</option>
              {facets.guests.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="shows-sort" className="text-sm font-semibold">Sort</label>
            <select id="shows-sort" value={search.sort ?? "newest"} onChange={(e) => update("sort", e.target.value === "newest" ? "" : e.target.value)} className={field}>
              {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:col-span-2 lg:col-span-5">
            <label htmlFor="plain-words" className="flex min-h-11 items-center gap-3 font-medium">
              <Switch id="plain-words" checked={plain} onCheckedChange={setPlain} />
              Ask in plain words
            </label>
            {plain && <p className="text-sm text-muted-foreground">Plain-words search coming soon.</p>}
            <button type="submit" className="sr-only">Search</button>
          </div>
        </form>
      </div>

      <section aria-labelledby="results-count" className="mx-auto max-w-6xl px-4 py-10">
        <p id="results-count" className="text-lg font-semibold" aria-live="polite">
          {results.length} {results.length === 1 ? "show" : "shows"}
        </p>
        {results.length === 0 ? (
          <div className="mt-6 rounded-xl border border-border bg-tint p-8 text-center">
            <h2 className="text-2xl">No shows match those filters</h2>
            <p className="mt-2">Try a different word, or clear the filters to see the whole archive.</p>
            <button type="button" onClick={clear} className="mt-5 inline-flex min-h-11 items-center rounded-md bg-gold px-5 font-semibold text-gold-foreground hover:brightness-95">
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {results.slice(0, visible).map((s) => <li key={s.id}><ShowCard show={s} /></li>)}
            </ul>
            {visible < results.length && (
              <div className="mt-8 text-center">
                <button type="button" onClick={() => setVisible((v) => v + PAGE)} className="inline-flex min-h-11 items-center rounded-md border border-border bg-card px-6 font-semibold hover:bg-tint">
                  Load more
                </button>
              </div>
            )}
            {hasFilters && (
              <p className="mt-6">
                <Link to="/shows" className="inline-flex min-h-11 items-center font-semibold text-link underline underline-offset-4">Clear filters</Link>
              </p>
            )}
          </>
        )}
      </section>
    </>
  );
}
