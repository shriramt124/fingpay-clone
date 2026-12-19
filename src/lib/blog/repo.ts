import "server-only";
import { sql, type Row } from "@/lib/db";
import type { PostInput } from "./schema";
import { sanitizeBody } from "./sanitize";
import { slugify, uniqueSlug } from "./slug";

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverUrl: string;
  bodyHtml: string;
  author: string;
  status: "draft" | "published";
  publishedAt: string | null;
  updatedAt: string;
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const iso = (value: unknown) => (value ? new Date(String(value)).toISOString() : null);

function toPost(row: Row): Post {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    excerpt: String(row.excerpt ?? ""),
    coverUrl: String(row.cover_url ?? ""),
    bodyHtml: String(row.body_html ?? ""),
    author: String(row.author ?? ""),
    status: row.status === "published" ? "published" : "draft",
    publishedAt: iso(row.published_at),
    updatedAt: iso(row.updated_at) ?? new Date().toISOString(),
  };
}


export async function listAllPosts(): Promise<Post[]> {
  const rows = await sql`
    SELECT id, slug, title, excerpt, cover_url, body_html, author, status, published_at, updated_at
    FROM posts ORDER BY updated_at DESC`;
  return rows.map(toPost);
}

export async function getPostById(id: string): Promise<Post | null> {
  if (!UUID.test(id)) return null;
  const rows = await sql`
    SELECT id, slug, title, excerpt, cover_url, body_html, author, status, published_at, updated_at
    FROM posts WHERE id = ${id} LIMIT 1`;
  return rows[0] ? toPost(rows[0]) : null;
}

export async function listPublishedPosts(): Promise<Post[]> {
  const rows = await sql`
    SELECT id, slug, title, excerpt, cover_url, '' AS body_html, author, status, published_at, updated_at
    FROM posts WHERE status = 'published'
    ORDER BY published_at DESC NULLS LAST, updated_at DESC`;
  return rows.map(toPost);
}

export async function getPublishedPostBySlug(slug: string): Promise<Post | null> {
  const rows = await sql`
    SELECT id, slug, title, excerpt, cover_url, body_html, author, status, published_at, updated_at
    FROM posts WHERE slug = ${slug} AND status = 'published' LIMIT 1`;
  return rows[0] ? toPost(rows[0]) : null;
}

async function slugTaken(slug: string, exceptId?: string): Promise<boolean> {
  const rows = exceptId
    ? await sql`SELECT 1 FROM posts WHERE slug = ${slug} AND id <> ${exceptId} LIMIT 1`
    : await sql`SELECT 1 FROM posts WHERE slug = ${slug} LIMIT 1`;
  return rows.length > 0;
}

export type SaveResult = { ok: true; id: string; slug: string } | { ok: false; error: string };

/** Creates (id null) or updates a post. The body is sanitised here, whatever the caller sent. */
export async function savePost(id: string | null, input: PostInput): Promise<SaveResult> {
  const body = sanitizeBody(input.bodyHtml);
  const published = input.status === "published";

  if (id === null) {
    const slug = input.slug ? await uniqueSlug(input.slug, (s) => slugTaken(s)) : await uniqueSlug(input.title, (s) => slugTaken(s));
    const rows = await sql`
      INSERT INTO posts (slug, title, excerpt, cover_url, body_html, author, status, published_at)
      VALUES (${slug}, ${input.title}, ${input.excerpt}, ${input.coverUrl || null}, ${body}, ${input.author},
              ${input.status}, ${published ? new Date().toISOString() : null})
      RETURNING id, slug`;
    return { ok: true, id: String(rows[0].id), slug: String(rows[0].slug) };
  }

  const existing = await getPostById(id);
  if (!existing) return { ok: false, error: "That post no longer exists." };
  const slug = input.slug ? slugify(input.slug) : existing.slug;
  if (slug !== existing.slug && (await slugTaken(slug, id))) {
    return { ok: false, error: "That web address is already used by another post." };
  }
  await sql`
    UPDATE posts SET
      slug = ${slug}, title = ${input.title}, excerpt = ${input.excerpt}, cover_url = ${input.coverUrl || null},
      body_html = ${body}, author = ${input.author}, status = ${input.status},
      published_at = CASE WHEN ${published} AND published_at IS NULL THEN now() ELSE published_at END,
      updated_at = now()
    WHERE id = ${id}`;
  return { ok: true, id, slug };
}

export async function deletePost(id: string): Promise<void> {
  if (UUID.test(id)) await sql`DELETE FROM posts WHERE id = ${id}`;
}

