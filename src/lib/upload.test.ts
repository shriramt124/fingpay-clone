import { describe, expect, it } from "vitest";
import { MAX_IMAGE_BYTES, sniffImageType, validateImage } from "./upload";

describe("validateImage", () => {
  it("accepts a 1 MB JPEG", () => {
    expect(validateImage({ type: "image/jpeg", size: 1024 * 1024 })).toBeNull();
  });

  it("refuses SVG, PDF and other non-image types with a readable message", () => {
    for (const type of ["image/svg+xml", "application/pdf", "text/html", ""]) {
      expect(validateImage({ type, size: 1000 })).toMatch(/PNG, JPEG, WebP or GIF/);
    }
  });

  it("refuses files over 4 MB and empty files", () => {
    expect(validateImage({ type: "image/png", size: MAX_IMAGE_BYTES + 1 })).toMatch(/4 MB/);
    expect(validateImage({ type: "image/png", size: 0 })).toMatch(/empty/i);
  });
});

describe("sniffImageType", () => {
  const bytes = (...values: number[]) => new Uint8Array(values);

  it("recognises PNG, JPEG, GIF and WebP by their first bytes", () => {
    expect(sniffImageType(bytes(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a))).toBe("image/png");
    expect(sniffImageType(bytes(0xff, 0xd8, 0xff, 0xe0))).toBe("image/jpeg");
    expect(sniffImageType(new TextEncoder().encode("GIF89a"))).toBe("image/gif");
    expect(sniffImageType(new TextEncoder().encode("RIFF\0\0\0\0WEBPVP8 "))).toBe("image/webp");
  });

  it("rejects a file that only claims to be an image (HTML or SVG text)", () => {
    expect(sniffImageType(new TextEncoder().encode("<html><script>alert(1)</script>"))).toBeNull();
    expect(sniffImageType(new TextEncoder().encode("<svg xmlns='http://www.w3.org/2000/svg'/>"))).toBeNull();
  });
});
