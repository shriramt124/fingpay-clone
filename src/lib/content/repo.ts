import "server-only";
import { query, sql, type Row } from "@/lib/db";
import { reorder } from "./order";
import type { ContentData, ContentKey } from "./types";

export type ContentItem = {
  id: string;
  type: ContentKey;
  position: number;
  published: boolean;
  data: ContentData;
  updatedAt: string;
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function toItem(row: Row): ContentItem {
  return {
    id: String(row.id),
    type: String(row.type) as ContentKey,
    position: Number(row.position),
    published: Boolean(row.published),
    data: row.data as ContentData,
    updatedAt: new Date(String(row.updated_at)).toISOString(),
  };
}

export async function listItems(type: ContentKey): Promise<ContentItem[]> {
  const rows = await sql`
    SELECT id, type, position, published, data, updated_at
    FROM content_items WHERE type = ${type}
    ORDER BY position, updated_at`;
  return rows.map(toItem);
}

export async function getItem(id: string): Promise<ContentItem | null> {
  if (!UUID.test(id)) return null;
  const rows = await sql`
    SELECT id, type, position, published, data, updated_at
    FROM content_items WHERE id = ${id} LIMIT 1`;
  return rows[0] ? toItem(rows[0]) : null;
}

export async function createItem(type: ContentKey, data: ContentData, singleton: boolean): Promise<string> {
  if (singleton) {
    const existing = await sql`SELECT 1 FROM content_items WHERE type = ${type} LIMIT 1`;
    if (existing.length > 0) throw new Error("This content type can only have one item.");
  }
  const rows = await sql`
    INSERT INTO content_items (type, position, published, data)
    VALUES (
      ${type},
      (SELECT COALESCE(MAX(position), -1) + 1 FROM content_items WHERE type = ${type}),
      true,
      ${JSON.stringify(data)}::jsonb
    )
    RETURNING id`;
  return String(rows[0].id);
}

export async function updateItem(id: string, data: ContentData): Promise<void> {
  await sql`UPDATE content_items SET data = ${JSON.stringify(data)}::jsonb, updated_at = now() WHERE id = ${id}`;
}

export async function deleteItem(id: string): Promise<void> {
  await sql`DELETE FROM content_items WHERE id = ${id}`;
}

export async function setPublished(id: string, published: boolean): Promise<void> {
  await sql`UPDATE content_items SET published = ${published}, updated_at = now() WHERE id = ${id}`;
}

/** Moves one item a place up or down and renumbers the whole list 0..n-1. */
export async function moveItem(type: ContentKey, id: string, direction: "up" | "down"): Promise<void> {
  const items = await listItems(type);
  const ids = items.map((item) => item.id);
  const next = reorder(ids, id, direction);
  if (next === ids) return;
  await query(
    `UPDATE content_items c SET position = t.ord - 1
     FROM unnest($1::uuid[]) WITH ORDINALITY AS t(id, ord)
     WHERE c.id = t.id`,
    [next],
  );
}
