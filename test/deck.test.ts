import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { deck, type Halls } from "../src/index";

const $ = (sel: string) => document.querySelectorAll(sel);
let halls: Halls | undefined;

function setMotionPreference(reduce: boolean) {
  window.matchMedia = ((q: string) => ({
    matches: reduce && q.includes("reduce"),
    addEventListener() {},
    removeEventListener() {},
  })) as unknown as typeof window.matchMedia;
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 11, 10, 12)); // 10 December
  Object.defineProperty(window, "innerWidth", { value: 1280, configurable: true });
  setMotionPreference(false);
});
afterEach(() => {
  halls?.pack();
  halls = undefined;
  vi.useRealTimers();
});

describe("deck", () => {
  it("puts up the default set", () => {
    halls = deck();
    expect(halls.showing).toBe(true);
    for (const cls of ["snow", "garland", "lights", "stars", "drifts"]) expect($(`.xm-${cls}`).length).toBe(1);
    expect($(".xm-layer").length).toBe(1);
  });

  it("accepts a string list and ignores unknown names with a warning", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    halls = deck({ effects: "tree, snowman  pumpkins" });
    expect(halls.effects).toEqual(["tree", "snowman"]);
    expect(warn).toHaveBeenCalledOnce();
    warn.mockRestore();
  });

  it("'all' means everything", () => {
    halls = deck({ effects: "all" });
    expect(halls.effects.length).toBe(12);
  });

  it("adds and removes decorations", () => {
    halls = deck({ effects: ["tree"] });
    halls.add("presents");
    expect($(".xm-presents").length).toBe(1);
    expect($(".xm-layer.with-tree").length).toBe(1);
    halls.remove("tree", "presents");
    expect(halls.showing).toBe(false);
    expect($(".xm-layer").length).toBe(0);
  });

  it("scales snowfall with mood and screen width", () => {
    halls = deck({ effects: ["snow"], mood: "blizzard" });
    expect($(".xm-snow i").length).toBe(170);
    halls.set({ mood: "calm" });
    expect($(".xm-snow i").length).toBe(24);
    Object.defineProperty(window, "innerWidth", { value: 375, configurable: true });
    halls.set({ mood: "cozy" });
    expect($(".xm-snow i").length).toBe(22); // 55 × 0.4
  });

  it("stays down outside the festive window", () => {
    halls = deck({ effects: ["snow"], dates: "12-20..12-26" });
    expect(halls.showing).toBe(false);
    halls.set({ dates: "always" });
    expect(halls.showing).toBe(true);
  });

  it("notices the date entering the window on a long-lived page", () => {
    vi.setSystemTime(new Date(2026, 10, 30, 23, 50));
    halls = deck({ effects: ["tree"] });
    expect(halls.showing).toBe(false);
    vi.advanceTimersByTime(30 * 60 * 1000); // past midnight into 1 December
    expect(halls.showing).toBe(true);
  });

  it("drops moving decorations for reduced motion but keeps the rest, stilled", () => {
    setMotionPreference(true);
    halls = deck({ effects: ["snow", "sleigh", "sparkle", "lights", "tree"] });
    expect($(".xm-snow").length).toBe(0);
    expect($(".xm-lights").length).toBe(1);
    expect($(".xm-layer.xm-still").length).toBe(1);
    halls.set({ motion: "full" });
    expect($(".xm-snow").length).toBe(1);
    expect($(".xm-layer.xm-still").length).toBe(0);
  });

  it("sends sleighs across, at most one at a time, and cleans up on pack", () => {
    halls = deck({ effects: ["sleigh"], mood: "festive" });
    let peak = 0;
    for (let t = 0; t < 120_000; t += 500) {
      vi.advanceTimersByTime(500);
      peak = Math.max(peak, $(".xm-sleigh").length);
    }
    expect(peak).toBe(1);
    halls.pack();
    expect($(".xm-layer").length).toBe(0);
    expect(vi.getTimerCount()).toBe(0);
    halls.add("snow"); // inert after pack
    expect($(".xm-layer").length).toBe(0);
  });

  it("re-attaches if the page swaps <body>", () => {
    halls = deck({ effects: ["tree"] });
    const fresh = document.createElement("body");
    document.documentElement.replaceChild(fresh, document.body);
    halls.add("snowman"); // any sync re-attaches the layer
    expect(fresh.querySelector(".xm-tree")).not.toBeNull();
  });

  it("removes its resize listeners when taken down", () => {
    const add = vi.spyOn(window, "addEventListener");
    const remove = vi.spyOn(window, "removeEventListener");
    halls = deck({ effects: ["lights", "garland", "sparkle"] });
    halls.pack();
    const added = add.mock.calls.map((c) => c[0]).sort();
    const removed = remove.mock.calls.map((c) => c[0]).sort();
    expect(removed).toEqual(added);
  });
});
