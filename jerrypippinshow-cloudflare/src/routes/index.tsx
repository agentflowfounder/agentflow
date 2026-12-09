import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Download, Search } from "lucide-react";
import { getCollections, getFeaturedShow, getHighlights } from "@/lib/api";
import { SpecImage } from "@/components/site/SpecImage";
import { PlayButton, ProgressBar } from "@/components/site/audio";

const TITLE = "The Jerry Pippin Show - Internet radio archive, Muskogee, Oklahoma";
const DESC = "Stream sixteen years of Jerry Pippin's internet radio interviews, tributes and UFO conversations, recorded in Muskogee, Oklahoma. Free, any time.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: async () => {
    const [featured, collections, highlights] = await Promise.all([getFeaturedShow(), getCollections(), getHighlights(3)]);
    return { featured, collections, highlights };
  },
  component: Index,
});

const popular = [
  { label: "UFO Files", collection: "ufo-files" },
  { label: "Memories", collection: "memories" },
  { label: "Elvis", collection: "elvis" },
  { label: "Ancient Mysteries", collection: "ancient-mysteries" },
];

const btn = "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 font-semibold";

function Index() {
  const { featured, collections, highlights } = Route.useLoaderData();
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  return (
    <>
      <section aria-label="In memoriam" className="border-b border-border bg-tint">
        <p className="mx-auto max-w-6xl px-4 py-4">
          Jerry passed away March 02, 2015. Roberta Scott and I will keep this website open and alive so you can still access the old shows. Thanks, everyone. Jane Swartley
        </p>
      </section>

      <section aria-label="Welcome" className="relative isolate overflow-hidden bg-background">
        <div aria-hidden className="absolute inset-0 -z-20 bg-cover bg-center" style={{ backgroundImage: "url(/site/IMG-HERO-00.webp)" }} />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-background/80 via-background/85 to-background" />
        <div className="mx-auto max-w-6xl px-4 pb-40 pt-20 md:pt-28">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl">His voice is still on the air.</h1>
            <p className="mt-6 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-gold">A memorial radio archive, 1939 to 2015</p>
            <p className="mt-4 max-w-2xl text-xl text-foreground">
              Listen to Jerry Pippin's shows, read his story, and share a memory with the family who keeps his message alive.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {featured && (
                <Link to="/shows/$slug" params={{ slug: featured.slug }} className={`${btn} min-h-12 rounded-full bg-gold px-7 text-gold-foreground hover:brightness-95`}>Press play</Link>
              )}
              <Link to="/shows" className={`${btn} min-h-12 rounded-full border border-foreground/40 px-7 hover:bg-foreground/10`}>Browse every show</Link>
            </div>
            <form
              role="search"
              className="mt-10 flex max-w-xl flex-col gap-2 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                void navigate({ to: "/shows", search: { q: q.trim() } });
              }}
            >
              <label htmlFor="home-search" className="sr-only">Search shows</label>
              <input
                id="home-search"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search shows, guests or topics - e.g. Cronkite, Elvis"
                className="min-h-12 flex-1 rounded-full border border-input bg-card/80 px-5 text-base text-foreground placeholder:text-muted-foreground"
              />
              <button type="submit" className={`${btn} min-h-12 rounded-full border border-foreground/40 px-6 hover:bg-foreground/10`}>
                <Search className="size-5" aria-hidden /> Search
              </button>
            </form>
            <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-muted-foreground">
              <span>Popular:</span>
              {popular.map((p) => (
                <Link key={p.collection} to="/shows" search={{ collection: p.collection }} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-gold">
                  {p.label}
                </Link>
              ))}
            </p>
          </div>
        </div>
      </section>

      {featured && (
        <section aria-labelledby="featured-title" className="mx-auto -mt-24 max-w-6xl px-4">
          <div className="grid gap-6 rounded-xl border border-border bg-card p-5 md:grid-cols-[200px_minmax(0,1fr)] md:p-7">
            <SpecImage id="IMG-HOME-02" className="rounded-lg" />
            <div className="min-w-0">
              <p className="font-semibold text-link">Featured from the archive - UFO Files</p>
              <div className="mt-2 flex items-start gap-4">
                <PlayButton show={featured} />
                <h2 id="featured-title" className="text-2xl md:text-3xl">{featured.title}</h2>
              </div>
              <div className="mt-4"><ProgressBar label="Featured show position" /></div>
              <p className="mt-2 text-muted-foreground">Originally broadcast live on Inception Radio Network, October 6, 2014</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link to="/shows/$slug" params={{ slug: featured.slug }} className={`${btn} border border-border hover:bg-tint`}>Show notes</Link>
                <a href={featured.audioUrl} download className={`${btn} bg-navy text-navy-foreground hover:brightness-110`}>
                  <Download className="size-5" aria-hidden /> Download MP3
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="browse-title" className="mx-auto max-w-6xl px-4 py-16">
        <h2 id="browse-title">Browse the shows</h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((c) => (
            <li key={c.slug}>
              <Link to="/shows" search={{ collection: c.slug }} className="block h-full overflow-hidden rounded-xl border border-border bg-card hover:border-link">
                <SpecImage id={c.imageId} className="rounded-none border-0 border-b-2" />
                <div className="p-5">
                  <h3 className="text-2xl">{c.name}</h3>
                  <p className="mt-1 text-muted-foreground">{c.blurb}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="hl-title" className="mx-auto max-w-6xl px-4 pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="hl-title">Highlights &amp; tributes</h2>
          <Link to="/highlights" className="inline-flex min-h-11 items-center font-semibold text-link underline underline-offset-4">See all</Link>
        </div>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {highlights.map((h) => (
            <li key={h.id} className="overflow-hidden rounded-xl border border-border bg-card">
              <SpecImage id={h.imageId} className="rounded-none border-0 border-b-2" />
              <div className="p-5">
                <p className="text-sm font-semibold uppercase text-link">{h.tag}</p>
                <h3 className="mt-1 text-2xl">{h.title}</h3>
                <p className="mt-2">{h.body}</p>
                <p className="mt-2 text-sm text-muted-foreground">{h.meta}</p>
                <Link to="/shows/$slug" params={{ slug: h.showSlug }} className="mt-3 inline-flex min-h-11 items-center font-semibold text-link underline underline-offset-4">{h.cta} →<span className="sr-only">: {h.title}</span></Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="story-title" className="border-y border-border bg-tint">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <img src="/site/IMG-HOME-01.webp" alt="Jerry Pippin" width={800} height={1000} loading="lazy" className="h-auto w-full max-w-sm rounded-2xl border border-border object-cover" />
          <div>
            <p className="font-sans text-sm font-semibold uppercase tracking-[0.16em] text-gold">His story, 1939 to 2015</p>
            <h2 id="story-title" className="mt-3">A Muskogee broadcaster who took his voice online.</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Jerry started at KBIX as a junior high student, played comedy clubs across the country, and in 1999 began one of the early on-demand internet radio archives. Jane Swartley and Roberta Scott keep it open so listeners can still hear his shows.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/about" className={`${btn} rounded-full bg-gold text-gold-foreground hover:brightness-95`}>Read Jerry's full bio</Link>
              <Link to="/pippin-place" className={`${btn} rounded-full border border-foreground/40 hover:bg-foreground/10`}>Visit Pippin Place</Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="memory-title" className="mx-auto max-w-6xl px-4 py-20 text-center">
        <p className="font-sans text-sm font-semibold uppercase tracking-[0.16em] text-gold">Share a memory</p>
        <h2 id="memory-title" className="mx-auto mt-3 max-w-3xl">Everyone who heard him has a story.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">Leave a few stars, write a note or add a photo. The family reads every memory first, and nothing appears until they approve it.</p>
        <Link to="/highlights" hash="memories" className={`${btn} mt-8 min-h-12 rounded-full bg-gold px-7 text-gold-foreground hover:brightness-95`}>Share a memory</Link>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="mx-auto grid max-w-6xl gap-6 px-4 py-14 md:grid-cols-3">
        <div>
          <h2 id="contact-title" className="text-2xl">Found a broken link? Jane fixes them right away.</h2>
          <a href="mailto:jerry@jerrypippin.com" className="mt-2 inline-flex min-h-11 items-center font-semibold text-link underline underline-offset-4">jerry@jerrypippin.com</a>
        </div>
        <address className="not-italic">
          <p className="font-semibold">Mailing address</p>
          <p>Jerry Pippin Productions, P.O. Box 333, Muskogee, OK 74402</p>
        </address>
        <div>
          <a href="https://x.com/jerrypippin" className="inline-flex min-h-11 items-center font-semibold text-link underline underline-offset-4">@jerrypippin on X (Twitter)</a>
        </div>
      </section>
    </>
  );
}
