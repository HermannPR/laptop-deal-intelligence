import { describe, expect, it } from "vitest";
import { formatDateTime, formatShortDate } from "./format-date";

describe("format-date", () => {
  it("formats in Mexico City time regardless of runtime zone", () => {
    expect(formatDateTime("2026-08-07T13:00:00Z")).toBe("7 ago 2026, 7:00 a.m.");
    expect(formatDateTime("2026-12-20T00:05:00Z")).toBe("19 dic 2026, 6:05 p.m.");
    expect(formatDateTime("2026-01-01T06:30:00Z")).toBe("1 ene 2026, 12:30 a.m.");
  });

  it("formats short dates", () => {
    expect(formatShortDate("2026-07-09T14:00:00Z")).toBe("9 jul");
  });
});
