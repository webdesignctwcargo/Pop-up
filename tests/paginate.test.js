import { describe, it, expect } from "vitest";
import { paginate } from "../src/lib/paginate.js";

const list = Array.from({ length: 12 }, (_, i) => i + 1);

describe("paginate", () => {
  it("returns the first page", () => {
    const r = paginate(list, 1, 5);
    expect(r.items).toEqual([1, 2, 3, 4, 5]);
    expect(r).toMatchObject({ page: 1, pages: 3, total: 12, start: 0, end: 5 });
  });
  it("returns a partial last page", () => {
    expect(paginate(list, 3, 5).items).toEqual([11, 12]);
  });
  it("clamps out-of-range pages", () => {
    expect(paginate(list, 99, 5).page).toBe(3);
    expect(paginate(list, 0, 5).page).toBe(1);
  });
  it("handles an empty list as a single empty page", () => {
    expect(paginate([], 1, 5)).toMatchObject({ items: [], page: 1, pages: 1, total: 0 });
  });
});
