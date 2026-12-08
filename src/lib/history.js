import { KN, MN } from "./constants.js";

export const USER = "ผู้ดูแลระบบ (Admin)";
export const FL = {
  title: "หัวข้อ",
  kind: "ประเภทเนื้อหา",
  mt: "ประเภทสื่อ",
  src: "ไฟล์สื่อ",
  bg: "พื้นหลัง Pop-up",
  alt: "Alt Text",
  nav: "การนำทางเมื่อคลิกภาพ",
  start: "วัน-เวลาเริ่ม",
  end: "วัน-เวลาสิ้นสุด",
  prio: "ลำดับ",
  delay: "Delay (วินาที)",
  freq: "ความถี่การแสดง",
  devs: "อุปกรณ์เป้าหมาย",
  nm: "ตัวเลือก ไม่ต้องแสดงอีกวันนี้",
  oc: "คลิก Overlay เพื่อปิด",
  pub: "เผยแพร่",
};
export const FQ = { always: "ทุกครั้ง", once: "ครั้งเดียวต่อ Session/วัน" },
  DV = { desktop: "Desktop", tablet: "Tablet", mobile: "Mobile" },
  BG = { solid: "มีพื้นหลัง", transparent: "โปร่งใส" };
export function fv(k, p) {
  switch (k) {
    case "kind":
      return KN[p.kind];
    case "mt":
      return MN[p.mt];
    case "src":
      return p.src ? "ไฟล์ที่อัปโหลด" : "ภาพตัวอย่าง";
    case "bg":
      return BG[p.bg || "solid"];
    case "nav":
      return p.lt === "internal"
        ? `หน้าภายใน ${p.page}`
        : p.lt === "external"
          ? `ลิงก์ ${p.url}`
          : "ไม่นำทาง";
    case "freq":
      return FQ[p.freq];
    case "devs":
      return p.devs.map((d) => DV[d]).join(", ");
    case "nm":
    case "oc":
    case "pub":
      return p[k] ? "เปิด" : "ปิด";
    case "start":
    case "end":
      return p[k] ? p[k].replace("T", " ") : "ไม่กำหนด";
    default:
      return String(p[k] ?? "") || "(ว่าง)";
  }
}
export function diff(a, b) {
  const o = [];
  Object.keys(FL).forEach((k) => {
    let x = fv(k, a),
      y = fv(k, b);
    if (k === "src" && a.src !== b.src) {
      x = a.src ? "ไฟล์เดิม" : "ภาพตัวอย่าง";
      y = b.src ? "ไฟล์ใหม่" : "ภาพตัวอย่าง";
    }
    if (x !== y) o.push({ f: FL[k], a: x, b: y });
  });
  return o;
}
