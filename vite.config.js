import { defineConfig } from "vitest/config";

// VITE_BASE ใช้ตอนเผยแพร่บน GitHub Pages เช่น VITE_BASE=/ชื่อ-repo/
export default defineConfig({
  base: process.env.VITE_BASE ?? "/",
  test: {
    environment: "node",
    include: ["tests/**/*.test.js"],
  },
});
