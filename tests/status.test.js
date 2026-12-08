import { describe, it, expect } from "vitest";
import { getStatus } from "../src/lib/status.js";

const now = new Date("2026-06-15T12:00").getTime();

describe("getStatus", () => {
  it("is Draft when not published", () => {
    expect(getStatus({ pub: false, start: "2026-06-01T00:00" }, now)).toBe("Draft");
  });
  it("is Scheduled before the start time", () => {
    expect(getStatus({ pub: true, start: "2026-06-20T00:00" }, now)).toBe("Scheduled");
  });
  it("is Expired after the end time", () => {
    expect(getStatus({ pub: true, start: "2026-06-01T00:00", end: "2026-06-10T00:00" }, now)).toBe(
      "Expired",
    );
  });
  it("is Active inside the window, and when end is not set", () => {
    expect(getStatus({ pub: true, start: "2026-06-01T00:00", end: "2026-06-30T00:00" }, now)).toBe(
      "Active",
    );
    expect(getStatus({ pub: true, start: "2026-06-01T00:00", end: "" }, now)).toBe("Active");
  });
});
