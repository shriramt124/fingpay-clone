import type { ContentData, ContentKey } from "./types";

export type RunQuery = (type: ContentKey) => Promise<Record<string, unknown>[]>;

/**
 * Reads the published items of one type.
 * Returns null when the database fails (callers then show the built-in content),
 * and [] when it succeeds with nothing, so an admin who removes everything sees nothing.
 */
export async function loadRows(run: RunQuery, type: ContentKey): Promise<ContentData[] | null> {
  try {
    const rows = await run(type);
    return rows.map((row) => row.data as ContentData);
  } catch {
    return null;
  }
}
