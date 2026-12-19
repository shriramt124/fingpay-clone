// Creates the QA admin and a sample blog post for manual testing. Safe to re-run.
//   npm run qa:setup            keeps the existing QA admin password
//   npm run qa:setup -- --reset sets a NEW random password and prints it in this terminal
import { neon } from "@neondatabase/serverless";
import { randomBytes } from "node:crypto";
import { writeFileSync } from "node:fs";
import { hashPassword } from "../src/lib/auth/password.ts";

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set");
const sql = neon(url);
const EMAIL = "qa@fingpay.test";
const reset = process.argv.includes("--reset");

const existing = await sql.query("SELECT id FROM admins WHERE email = $1", [EMAIL]);
if (existing.length === 0 || reset) {
  const password = randomBytes(18).toString("base64url");
  const hash = await hashPassword(password);
  await sql.query(
    `INSERT INTO admins (email, password_hash) VALUES ($1, $2)
     ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash, failed_attempts = 0, locked_until = NULL`,
    [EMAIL, hash],
  );
  writeFileSync(
    new URL("../docs/qa/credentials.local.txt", import.meta.url),
    `QA admin login for manual testing (local file, git-ignored)\nEmail:    ${EMAIL}\nPassword: ${password}\n\nRemove when finished: npm run qa:cleanup\n`,
  );
  console.log(`QA admin ready: ${EMAIL}. Password saved in docs/qa/credentials.local.txt`);
} else {
  console.log(`QA admin already exists: ${EMAIL} (password unchanged; use --reset for a new one)`);
}

const slug = "qa-blog-post-how-upi-qr-payments-work";
const post = await sql.query("SELECT 1 FROM posts WHERE slug = $1", [slug]);
if (post.length === 0) {
  await sql.query(
    `INSERT INTO posts (slug, title, excerpt, body_html, author, status, published_at)
     VALUES ($1, 'QA blog post: how UPI QR payments work', 'A short QA summary for the blog list.',
             '<h2>Why QR payments matter</h2><p>This is a QA paragraph with some text to check the editor saves and publishes correctly.</p>',
             'Fingpay', 'published', now())`,
    [slug],
  );
  console.log("QA blog post created (published).");
} else {
  console.log("QA blog post already exists.");
}
