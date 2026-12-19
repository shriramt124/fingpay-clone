import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { query } from "@/lib/db";
import {
  bankLogos as staticBankLogos,
  clientLogos as staticClientLogos,
  featuredTestimonial as staticFeatured,
  impactStats as staticStats,
  job as staticJob,
  leaders as staticLeaders,
  mediaPosts as staticMedia,
  testimonials as staticTestimonials,
  type Testimonial,
} from "@/lib/fingpay";
import { loadRows } from "./load";
import { contentTag } from "./tags";
import type { ContentData, ContentKey } from "./types";


/**
 * One cached read per content type, invalidated by `updateTag(contentTag(type))` on save.
 * If the database fails we cache the failure for about a minute (very short caches can break a build), so a blip never
 * pins the built-in content for hours.
 */
async function cachedRows(type: ContentKey): Promise<ContentData[] | null> {
  "use cache";
  cacheTag(contentTag(type));
  const rows = await loadRows(
    (t) =>
      query(
        "SELECT data FROM content_items WHERE type = $1 AND published = true ORDER BY position, updated_at",
        [t],
      ),
    type,
  );
  if (rows) cacheLife("hours");
  else cacheLife("minutes");
  return rows;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const rows = await cachedRows("testimonials");
  if (!rows) return staticTestimonials;
  return rows.map((r) => ({ name: r.name, role: r.role, quote: r.quote, avatar: r.avatar || undefined }));
}

export type Featured = {
  quote: string;
  name: string;
  role: string;
  org: string;
  photo: string;
  videoId: string;
};

/** Null when an admin hides the featured testimonial. */
export async function getFeatured(): Promise<Featured | null> {
  const rows = await cachedRows("featured");
  if (!rows) return staticFeatured;
  const r = rows[0];
  return r
    ? { quote: r.quote, name: r.name, role: r.role, org: r.org, photo: r.photo, videoId: r.videoId ?? "" }
    : null;
}

export async function getMediaPosts(): Promise<{ title: string; image: string }[]> {
  const rows = await cachedRows("media");
  return rows ? rows.map((r) => ({ title: r.title, image: r.image })) : staticMedia;
}

export type Leader = { name: string; line: string; role: string; photo: string; linkedin: string };

export async function getLeaders(): Promise<Leader[]> {
  const rows = await cachedRows("leaders");
  return rows
    ? rows.map((r) => ({ name: r.name, line: r.line, role: r.role, photo: r.photo, linkedin: r.linkedin ?? "" }))
    : staticLeaders;
}

export async function getClientLogos(): Promise<string[]> {
  const rows = await cachedRows("clientLogos");
  return rows ? rows.map((r) => r.image) : staticClientLogos;
}

export async function getBankLogos(): Promise<{ src: string; alt: string }[]> {
  const rows = await cachedRows("bankLogos");
  return rows ? rows.map((r) => ({ src: r.image, alt: r.alt })) : staticBankLogos;
}

export type ImpactStat = { value: string; label: string; icon: string };

export async function getImpactStats(): Promise<ImpactStat[]> {
  const rows = await cachedRows("stats");
  return rows ? rows.map((r) => ({ value: r.value, label: r.label, icon: r.icon })) : staticStats;
}

export type Job = { title: string; location: string; mode: string; type: string; experience: string; url: string };

export async function getJobs(): Promise<Job[]> {
  const rows = await cachedRows("jobs");
  return rows
    ? rows.map((r) => ({
        title: r.title,
        location: r.location,
        mode: r.mode,
        type: r.type,
        experience: r.experience,
        url: r.url,
      }))
    : [staticJob];
}
