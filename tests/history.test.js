import { describe, it, expect } from "vitest";
import { diff } from "../src/lib/history.js";

const base = {
  title: "A",
  kind: "promo",
  mt: "image",
  src: "",
  bg: "solid",
  alt: "alt",
  lt: "none",
  page: "",
  url: "",
  start: "2026-06-01T00:00",
  end: "",
  prio: 1,
  delay: 1,
  freq: "always",
  devs: ["desktop", "tablet", "mobile"],
  nm: true,
  oc: true,
  pub: false,
};

describe("diff (edit history)", () => {
  it("returns nothing when nothing changed", () => {
    expect(diff(base, { ...base })).toEqual([]);
  });
  it("reports changed fields as before/after", () => {
    const r = diff(base, { ...base, prio: 2, pub: true });
    expect(r).toEqual([
      { f: "ลำดับ", a: "1", b: "2" },
      { f: "เผยแพร่", a: "ปิด", b: "เปิด" },
    ]);
  });
  it("describes navigation changes", () => {
    const r = diff(base, { ...base, lt: "internal", page: "/promotions" });
    expect(r).toEqual([{ f: "การนำทางเมื่อคลิกภาพ", a: "ไม่นำทาง", b: "หน้าภายใน /promotions" }]);
  });
  it("marks replaced media files without dumping their content", () => {
    const r = diff({ ...base, src: "data:a" }, { ...base, src: "data:b" });
    expect(r).toEqual([{ f: "ไฟล์สื่อ", a: "ไฟล์เดิม", b: "ไฟล์ใหม่" }]);
  });
  it("records pop-up background changes", () => {
    expect(diff(base, { ...base, bg: "transparent" })).toEqual([
      { f: "พื้นหลัง Pop-up", a: "มีพื้นหลัง", b: "โปร่งใส" },
    ]);
  });
});
