/**
 * คำนวณสถานะของ Pop-up จากสวิตช์เผยแพร่และช่วงเวลา (BRL-001)
 * @param {{pub:boolean,start?:string,end?:string}} p
 * @param {number} [now] เวลาปัจจุบัน (ms) ใช้ฉีดค่าเพื่อทดสอบ
 * @returns {"Draft"|"Scheduled"|"Expired"|"Active"}
 */
export function getStatus(p, now = Date.now()) {
  if (!p.pub) return "Draft";
  if (p.start && new Date(p.start) > now) return "Scheduled";
  if (p.end && new Date(p.end) < now) return "Expired";
  return "Active";
}
