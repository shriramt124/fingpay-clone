// One-time load of the site's existing hard-coded content. Run: npm run db:seed
// A content type is seeded once (tracked in the meta table), so re-running is safe
// and never resurrects content an admin has deleted.
import { neon } from "@neondatabase/serverless";
import {
  testimonials,
  featuredTestimonial,
  mediaPosts,
  leaders,
  clientLogos,
  bankLogos,
  impactStats,
  job,
} from "../src/lib/fingpay.ts";

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set");
const sql = neon(url);

const seeds = {
  testimonials: testimonials.map((t) => ({
    name: t.name,
    role: t.role,
    quote: t.quote,
    avatar: t.avatar ?? "",
  })),
  featured: [
    {
      quote: featuredTestimonial.quote,
      name: featuredTestimonial.name,
      role: featuredTestimonial.role,
      org: featuredTestimonial.org,
      photo: featuredTestimonial.photo,
      videoId: featuredTestimonial.videoId,
    },
  ],
  media: mediaPosts.map((p) => ({ title: p.title, image: p.image })),
  leaders: leaders.map((l) => ({
    name: l.name,
    line: l.line,
    role: l.role,
    photo: l.photo,
    linkedin: l.linkedin,
  })),
  clientLogos: clientLogos.map((image) => ({ image })),
  bankLogos: bankLogos.map((b) => ({ image: b.src, alt: b.alt })),
  stats: impactStats.map((s) => ({ value: s.value, label: s.label, icon: s.icon })),
  jobs: [
    {
      title: job.title,
      location: job.location,
      mode: job.mode,
      type: job.type,
      experience: job.experience,
      url: job.url,
    },
  ],
};

for (const [type, items] of Object.entries(seeds)) {
  const marker = `seeded:${type}`;
  const done = await sql.query("SELECT 1 FROM meta WHERE key = $1", [marker]);
  if (done.length > 0) {
    console.log(`skip ${type} (already seeded)`);
    continue;
  }
  for (const [position, data] of items.entries()) {
    await sql.query(
      "INSERT INTO content_items (type, position, published, data) VALUES ($1, $2, true, $3::jsonb)",
      [type, position, JSON.stringify(data)],
    );
  }
  await sql.query("INSERT INTO meta (key, value) VALUES ($1, 'true')", [marker]);
  console.log(`seeded ${type}: ${items.length}`);
}
