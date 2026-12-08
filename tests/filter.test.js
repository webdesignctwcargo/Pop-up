import { describe, it, expect } from "vitest";
import { filterItems } from "../src/lib/filter.js";

const now = new Date("2026-06-15T12:00").getTime();
const items = [
  {
    id: 1,
    title: "โปรโมชั่นสิ้นปี",
    cr: "2026-06-01T10:00",
    pub: true,
    start: "2026-06-01T00:00",
    end: "",
  },
  {
    id: 2,
    title: "Sale Weekend",
    cr: "2026-06-10T10:00",
    pub: true,
    start: "2026-06-20T00:00",
    end: "",
  },
  {
    id: 3,
    title: "ข่าวใหม่",
    cr: "2026-06-12T10:00",
    pub: false,
    start: "2026-06-01T00:00",
    end: "",
  },
];
const ids = (r) => r.map((p) => p.id);

describe("filterItems", () => {
  it("returns everything with no filters", () => {
    expect(ids(filterItems(items, {}, now))).toEqual([1, 2, 3]);
  });
  it("searches by title, case-insensitive", () => {
    expect(ids(filterItems(items, { q: "sale" }, now))).toEqual([2]);
    expect(ids(filterItems(items, { q: "สิ้นปี" }, now))).toEqual([1]);
  });
  it("filters by status", () => {
    expect(ids(filterItems(items, { status: "Active" }, now))).toEqual([1]);
    expect(ids(filterItems(items, { status: "Scheduled" }, now))).toEqual([2]);
    expect(ids(filterItems(items, { status: "Draft" }, now))).toEqual([3]);
  });
  it("filters by created date range (inclusive)", () => {
    expect(ids(filterItems(items, { from: "2026-06-10", to: "2026-06-12" }, now))).toEqual([2, 3]);
    expect(ids(filterItems(items, { from: "2026-06-11" }, now))).toEqual([3]);
  });
  it("combines filters with AND", () => {
    expect(ids(filterItems(items, { q: "ข่าว", status: "Active" }, now))).toEqual([]);
  });
});
