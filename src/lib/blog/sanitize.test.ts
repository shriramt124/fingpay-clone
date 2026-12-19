import { describe, expect, it } from "vitest";
import { sanitizeBody } from "./sanitize";

describe("sanitizeBody", () => {
  it("removes script tags and their contents", () => {
    const out = sanitizeBody('<p>Hi</p><script>alert("x")</script>');
    expect(out).toBe("<p>Hi</p>");
  });

  it("removes inline event handlers", () => {
    const out = sanitizeBody('<p onclick="steal()">Hi</p><img src="https://example.com/a.png" onerror="steal()" alt="a">');
    expect(out).not.toMatch(/onclick|onerror|steal/);
    expect(out).toContain('<img src="https://example.com/a.png" alt="a"');
  });

  it("drops javascript: and data: links and images", () => {
    expect(sanitizeBody('<a href="javascript:alert(1)">x</a>')).not.toMatch(/javascript:/);
    expect(sanitizeBody('<img src="data:image/png;base64,AAAA" alt="">')).not.toMatch(/data:/);
  });

  it("keeps normal formatting, lists, https links and https images", () => {
    const html =
      '<h2>Title</h2><p>Some <strong>bold</strong> and <em>italic</em> text with a <a href="https://fingpay.co.in">link</a>.</p><ul><li>One</li></ul><blockquote><p>Quote</p></blockquote><img src="https://example.com/a.png" alt="A chart">';
    const out = sanitizeBody(html);
    expect(out).toContain("<h2>Title</h2>");
    expect(out).toContain("<strong>bold</strong>");
    expect(out).toContain('href="https://fingpay.co.in"');
    expect(out).toContain("<li>One</li>");
    expect(out).toContain("<blockquote>");
    expect(out).toContain('alt="A chart"');
  });

  it("turns h1 into h2 so a page keeps a single h1, and makes external links safe", () => {
    const out = sanitizeBody('<h1>Big</h1><p><a href="https://example.com">x</a></p>');
    expect(out).toContain("<h2>Big</h2>");
    expect(out).toContain('rel="noopener noreferrer"');
  });

  it("drops iframes, styles and forms", () => {
    const out = sanitizeBody('<iframe src="https://evil.example"></iframe><style>p{}</style><form><input></form><p>ok</p>');
    expect(out).toBe("<p>ok</p>");
  });

  it("drops empty paragraphs left by the editor", () => {
    expect(sanitizeBody("<p>a</p><p></p><p><br></p>")).toBe("<p>a</p>");
  });
});

describe("sanitizeBody keeps images inside paragraphs", () => {
  it("does not drop a paragraph that only holds an image", () => {
    expect(sanitizeBody('<p><img src="https://example.com/a.png" alt="A"></p>')).toContain("<img");
  });
});
