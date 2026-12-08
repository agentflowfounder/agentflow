# The Jerry Pippin Show - Cloudflare version

A memorial archive site for Jerry Pippin (1939-2015). React + TanStack Start, server-rendered on a
Cloudflare Worker, with content in **D1** (SQLite) and audio/images in **R2**.
Designed in Lovable, then moved to Cloudflare. This copy has no Lovable or Supabase code.

| Piece | Cloudflare resource | Name |
| --- | --- | --- |
| Website + API | Worker (with static assets) | `jerrypippin-site` |
| Shows, collections, highlights, columns | D1 database | `jerrypippin-db` |
| Audio and images | R2 bucket | `jerrypippin-media` |

Does not use any PaintersMax resources.

## Run it on your computer

Needs Node.js 22 or newer.

```bash
npm ci                      # use "ci", not "install" (uses the lockfile)
npm run db:migrate:local    # creates the tables in a local test database
npm run db:seed:local       # loads the sample shows
npm run dev                 # http://localhost:5173
npm test                    # 21 tests
```

With no database connected, the site shows the same sample content from `src/data/mock.ts`.

## Add the pictures

```bash
npm run images:fetch        # downloads the 26 fal.ai test images into images-src/
npm run images:optimize     # resizes them to WebP in public/site/ and swaps out the placeholders
```

Jerry's portraits use his real photos, not AI images. The originals are small, so they look soft.
Replace `images-src/portraits/jerry-portrait.png` and `jerry-with-sign.png` with larger originals
and run `npm run images:portraits`.

## Put it online

The database `jerrypippin-db` and the bucket `jerrypippin-media` already exist in the Cloudflare
account, and the database ID is in `wrangler.jsonc`. Log in to the **same** Cloudflare account, then:

```bash
npx wrangler login
npm run db:migrate:remote     # creates the tables (answer y)
npm run db:seed:remote        # loads the sample shows
npm run deploy                # builds and publishes; prints the https://...workers.dev link
```

Upload an MP3 so it plays through the site:

```bash
npx wrangler r2 object put jerrypippin-media/audio/my-show.mp3 --file ./my-show.mp3 --remote
```

Then set that show's `audio_url` to `/media/audio/my-show.mp3`. The `/media/*` route supports
seeking.

## Sample mode (hidden from search engines)

While this is a sample for the owner, `public/robots.txt` disallows all crawlers and `src/routes/__root.tsx`
has a `noindex` robots tag. Remove both when the owner approves launch.

## Where things are

- `src/lib/api.ts` - the one place pages get data (server functions, 60-second cache)
- `src/server/store.server.ts` - reads D1, falls back to mock data
- `src/routes/media.$.tsx` - streams audio and images from R2
- `db/migrations/` and `db/seed.sql` - the database tables and sample data
- `wrangler.jsonc` - Cloudflare bindings

## Not built yet

- The contact form is preview-only. Next step is a Worker route that saves to the `reports` table
  and emails through Resend.
- Audio transcripts (Workers AI Whisper) and plain-words search (Workers AI + Vectorize).
- The real shows: only a sample MP3 is included. Real audio goes in R2.
