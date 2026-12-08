import { getStatus } from "./status.js";

/**
 * กรองรายการ Pop-up ด้วยชื่อ สถานะ และวันที่สร้าง (ตั้งแต่–ถึง รวมวันต้น/ปลาย)
 * @param {Array} items
 * @param {{q?:string,status?:string,from?:string,to?:string}} f
 * @param {number} [now]
 */
export function filterItems(
  items,
  { q = "", status = "", from = "", to = "" } = {},
  now = Date.now(),
) {
  const term = q.trim().toLowerCase();
  return items.filter((p) => {
    const day = p.cr.slice(0, 10);
    return (
      (!term || p.title.toLowerCase().includes(term)) &&
      (!status || getStatus(p, now) === status) &&
      (!from || day >= from) &&
      (!to || day <= to)
    );
  });
}
