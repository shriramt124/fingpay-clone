// Idempotent schema setup. Run: npm run db:migrate
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set");
const sql = neon(url);

const statements = [
  `CREATE TABLE IF NOT EXISTS admins (
     id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
     email text NOT NULL UNIQUE,
     password_hash text NOT NULL,
     failed_attempts integer NOT NULL DEFAULT 0,
     locked_until timestamptz,
     created_at timestamptz NOT NULL DEFAULT now()
   )`,
  `CREATE TABLE IF NOT EXISTS content_items (
     id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
     type text NOT NULL,
     position integer NOT NULL DEFAULT 0,
     published boolean NOT NULL DEFAULT true,
     data jsonb NOT NULL,
     updated_at timestamptz NOT NULL DEFAULT now()
   )`,
  `CREATE INDEX IF NOT EXISTS content_items_type_position_idx
     ON content_items (type, position)`,
  `CREATE TABLE IF NOT EXISTS posts (
     id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
     slug text NOT NULL UNIQUE,
     title text NOT NULL,
     excerpt text NOT NULL DEFAULT '',
     cover_url text,
     body_html text NOT NULL DEFAULT '',
     status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
     author text NOT NULL DEFAULT '',
     published_at timestamptz,
     created_at timestamptz NOT NULL DEFAULT now(),
     updated_at timestamptz NOT NULL DEFAULT now()
   )`,
  `CREATE INDEX IF NOT EXISTS posts_status_published_idx
     ON posts (status, published_at DESC)`,
  `CREATE TABLE IF NOT EXISTS meta (
     key text PRIMARY KEY,
     value text NOT NULL
   )`,
];

for (const statement of statements) {
  await sql.query(statement);
}
console.log(`Migrated ${statements.length} statements.`);
