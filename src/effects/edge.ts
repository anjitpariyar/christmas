import { between, bow, pick, pine, pointOn, svg } from "../art/kit";
import { bauble, hollySprig } from "../art/scenery";
import { flag, node, whenResized, type Decoration, type Scene } from "./base";

/**
 * The top edge is hung in swags: shallow curves between hooks spaced about
 * 210px apart. Garland and lights share this geometry so they drape together.
 */
function swags(scene: Scene) {
  const width = Math.max(320, window.innerWidth);
  // Honour a --xmas-scale set in CSS (it resolves into --s on the layer).
  const css = parseFloat(getComputedStyle(scene.layer).getPropertyValue("--s"));
  const s = (css > 0 ? css : scene.scale) * (width < 640 ? 0.8 : 1);
  const count = Math.max(2, Math.round(width / (210 * s)));
  return { width, s, count, span: width / count, sag: 14 * s };
}

type Curve = [number, number, number, number, number, number];
const curveOf = (i: number, span: number, top: number, sag: number): Curve => [
  i * span, top, (i + 0.5) * span, top + 2 * sag, (i + 1) * span, top,
];

/** Builds an element once and rebuilds it whenever the viewport is resized. */
function draped(scene: Scene, className: string, draw: () => string, name: string) {
  const el = node(className);
  const paint = () => (el.innerHTML = draw());
  paint();
  scene.layer.appendChild(el);
  const unflag = flag(scene, name);
  const stopWatching = whenResized(paint);
  return () => {
    stopWatching();
    unflag();
    el.remove();
  };
}

export const garland: Decoration = {
  moving: false,
  mount(scene) {
    return draped(
      scene,
      "xm-garland",
      () => {
        const { width, s, count, span, sag } = swags(scene);
        const top = 5 * s;
        let body = "";
        for (let i = 0; i < count; i++) {
          body += pine(curveOf(i, span, top, sag), { count: Math.round(span / (4.5 * s)), length: 12 * s, width: 2.2 * s });
        }
        for (let i = 0; i <= count; i++) body += bow(i * span, top + 3 * s, 1.15 * s, "#c4161c", "#7d0d12");
        const height = top + sag + 18 * s;
        return svg(`0 0 ${width} ${height.toFixed(0)}`, `<g fill="none">${body}</g>`, `width="${width}" height="${height.toFixed(0)}"`);
      },
      "garland",
    );
  },
};

const GLASS = "M0 5C6 5 7 14 4 20C2.5 23.5-2.5 23.5-4 20C-7 14-6 5 0 5Z";

export const lights: Decoration = {
  moving: false,
  mount(scene) {
    const { mood, palette } = scene;
    return draped(
      scene,
      mood.chase ? "xm-lights xm-chase" : "xm-lights",
      () => {
        const { width, s, count, span, sag } = swags(scene);
        const top = 11 * s;
        let wire = "";
        let bulbs = "";
        let n = 0;
        for (let i = 0; i < count; i++) {
          const c = curveOf(i, span, top, sag);
          wire += `M${c[0]} ${c[1]}Q${c[2]} ${c[3]} ${c[4]} ${c[5]}`;
          for (const t of [0.14, 0.38, 0.62, 0.86]) {
            const p = pointOn(...c, t);
            const color = pick(palette.bulbs, n);
            const delay = mood.chase ? -(n % 4) * 0.35 : -between(0, 3);
            const timing = `style="animation-delay:${delay.toFixed(2)}s"`;
            bulbs +=
              `<g transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(${s.toFixed(2)})">` +
              `<g class="xm-halo" ${timing}><circle cy="14" r="15" fill="${color}" opacity=".16"/><circle cy="14" r="9" fill="${color}" opacity=".28"/></g>` +
              `<rect x="-3" y="0" width="6" height="6" rx="1" fill="#3a3a3a"/>` +
              `<path d="${GLASS}" fill="${color}"/><path class="xm-dim" d="${GLASS}" fill="#000" ${timing}/>` +
              `<path d="M-2 9Q-3 13-2 16" stroke="#fff" stroke-width="1.3" stroke-linecap="round" fill="none" opacity=".6"/></g>`;
            n++;
          }
        }
        const height = top + sag + 30 * s;
        return svg(
          `0 0 ${width} ${height.toFixed(0)}`,
          `<path d="${wire}" fill="none" stroke="var(--xmas-wire,#2d2d2d)" stroke-width="${(1.6 * s).toFixed(2)}"/>${bulbs}`,
          `width="${width}" height="${height.toFixed(0)}"`,
        );
      },
      "lights",
    );
  },
};

export const holly: Decoration = {
  moving: false,
  mount({ layer }) {
    const art = hollySprig();
    const left = node("xm-holly", art);
    const right = node("xm-holly xm-mirror", art);
    layer.append(left, right);
    return () => {
      left.remove();
      right.remove();
    };
  },
};

/** Glass baubles hung on threads from the top edge, each swinging at its own pace. */
export const baubles: Decoration = {
  moving: false,
  mount({ layer, mood, palette }) {
    const box = node("xm-baubles");
    const n = mood.baubles;
    let html = "";
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n) * 100 + between(-5, 5);
      const len = between(30, 150);
      html +=
        `<div class="xm-bauble" style="left:${x.toFixed(1)}%;--len:${len.toFixed(0)}px">` +
        `<div class="xm-swing" style="animation-duration:${between(3.2, 5.6).toFixed(1)}s;animation-delay:-${between(0, 5).toFixed(1)}s">` +
        `<span class="xm-thread"></span>${bauble(pick(palette.baubles, i + Math.floor(between(0, 5))), i % 4)}</div></div>`;
    }
    box.innerHTML = html;
    layer.appendChild(box);
    return () => box.remove();
  },
};
