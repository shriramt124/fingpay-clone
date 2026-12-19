import { hashPassword, verifyPassword } from "./password";

export const GENERIC_LOGIN_ERROR =
  "That email and password don't match, or the account is temporarily locked. Try again later.";

export const MAX_FAILED_ATTEMPTS = 5;
export const LOCK_MINUTES = 15;

export type AdminRecord = {
  id: string;
  email: string;
  password_hash: string;
  failed_attempts: number;
  locked_until: Date | null;
};

/** Storage the login rules need. The SQL version lives in store.ts; tests use memory. */
export type AdminStore = {
  findByEmail(email: string): Promise<AdminRecord | null>;
  /** With lockUntil: reset the counter and lock. Without: count one more failure. */
  recordFailure(id: string, lockUntil: Date | null): Promise<void>;
  recordSuccess(id: string): Promise<void>;
};

export type AuthResult = { ok: true; adminId: string } | { ok: false; message: string };

// Verified against when the email is unknown, so response time doesn't reveal accounts.
let dummyHash: Promise<string> | null = null;

export async function authenticate(
  store: AdminStore,
  email: string,
  password: string,
  now: Date = new Date(),
): Promise<AuthResult> {
  const fail: AuthResult = { ok: false, message: GENERIC_LOGIN_ERROR };
  const admin = await store.findByEmail(email.trim().toLowerCase());

  if (!admin) {
    dummyHash ??= hashPassword("not-a-real-password");
    await verifyPassword(password, await dummyHash);
    return fail;
  }

  if (admin.locked_until && admin.locked_until > now) return fail;

  if (!(await verifyPassword(password, admin.password_hash))) {
    const willLock = admin.failed_attempts + 1 >= MAX_FAILED_ATTEMPTS;
    await store.recordFailure(
      admin.id,
      willLock ? new Date(now.getTime() + LOCK_MINUTES * 60_000) : null,
    );
    return fail;
  }

  await store.recordSuccess(admin.id);
  return { ok: true, adminId: admin.id };
}
