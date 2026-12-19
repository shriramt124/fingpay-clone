import { describe, expect, it } from "vitest";
import { checkNewPassword, MIN_PASSWORD_LENGTH } from "./policy";

describe("checkNewPassword", () => {
  it("requires at least 12 characters", () => {
    expect(MIN_PASSWORD_LENGTH).toBe(12);
    expect(checkNewPassword("short-pw-1")).toMatch(/12 characters/);
    expect(checkNewPassword("a-long-enough-password")).toBeNull();
  });

  it("refuses a very long password and one equal to the current password", () => {
    expect(checkNewPassword("x".repeat(201))).toMatch(/200/);
    expect(checkNewPassword("same-password-123", { current: "same-password-123" })).toMatch(/different/);
  });

  it("refuses a password that is just the email address", () => {
    expect(checkNewPassword("someone@example.com", { email: "someone@example.com" })).toMatch(/email/);
  });
});
