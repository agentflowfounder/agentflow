import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getRelatedShows, getShow } from "@/lib/api";
import { SpecImage } from "@/components/site/SpecImage";
import { ShowPlayerPanel } from "@/components/shows/ShowPlayerPanel";
import { Transcript } from "@/components/shows/Transcript";
import { LikeButton } from "@/components/shows/LikeButton";
import { ReportDialog } from "@/components/shows/ReportDialog";
import { collectionName, formatAirDate, formatDuration, isoDuration, orTbd } from "@/lib/show-format";

export const Route = createFileRoute("/shows/$slug")({
  loader: async ({ params }) => {
    const show = await getShow(params.slug);
    if (!show) throw notFound();
    return { show, related: await getRelatedShows(show) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Show not found - The Jerry Pippin Show" }, { name: "robots", content: "noindex" }] };
    const { show } = loaderData;
    const title = `${show.title} - The Jerry Pippin Show`;
    const desc = show.description.startsWith("[TBD]") ? `${show.title}, from the ${collectionName(show.collection)} collection of the Jerry Pippin Show archive.` : show.description;
    const ld: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "PodcastEpisode",
      name: show.title,
      description: desc,
      partOfSeries: { "@type": "PodcastSeries", name: "The Jerry Pippin Show" },
      associatedMedia: { "@type": "MediaObject", contentUrl: show.audioUrl },
    };
    if (show.airDate) ld["datePublished"] = show.airDate;
    const dur = isoDuration(show);
    if (dur) ld["timeRequired"] = dur;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(ld) }],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1>Show not found</h1>
      <Link to="/shows" className="mt-4 inline-flex min-h-11 items-center font-semibold text-link underline">Browse the archive</Link>
    </div>
  ),
  errorComponent: () => <div className="mx-auto max-w-6xl px-4 py-12"><h1>This show didn't load</h1></div>,
  component: ShowPage,
});

function ShowPage() {
  const { show, related } = Route.useLoaderData();
  const cName = collectionName(show.collection);
  const isCollection = show.collection !== "highlights";
  const details: [string, string][] = [
    ["Host", orTbd(show.host)],
    ["Guest", orTbd(show.guest)],
    ["Aired", formatAirDate(show.airDate)],
    ["Network", orTbd(show.network)],
    ["Length", formatDuration(show.durationSec)],
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-muted-foreground">
          <li><Link to="/" className="inline-flex min-h-11 items-center text-link underline underline-offset-4">Home</Link></li>
          <li aria-hidden>/</li>
          <li>
            {isCollection ? (
              <Link to="/shows" search={{ collection: show.collection }} className="inline-flex min-h-11 items-center text-link underline underline-offset-4">{cName}</Link>
            ) : (
              <Link to="/highlights" className="inline-flex min-h-11 items-center text-link underline underline-offset-4">{cName}</Link>
            )}
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="min-w-0 truncate text-foreground">{show.title}</li>
        </ol>
      </nav>

      <div className="mt-4 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-8">
          <header>
            <p className="text-sm font-bold uppercase tracking-wide text-link">{cName}</p>
            <h1 className="mt-2 text-4xl md:text-5xl">{show.title}</h1>
            <p className="mt-3 text-lg text-muted-foreground">
              {show.format === "Live broadcast" || show.network ? "Broadcast live on" : "Aired on"} {orTbd(show.network)}, {formatAirDate(show.airDate)} - {formatDuration(show.durationSec)}
            </p>
          </header>
          <ShowPlayerPanel show={show} />
          <LikeButton slug={show.slug} />
          <section aria-labelledby="about-show">
            <h2 id="about-show" className="text-3xl">About this show</h2>
            <p className="mt-3 text-lg">{show.description}</p>
            {show.format && <p className="mt-2 text-muted-foreground">Format: {show.format}</p>}
          </section>
          <Transcript {...(show.transcript ? { text: show.transcript } : {})} />
        </div>

        <aside className="space-y-6" aria-label="Show information">
          <SpecImage id="IMG-SHOW-02" className="rounded-xl" />
          <section className="rounded-xl border border-border bg-card p-5">
            <h2 className="text-2xl">Show details</h2>
            <dl className="mt-3 divide-y divide-border">
              {details.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[90px_minmax(0,1fr)] gap-2 py-2">
                  <dt className="font-semibold">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </section>
          {related.length > 0 && (
            <section className="rounded-xl border border-border bg-card p-5">
              <h2 className="text-2xl">More from {cName}</h2>
              <ul className="mt-3 space-y-2">
                {related.map((r) => (
                  <li key={r.id}>
                    <Link to="/shows/$slug" params={{ slug: r.slug }} className="inline-flex min-h-11 items-center font-semibold text-link underline underline-offset-4">{r.title}</Link>
                    <p className="text-sm text-muted-foreground">{formatAirDate(r.airDate)}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section className="rounded-xl border border-border bg-tint p-5">
            <h2 className="text-2xl">Audio not playing?</h2>
            <p className="mt-2">Let Jane know and she'll fix it.</p>
            <ReportDialog showTitle={show.title} />
          </section>
        </aside>
      </div>
    </div>
  );
}
