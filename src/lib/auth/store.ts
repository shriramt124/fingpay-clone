import "server-only";
import { sql } from "@/lib/db";
import type { AdminRecord, AdminStore } from "./authenticate";

function toRecord(row: Record<string, unknown>): AdminRecord {
  return {
    id: String(row.id),
    email: String(row.email),
    password_hash: String(row.password_hash),
    failed_attempts: Number(row.failed_attempts),
    locked_until: row.locked_until ? new Date(String(row.locked_until)) : null,
  };
}

export const sqlAdminStore: AdminStore = {
  async findByEmail(email) {
    const rows = await sql`
      SELECT id, email, password_hash, failed_attempts, locked_until
      FROM admins WHERE email = ${email} LIMIT 1`;
    return rows[0] ? toRecord(rows[0]) : null;
  },
  async recordFailure(id, lockUntil) {
    if (lockUntil) {
      await sql`UPDATE admins SET failed_attempts = 0, locked_until = ${lockUntil.toISOString()} WHERE id = ${id}`;
    } else {
      await sql`UPDATE admins SET failed_attempts = failed_attempts + 1 WHERE id = ${id}`;
    }
  },
  async recordSuccess(id) {
    await sql`UPDATE admins SET failed_attempts = 0, locked_until = NULL WHERE id = ${id}`;
  },
};
