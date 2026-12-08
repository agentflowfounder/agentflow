import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/policies")({
  head: () => ({
    meta: [
      { title: "Policies, Terms and Conditions - The Jerry Pippin Show" },
      { name: "description", content: "Policies, terms and conditions for the Jerry Pippin Show archive. Original policy text is pending." },
      { property: "og:title", content: "Policies, Terms and Conditions - The Jerry Pippin Show" },
      { property: "og:description", content: "Policies, terms and conditions for the Jerry Pippin Show archive. Original policy text is pending." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/policies" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/policies" }],
  }),
  component: () => (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1>Policies, Terms and Conditions</h1>
      <div className="mt-6 rounded-xl border border-border bg-card p-6"><p>[TBD - paste the original text from jerrypippin.com/JPS_PTC.htm]</p></div>
      <p className="mt-8">(c) 1999-2026 Jerry Pippin Productions. All rights reserved, unless otherwise credited.</p>
    </div>
  ),
});
