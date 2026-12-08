# The Jerry Pippin Show — homepage and foundation

Build the homepage exactly as your brief describes, plus the shared building blocks the other pages will reuse. Static site only: no Lovable Cloud, no sign-in.

## What you'll see
- Header with radio-tower icon, title and subline, nav (Shows, Highlights, About Jerry, Pippin Place, gold Contact button), collapsing to a menu button on phones.
- Homepage sections in order: memorial banner, navy hero with search and "Popular" links, featured show card overlapping the hero, "Browse the shows" grid of 10 collections, three highlight cards, about teaser, contact row, navy footer.
- Featured show plays real audio, and a mini-player bar at the bottom keeps playing while moving between pages.
- Every image shows a dashed placeholder box with its id, size, format, generation size, model, full prompt and a "Copy prompt" button, until a real image is mapped.
- Simple stub pages for Shows, a single show, Highlights and About.
- Large readable text, high contrast, 44px+ tap targets, visible focus rings, single column on phones.

## Technical details
- The project runs on TanStack Start with file-based routing rather than react-router; same URLs: `/`, `/shows` (reads `q` and `collection` from the URL), `/shows/$slug`, `/highlights`, `/about`. Header, mini-player and footer live in the root layout.
- `src/data/mock.ts`: typed `Show`, `Collection`, `Highlight` matching the future SQLite shape; 10 collections, the featured UFO Files show, 3 highlights. Highlight text kept minimal and marked as sample content, since the brief gives none — no invented statistics or testimonials.
- `src/lib/api.ts`: async `getShows`, `getShow`, `getCollections`, `getHighlights`, `searchShows` reading mock data now, swappable for `/api/...` calls later.
- `src/data/images.ts`: id → URL map (empty to start). `ImagePlaceholder` component honours `VITE_SHOW_PLACEHOLDERS` (default true) and renders a lazy `<img>` with width/height and object-cover when mapped. Placeholder specs for IMG-HOME-01..12 stored verbatim from the brief; IMG-HIGH-01..03 use placeholder entries with those ids.
- Audio: a React context holding one `<audio>` element in the root layout; featured card and mini-player share it (play/pause, progress, times). Audio URL is a placeholder until real MP3 links are supplied.
- Design tokens in `src/styles.css` (oklch versions of the given hex colours), Archivo 700/800 + Inter loaded via head links, 18px/1.6 body, h1 clamp(40px,5.5vw,64px), h2 40px, 8–12px radii, flat 1px-border cards, no gradients.
- SEO: given title, description and Open Graph tags on `/`; header/nav/main/footer landmarks; one h1.
- AGENTS.md rules for the data layer and placeholder component; memory saved for the audience, palette and no-Cloud constraint.

## Open items
- Real MP3 links, Jerry's portrait (IMG-HOME-01), and Pippin Place / Advertise / Policies destinations — placeholders until supplied.
