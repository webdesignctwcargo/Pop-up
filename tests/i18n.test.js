import { afterEach, describe, expect, it } from "vitest";
import { getLanguage, setLanguage, t } from "../src/lib/i18n.js";

afterEach(() => {
  setLanguage("th");
});

describe("language translations", () => {
  it("switches between Thai and English", () => {
    expect(t("tab.cms")).toBe("CMS จัดการ Pop-up");
    setLanguage("en");
    expect(t("tab.cms")).toBe("Pop-up CMS");
  });

  it("interpolates translated messages", () => {
    setLanguage("en");
    expect(t("list.pageInfo", { start: 1, end: 5, total: 12 })).toBe("Showing 1–5 of 12");
  });

  it("rejects unsupported languages without changing the current language", () => {
    expect(() => setLanguage("fr")).toThrow(RangeError);
    expect(getLanguage()).toBe("th");
  });
});
