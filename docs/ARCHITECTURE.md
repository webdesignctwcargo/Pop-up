# สถาปัตยกรรม

## ภาพรวม

แอปหน้าเดียว (Vite, vanilla JS) แบ่งเป็น 2 มุมมองใน `index.html`:

1. **CMS** — หน้ารายการ (`#vlist`) และหน้าสร้าง/แก้ไข (`#vedit`) สลับด้วย `view()`
2. **หน้าเว็บ (ผู้เข้าชม)** — กรอบจำลอง (`#sfr`) แสดง Pop-up ตามเงื่อนไข

สถานะแอปอยู่ในตัวแปรของ `src/main.js` (`items`, `stats`, `seen`, `editId`, `dirty`, …)

## โมดูล

| ไฟล์                       | หน้าที่                                                      |
| ------------------------- | --------------------------------------------------------- |
| `src/lib/status.js`       | คำนวณสถานะ Draft / Scheduled / Active / Expired (BRL-001) |
| `src/lib/filter.js`       | กรองรายการด้วยชื่อ สถานะ วันที่สร้าง                             |
| `src/lib/paginate.js`     | แบ่งหน้า พร้อมจำกัดช่วงหน้า                                     |
| `src/lib/history.js`      | เปรียบเทียบค่าเดิม/ใหม่เพื่อสร้างประวัติการแก้ไข                     |
| `src/lib/utils.js`        | `$`, `$$`, `esc` (กัน XSS), `fmt`, `off`                   |
| `src/components/popup.js` | HTML ของ Pop-up (กรอบ 1:1, สื่อ, ลิงก์)                       |
| `src/data/seed.js`        | ข้อมูลตัวอย่าง                                                |
| `config/app.config.js`    | รายการหน้าภายในที่เลือกเป็นปลายทางได้                           |

ฟังก์ชันใน `lib/` ไม่แตะ DOM ทดสอบด้วย Vitest ได้โดยตรง

## โมเดลข้อมูล Pop-up (ปัจจุบัน)

`id, title, kind(promo|news|alert), mt(image|gif|video), src, alt, lt(none|internal|external), page, url, start, end, prio, delay, freq(always|once), devs[], nm, oc, pub, cr, hist[]`

## ความปลอดภัยที่ทำแล้ว

- ข้อความทุกจุดที่ใส่ใน HTML ผ่าน `esc()`
- ลิงก์ภายนอกต้องเป็น `https://` และเปิดด้วย `rel="noopener noreferrer"`

## ข้อควรระวังเมื่อต่อยอด

- ต้นแบบเก็บไฟล์สื่อเป็น data URL ในหน่วยความจำ ระบบจริงต้องอัปโหลดไป Storage/CDN
- ต้องตรวจสอบสิทธิ์และตรวจชนิดไฟล์ฝั่ง Server
- ต้องบันทึกประวัติและสถิติฝั่ง Server
