import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { listPublishedPosts, getPublishedPostBySlug, type Post } from "./repo";

export const POSTS_TAG = "posts";

type Listing = { ok: true; posts: Post[] } | { ok: false };
type Single = { ok: true; post: Post | null } | { ok: false };

// Failures are cached for about a minute only (very short caches can break a build), so a blip never pins an empty blog.
async function cachedListing(): Promise<Listing> {
  "use cache";
  cacheTag(POSTS_TAG);
  try {
    const posts = await listPublishedPosts();
    cacheLife("hours");
    return { ok: true, posts };
  } catch {
    cacheLife("minutes");
    return { ok: false };
  }
}

async function cachedPost(slug: string): Promise<Single> {
  "use cache";
  cacheTag(POSTS_TAG);
  try {
    const post = await getPublishedPostBySlug(slug);
    cacheLife("hours");
    return { ok: true, post };
  } catch {
    cacheLife("minutes");
    return { ok: false };
  }
}

export async function getPublishedPosts(): Promise<Post[]> {
  const result = await cachedListing();
  return result.ok ? result.posts : [];
}

export async function getPublishedPost(slug: string): Promise<Post | null> {
  const result = await cachedPost(slug);
  return result.ok ? result.post : null;
}
