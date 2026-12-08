// ลบโฟลเดอร์ที่สร้างจากการ build/test: node scripts/clean.mjs
import { rm } from "node:fs/promises";

for (const dir of ["dist", "coverage"]) {
  await rm(new URL(`../${dir}`, import.meta.url), { recursive: true, force: true });
  console.log(`removed ${dir}`);
}
