import { describe, expect, it } from "vitest";
import { readLikes, toggleLike, validId, validSlug } from "@/server/likes.server";

// Minimal in-memory stand-in for D1 so the SQL path is exercised too.
function fakeDb() {
  const rows = new Set<string>();
  return {
    prepare(sql: string) {
      let args: unknown[] = [];
      const q = {
        bind(...a: unknown[]) { args = a; return q; },
        async first() {
          if (sql.startsWith("SELECT COUNT")) return { n: [...rows].filter((r) => r.startsWith(args[0] + "|")).length };
          return rows.has(args[0] + "|" + args[1]) ? { x: 1 } : null;
        },
        async run() {
          const k = args[0] + "|" + args[1];
          if (sql.startsWith("INSERT")) rows.add(k); else rows.delete(k);
          return {};
        },
      };
      return q;
    },
  } as never;
}

describe("likes", () => {
  it("validates ids and slugs", () => {
    expect(validId("abcd1234-ef")).toBe(true);
    expect(validId("short")).toBe(false);
    expect(validId("bad id!!!!")).toBe(false);
    expect(validSlug("sunday-school")).toBe(true);
    expect(validSlug("../etc")).toBe(false);
  });
  it("toggles a like on and off per visitor (D1 path)", async () => {
    const db = fakeDb();
    expect(await toggleLike("show-a", "visitor-0001", db)).toEqual({ count: 1, liked: true });
    expect(await toggleLike("show-a", "visitor-0002", db)).toEqual({ count: 2, liked: true });
    expect(await toggleLike("show-a", "visitor-0001", db)).toEqual({ count: 1, liked: false });
    expect(await readLikes("show-a", "visitor-0002", db)).toEqual({ count: 1, liked: true });
    expect(await readLikes("show-b", "visitor-0002", db)).toEqual({ count: 0, liked: false });
  });
  it("works without a database (preview mode)", async () => {
    expect(await toggleLike("show-m", "visitor-0001", null)).toEqual({ count: 1, liked: true });
    expect(await toggleLike("show-m", "visitor-0001", null)).toEqual({ count: 0, liked: false });
  });
  it("rejects bad input", async () => {
    await expect(toggleLike("../x", "visitor-0001", null)).rejects.toThrow();
    await expect(toggleLike("show-a", "x", null)).rejects.toThrow();
  });
});
