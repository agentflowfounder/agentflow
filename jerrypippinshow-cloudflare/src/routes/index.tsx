import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Download, Play, Search } from "lucide-react";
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

const stats = [
  { value: "1939-2015", label: "A life on the air" },
  { value: "1999", label: "Online since" },
  { value: "10", label: "Collections" },
  { value: "Free", label: "To stream, any time" },
];

function Index() {
  const { featured, collections, highlights } = Route.useLoaderData();
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  return (
    <>
      <section data-hero data-noreveal aria-label="Welcome" className="grain relative isolate flex min-h-[88vh] items-center overflow-hidden bg-background">
        <div aria-hidden className="hero-bg absolute inset-0 -z-20 bg-cover bg-center" style={{ backgroundImage: "url(/site/IMG-HERO-00.webp)" }} />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/70 to-background/10" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-background to-transparent" />
        <div className="mx-auto w-full max-w-6xl px-5 py-24">
          <p className="rise rise-1 glass inline-flex items-center gap-3 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/90">
            <span className="eq" aria-hidden><i /><i /><i /><i /></span> A memorial radio archive, 1939 to 2015
          </p>
          <h1 className="display rise rise-2 mt-7 max-w-4xl">His voice is still on the air.</h1>
          <p className="rise rise-3 mt-6 max-w-xl text-lg leading-relaxed text-foreground/85">
            Listen to Jerry Pippin's shows, read his story, and share a memory with the family who keeps his message alive.
          </p>
          <div className="rise rise-4 mt-9 flex flex-wrap gap-3">
            {featured && (
              <Link to="/shows/$slug" params={{ slug: featured.slug }} className="btn-pill btn-solid">
                <Play className="size-4 fill-current" aria-hidden /> Press play
              </Link>
            )}
            <Link to="/shows" className="btn-pill btn-ghost">Browse every show</Link>
          </div>
          <form
            role="search"
            className="rise rise-5 glass mt-10 flex max-w-xl items-center gap-2 rounded-full p-1.5 pl-5"
            onSubmit={(e) => {
              e.preventDefault();
              void navigate({ to: "/shows", search: { q: q.trim() } });
            }}
          >
            <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden />
            <label htmlFor="home-search" className="sr-only">Search shows</label>
            <input
              id="home-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search shows, guests or topics"
              className="min-h-11 min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
            />
            <button type="submit" className="btn-pill btn-solid !min-h-11 shrink-0 !px-5">Search</button>
          </form>
          <p className="rise rise-5 mt-4 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-muted-foreground">
            <span>Popular</span>
            {popular.map((p) => (
              <Link key={p.collection} to="/shows" search={{ collection: p.collection }} className="rounded-full border border-border px-3 py-1 text-foreground/85 transition-colors hover:border-gold hover:text-gold">
                {p.label}
              </Link>
            ))}
          </p>
        </div>
      </section>

      <section aria-label="Archive at a glance" className="border-y border-border bg-tint">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-y-6 px-5 py-8 md:grid-cols-4">
          {stats.map((s) => (
            <li key={s.label} className="px-2 md:border-l md:border-border md:pl-6 first:md:border-l-0 first:md:pl-0">
              <p className="font-heading text-3xl font-semibold tracking-tight">{s.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {featured && (
        <section aria-labelledby="featured-title" className="mx-auto max-w-6xl px-5 pt-20">
          <p className="eyebrow">Featured from the archive</p>
          <div className="glass mt-4 grid gap-6 rounded-3xl p-5 md:grid-cols-[220px_minmax(0,1fr)] md:p-7">
            <SpecImage id="IMG-HOME-02" className="rounded-2xl" />
            <div className="min-w-0">
              <p className="text-sm text-muted-foreground">UFO Files · Inception Radio Network · October 6, 2014</p>
              <div className="mt-3 flex items-start gap-4">
                <PlayButton show={featured} />
                <h2 id="featured-title" className="text-2xl md:text-3xl">{featured.title}</h2>
              </div>
              <div className="mt-5"><ProgressBar label="Featured show position" /></div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to="/shows/$slug" params={{ slug: featured.slug }} className="btn-pill btn-ghost !min-h-10">Show notes</Link>
                <a href={featured.audioUrl} download className="btn-pill btn-ghost !min-h-10">
                  <Download className="size-4" aria-hidden /> Download MP3
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="browse-title" className="mx-auto max-w-6xl px-5 py-24">
        <p className="eyebrow">Collections</p>
        <h2 id="browse-title" className="mt-3 max-w-2xl">Ten ways into the archive.</h2>
        <ul className="mt-10 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-5">
          {collections.map((c) => (
            <li key={c.slug}>
              <Link to="/shows" search={{ collection: c.slug }} className="tile group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-border">
                <SpecImage id={c.imageId} className="absolute inset-0 !h-full !w-full rounded-none border-0" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="text-lg leading-tight text-white">{c.name}</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-white/75">{c.blurb}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="hl-title" className="mx-auto max-w-6xl px-5 pb-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Highlights and tributes</p>
            <h2 id="hl-title" className="mt-3">Start with the ones people remember.</h2>
          </div>
          <Link to="/highlights" className="btn-pill btn-ghost !min-h-10">See all <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {highlights.map((h, i) => (
            <li key={h.id} className={i === 0 ? "md:col-span-2 md:row-span-1" : ""}>
              <Link to="/shows/$slug" params={{ slug: h.showSlug }} className="tile group relative block h-full min-h-[320px] overflow-hidden rounded-2xl border border-border">
                <SpecImage id={h.imageId} className="absolute inset-0 !h-full !w-full rounded-none border-0" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/5" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="eyebrow">{h.tag}</p>
                  <h3 className="mt-2 text-2xl text-white">{h.title}</h3>
                  <p className="mt-2 line-clamp-2 max-w-xl text-sm text-white/75">{h.body}</p>
                  <p className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-gold">{h.cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="story-title" className="border-y border-border bg-tint">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <img src="/site/IMG-HOME-01.webp" alt="Jerry Pippin" width={800} height={1000} loading="lazy" className="h-auto w-full max-w-sm rounded-3xl border border-border object-cover shadow-2xl" />
          <div>
            <p className="eyebrow">His story, 1939 to 2015</p>
            <h2 id="story-title" className="mt-3">A Muskogee broadcaster who took his voice online.</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Jerry started at KBIX as a junior high student, played comedy clubs across the country, and in 1999 began one of the early on-demand internet radio archives. Jane Swartley and Roberta Scott keep it open so listeners can still hear his shows.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/about" className="btn-pill btn-solid">Read Jerry's full story</Link>
              <Link to="/pippin-place" className="btn-pill btn-ghost">Visit Pippin Place</Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="memory-title" className="relative isolate overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(700px_320px_at_50%_0%,oklch(0.72_0.17_48/0.18),transparent_70%)]" />
        <div className="mx-auto max-w-4xl px-5 py-28 text-center">
          <p className="eyebrow">Share a memory</p>
          <h2 id="memory-title" className="display mt-4 !text-5xl md:!text-7xl">Everyone who heard him has a story.</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">Leave a few stars, write a note or add a photo. The family reads every memory first, and nothing appears until they approve it.</p>
          <Link to="/highlights" hash="memories" className="btn-pill btn-solid mt-9">Share a memory</Link>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="border-t border-border bg-tint">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-3">
          <div>
            <h2 id="contact-title" className="text-2xl">Found a broken link? Jane fixes them right away.</h2>
            <a href="mailto:jerry@jerrypippin.com" className="mt-3 inline-flex min-h-10 items-center font-semibold text-gold underline underline-offset-4">jerry@jerrypippin.com</a>
          </div>
          <address className="text-sm not-italic text-muted-foreground">
            <p className="font-semibold text-foreground">Mailing address</p>
            <p className="mt-1">Jerry Pippin Productions, P.O. Box 333, Muskogee, OK 74402</p>
          </address>
          <div>
            <a href="https://x.com/jerrypippin" className="inline-flex min-h-10 items-center font-semibold text-gold underline underline-offset-4">@jerrypippin on X</a>
          </div>
        </div>
      </section>
    </>
  );
}
