import { describe, expect, it } from "vitest";
import { parsePost } from "./schema";

describe("parsePost", () => {
  const valid = {
    title: "A good title",
    excerpt: "Short summary",
    coverUrl: "",
    bodyHtml: "<p>Body</p>",
    author: "Fingpay",
    intent: "draft",
  };

  it("accepts a valid draft", () => {
    const result = parsePost(valid);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data.status).toBe("draft");
  });

  it("maps the publish intent to status published", () => {
    const result = parsePost({ ...valid, intent: "publish" });
    expect(result.ok && result.data.status).toBe("published");
  });

  it("requires a title and a body to publish, but only a title for a draft", () => {
    expect(parsePost({ ...valid, title: "  " }).ok).toBe(false);
    const empty = parsePost({ ...valid, bodyHtml: "<p></p>", intent: "publish" });
    expect(empty.ok).toBe(false);
    if (!empty.ok) expect(empty.errors.bodyHtml).toBeTruthy();
    expect(parsePost({ ...valid, bodyHtml: "", intent: "draft" }).ok).toBe(true);
  });

  it("rejects an unsafe cover image address and an over-long title", () => {
    expect(parsePost({ ...valid, coverUrl: "javascript:alert(1)" }).ok).toBe(false);
    expect(parsePost({ ...valid, title: "x".repeat(200) }).ok).toBe(false);
  });
});
