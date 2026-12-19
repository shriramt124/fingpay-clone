import { isAllowedImage } from "@/lib/content/types";
import { slugify } from "./slug";

export type PostInput = {
  title: string;
  excerpt: string;
  coverUrl: string;
  bodyHtml: string;
  author: string;
  status: "draft" | "published";
  /** Present only when the admin typed one; otherwise the existing/auto slug is kept. */
  slug?: string;
};

export type PostParse = { ok: true; data: PostInput } | { ok: false; errors: Record<string, string> };

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function hasContent(html: string): boolean {
  return /<img\b/i.test(html) || html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim().length > 0;
}

export function parsePost(input: Record<string, unknown>): PostParse {
  const errors: Record<string, string> = {};
  const title = text(input.title);
  const excerpt = text(input.excerpt);
  const coverUrl = text(input.coverUrl);
  const bodyHtml = text(input.bodyHtml);
  const author = text(input.author);
  const slugRaw = text(input.slug);
  const status = input.intent === "publish" ? "published" : "draft";

  if (!title) errors.title = "Enter a title.";
  else if (title.length > 160) errors.title = "The title must be 160 characters or fewer.";
  if (excerpt.length > 300) errors.excerpt = "The summary must be 300 characters or fewer.";
  if (coverUrl && !isAllowedImage(coverUrl)) errors.coverUrl = "The cover image must be an uploaded image or an https link.";
  if (author.length > 80) errors.author = "The author name must be 80 characters or fewer.";
  if (status === "published" && !hasContent(bodyHtml)) errors.bodyHtml = "Write the post before publishing it.";
  if (bodyHtml.length > 200_000) errors.bodyHtml = "The post is too long.";

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return {
    ok: true,
    data: { title, excerpt, coverUrl, bodyHtml, author, status, slug: slugRaw ? slugify(slugRaw) : undefined },
  };
}
