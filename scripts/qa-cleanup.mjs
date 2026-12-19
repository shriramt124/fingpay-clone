// Removes everything the QA setup created. Run when you finish manual testing:
//   npm run qa:cleanup
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set");
const sql = neon(url);

const posts = await sql.query("DELETE FROM posts WHERE slug LIKE 'qa-%' RETURNING slug");
const admins = await sql.query("DELETE FROM admins WHERE email LIKE '%@fingpay.test' RETURNING email");
const items = await sql.query(
  "DELETE FROM content_items WHERE data::text ILIKE '%QA Test%' RETURNING type, data->>'name' AS name",
);
console.log(`Removed ${posts.length} QA post(s), ${admins.length} QA admin(s), ${items.length} QA content item(s).`);
console.log("Uploaded test images stay in storage. List them with:");
console.log("  npx vercel blob list --rw-token \"$(grep '^BLOB_READ_WRITE_TOKEN=' .env.local | cut -d= -f2- | tr -d '\"')\"");
