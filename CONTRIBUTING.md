# แนวทางการร่วมพัฒนา

## เตรียมเครื่อง

```bash
npm install
npm run dev
```

## ก่อนส่งงาน

รัน `npm run check` ให้ผ่านทั้งหมด (lint, format, typecheck, test, build)

## แนวทาง

- **Commit:** ใช้ [Conventional Commits](https://www.conventionalcommits.org/) เช่น `feat: add history pagination`, `fix: keep filters after save`
- **Branch:** แตกจาก `main` ตั้งชื่อ `feat/...`, `fix/...`, `docs/...`
- **Pull Request:** กรอกเทมเพลต อ้างอิงหัวข้อ/รหัสใน `docs/FRD.md` และแนบภาพหน้าจอถ้าแก้ UI
- **โค้ด:** ฟังก์ชันที่ไม่แตะ DOM ให้อยู่ใน `src/lib/` พร้อม unit test ใน `tests/`
- **ความปลอดภัย:** ข้อความที่นำไปใส่ HTML ต้องผ่าน `esc()` เสมอ
- **เอกสาร:** ถ้าเปลี่ยนพฤติกรรมที่ระบุใน FRD ให้อัปเดต `docs/` และ `CHANGELOG.md`
- **Accessibility:** ปุ่ม/ช่องที่แตะได้ ≥ 44 px, ใช้คีย์บอร์ดได้ครบ, เคารพ reduced motion
