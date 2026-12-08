import { describe, it, expect } from "vitest";
import { esc, fmt } from "../src/lib/utils.js";

describe("esc", () => {
  it("escapes HTML special characters", () => {
    expect(esc(`<a href="x">'&'</a>`)).toBe(
      "&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;",
    );
  });
  it("returns empty string for null/undefined", () => {
    expect(esc(null)).toBe("");
    expect(esc(undefined)).toBe("");
  });
});

describe("fmt", () => {
  it("formats a date as YYYY-MM-DDTHH:mm", () => {
    expect(fmt(new Date(2026, 0, 5, 9, 7))).toBe("2026-01-05T09:07");
  });
});
