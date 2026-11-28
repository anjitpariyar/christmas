import type { Mood, Palette } from "../moods";

export interface Scene {
  /** The fixed, click-through layer every decoration lives in. */
  layer: HTMLElement;
  mood: Mood;
  palette: Palette;
  /** Overall size factor (mood × user scale) for geometry drawn in JS. */
  scale: number;
  /** Visitor prefers reduced motion: keep decorations, drop movement. */
  still: boolean;
}

/** What a mounted decoration hands back: a way to take it down again. */
export type Teardown = () => void;

export interface Decoration {
  /** Moving decorations are left out entirely when the visitor prefers reduced motion. */
  moving: boolean;
  mount(scene: Scene): Teardown;
}

export function node(className: string, html = "", style = ""): HTMLElement {
  const el = document.createElement("div");
  el.className = className;
  if (html) el.innerHTML = html;
  if (style) el.setAttribute("style", style);
  return el;
}

/** Rebuilds something when the viewport size settles. */
export function whenResized(rebuild: () => void): Teardown {
  let pending: ReturnType<typeof setTimeout> | undefined;
  const handler = () => {
    clearTimeout(pending);
    pending = setTimeout(rebuild, 180);
  };
  window.addEventListener("resize", handler);
  return () => {
    clearTimeout(pending);
    window.removeEventListener("resize", handler);
  };
}

/**
 * Calls `visit` at random intervals within `gap` (ms, stretched by the mood's
 * rarity) for as long as the page is visible. Visitors are short-lived nodes, one at a time,
 * removed when their CSS animation ends, or after `lifetime` as a backstop.
 */
export function visits(
  scene: Scene,
  gap: [number, number],
  lifetime: number,
  visit: () => HTMLElement,
  firstAfter = 0.35,
): Teardown {
  const present = new Map<HTMLElement, ReturnType<typeof setTimeout>>();
  let next: ReturnType<typeof setTimeout> | undefined;

  const leave = (el: HTMLElement) => {
    const backstop = present.get(el);
    if (backstop === undefined) return;
    clearTimeout(backstop);
    present.delete(el);
    el.remove();
  };

  const plan = (factor: number) => {
    const wait = (gap[0] + Math.random() * (gap[1] - gap[0])) * scene.mood.rarity * factor;
    next = setTimeout(arrive, wait);
  };

  const arrive = () => {
    // A new visitor waits until the last one has gone and the tab is in view.
    if (!document.hidden && present.size === 0) {
      const el = visit();
      el.addEventListener("animationend", (e) => e.target === el && leave(el));
      present.set(el, setTimeout(() => leave(el), lifetime));
      scene.layer.appendChild(el);
    }
    plan(1);
  };

  plan(firstAfter);
  return () => {
    clearTimeout(next);
    present.forEach((backstop, el) => {
      clearTimeout(backstop);
      el.remove();
    });
    present.clear();
  };
}

/** Marks the layer while a decoration is up, so CSS can arrange neighbours around it. */
export function flag(scene: Scene, name: string): Teardown {
  scene.layer.classList.add(`with-${name}`);
  return () => scene.layer.classList.remove(`with-${name}`);
}
