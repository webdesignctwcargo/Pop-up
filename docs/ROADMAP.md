# แผนพัฒนาต่อ (ข้อเสนอ)

ข้อเสนอด้านล่างยังไม่ได้ยืนยันกับเจ้าของผลิตภัณฑ์

## เทคนิค

1. แยก `src/main.js` เป็นโมดูล: `cms/list`, `cms/form`, `cms/history`, `site/carousel`
2. ย้ายสถานะแอปเป็น store เดียว (หรือใช้เฟรมเวิร์ก เช่น React/Vue)
3. เพิ่ม TypeScript แบบค่อยเป็นค่อยไป (`checkJs` + JSDoc ก่อน แล้วเปลี่ยนเป็น `.ts`)
4. เพิ่ม E2E test (Playwright) สำหรับ Carousel, ฟอร์ม, กล่องยืนยัน

## Back-end (ข้อเสนอ API)

| Method              | Path                         | หน้าที่                            |
| ------------------- | ---------------------------- | ------------------------------- |
| GET                 | `/api/popups/active?device=` | Pop-up ที่แสดงได้ตอนนี้ (หน้าเว็บ)     |
| GET                 | `/api/popups`                | รายการ + ค้นหา/กรอง/แบ่งหน้า (CMS) |
| POST / PUT / DELETE | `/api/popups[/:id]`          | สร้าง / แก้ไข / ลบ                |
| POST                | `/api/media`                 | อัปโหลดสื่อไป Storage/CDN          |
| GET                 | `/api/popups/:id/history`    | ประวัติการแก้ไข                    |
| POST                | `/api/popups/:id/events`     | สถิติ impression / click / close  |

## ฟีเจอร์ที่ยังไม่ทำ

ระบบล็อกอินและสิทธิ์, Workflow อนุมัติ, หลายภาษา, รายงานสถิติ, Auto-play ของ Carousel (ถ้าต้องการ)
