# Popup CMS

ต้นแบบ (prototype) ของฟังก์ชัน **Pop-up หน้าหลักเว็บไซต์ (Responsive)** และหน้าจอ **CMS สำหรับจัดการ Pop-up**
สร้างด้วย Vite + JavaScript (ES Modules) ยังไม่มี Back-end ข้อมูลทั้งหมดเป็นข้อมูลตัวอย่างในหน่วยความจำ

## ความสามารถหลัก

**หน้าเว็บ (ผู้เข้าชม)**

- Pop-up เป็นรูปภาพ / GIF / วิดีโอ อัตราส่วน 1:1 (ไม่มีหัวข้อ คำอธิบาย หรือปุ่ม CTA แยกนอกรูป)
- หลาย Pop-up รวมเป็นชุดเดียว (Carousel) เลื่อนด้วยจุด การปัด และคีย์ลูกศร
- คลิกที่ภาพเพื่อนำทางไปหน้าภายใน (แท็บเดิม) หรือลิงก์ภายนอก (แท็บใหม่)
- ปิดด้วย X / Overlay / ESC, "ไม่ต้องแสดงอีกวันนี้", ความถี่การแสดง, Delay, Accessibility (Focus Trap, reduced motion)

**CMS**

- หน้ารายการ: ค้นหาชื่อ, กรองสถานะ, กรองวันที่สร้าง, แบ่งหน้า, ทำสำเนา, ลบพร้อมกล่องยืนยัน
- หน้าสร้าง/แก้ไข: ฟอร์มพร้อม Preview (Desktop / Tablet / Mobile), เลือกปลายทางการนำทาง, อัปโหลดสื่อ
- ประวัติการแก้ไขของแต่ละรายการ, แจ้งเตือนเมื่อออกจากฟอร์มโดยไม่บันทึก
- สลับภาษาไทย / อังกฤษได้จากปุ่ม TH / EN บริเวณแถบด้านบน

รายละเอียดข้อกำหนดอยู่ใน [`docs/FRD.md`](docs/FRD.md) และ [`docs/FEATURES.md`](docs/FEATURES.md)

## เริ่มต้นใช้งาน

ต้องใช้ Node.js 20 ขึ้นไป

```bash
npm install
npm run dev        # เปิด http://localhost:5173 สำหรับพัฒนา
npm run preview    # build และเปิด preview ที่ http://localhost:4173
```

| คำสั่ง                              | หน้าที่                                |
| --------------------------------- | ----------------------------------- |
| `npm run dev`                     | เปิด dev server                      |
| `npm run build`                   | build ไปที่ `dist/`                   |
| `npm run preview`                 | build แล้วเปิด preview server         |
| `npm test`                        | รัน unit tests (Vitest)              |
| `npm run lint` / `lint:fix`       | ตรวจ/แก้โค้ดด้วย ESLint                |
| `npm run format` / `format:check` | จัดรูปแบบด้วย Prettier                 |
| `npm run typecheck`               | ตรวจด้วย TypeScript (`tsc --noEmit`) |
| `npm run check`                   | รันทุกอย่างข้างต้นรวด (ใช้ก่อน push)       |

## เผยแพร่ขึ้น Static Hosting

โปรเจกต์นี้ใช้ Vite จึงไม่ควรนำ `index.html` และโฟลเดอร์ source ไปเปิดบนเว็บโดยตรง ให้ build ก่อน แล้วเผยแพร่ **เนื้อหาภายใน `dist/`** ไปยัง document root ของระบบ Hosting:

```bash
npm install
npm run build
```

ก่อนเผยแพร่ สามารถตรวจสอบไฟล์ build ในเครื่องด้วย `npm run preview` ได้ หากติดตั้งแอปไว้ใต้ subfolder เช่น `/popup-cms/` ให้ตั้ง base path ตอน build ให้ตรงกับ URL:

```powershell
$env:VITE_BASE = "/popup-cms/"
npm run build
```

จากนั้นอัปโหลดไฟล์และโฟลเดอร์ภายใน `dist/` (รวม `index.html` และ `assets/`) โดยคงโครงสร้างไว้

## โครงสร้างโปรเจกต์

```
public/        ไฟล์ static (favicon)
src/
  main.js      จุดเริ่มต้น: ประกอบ UI และจัดการ event ของ CMS + หน้าเว็บจำลอง
  lib/         ฟังก์ชันล้วน (ทดสอบง่าย): สถานะ, ตัวกรอง, แบ่งหน้า, ประวัติ, utils
  components/  การเรนเดอร์ Pop-up (popup.js)
  data/        ข้อมูลตัวอย่าง (seed.js)
  styles/      CSS
tests/         unit tests
docs/          เอกสารสถาปัตยกรรม, ฟีเจอร์, FRD, แผนพัฒนาต่อ
config/        ค่าตั้งค่าแอป (รายการหน้าภายใน)
scripts/       สคริปต์ช่วยงาน
.github/       CI, เทมเพลต Issue/PR, Dependabot
```

## นำขึ้น GitHub

```bash
git init
git add .
git commit -m "chore: initial commit"
git branch -M main
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

CI (`.github/workflows/ci.yml`) จะรัน lint, format, typecheck, test และ build ทุกครั้งที่ push / เปิด PR
หากเผยแพร่ด้วย GitHub Pages ให้ตั้ง `VITE_BASE=/<repo>/` ตอน build

### Deploy ด้วย GitHub Actions

Workflow `.github/workflows/pages.yml` จะ build โปรเจกต์โดยตั้ง base path ตามชื่อ repository และเผยแพร่ `dist/` ไปยัง GitHub Pages เมื่อ push ไปยัง `main` หรือสั่งรัน workflow เองจากแท็บ Actions

หากยังไม่ได้เปิดใช้ Pages ให้ไปที่ **Settings → Pages → Build and deployment** แล้วเลือก **Source: GitHub Actions** จากนั้นตรวจสถานะการ build/deploy ในแท็บ Actions
เมื่อ deploy สำเร็จ เว็บไซต์ของ repository นี้จะอยู่ที่ <https://webdesignctwcargo.github.io/Pop-up/>.

## ข้อจำกัดปัจจุบัน

- ข้อมูลและสถิติอยู่ในหน่วยความจำ รีเฟรชแล้วกลับเป็นค่าเริ่มต้น
- ยังไม่มีระบบล็อกอิน ผู้แก้ไขในประวัติเป็นค่าคงที่ "ผู้ดูแลระบบ (Admin)"
- การคลิกลิงก์ภายในแสดงเพียงข้อความแจ้งปลายทาง ไม่เปลี่ยนหน้าจริง
- โค้ดใน `src/main.js` ยังเป็นไฟล์ใหญ่ ควรแยกเป็นโมดูล CMS / หน้าเว็บ ตาม `docs/ROADMAP.md`

## License

MIT — ดู [LICENSE](LICENSE)
