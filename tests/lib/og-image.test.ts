import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CARD_SIZE } from "../../src/lib/seo";

describe("default social card", () => {
  it("has the size announced in og:image:width/height", () => {
    // PNG: 8-byte signature, then the IHDR chunk with width and height
    const png = readFileSync("src/assets/images/og/default.png");
    expect(png.readUInt32BE(16)).toBe(CARD_SIZE.width);
    expect(png.readUInt32BE(20)).toBe(CARD_SIZE.height);
  });
});
