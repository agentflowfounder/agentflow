import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { SpecImage } from "@/components/site/SpecImage";
import { columnsQuery } from "@/lib/column-queries";
import { type ColumnFilter } from "@/lib/api";
import { formatAirDate } from "@/lib/show-format";

const title = "Pippin Place - The Jerry Pippin Show";
const description = "Opinions are a dime a dozen - but with Jerry's opinion column, they are free. Browse Pippin Place; original column texts are pending.";
export const Route = createFileRoute("/pippin-place/")({
  validateSearch: (search: Record<string, unknown>): ColumnFilter => ({
    ...(typeof search["q"] === "string" ? { q: search["q"] } : {}),
    ...(typeof search["year"] === "string" || typeof search["year"] === "number" ? { year: String(search["year"]) } : {}),
    ...(search["sort"] === "oldest" ? { sort: "oldest" as const } : {}),
  }),
  loaderDeps: ({ search }) => search,
  loader: async ({ context, deps }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(columnsQuery(deps)),
      context.queryClient.ensureQueryData(columnsQuery()),
    ]);
  },
  head: () => ({
    meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { property: "og:url", content: "/pippin-place" }, { name: "twitter:card", content: "summary" }],
    links: [{ rel: "canonical", href: "/pippin-place" }],
  }),
  errorComponent: () => <div className="mx-auto max-w-3xl px-4 py-12"><h1>Columns couldn't load</h1><p>Please refresh to try again.</p></div>,
  notFoundComponent: () => <div className="px-4 py-12"><h1>Page not found</h1><Link to="/pippin-place">Browse Pippin Place</Link></div>,
  component: PippinPlacePage,
});
const field = "mt-1 min-h-12 w-full rounded-md border border-input bg-card px-3 text-foreground";
function PippinPlacePage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data: columns } = useSuspenseQuery(columnsQuery(search));
  const { data: all } = useSuspenseQuery(columnsQuery());
  const years = [...new Set(all.map((column) => column.publishedAt.slice(0, 4)))].sort().reverse();
  const update = (key: "q" | "year" | "sort", value: string) => void navigate({ to: ".", replace: true, search: (prev) => ({ ...prev, [key]: value || undefined }) });
  return <>
    <section className="relative overflow-hidden bg-navy text-navy-foreground">
      <div className="pointer-events-none absolute inset-0" aria-hidden inert><SpecImage id="IMG-PIP-01" priority className="h-full rounded-none border-0 opacity-20" /><div className="absolute inset-0 bg-navy/80" /></div>
      <div className="relative mx-auto max-w-[760px] px-4 py-14">
        <p className="text-sm font-bold uppercase tracking-wide text-gold">Pippin Place</p>
        <h1 className="mt-3">Opinions are a dime a dozen</h1>
        <p className="mt-4 text-xl">but with Jerry's opinion column, they are free.</p>
      </div>
    </section>
    <div className="mx-auto max-w-[760px] px-4 py-8">
      <form role="search" aria-label="Filter columns" onSubmit={(e) => e.preventDefault()} className="grid gap-4 border-b border-border pb-6 sm:grid-cols-[minmax(0,2fr)_1fr_1fr]">
        <label className="font-semibold">Search<input type="search" placeholder="Search title and text" className={field} value={search.q ?? ""} onChange={(e) => update("q", e.target.value)} /></label>
        <label className="font-semibold">Year<select className={field} value={search.year ?? ""} onChange={(e) => update("year", e.target.value)}><option value="">All years</option>{years.map((year) => <option key={year}>{year}</option>)}</select></label>
        <label className="font-semibold">Sort<select className={field} value={search.sort ?? "newest"} onChange={(e) => update("sort", e.target.value)}><option value="newest">Newest</option><option value="oldest">Oldest</option></select></label>
      </form>
      <p className="mt-6 rounded-lg border border-border bg-tint p-4 text-muted-foreground">Placeholder archive: original column texts have not been supplied. Dates and reading times below are sample values, not verified facts.</p>
      <p aria-live="polite" className="mt-6 text-sm font-semibold">{columns.length} {columns.length === 1 ? "column" : "columns"}</p>
      {columns.length ? <ol className="mt-2">{columns.map((column, index) => <li key={column.id} className={`py-7 ${index % 2 === 1 ? "border-y border-border" : ""}`}>
        <h2 className="text-3xl"><Link to="/pippin-place/$slug" params={{ slug: column.slug }} className="text-link underline-offset-4 hover:underline">{column.title}</Link></h2>
        <p className="mt-2 text-muted-foreground"><time dateTime={column.publishedAt}>{formatAirDate(column.publishedAt)}</time> · {column.readMinutes} min read <span className="text-sm">(sample)</span></p>
        <p className="mt-3 line-clamp-2">{column.excerpt}</p>
        <Link to="/pippin-place/$slug" params={{ slug: column.slug }} aria-label={`Read column ${column.title}`} className="mt-3 inline-flex min-h-11 items-center font-semibold text-link underline underline-offset-4">Read column</Link>
      </li>)}</ol> : <section className="py-10"><h2 className="text-3xl">No columns match those filters</h2><p className="mt-3">Try another word or browse all columns.</p><Link to="/pippin-place" search={{}} className="mt-4 inline-flex min-h-11 items-center font-semibold text-link underline">Clear filters</Link></section>}
      <aside className="my-8 rounded-xl border border-border bg-tint p-6"><p className="text-xl">Want to hear Jerry instead of read him? Browse the shows.</p><Link to="/shows" className="mt-4 inline-flex min-h-11 items-center rounded-md bg-gold px-5 font-semibold text-gold-foreground">Browse the shows</Link></aside>
    </div>
  </>;
}
