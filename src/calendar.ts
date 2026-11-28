/**
 * The festive window is written as a range of month-day pairs, e.g.
 * "12-01..01-06" (1 December to Twelfth Night). "always" disables the gate.
 */
export type Window = { from: number; to: number } | "always";

export const DEFAULT_DATES = "12-01..01-06";

const MONTH_LENGTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function monthDay(text: string): number | null {
  const m = /^(\d{1,2})-(\d{1,2})$/.exec(text.trim());
  if (!m) return null;
  const month = +m[1];
  const day = +m[2];
  if (month < 1 || month > 12 || day < 1 || day > MONTH_LENGTH[month - 1]) return null;
  return month * 100 + day;
}

/** Returns null when the text cannot be understood. */
export function parseWindow(text: string | undefined | null): Window | null {
  const value = (text ?? "").trim().toLowerCase();
  if (value === "" ) return parseWindow(DEFAULT_DATES);
  if (value === "always") return "always";
  const [a, b, extra] = value.split("..");
  if (b === undefined || extra !== undefined) return null;
  const from = monthDay(a);
  const to = monthDay(b);
  return from === null || to === null ? null : { from, to };
}

/** Inclusive on both ends; a range whose end comes before its start spans New Year. */
export function isFestive(window: Window, when: Date): boolean {
  if (window === "always") return true;
  let today = (when.getMonth() + 1) * 100 + when.getDate();
  // Feb 29 ranges still work in common years: treat 28 Feb as the 29th too.
  const leap = new Date(when.getFullYear(), 1, 29).getDate() === 29;
  if (!leap && today === 228 && (window.from === 229 || window.to === 229)) today = 229;
  const { from, to } = window;
  return from <= to ? today >= from && today <= to : today >= from || today <= to;
}
