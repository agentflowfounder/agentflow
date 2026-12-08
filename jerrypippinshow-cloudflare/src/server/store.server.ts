// Server-only data access. Reads Cloudflare D1 when the DB binding exists (deployed Worker,
// or `npm run dev` with the local D1 emulator); otherwise falls back to src/data/mock.ts so
// unit tests and bare previews still work. Never import this from client code.
import {
  collections as mockCollections,
  columns as mockColumns,
  featuredShowSlug as mockFeatured,
  highlights as mockHighlights,
  shows as mockShows,
  type Collection,
  type Column,
  type Highlight,
  type Show,
} from "@/data/mock";

export interface Snapshot {
  collections: Collection[];
  shows: Show[]; // transcripts are omitted from D1 rows; see readTranscript
  highlights: Highlight[];
  columns: Column[];
  featuredShowSlug: string;
  transcriptSlugs: string[]; // shows that have a transcript stored
}

async function getDb(): Promise<D1Database | null> {
  try {
    const { env } = await import("cloudflare:workers");
    return (env as unknown as { DB?: D1Database }).DB ?? null;
  } catch {
    return null; // not running inside Workers (tests, plain Node)
  }
}

const mockSnapshot = (): Snapshot => ({
  collections: mockCollections,
  shows: mockShows,
  highlights: mockHighlights,
  columns: mockColumns,
  featuredShowSlug: mockFeatured,
  transcriptSlugs: mockShows.filter((s) => s.transcript).map((s) => s.slug),
});

type Row = Record<string, string | number | null>;
const str = (v: unknown): string => String(v ?? "");
const strOrNull = (v: unknown): string | null => (v === null || v === undefined ? null : String(v));
const numOrNull = (v: unknown): number | null => (v === null || v === undefined ? null : Number(v));

export async function readSnapshot(): Promise<Snapshot> {
  const db = await getDb();
  if (!db) return mockSnapshot();

  const [c, s, h, col] = await db.batch<Row>([
    db.prepare("SELECT slug, name, blurb, image_id FROM collections ORDER BY sort_order"),
    db.prepare(
      `SELECT id, slug, title, collection, air_date, host, guest, network, format, duration_sec,
              audio_url, description, image_id, featured,
              (transcript IS NOT NULL AND transcript <> '') AS has_transcript
         FROM shows`,
    ),
    db.prepare("SELECT id, slug, tag, title, body, meta, cta, image_id, show_slug FROM highlights ORDER BY sort_order"),
    db.prepare("SELECT id, slug, title, published_at, excerpt, body, read_minutes, image_id FROM columns"),
  ]);

  const shows: Show[] = (s?.results ?? []).map((r) => ({
    id: str(r["id"]),
    slug: str(r["slug"]),
    title: str(r["title"]),
    collection: str(r["collection"]),
    airDate: strOrNull(r["air_date"]),
    host: strOrNull(r["host"]),
    guest: strOrNull(r["guest"]),
    network: strOrNull(r["network"]),
    format: strOrNull(r["format"]),
    durationSec: numOrNull(r["duration_sec"]),
    audioUrl: str(r["audio_url"]),
    description: str(r["description"]),
    imageId: str(r["image_id"]),
  }));

  return {
    collections: (c?.results ?? []).map((r) => ({
      slug: str(r["slug"]),
      name: str(r["name"]),
      blurb: str(r["blurb"]),
      imageId: str(r["image_id"]),
    })),
    shows,
    highlights: (h?.results ?? []).map((r) => ({
      id: str(r["id"]),
      slug: str(r["slug"]),
      tag: str(r["tag"]),
      title: str(r["title"]),
      body: str(r["body"]),
      meta: str(r["meta"]),
      cta: str(r["cta"]),
      imageId: str(r["image_id"]),
      showSlug: str(r["show_slug"]),
    })),
    columns: (col?.results ?? []).map((r) => ({
      id: str(r["id"]),
      slug: str(r["slug"]),
      title: str(r["title"]),
      publishedAt: str(r["published_at"]),
      excerpt: str(r["excerpt"]),
      body: parseParagraphs(r["body"]),
      readMinutes: Number(r["read_minutes"] ?? 1),
      imageId: str(r["image_id"]),
    })),
    featuredShowSlug: str((s?.results ?? []).find((r) => Number(r["featured"]) === 1)?.["slug"] ?? ""),
    transcriptSlugs: (s?.results ?? []).filter((r) => Number(r["has_transcript"]) === 1).map((r) => str(r["slug"])),
  };
}

function parseParagraphs(value: unknown): string[] {
  try {
    const parsed: unknown = JSON.parse(str(value));
    return Array.isArray(parsed) ? parsed.map(String) : [str(value)];
  } catch {
    return [str(value)];
  }
}

export async function readTranscript(slug: string): Promise<string | null> {
  const db = await getDb();
  if (!db) return mockShows.find((s) => s.slug === slug)?.transcript ?? null;
  const row = await db.prepare("SELECT transcript FROM shows WHERE slug = ?").bind(slug).first<{ transcript: string | null }>();
  return row?.transcript ?? null;
}
