import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Mail, MapPin, ExternalLink } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { SpecImage } from "@/components/site/SpecImage";
import { contactShowsQuery, normalizeContactTopic } from "@/lib/contact";

const title = "Contact - The Jerry Pippin Show";
const description = "Contact Jane Swartley at the Jerry Pippin Show about broken links, audio, memories or advertising. Find our email and mailing address.";
export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { topic?: string } => typeof search["topic"] === "string" ? { topic: search["topic"] } : {},
  loader: ({ context }) => context.queryClient.ensureQueryData(contactShowsQuery),
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { property: "og:url", content: "/contact" }, { name: "twitter:card", content: "summary" }], links: [{ rel: "canonical", href: "/contact" }] }),
  errorComponent: () => <div className="mx-auto max-w-3xl px-4 py-12"><h1>Contact couldn't load</h1><p className="mt-4">Please refresh to try again, or email <a className="text-link underline" href="mailto:jerry@jerrypippin.com">jerry@jerrypippin.com</a>.</p></div>,
  notFoundComponent: () => <div className="px-4 py-12"><h1>Page not found</h1><Link to="/contact" className="text-link underline">Contact Jane</Link></div>,
  component: ContactPage,
});
function ContactPage() {
  const { topic } = Route.useSearch();
  const { data: shows } = useSuspenseQuery(contactShowsQuery);
  return <>
    <section className="relative overflow-hidden bg-navy text-navy-foreground"><div className="pointer-events-none absolute inset-0" aria-hidden inert><SpecImage id="IMG-CONT-01" priority className="h-full rounded-none border-0 opacity-20" /><div className="absolute inset-0 bg-navy/80" /></div><div className="relative mx-auto max-w-6xl px-4 py-14"><h1>Contact</h1><p className="mt-4 max-w-3xl text-xl">Found a broken link or want to say hello? Jane answers every message.</p></div></section>
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <section className="min-w-0" aria-labelledby="write-heading"><h2 id="write-heading" className="mb-6 text-3xl">Write to Jane</h2><ContactForm key={topic ?? ""} initialTopic={normalizeContactTopic(topic)} shows={shows} /><aside className="mt-8 border-t border-border pt-6"><h2 className="text-2xl">Before you write</h2><ul className="mt-4 list-disc space-y-3 pl-6"><li>A show will not play? Tell us the show title and your device.</li><li>Want to share a memory of Jerry? Use the <Link to="/highlights" hash="memories" className="font-semibold text-link underline underline-offset-4">Highlights page</Link>.</li></ul></aside></section>
      <aside aria-label="Contact information" className="min-w-0 space-y-5"><SpecImage id="IMG-CONT-02" className="rounded-xl" /><div className="rounded-xl border border-border bg-card p-6"><Mail aria-hidden className="mb-3 size-6 text-link" /><h2 className="text-2xl">Email</h2><a href="mailto:jerry@jerrypippin.com" className="mt-2 inline-flex min-h-11 max-w-full items-center break-all font-semibold text-link underline underline-offset-4">jerry@jerrypippin.com</a><p className="mt-2 text-muted-foreground">Jane Swartley answers this email, keeps the site running and fixes broken links right away.</p></div><div className="rounded-xl border border-border bg-card p-6"><MapPin aria-hidden className="mb-3 size-6 text-link" /><h2 className="text-2xl">Write to us</h2><address className="mt-3 not-italic">Jerry Pippin Productions<br />P.O. Box 333<br />Muskogee, OK 74402</address></div><div className="rounded-xl border border-border bg-card p-6"><ExternalLink aria-hidden className="mb-3 size-6 text-link" /><h2 className="text-2xl">Follow</h2><a href="https://x.com/jerrypippin" target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center font-semibold text-link underline underline-offset-4">@jerrypippin on X (Twitter)<span className="sr-only"> (opens in a new tab)</span></a></div></aside>
    </div>
  </>;
}
