// Create an admin, or reset an existing admin's password.
// Usage: npm run admin:create -- you@example.com
// The password is typed at a hidden prompt (or read from ADMIN_PASSWORD for automation).
import { neon } from "@neondatabase/serverless";
import { createInterface } from "node:readline";
import { hashPassword } from "../src/lib/auth/password.ts";

const email = process.argv[2]?.trim().toLowerCase();
if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error("Usage: npm run admin:create -- you@example.com");
  process.exit(1);
}

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set");

function promptHidden(label) {
  return new Promise((resolve) => {
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (text) => {
      if (text.includes(label)) process.stdout.write(text);
      else if (text === "\r\n" || text === "\n") process.stdout.write(text);
    };
    rl.question(label, (answer) => {
      rl.close();
      resolve(answer);
    });
  });
}

const password = process.env.ADMIN_PASSWORD ?? (await promptHidden("Password (min 12 characters): "));
if (password.length < 12) {
  console.error("Password must be at least 12 characters.");
  process.exit(1);
}

const sql = neon(url);
const hash = await hashPassword(password);
await sql.query(
  `INSERT INTO admins (email, password_hash) VALUES ($1, $2)
   ON CONFLICT (email) DO UPDATE
     SET password_hash = EXCLUDED.password_hash, failed_attempts = 0, locked_until = NULL`,
  [email, hash],
);
console.log(`Admin ready: ${email}`);
