import { between } from "../art/kit";
import { CRYSTAL_SVG } from "../art/scenery";
import { node, type Decoration } from "./base";

/** Snowfall: soft round flakes plus the odd spinning crystal, pushed by the mood's wind. */
export const snow: Decoration = {
  moving: true,
  mount({ layer, mood }) {
    // Each flake is its own composited layer, so narrow screens get fewer.
    const share = Math.min(1, Math.max(0.4, window.innerWidth / 1280));
    const count = Math.round(mood.flakes * share);
    let html = "";
    for (let i = 0; i < count; i++) {
      const crystal = Math.random() < 0.18;
      const size = crystal ? between(9, 16) : between(2.5, 6.5);
      const fall = between(8, 17) * mood.fall;
      const vars =
        `left:${between(-mood.wind, 100).toFixed(1)}%;--size:${size.toFixed(1)}px;--wind:${mood.wind}vw;` +
        `--sway:${between(8, 34).toFixed(0)}px;--spin:${crystal ? between(-360, 360).toFixed(0) : 0}deg;` +
        `opacity:${between(0.55, 1).toFixed(2)};animation-duration:${fall.toFixed(1)}s;animation-delay:-${between(0, fall).toFixed(1)}s`;
      html += crystal ? `<i class="xm-crystal" style="${vars}">${CRYSTAL_SVG}</i>` : `<i style="${vars}"></i>`;
    }
    const sky = node("xm-snow", html);
    layer.appendChild(sky);
    return () => sky.remove();
  },
};

/** Glittering dust that trails the mouse pointer. Touch input is ignored. */
export const sparkle: Decoration = {
  moving: true,
  mount({ layer }) {
    const POOL = 22;
    const box = node("xm-sparkle");
    const motes: HTMLElement[] = [];
    for (let i = 0; i < POOL; i++) {
      const m = document.createElement("i");
      if (i % 3 === 0) m.className = "xm-mote-star";
      box.appendChild(m);
      motes.push(m);
    }
    layer.appendChild(box);

    let turn = 0;
    let last = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || document.hidden) return;
      const now = performance.now();
      if (now - last < 32) return;
      last = now;
      const m = motes[turn++ % POOL];
      const dx = between(-18, 18);
      const dy = between(18, 46);
      if (typeof m.animate !== "function") return;
      m.animate(
        [
          { transform: `translate(${e.clientX}px,${e.clientY}px) scale(1)`, opacity: 1 },
          { transform: `translate(${e.clientX + dx}px,${e.clientY + dy}px) scale(.2) rotate(${dx * 6}deg)`, opacity: 0 },
        ],
        { duration: between(650, 1000), easing: "cubic-bezier(.2,.6,.4,1)" },
      );
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      box.remove();
    };
  },
};
