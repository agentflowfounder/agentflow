// Server-only like storage. Uses D1 when the DB binding exists; otherwise an in-memory Map
// (previews, tests). A like is one row per (show, visitor); liking again removes it.
export interface LikeState { count: number; liked: boolean }

type Db = Pick<D1Database, "prepare">;
const memory = new Map<string, Set<string>>();

export const validId = (v: unknown): v is string => typeof v === "string" && /^[A-Za-z0-9-]{8,64}$/.test(v);
export const validSlug = (v: unknown): v is string => typeof v === "string" && /^[a-z0-9][a-z0-9-]{0,199}$/.test(v);

async function getDb(): Promise<Db | null> {
  try {
    const { env } = await import("cloudflare:workers");
    return (env as unknown as { DB?: Db }).DB ?? null;
  } catch {
    return null;
  }
}

export async function readLikes(slug: string, visitor: string | null, dbOverride?: Db | null): Promise<LikeState> {
  if (!validSlug(slug)) return { count: 0, liked: false };
  const db = dbOverride === undefined ? await getDb() : dbOverride;
  if (!db) {
    const set = memory.get(slug) ?? new Set<string>();
    return { count: set.size, liked: !!visitor && set.has(visitor) };
  }
  const c = await db.prepare("SELECT COUNT(*) AS n FROM show_likes WHERE show_slug = ?").bind(slug).first<{ n: number }>();
  let liked = false;
  if (visitor && validId(visitor)) {
    liked = !!(await db.prepare("SELECT 1 AS x FROM show_likes WHERE show_slug = ? AND visitor_id = ?").bind(slug, visitor).first());
  }
  return { count: Number(c?.n ?? 0), liked };
}

export async function toggleLike(slug: string, visitor: string, dbOverride?: Db | null): Promise<LikeState> {
  if (!validSlug(slug) || !validId(visitor)) throw new Error("Invalid like request");
  const db = dbOverride === undefined ? await getDb() : dbOverride;
  if (!db) {
    const set = memory.get(slug) ?? new Set<string>();
    if (set.has(visitor)) set.delete(visitor); else set.add(visitor);
    memory.set(slug, set);
    return { count: set.size, liked: set.has(visitor) };
  }
  const existing = await db.prepare("SELECT 1 AS x FROM show_likes WHERE show_slug = ? AND visitor_id = ?").bind(slug, visitor).first();
  if (existing) await db.prepare("DELETE FROM show_likes WHERE show_slug = ? AND visitor_id = ?").bind(slug, visitor).run();
  else await db.prepare("INSERT OR IGNORE INTO show_likes (show_slug, visitor_id) VALUES (?, ?)").bind(slug, visitor).run();
  return readLikes(slug, visitor, db);
}
