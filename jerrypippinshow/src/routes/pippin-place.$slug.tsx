import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { SpecImage } from "@/components/site/SpecImage";
import { readingFontSize, useReadingPreferences } from "@/components/columns/ReadingPreferences";
import { columnQuery } from "@/lib/column-queries";
import { formatAirDate } from "@/lib/show-format";

export const Route = createFileRoute("/pippin-place/$slug")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(columnQuery(params.slug)),
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Column unavailable - Pippin Place" }, { name: "robots", content: "noindex" }] };
    const { column } = loaderData;
    const title = `${column.title} - Pippin Place - The Jerry Pippin Show`;
    const description = `${column.title}: ${column.excerpt}. Placeholder for Jerry Pippin's original opinion column; text and publication date pending.`;
    const url = `/pippin-place/${params.slug}`;
    return {
      meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "article" }, { property: "og:url", content: url }, { name: "twitter:card", content: "summary" }],
      links: [{ rel: "canonical", href: url }],
      // Sample dates must not be presented as verified publication dates to crawlers.
      scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: column.title, description, author: { "@type": "Person", name: "Jerry Pippin" }, mainEntityOfPage: url, isPartOf: { "@type": "CreativeWorkSeries", name: "Pippin Place" } }) }],
    };
  },
  notFoundComponent: () => <div className="mx-auto max-w-[680px] px-4 py-12"><h1>Column not found</h1><Link to="/pippin-place" className="mt-4 inline-flex min-h-11 items-center text-link underline">Browse Pippin Place</Link></div>,
  errorComponent: () => <div className="mx-auto max-w-[680px] px-4 py-12"><h1>This column couldn't load</h1><p>Please refresh to try again.</p></div>,
  component: ColumnPage,
});
const button = "inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-card px-4 font-semibold hover:bg-tint disabled:opacity-40";
function ColumnPage() {
  const { slug } = Route.useParams();
  const { data: { column, previous, next } } = useSuspenseQuery(columnQuery(slug));
  const { step, change } = useReadingPreferences();
  const [copyStatus, setCopyStatus] = useState("");
  return <div className="pippin-article mx-auto max-w-[680px] px-4 py-8">
    <nav aria-label="Breadcrumb" className="print-hidden"><ol className="flex flex-wrap items-center gap-2"><li><Link to="/" className="inline-flex min-h-11 items-center text-link underline">Home</Link></li><li aria-hidden>/</li><li><Link to="/pippin-place" className="inline-flex min-h-11 items-center text-link underline">Pippin Place</Link></li><li aria-hidden>/</li><li aria-current="page">{column.title}</li></ol></nav>
    <div className="print-hidden my-6 flex flex-wrap items-center gap-3" role="group" aria-label="Article tools">
      <span className="font-semibold">Text size</span>
      <button className={button} type="button" aria-label="Decrease text size" disabled={step === 0} onClick={() => change(-1)}>A-</button>
      <button className={button} type="button" aria-label="Increase text size" disabled={step === 2} onClick={() => change(1)}>A+</button>
      <span className="sr-only" aria-live="polite">Text size {readingFontSize(step)} pixels</span>
      <button className={button} type="button" onClick={() => window.print()}>Print</button>
      <button className={button} type="button" onClick={async () => {
        try { await navigator.clipboard.writeText(window.location.href); setCopyStatus("Link copied"); }
        catch { setCopyStatus("Couldn't copy the link. Copy the address from your browser."); }
      }}>Copy link</button>
      <p className="w-full text-sm text-muted-foreground" role="status">{copyStatus}</p>
    </div>
    <article>
      <header><p className="text-sm font-bold uppercase tracking-wide text-link">Pippin Place</p><h1 className="mt-3">{column.title}</h1><p className="mt-4 font-semibold">By Jerry Pippin</p><p className="mt-1 text-muted-foreground"><time dateTime={column.publishedAt}>{formatAirDate(column.publishedAt)}</time> · {column.readMinutes} min read (sample)</p></header>
      <p className="my-6 rounded-lg border border-border bg-tint p-4 text-muted-foreground">Placeholder column: the original text is not available yet. The publication date and reading time are sample values.</p>
      <div className="print-hidden mb-8"><SpecImage id={column.imageId} priority className="rounded-xl" /></div>
      <div className="column-body space-y-6" style={{ fontSize: `${readingFontSize(step)}px`, lineHeight: 1.7 }}>{column.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
    </article>
    <nav aria-label="Adjacent columns" className="print-hidden mt-12 grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
      <div>{previous && <Link to="/pippin-place/$slug" params={{ slug: previous.slug }} className="inline-flex min-h-11 flex-col items-start text-link underline underline-offset-4"><span className="text-sm">Previous column</span><span className="font-semibold">{previous.title}</span></Link>}</div>
      <div>{next && <Link to="/pippin-place/$slug" params={{ slug: next.slug }} className="inline-flex min-h-11 flex-col items-start text-link underline underline-offset-4"><span className="text-sm">Next column</span><span className="font-semibold">{next.title}</span></Link>}</div>
    </nav>
    <aside className="print-hidden mt-8 rounded-xl border border-border bg-tint p-6"><h2 className="text-3xl">Share a memory of Jerry</h2><Link to="/highlights" hash="memories" className="mt-4 inline-flex min-h-11 items-center rounded-md bg-gold px-5 font-semibold text-gold-foreground">Share a memory</Link></aside>
  </div>;
}
