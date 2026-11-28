// Small drawing toolkit shared by the artwork. Everything renders to SVG strings.

export const svg = (viewBox: string, body: string, attrs = "") =>
  `<svg viewBox="${viewBox}" ${attrs} aria-hidden="true" focusable="false">${body}</svg>`;

export const pick = <T>(list: readonly T[], i: number): T => list[((i % list.length) + list.length) % list.length];

export const between = (lo: number, hi: number) => lo + Math.random() * (hi - lo);

const f = (n: number) => +n.toFixed(1);

/** A point and unit tangent on a quadratic Bézier at t. */
function onCurve(x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, t: number) {
  const u = 1 - t;
  const x = u * u * x0 + 2 * u * t * cx + t * t * x1;
  const y = u * u * y0 + 2 * u * t * cy + t * t * y1;
  const dx = 2 * u * (cx - x0) + 2 * t * (x1 - cx);
  const dy = 2 * u * (cy - y0) + 2 * t * (y1 - cy);
  const len = Math.hypot(dx, dy) || 1;
  return { x, y, dx: dx / len, dy: dy / len };
}

export function pointOn(x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, t: number) {
  return onCurve(x0, y0, cx, cy, x1, y1, t);
}

/**
 * Pine needles fanned out along a curve. Needles of the same shade are merged
 * into one <path> so a long garland stays at a handful of DOM nodes.
 */
export function pine(
  curve: [number, number, number, number, number, number],
  opts: { count: number; length: number; taper?: number; width?: number },
): string {
  const shades = ["#1f5f33", "#2c7a43", "#3a9254"];
  const d = ["", "", ""];
  for (let i = 0; i <= opts.count; i++) {
    const t = i / opts.count;
    const p = onCurve(...curve, t);
    const len = opts.length * (1 - (opts.taper ?? 0) * t) * between(0.8, 1.15);
    for (const side of [-1, 1]) {
      const angle = side * between(0.7, 1.15);
      // rotate the tangent towards the normal by `angle` radians
      const nx = p.dx * Math.cos(angle) - p.dy * Math.sin(angle);
      const ny = p.dx * Math.sin(angle) + p.dy * Math.cos(angle);
      d[(i + (side > 0 ? 1 : 0)) % 3] += `M${f(p.x)} ${f(p.y)}l${f(nx * len)} ${f(ny * len)}`;
    }
  }
  const w = opts.width ?? 2.2;
  return d.map((path, i) => `<path d="${path}" stroke="${shades[i]}" stroke-width="${w}" stroke-linecap="round"/>`).join("");
}

/** A ribbon bow centred on (x, y). */
export function bow(x: number, y: number, size: number, color: string, shade: string): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${size})">` +
    `<path d="M0 0L-7 11L-3 10.5L-1.5 13ZM0 0L7 11L3 10.5L1.5 13Z" fill="${shade}"/>` +
    `<path d="M0 0C-11 -11 -19 -4 -14 1C-10 4 -4 1.5 0 0ZM0 0C11 -11 19 -4 14 1C10 4 4 1.5 0 0Z" fill="${color}" stroke="${shade}" stroke-width=".8"/>` +
    `<circle r="2.7" fill="${shade}"/></g>`
  );
}

/** A four-pointed glint centred on the origin, radius 10. */
export const GLINT = "M0-10C1-2 2-1 10 0C2 1 1 2 0 10C-1 2-2 1-10 0C-2-1-1-2 0-10Z";

/** Six-armed ice crystal, radius 10, centred on the origin. */
export const CRYSTAL = (() => {
  let d = "";
  for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI) / 3;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const at = (r: number, off: number) => {
      const b = a + off;
      return `${f(c * r)} ${f(s * r)}l${f(Math.cos(b) * 3.6)} ${f(Math.sin(b) * 3.6)}`;
    };
    d += `M0 0L${f(c * 10)} ${f(s * 10)}M${at(5.6, 0.7)}M${at(5.6, -0.7)}`;
  }
  return d;
})();

/** Gradients shared by every bauble in the document (they are colour-neutral). */
export const SHARED_DEFS = svg(
  "0 0 0 0",
  `<defs>` +
    `<radialGradient id="xm-shine" cx=".34" cy=".3" r=".55"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".4" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="xm-shade" cx=".42" cy=".38" r=".7"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></radialGradient>` +
    `</defs>`,
  'class="xm-defs" width="0" height="0"',
);
