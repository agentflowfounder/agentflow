import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Link2 } from "lucide-react";
import { toast } from "sonner";
import { getHighlights } from "@/lib/api";
import { SpecImage } from "@/components/site/SpecImage";
import { MemoryDialog } from "@/components/highlights/MemoryDialog";

const CHIPS = [
  { value: "", label: "All", tag: null },
  { value: "tributes", label: "Tributes", tag: "Tribute" },
  { value: "specials", label: "Specials", tag: "Special" },
  { value: "slideshows", label: "Slideshows", tag: "Slideshow" },
  { value: "ufo-files", label: "UFO Files", tag: "UFO Files" },
  { value: "memories", label: "Memories", tag: "Memories" },
] as const;

const TITLE = "Highlights & tributes - The Jerry Pippin Show";
const DESC = "Tributes, specials and favorite moments from the Jerry Pippin Show, hand-picked by Jane Swartley.";

export const Route = createFileRoute("/highlights")({
  validateSearch: (search: Record<string, unknown>): { tag?: string } => {
    const t = search["tag"];
    return typeof t === "string" && t ? { tag: t } : {};
  },
  loader: async () => ({ highlights: await getHighlights() }),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HighlightsPage,
});

const btn = "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 font-semibold";

function HighlightsPage() {
  const { highlights } = Route.useLoaderData();
  const { tag } = Route.useSearch();
  const navigate = Route.useNavigate();
  const active = CHIPS.find((c) => c.value === (tag ?? "")) ?? CHIPS[0];
  const shown = active.tag ? highlights.filter((h) => h.tag === active.tag) : highlights;

  const share = async (slug: string) => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/shows/${slug}`);
      toast.success("Link copied");
    } catch {
      toast.error("Couldn't copy the link");
    }
  };

  return (
    <>
      <section className="bg-navy text-navy-foreground">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h1>Highlights &amp; tributes</h1>
          <p className="mt-4 max-w-2xl text-xl">
            Hand-picked by Jane Swartley. Each one opens its own page with a player, notes and a share link.
          </p>
        </div>
      </section>

      <section aria-labelledby="featured-tribute" className="mx-auto max-w-6xl px-4 pt-12">
        <div className="grid overflow-hidden rounded-xl border border-border bg-card md:grid-cols-2">
          <SpecImage id="IMG-HIGH-00" priority className="rounded-none border-0" />
          <div className="flex flex-col justify-center p-6 md:p-10">
            <h2 id="featured-tribute">Jerry Pippin, 1939-2015</h2>
            <p className="mt-4 text-lg">Jerry Pippin passed away March 02, 2015. He would have been 76 on November 25, 2015.</p>
            <Link to="/about" className={`${btn} mt-6 self-start bg-navy text-navy-foreground hover:brightness-110`}>Read Jerry's story</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="all-highlights" className="mx-auto max-w-6xl px-4 py-12">
        <h2 id="all-highlights" className="sr-only">All highlights</h2>
        <div role="group" aria-label="Filter highlights" className="flex flex-wrap gap-2">
          {CHIPS.map((c) => {
            const selected = c.value === active.value;
            return (
              <button
                key={c.value || "all"}
                type="button"
                aria-pressed={selected}
                onClick={() => void navigate({ to: ".", replace: true, search: c.value ? { tag: c.value } : {} })}
                className={`min-h-11 rounded-full border-2 px-5 font-semibold ${selected ? "border-navy bg-navy text-navy-foreground" : "border-border bg-card text-foreground hover:border-navy"}`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((h) => (
            <li key={h.id} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
              <div className="aspect-video overflow-hidden border-b border-border">
                <SpecImage id={h.imageId} className="rounded-none border-0" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-sm font-bold uppercase tracking-wide text-link">{h.tag}</p>
                <h3 className="mt-1 text-2xl">{h.title}</h3>
                <p className="mt-2">{h.body}</p>
                <p className="mt-2 text-sm text-muted-foreground">{h.meta}</p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                  <Link to="/shows/$slug" params={{ slug: h.showSlug }} className="inline-flex min-h-11 items-center gap-2 font-semibold text-link underline underline-offset-4">
                    {h.cta}<span className="sr-only">: {h.title}</span> <ArrowRight className="size-5" aria-hidden />
                  </Link>
                  <button type="button" onClick={() => void share(h.showSlug)} aria-label={`Copy link to ${h.title}`} className="inline-flex size-11 items-center justify-center rounded-md border border-border hover:bg-tint">
                    <Link2 className="size-5" aria-hidden />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-border bg-tint">
        <div className="mx-auto max-w-4xl px-4 py-14">
          <h2 className="text-3xl">From the archive</h2>
          <blockquote className="mt-4 text-xl">
            November 25, 1939 is Jerry's birthdate. In November of 1999 he had just begun his internet adventures, and on the eve of that birthday he wrote about his plans for the future.
            <footer className="mt-2 text-base text-muted-foreground">- Jane Swartley</footer>
          </blockquote>
          <Link to="/about" hash="1999" className={`${btn} mt-6 bg-navy text-navy-foreground hover:brightness-110`}>Read the 1999 article</Link>
        </div>
      </section>

      <section id="memories" aria-labelledby="share-memory" className="mx-auto max-w-4xl px-4 py-14">
        <h2 id="share-memory">Share a memory of Jerry</h2>
        <p className="mt-3 text-lg">Did Jerry's shows keep you company, or did you know him in Muskogee? Jane would love to hear your story.</p>
        <div className="mt-6"><MemoryDialog /></div>
        <div className="mt-8 rounded-xl border-2 border-dashed border-muted-foreground/50 p-8 text-center text-muted-foreground">
          Memories shared by listeners will appear here once approved.
        </div>
      </section>
    </>
  );
}
