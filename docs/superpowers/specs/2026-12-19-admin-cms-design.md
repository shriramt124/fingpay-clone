# Fingpay admin and blog: design

Status: approved by the user in chat on 2026-12-19 ("yes please build please").

## Intent

Fingpay staff cannot change the website without a developer, because every
piece of content (testimonials, media posts, team, logos, stats, jobs) is
hard-coded in `src/lib/fingpay.ts`, and the site has no blog. We want a
protected admin area where a few trusted people can write blog posts and edit
that repeating content, with changes visible on the public site within seconds
and no redeploy.

## Goals

- `/admin` behind a login. Only invited admins can sign in.
- Blog: rich-text editor, cover image, draft/published switch, slug from title.
  Public `/blog` and `/blog/[slug]`.
- Editable content lists: testimonials, featured testimonial, media posts,
  leadership team, client logos, bank logos, impact stats, open jobs.
  Add, edit, delete, reorder, hide (unpublish). Image upload.
- Admin looks like part of Fingpay (same fonts and colours) and meets the
  same WCAG 2.1 AA rules we just applied to the public site.
- Day one: the site looks exactly as it does now (existing content is loaded
  into the database as the starting data).

## Non-goals

- Editing hero copy, headlines, layouts, industry tabs, API solution tabs or the
  "problems" carousel. Those stay in code (a typo there could break the layout).
- Roles and permissions (every admin can do everything), approval workflows,
  scheduled publishing, comments, multi-language.

## Anti-goals (would be a failure even if it technically works)

- Any admin page or action reachable without a valid session.
- The public site going down because the database is down.
- The public site getting slower or losing its static speed.

## Constraints

- Hosted on Vercel; the filesystem is read-only at runtime, so content needs a
  database and uploads need object storage.
- Next.js 16 with Cache Components (`cacheComponents: true`): reading cookies or
  uncached data must sit behind `<Suspense>`; public data uses `use cache` with
  `cacheTag`, and saves call `updateTag`.
- No git remote and no database exist yet.

## Approaches considered

1. **Hosted headless CMS** (Sanity, Contentful, Strapi cloud). Fastest to
   start, but adds another login, another vendor and another bill, and the
   editing screens would not look like Fingpay.
2. **Edit code through GitHub** (commit content files from an admin form).
   No database, but there is no git remote, saves would need a redeploy
   (minutes), and a failed commit loses edits.
3. **Own admin on a managed Postgres + object storage (chosen).** One
   codebase, immediate updates, full control of look and security. More code
   to write and maintain.

Chosen: approach 3, because the user wants it to match the site and update
instantly.

## Design

**Layers.**
- `src/lib/db.ts`: one Neon Postgres client (tagged SQL, no ORM).
- `src/lib/auth/*`: password hashing (scrypt from `node:crypto`), signed
  session cookie (`jose` JWT, HttpOnly, SameSite=Lax, Secure in production,
  7-day expiry), and a data-access layer with `requireAdmin()`.
- `src/lib/content/*`: field definitions per content type, validation (`zod`),
  repository (SQL), and public cached readers.
- `src/app/(site)/*`: the public site (existing pages, plus `/blog`).
- `src/app/admin/*`: its own layout (no public header or footer), server
  actions for every write.

**Security rules.**
- Every admin page and every server action calls `requireAdmin()` itself. The
  Next.js proxy only redirects early; it is never the only check.
- Login is rate-limited per account (lock for 15 minutes after 5 failures) and
  uses a constant-time comparison. No account hints in error messages.
- All inputs are validated on the server. Blog HTML is sanitised with an
  allow-list on save and again on render. Uploads accept only PNG, JPEG,
  WebP, GIF and SVG-free images up to 4 MB.
- No secrets in client code. Env vars: `DATABASE_URL`, `BLOB_READ_WRITE_TOKEN`,
  `SESSION_SECRET`.

**Data.**
- `admins(id, email unique, password_hash, failed_attempts, locked_until, created_at)`
- `content_items(id, type, position, published, data jsonb, updated_at)`
- `posts(id, slug unique, title, excerpt, cover_url, body_html, status, published_at, updated_at, author)`

**Public reads.** Cached readers (`use cache`, `cacheTag("content:<type>")`).
If the database call fails, the reader returns the hard-coded data from
`fingpay.ts`, so the site stays up. A save calls `updateTag` for that type.

**Admin screens.** Dashboard with counts and quick links; list screen per
content type (reorder with up/down buttons, hide/show, delete with confirm);
edit form with live preview for testimonials and blog; Admins page to invite
(create with a temporary password) and remove admins, plus change own password.

## Left to the builder

Visual details of the admin screens, exact copy, tab order and focus handling,
the file layout inside the folders above.
