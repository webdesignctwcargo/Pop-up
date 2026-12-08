/**
 * แบ่งหน้า — คืนหน้าที่ถูกจำกัดช่วงแล้ว (เช่น ลบรายการจนหน้าว่าง จะย้ายไปหน้าสุดท้าย)
 * @template T
 * @param {T[]} list
 * @param {number} page เลขหน้า (เริ่มที่ 1)
 * @param {number} size จำนวนแถวต่อหน้า
 */
export function paginate(list, page, size) {
  const total = list.length;
  const pages = Math.max(1, Math.ceil(total / size));
  const cur = Math.min(Math.max(1, page), pages);
  const start = (cur - 1) * size;
  const end = Math.min(total, start + size);
  return { items: list.slice(start, end), page: cur, pages, total, start, end };
}
