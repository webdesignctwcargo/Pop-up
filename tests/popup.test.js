import { describe, it, expect } from "vitest";
import { puHTML } from "../src/components/popup.js";

const popup = {
  title: "Transparent PNG",
  mt: "image",
  src: "data:image/png;base64,abc",
  alt: "PNG image",
  lt: "none",
  nm: false,
};

describe("pop-up background rendering", () => {
  it("keeps the normal background unless transparency is selected", () => {
    expect(puHTML(popup)).toContain('class="pu"');
  });

  it("renders uploaded PNGs on a transparent surface when selected", () => {
    const html = puHTML({ ...popup, bg: "transparent" });
    expect(html).toContain('class="pu no-bg"');
    expect(html).toContain('src="data:image/png;base64,abc"');
  });
});
