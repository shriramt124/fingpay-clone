import { describe, expect, it } from "vitest";
import { loadRows } from "./load";

describe("loadRows", () => {
  it("returns null when the database fails, so callers can use the built-in content", async () => {
    const rows = await loadRows(async () => {
      throw new Error("connection refused");
    }, "testimonials");
    expect(rows).toBeNull();
  });

  it("returns an empty list (not null) when an admin has removed everything", async () => {
    expect(await loadRows(async () => [], "testimonials")).toEqual([]);
  });

  it("returns the stored data objects in order", async () => {
    const rows = await loadRows(
      async () => [{ data: { name: "A" } }, { data: { name: "B" } }],
      "testimonials",
    );
    expect(rows).toEqual([{ name: "A" }, { name: "B" }]);
  });
});
