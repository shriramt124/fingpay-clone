import { describe, expect, it } from "vitest";
import { slugify, uniqueSlug } from "./slug";

describe("slugify", () => {
  it("makes a clean web address from a title", () => {
    expect(slugify("Hello, World!")).toBe("hello-world");
    expect(slugify("  RBI’s new rules: what changes?  ")).toBe("rbi-s-new-rules-what-changes");
  });

  it("strips accents", () => {
    expect(slugify("Café déjà vu")).toBe("cafe-deja-vu");
  });

  it("falls back to 'post' for an empty, symbol-only or non-Latin title", () => {
    expect(slugify("")).toBe("post");
    expect(slugify("!!! ???")).toBe("post");
    expect(slugify("डिजिटल भुगतान")).toBe("post");
  });

  it("keeps long titles to a sensible length without a trailing dash", () => {
    const slug = slugify("word ".repeat(60));
    expect(slug.length).toBeLessThanOrEqual(80);
    expect(slug.endsWith("-")).toBe(false);
  });
});

describe("uniqueSlug", () => {
  it("returns the plain slug when it is free", async () => {
    expect(await uniqueSlug("My post", async () => false)).toBe("my-post");
  });

  it("adds -2, -3 on collision", async () => {
    const taken = new Set(["my-post", "my-post-2"]);
    expect(await uniqueSlug("My post", async (s) => taken.has(s))).toBe("my-post-3");
  });

  it("still returns a valid unique slug for an empty title that collides", async () => {
    const taken = new Set(["post"]);
    expect(await uniqueSlug("", async (s) => taken.has(s))).toBe("post-2");
  });
});
