import { describe, expect, it } from "vitest";
import { signToken, verifyToken } from "./token";

const SECRET = "x".repeat(40);

describe("session token", () => {
  it("round-trips the admin id", async () => {
    const token = await signToken({ adminId: "abc" }, SECRET);
    expect(await verifyToken(token, SECRET)).toEqual({ adminId: "abc" });
  });

  it("rejects a token signed with another secret", async () => {
    const token = await signToken({ adminId: "abc" }, "y".repeat(40));
    expect(await verifyToken(token, SECRET)).toBeNull();
  });

  it("rejects a tampered token", async () => {
    const token = await signToken({ adminId: "abc" }, SECRET);
    const [h, p, s] = token.split(".");
    const forged = `${h}.${Buffer.from(JSON.stringify({ adminId: "evil" })).toString("base64url")}.${s}`;
    expect(p).toBeTruthy();
    expect(await verifyToken(forged, SECRET)).toBeNull();
  });

  it("rejects an expired token", async () => {
    const token = await signToken({ adminId: "abc" }, SECRET, -10);
    expect(await verifyToken(token, SECRET)).toBeNull();
  });

  it("refuses to sign with a short secret", async () => {
    await expect(signToken({ adminId: "abc" }, "short")).rejects.toThrow();
  });
});
