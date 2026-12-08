import { off } from "../lib/utils.js";
import { ALL } from "../lib/constants.js";

/** ข้อมูลตัวอย่างสำหรับต้นแบบ (แทนที่ด้วยข้อมูลจาก API เมื่อมี Back-end) */
export function createSeedItems() {
  const items = [
    {
      id: 1,
      cr: off(-10),
      title: "โปรโมชั่นสิ้นปี ลดสูงสุด 50%",
      kind: "promo",
      mt: "gif",
      src: "",
      alt: "แบนเนอร์โปรโมชั่นสิ้นปี",
      desc: "ช้อปวันนี้ ถึง 31 ธ.ค. เท่านั้น",
      cta: "ช้อปเลย",
      url: "https://example.com/sale",
      start: off(-1),
      end: off(30),
      prio: 2,
      delay: 1,
      freq: "always",
      devs: ALL,
      nm: true,
      oc: true,
      pub: true,
    },
    {
      id: 2,
      cr: off(-6),
      title: "ข่าวใหม่: เปิดสาขาที่ 10",
      kind: "news",
      mt: "image",
      src: "",
      alt: "ภาพเปิดสาขาใหม่",
      desc: "ขอเชิญร่วมงานเปิดสาขาและรับของที่ระลึก",
      cta: "อ่านต่อ",
      url: "/news/new-branch",
      start: off(-2),
      end: off(14),
      prio: 3,
      delay: 2,
      freq: "once",
      devs: ALL,
      nm: true,
      oc: true,
      pub: true,
    },
    {
      id: 3,
      cr: off(-3),
      title: "แจ้งปิดปรับปรุงระบบ คืนวันเสาร์",
      kind: "alert",
      mt: "image",
      src: "",
      alt: "ประกาศปิดปรับปรุงระบบ",
      desc: "ระบบจะไม่สามารถใช้งานได้ 00:00–03:00 น.",
      cta: "",
      url: "",
      start: off(-1),
      end: off(7),
      prio: 1,
      delay: 0,
      freq: "always",
      devs: ALL,
      nm: false,
      oc: false,
      pub: true,
    },
    {
      id: 4,
      cr: off(-1),
      title: "วิดีโอแนะนำสินค้าใหม่",
      kind: "promo",
      mt: "video",
      src: "",
      alt: "วิดีโอแนะนำสินค้า",
      desc: "ชมไฮไลต์ใน 30 วินาที",
      cta: "ดูสินค้า",
      url: "https://example.com/new",
      start: off(5),
      end: off(20),
      prio: 4,
      delay: 1,
      freq: "once",
      devs: ["desktop"],
      nm: true,
      oc: true,
      pub: true,
    },
  ];
  for (let k = 5; k <= 12; k++)
    items.push({
      ...items[k % 2],
      id: k,
      cr: off(-k),
      title: "ตัวอย่าง Pop-up #" + k,
      pub: k % 3 !== 0,
      prio: k,
      start: off(-1),
      end: off(k * 3),
    });
  items.forEach((p) => {
    if (p.url && p.url[0] === "/") {
      p.lt = "internal";
      p.page = p.url;
      p.url = "";
    } else {
      p.lt = p.url ? "external" : "none";
      p.page = "";
    }
  });
  items.forEach((p) => {
    p.hist = [{ t: p.cr, u: "Content Editor", a: "สร้าง", ch: [] }];
  });
  items[0].hist.push(
    {
      t: off(-5),
      u: "Marketing Manager",
      a: "แก้ไข",
      ch: [
        { f: "ลำดับ", a: "3", b: "2" },
        { f: "เผยแพร่", a: "ปิด", b: "เปิด" },
      ],
    },
    {
      t: off(-2),
      u: "Content Editor",
      a: "แก้ไข",
      ch: [
        { f: "Alt Text", a: "แบนเนอร์โปรโมชั่น", b: "แบนเนอร์โปรโมชั่นสิ้นปี" },
        { f: "วัน-เวลาสิ้นสุด", a: "ไม่กำหนด", b: off(30).replace("T", " ") },
      ],
    },
  );
  items[1].hist.push({
    t: off(-3),
    u: "Content Editor",
    a: "แก้ไข",
    ch: [{ f: "การนำทางเมื่อคลิกภาพ", a: "ไม่นำทาง", b: "หน้าภายใน /news/new-branch" }],
  });
  return items;
}
