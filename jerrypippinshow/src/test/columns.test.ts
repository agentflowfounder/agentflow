import { describe, expect, it } from "vitest";
import { getColumn, getColumns } from "@/lib/api";
import { clampReadingStep, readingFontSize } from "@/components/columns/ReadingPreferences";

describe("Pippin Place", () => {
  it("provides six clearly marked placeholder columns", async () => {
    const columns = await getColumns({ sort: "oldest" });
    expect(columns).toHaveLength(6);
    expect(columns[0]?.publishedAt.slice(0, 4)).toBe("1999");
    expect(columns.at(-1)?.publishedAt.slice(0, 4)).toBe("2014");
    for (const column of columns) {
      expect(column.title).toMatch(/^\[Column title [1-6]\]$/);
      expect(column.excerpt).toBe("[Excerpt from the original column]");
      expect(column.body.every((paragraph) => paragraph === "[Paste the column text here]")).toBe(true);
    }
  });
  it("searches title and body case-insensitively", async () => {
    expect((await getColumns({ q: " TITLE 3 " }))[0]?.slug).toBe("column-3");
    expect(await getColumns({ q: "PASTE THE COLUMN" })).toHaveLength(6);
    expect(await getColumns({ q: "no-match" })).toEqual([]);
  });
  it("filters by year and combines search with year", async () => {
    expect((await getColumns({ year: "2005" }))[0]?.slug).toBe("column-3");
    expect(await getColumns({ q: "title 3", year: "2014" })).toEqual([]);
  });
  it("sorts both ways and handles missing columns", async () => {
    expect((await getColumns())[0]?.slug).toBe("column-6");
    expect((await getColumns({ sort: "oldest" }))[0]?.slug).toBe("column-1");
    expect((await getColumn("column-4"))?.title).toBe("[Column title 4]");
    expect(await getColumn("missing")).toBeNull();
  });
  it("limits reading size to three steps starting at 20 pixels", () => {
    expect([0, 1, 2].map(readingFontSize)).toEqual([20, 22, 24]);
    expect(clampReadingStep(-1)).toBe(0);
    expect(clampReadingStep(3)).toBe(2);
  });
});
