import { describe, expect, it } from "vitest";
import { getCollections, getRelatedShows, getShow, getShows, searchShows } from "@/lib/api";

describe("api", () => {
  it("has 6 highlights, each linked to a real show", async () => {
    const { getHighlights } = await import("@/lib/api");
    for (const h of await getHighlights()) expect(await getShow(h.showSlug)).not.toBeNull();
    expect(await getHighlights()).toHaveLength(6);
  });
  it("has the 10 collections and 8 shows", async () => {
    expect(await getCollections()).toHaveLength(10);
    expect(await getShows()).toHaveLength(8);
  });
  it("filters by collection, year and guest", async () => {
    expect(await getShows({ collection: "memories" })).toHaveLength(2);
    expect(await getShows({ year: "2014" })).toHaveLength(2);
    expect(await getShows({ guest: "Larry Dicken" })).toHaveLength(1);
  });
  it("searches case-insensitively", async () => {
    expect((await searchShows("cronkite"))[0]?.slug).toBe("jerry-remembers-walter-cronkite");
    expect(await searchShows("nomatchxyz")).toHaveLength(0);
  });
  it("sorts newest first with undated shows last, and A-Z", async () => {
    const newest = await getShows({ sort: "newest" });
    expect(newest[0]?.slug).toBe("jerry-remembers-walter-cronkite");
    expect(newest.at(-1)?.airDate).toBeNull();
    expect((await getShows({ sort: "oldest" }))[0]?.slug).toBe("why-jerry-does-ufo-shows");
    expect((await getShows({ sort: "az" }))[0]?.title).toBe("A Jerry Pippin Fourth of July");
  });
  it("related shows exclude the current one", async () => {
    const show = await getShow("why-jerry-does-ufo-shows");
    const related = await getRelatedShows(show!);
    expect(related.map((s) => s.slug)).toEqual(["larry-dicken-ufo-researcher-illnesses"]);
  });
});
