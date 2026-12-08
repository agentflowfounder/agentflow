import { describe, expect, it } from "vitest";
import { normalizeContactTopic, validateContact } from "@/lib/contact";

const valid = { name: "Listener", email: "listener@example.com", topic: "other", show: "", message: "Hello Jane.", website: "" };
describe("Contact preview validation", () => {
  it("requires a name", () => {
    expect(validateContact({ ...valid, name: "  " }, []).success).toBe(false);
  });
  it("requires a valid email", () => {
    expect(validateContact({ ...valid, email: "not-an-email" }, []).success).toBe(false);
  });
  it("requires one of the specified topics", () => {
    expect(validateContact({ ...valid, topic: "" }, []).success).toBe(false);
    expect(validateContact({ ...valid, topic: "unknown" }, []).success).toBe(false);
  });
  it("requires a message", () => {
    expect(validateContact({ ...valid, message: " " }, []).success).toBe(false);
  });
  it("limits contact field lengths", () => {
    for (const input of [{ name: "x".repeat(101) }, { email: `${"x".repeat(250)}@example.com` }, { message: "x".repeat(3001) }]) {
      expect(validateContact({ ...valid, ...input }, []).success).toBe(false);
    }
  });
  it("rejects a filled honeypot", () => {
    expect(validateContact({ ...valid, website: "spam" }, []).success).toBe(false);
  });
  it("accepts only known show selections for broken links, while allowing no show", () => {
    expect(validateContact({ ...valid, topic: "broken-link", show: "show-1" }, ["show-1"]).success).toBe(true);
    expect(validateContact({ ...valid, topic: "broken-link", show: "unknown" }, ["show-1"]).success).toBe(false);
    expect(validateContact({ ...valid, topic: "broken-link" }, []).success).toBe(true);
  });
  it("preselects advertising and handles unknown topics safely", () => {
    expect(normalizeContactTopic("advertise")).toBe("advertise");
    expect(normalizeContactTopic("unknown")).toBe("");
  });
  it("accepts and trims valid preview input", () => {
    const result = validateContact({ ...valid, name: " Listener " }, []);
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.name).toBe("Listener");
  });
});