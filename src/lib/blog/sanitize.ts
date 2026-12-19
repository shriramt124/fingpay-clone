import sanitizeHtml from "sanitize-html";

/**
 * Allow-list for blog bodies. Run on save and again on render, so a stored post can
 * never carry script, event handlers, iframes, forms or javascript:/data: addresses.
 */
export function sanitizeBody(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: ["h2", "h3", "p", "br", "strong", "em", "u", "s", "ul", "ol", "li", "blockquote", "a", "img", "hr", "code", "pre"],
    allowedAttributes: { a: ["href", "target", "rel"], img: ["src", "alt"] },
    allowedSchemes: ["https", "http", "mailto"],
    allowedSchemesByTag: { img: ["https"] },
    allowProtocolRelative: false,
    transformTags: {
      h1: "h2",
      a: (tagName, attribs) => {
        const external = /^https?:/i.test(attribs.href ?? "");
        return {
          tagName,
          attribs: { ...attribs, rel: "noopener noreferrer", ...(external ? { target: "_blank" } : {}) },
        };
      },
    },
    exclusiveFilter: (frame) =>
      (frame.tag === "img" && !frame.attribs.src) || (frame.tag === "p" && frame.text.trim() === "" && frame.mediaChildren.length === 0),
  });
}
