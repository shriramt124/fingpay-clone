import { beforeEach, describe, expect, it } from "vitest";
import { hashPassword } from "./password";
import { authenticate, GENERIC_LOGIN_ERROR, type AdminRecord, type AdminStore } from "./authenticate";

function memoryStore(admin: AdminRecord): AdminStore & { admin: AdminRecord } {
  return {
    admin,
    async findByEmail(email) {
      return email === admin.email ? { ...this.admin } : null;
    },
    async recordFailure(_id, lockUntil) {
      if (lockUntil) {
        this.admin.failed_attempts = 0;
        this.admin.locked_until = lockUntil;
      } else {
        this.admin.failed_attempts += 1;
      }
    },
    async recordSuccess() {
      this.admin.failed_attempts = 0;
      this.admin.locked_until = null;
    },
  };
}

describe("authenticate", () => {
  let store: ReturnType<typeof memoryStore>;
  const start = new Date("2026-12-19T10:00:00Z");

  beforeEach(async () => {
    store = memoryStore({
      id: "1",
      email: "admin@example.com",
      password_hash: await hashPassword("right-password-123"),
      failed_attempts: 0,
      locked_until: null,
    });
  });

  it("signs in with the right password and email in any case", async () => {
    const result = await authenticate(store, "  Admin@Example.com ", "right-password-123", start);
    expect(result).toEqual({ ok: true, adminId: "1" });
  });

  it("gives the same generic message for a wrong password and an unknown email", async () => {
    const wrong = await authenticate(store, "admin@example.com", "nope", start);
    const unknown = await authenticate(store, "nobody@example.com", "nope", start);
    expect(wrong).toEqual({ ok: false, message: GENERIC_LOGIN_ERROR });
    expect(unknown).toEqual({ ok: false, message: GENERIC_LOGIN_ERROR });
  });

  it("locks after 5 failures and refuses even the right password until 15 minutes pass", async () => {
    for (let i = 0; i < 5; i++) {
      await authenticate(store, "admin@example.com", "nope", start);
    }
    const during = await authenticate(store, "admin@example.com", "right-password-123", new Date(start.getTime() + 14 * 60_000));
    expect(during).toEqual({ ok: false, message: GENERIC_LOGIN_ERROR });

    const after = await authenticate(store, "admin@example.com", "right-password-123", new Date(start.getTime() + 16 * 60_000));
    expect(after).toEqual({ ok: true, adminId: "1" });
  });

  it("does not lock on 4 failures", async () => {
    for (let i = 0; i < 4; i++) {
      await authenticate(store, "admin@example.com", "nope", start);
    }
    const ok = await authenticate(store, "admin@example.com", "right-password-123", start);
    expect(ok.ok).toBe(true);
  });
});
