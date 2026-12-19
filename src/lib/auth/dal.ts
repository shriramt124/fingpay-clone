import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { sql } from "@/lib/db";
import { readSession } from "./session";

export type CurrentAdmin = { id: string; email: string };

/** The signed-in admin, or null. Looks the admin up so a removed admin loses access at once. */
export const getCurrentAdmin = cache(async (): Promise<CurrentAdmin | null> => {
  const session = await readSession();
  if (!session) return null;
  const rows = await sql`SELECT id, email FROM admins WHERE id = ${session.adminId} LIMIT 1`;
  return rows[0] ? { id: String(rows[0].id), email: String(rows[0].email) } : null;
});

/** Call at the top of every admin page and every admin server action. */
export async function requireAdmin(): Promise<CurrentAdmin> {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
