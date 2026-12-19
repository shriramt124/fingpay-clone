import { describe, expect, it } from "vitest";
import { CONTENT_TYPES, isContentKey, parseContent } from "./types";
import { reorder } from "./order";

describe("parseContent", () => {
  it("accepts a valid testimonial and drops unknown keys", () => {
    const result = parseContent("testimonials", {
      name: "  Asha Rao ",
      role: "CEO, Example Ltd",
      quote: "Great platform.",
      avatar: "",
      hacker: "<script>",
    });
    expect(result).toEqual({
      ok: true,
      data: { name: "Asha Rao", role: "CEO, Example Ltd", quote: "Great platform.", avatar: "" },
    });
  });

  it("reports each missing required field", () => {
    const result = parseContent("testimonials", { name: "", role: "", quote: "" });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(Object.keys(result.errors).sort()).toEqual(["name", "quote", "role"]);
      expect(result.errors.name).toMatch(/name/i);
    }
  });

  it("rejects a link that is not http(s)", () => {
    const result = parseContent("leaders", {
      name: "A",
      line: "x",
      role: "y",
      photo: "/a.png",
      linkedin: "javascript:alert(1)",
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.linkedin).toBeTruthy();
  });

  it("accepts site-relative and https images but rejects protocol-relative and http data URLs", () => {
    const base = { title: "Event" };
    expect(parseContent("media", { ...base, image: "/wp-content/uploads/a.jpg" }).ok).toBe(true);
    expect(parseContent("media", { ...base, image: "https://example.com/a.jpg" }).ok).toBe(true);
    expect(parseContent("media", { ...base, image: "//evil.example/a.jpg" }).ok).toBe(false);
    expect(parseContent("media", { ...base, image: "data:image/png;base64,AAAA" }).ok).toBe(false);
  });

  it("rejects a select value that is not an allowed option", () => {
    const result = parseContent("stats", { value: "1", label: "x", icon: "rocket" });
    expect(result.ok).toBe(false);
  });

  it("rejects text longer than the field limit", () => {
    const result = parseContent("media", { title: "x".repeat(300), image: "/a.jpg" });
    expect(result.ok).toBe(false);
  });
});

describe("content type registry", () => {
  it("knows every key and rejects others", () => {
    for (const key of Object.keys(CONTENT_TYPES)) expect(isContentKey(key)).toBe(true);
    expect(isContentKey("admins")).toBe(false);
    expect(isContentKey("__proto__")).toBe(false);
  });
});

describe("reorder", () => {
  const ids = ["a", "b", "c"];
  it("moves an item up and down", () => {
    expect(reorder(ids, "b", "up")).toEqual(["b", "a", "c"]);
    expect(reorder(ids, "b", "down")).toEqual(["a", "c", "b"]);
  });
  it("leaves the list unchanged at either end or for an unknown id", () => {
    expect(reorder(ids, "a", "up")).toEqual(ids);
    expect(reorder(ids, "c", "down")).toEqual(ids);
    expect(reorder(ids, "zzz", "up")).toEqual(ids);
  });
});
