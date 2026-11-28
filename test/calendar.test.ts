import { describe, expect, it } from "vitest";
import { isFestive, parseWindow } from "../src/calendar";

const on = (y: number, m: number, d: number) => new Date(y, m - 1, d, 12);

describe("parseWindow", () => {
  it("reads MM-DD..MM-DD", () => expect(parseWindow("12-01..12-26")).toEqual({ from: 1201, to: 1226 }));
  it("defaults when empty", () => expect(parseWindow("")).toEqual({ from: 1201, to: 106 }));
  it("understands always", () => expect(parseWindow(" Always ")).toBe("always"));
  it("rejects nonsense", () => {
    for (const bad of ["12-01", "12-01..", "13-01..01-01", "02-30..03-01", "a..b", "12-01..12-02..12-03"]) {
      expect(parseWindow(bad)).toBeNull();
    }
  });
});

describe("isFestive", () => {
  const season = parseWindow("12-01..01-06")!;
  it("covers December through Twelfth Night", () => {
    expect(isFestive(season, on(2026, 11, 30))).toBe(false);
    expect(isFestive(season, on(2026, 12, 1))).toBe(true);
    expect(isFestive(season, on(2026, 12, 31))).toBe(true);
    expect(isFestive(season, on(2027, 1, 6))).toBe(true);
    expect(isFestive(season, on(2027, 1, 7))).toBe(false);
  });
  it("handles a window inside one year", () => {
    const w = parseWindow("12-20..12-26")!;
    expect(isFestive(w, on(2026, 12, 19))).toBe(false);
    expect(isFestive(w, on(2026, 12, 26))).toBe(true);
  });
  it("lets 29 Feb boundaries work in common years", () => {
    expect(isFestive(parseWindow("02-29..03-02")!, on(2027, 2, 28))).toBe(true);
  });
  it("always is always", () => expect(isFestive("always", on(2026, 7, 4))).toBe(true));
});
