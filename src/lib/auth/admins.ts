import "server-only";
import { sql } from "@/lib/db";

export type AdminSummary = { id: string; email: string; createdAt: string };

export async function listAdmins(): Promise<AdminSummary[]> {
  const rows = await sql`SELECT id, email, created_at FROM admins ORDER BY created_at`;
  return rows.map((row) => ({
    id: String(row.id),
    email: String(row.email),
    createdAt: new Date(String(row.created_at)).toISOString(),
  }));
}

/** Returns false when the email is already taken. */
export async function createAdmin(email: string, passwordHash: string): Promise<boolean> {
  const rows = await sql`
    INSERT INTO admins (email, password_hash) VALUES (${email}, ${passwordHash})
    ON CONFLICT (email) DO NOTHING RETURNING id`;
  return rows.length > 0;
}

export async function countAdmins(): Promise<number> {
  const rows = await sql`SELECT count(*)::int AS n FROM admins`;
  return Number(rows[0]?.n ?? 0);
}

export async function deleteAdmin(id: string): Promise<void> {
  await sql`DELETE FROM admins WHERE id = ${id}`;
}

export async function getPasswordHash(id: string): Promise<string | null> {
  const rows = await sql`SELECT password_hash FROM admins WHERE id = ${id} LIMIT 1`;
  return rows[0] ? String(rows[0].password_hash) : null;
}

export async function setPasswordHash(id: string, passwordHash: string): Promise<void> {
  await sql`UPDATE admins SET password_hash = ${passwordHash}, failed_attempts = 0, locked_until = NULL WHERE id = ${id}`;
}
