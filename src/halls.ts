import { SHARED_DEFS } from "./art/kit";
import { DEFAULT_DATES, isFestive, parseWindow, type Window } from "./calendar";
import type { Decoration, Scene, Teardown } from "./effects/base";
import { baubles, garland, holly, lights } from "./effects/edge";
import { drifts, presents, snowman, tree } from "./effects/ground";
import { sleigh, stars } from "./effects/sky";
import { snow, sparkle } from "./effects/weather";
import { STYLESHEET } from "./look";
import { MOODS, PALETTES, type MoodName, type PaletteName } from "./moods";

export const DECORATIONS = {
  snow,
  sparkle,
  stars,
  sleigh,
  garland,
  lights,
  holly,
  baubles,
  drifts,
  tree,
  presents,
  snowman,
} satisfies Record<string, Decoration>;

export type DecorationName = keyof typeof DECORATIONS;
export const ALL = Object.keys(DECORATIONS) as DecorationName[];
export const DEFAULT_SET: DecorationName[] = ["snow", "garland", "lights", "stars", "sleigh", "drifts"];

export type Motion = "auto" | "reduce" | "full";

export interface DeckOptions {
  /** Which decorations to put up: an array, or a space/comma separated string. "all" means everything. */
  effects?: DecorationName[] | string;
  mood?: MoodName;
  palette?: PaletteName;
  /** Festive window as "MM-DD..MM-DD", or "always". Defaults to 1 Dec – 6 Jan. */
  dates?: string;
  /** "auto" follows the visitor's reduced-motion setting. */
  motion?: Motion;
  /** Multiplies every decoration's size. */
  scale?: number;
  /** Colour for silhouettes and threads. Defaults to the page's text colour. */
  ink?: string;
  zIndex?: number;
}

export interface Halls {
  /** Put up more decorations. */
  add(...names: DecorationName[]): Halls;
  /** Take some decorations down. */
  remove(...names: DecorationName[]): Halls;
  has(name: DecorationName): boolean;
  /** Change mood, palette, dates, motion, scale, ink or z-index on the fly. */
  set(options: Omit<DeckOptions, "effects">): Halls;
  /** Take everything down and stop listening. The handle is inert afterwards. */
  pack(): void;
  /** Decorations asked for (whether or not today is in the festive window). */
  readonly effects: DecorationName[];
  /** Whether decorations are showing right now. */
  readonly showing: boolean;
}

function names(input: DeckOptions["effects"]): DecorationName[] {
  if (input === undefined) return DEFAULT_SET;
  const list = typeof input === "string" ? input.split(/[\s,]+/).filter(Boolean) : input;
  if (list.includes("all" as DecorationName)) return ALL;
  return list.filter((n): n is DecorationName => {
    const known = n in DECORATIONS;
    if (!known) console.warn(`[christmas.js] Unknown decoration "${n}". Try: ${ALL.join(", ")}`);
    return known;
  });
}

function windowFrom(dates: string | undefined): Window {
  const w = parseWindow(dates ?? DEFAULT_DATES);
  if (w) return w;
  console.warn(`[christmas.js] Could not read dates "${dates}"; expected "MM-DD..MM-DD" or "always". Showing all year.`);
  return "always";
}

function injectStyles() {
  if (document.getElementById("xmas-js-style")) return;
  const style = document.createElement("style");
  style.id = "xmas-js-style";
  style.textContent = STYLESHEET;
  document.head.appendChild(style);
}

class HallsImpl implements Halls {
  private wanted: Set<DecorationName>;
  private up = new Map<DecorationName, Teardown>();
  private opts: Required<Omit<DeckOptions, "effects" | "ink" | "zIndex">> & Pick<DeckOptions, "ink" | "zIndex">;
  private window: Window;
  private layer: HTMLElement | null = null;
  private scene: Scene | null = null;
  private packed = false;
  private clock: ReturnType<typeof setInterval> | undefined;
  private motionQuery: MediaQueryList | null = null;
  private readonly refresh = () => this.sync();

  constructor(options: DeckOptions) {
    this.wanted = new Set(names(options.effects));
    this.opts = {
      mood: options.mood && options.mood in MOODS ? options.mood : "cozy",
      palette: options.palette && options.palette in PALETTES ? options.palette : "classic",
      dates: options.dates ?? DEFAULT_DATES,
      motion: options.motion ?? "auto",
      scale: options.scale && options.scale > 0 ? options.scale : 1,
      ink: options.ink,
      zIndex: options.zIndex,
    };
    this.window = windowFrom(options.dates);
    if (typeof document === "undefined") {
      this.packed = true; // server-side render: nothing to decorate
      return;
    }

    const start = () => {
      if (this.packed) return;
      this.motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)") ?? null;
      this.motionQuery?.addEventListener?.("change", this.refresh);
      // Notice the date crossing into (or out of) the festive window on long-lived pages.
      this.clock = setInterval(this.refresh, 30 * 60 * 1000);
      this.sync();
    };
    if (document.body) start();
    else document.addEventListener("DOMContentLoaded", start, { once: true });
  }

  get effects() {
    return [...this.wanted];
  }

  get showing() {
    return this.up.size > 0;
  }

  has(name: DecorationName) {
    return this.wanted.has(name);
  }

  add(...list: DecorationName[]) {
    for (const n of names(list)) this.wanted.add(n);
    this.sync();
    return this;
  }

  remove(...list: DecorationName[]) {
    for (const n of list) this.wanted.delete(n);
    this.sync();
    return this;
  }

  set(options: Omit<DeckOptions, "effects">) {
    if (options.mood && options.mood in MOODS) this.opts.mood = options.mood;
    if (options.palette && options.palette in PALETTES) this.opts.palette = options.palette;
    if (options.motion) this.opts.motion = options.motion;
    if (options.scale && options.scale > 0) this.opts.scale = options.scale;
    if ("ink" in options) this.opts.ink = options.ink;
    if ("zIndex" in options) this.opts.zIndex = options.zIndex;
    if (options.dates !== undefined) {
      this.opts.dates = options.dates;
      this.window = windowFrom(options.dates);
    }
    this.takeDown(); // geometry and counts depend on these, so rebuild from scratch
    this.sync();
    return this;
  }

  pack() {
    this.packed = true;
    clearInterval(this.clock);
    this.motionQuery?.removeEventListener?.("change", this.refresh);
    this.takeDown();
  }

  private still(): boolean {
    if (this.opts.motion === "full") return false;
    if (this.opts.motion === "reduce") return true;
    return !!this.motionQuery?.matches;
  }

  private takeDown() {
    this.up.forEach((teardown) => teardown());
    this.up.clear();
    this.layer?.remove();
    this.layer = null;
    this.scene = null;
  }

  private ensureScene(still: boolean): Scene {
    if (this.scene && this.scene.still === still && this.layer?.isConnected) return this.scene;
    if (this.scene && this.scene.still !== still) this.takeDown(); // moving parts differ: rebuild
    injectStyles();
    const mood = MOODS[this.opts.mood];
    const layer = this.layer ?? document.createElement("div");
    layer.className = still ? "xm-layer xm-still" : "xm-layer";
    layer.setAttribute("aria-hidden", "true");
    const scale = mood.scale * this.opts.scale;
    layer.style.setProperty("--xm-scale", String(scale));
    layer.style.setProperty("--xm-opacity", String(mood.opacity));
    if (this.opts.ink) layer.style.setProperty("--xm-ink", this.opts.ink);
    if (this.opts.zIndex !== undefined) layer.style.setProperty("--xm-z", String(this.opts.zIndex));
    if (!layer.firstChild) layer.innerHTML = SHARED_DEFS;
    document.body.appendChild(layer);
    this.layer = layer;
    this.scene = { layer, mood, palette: PALETTES[this.opts.palette], scale, still };
    return this.scene;
  }

  private sync() {
    if (this.packed || !document.body) return;
    const still = this.still();
    const target = new Set<DecorationName>();
    if (isFestive(this.window, new Date())) {
      for (const n of this.wanted) if (!(still && DECORATIONS[n].moving)) target.add(n);
    }

    this.up.forEach((teardown, n) => {
      if (!target.has(n)) {
        teardown();
        this.up.delete(n);
      }
    });
    if (target.size === 0) {
      this.takeDown();
      return;
    }
    const scene = this.ensureScene(still);
    // Mount in a fixed order so DOM order is stable regardless of how they were asked for.
    for (const n of ALL) if (target.has(n) && !this.up.has(n)) this.up.set(n, DECORATIONS[n].mount(scene));
  }
}

/** Deck the halls: put decorations up on the page and get a handle to change them later. */
export function deck(options: DeckOptions = {}): Halls {
  return new HallsImpl(options);
}
