import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/advertise")({
  head: () => ({
    meta: [
      { title: "Advertise with Us - The Jerry Pippin Show" },
      { name: "description", content: "Ask Jane about advertising with the Jerry Pippin Show. Original advertising information and options are pending." },
      { property: "og:title", content: "Advertise with Us - The Jerry Pippin Show" },
      { property: "og:description", content: "Ask Jane about advertising with the Jerry Pippin Show. Original advertising information and options are pending." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/advertise" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/advertise" }],
  }),
  component: () => (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1>Advertise with Us</h1>
      <p className="mt-6">[TBD - paste the original Advertise with Us text]</p>
      <section className="mt-8 rounded-xl border border-border bg-card p-6">
        <h2 className="text-2xl">Advertising options</h2>
        <ul className="mt-4 list-disc space-y-3 pl-6"><li>Option 1: [TBD]</li><li>Option 2: [TBD]</li><li>Option 3: [TBD]</li></ul>
      </section>
      <Link to="/contact" search={{ topic: "advertise" }} className="mt-8 inline-flex min-h-11 items-center rounded-md bg-gold px-6 font-semibold text-gold-foreground hover:brightness-95">Ask about advertising</Link>
    </div>
  ),
});
