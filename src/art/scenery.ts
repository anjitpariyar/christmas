import type { Palette } from "../moods";
import { CRYSTAL, GLINT, between, bow, pick, pine, svg } from "./kit";

// ── Hanging bauble ───────────────────────────────────────────────────────────

/** A horizontal band clipped to a circle of radius r, between heights y1 < y2. */
function band(r: number, y1: number, y2: number): string {
  const x1 = Math.sqrt(r * r - y1 * y1).toFixed(1);
  const x2 = Math.sqrt(r * r - y2 * y2).toFixed(1);
  return `M-${x1} ${y1}H${x1}A${r} ${r} 0 0 1 ${x2} ${y2}H-${x2}A${r} ${r} 0 0 1 -${x1} ${y1}Z`;
}

export function bauble(color: string, style: number): string {
  const R = 26;
  let pattern = "";
  if (style === 1) pattern = `<path d="${band(R, -9, -3)}${band(R, 5, 11)}" fill="#fff" opacity=".85"/>`;
  if (style === 2)
    pattern = `<g fill="#fff" opacity=".9">${[[-12, -8], [6, -14], [14, 4], [-4, 6], [-14, 12], [6, 18]]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`)
      .join("")}</g>`;
  if (style === 3) pattern = `<path d="${GLINT}" transform="scale(1.3)" fill="#ffe27a"/>`;
  return svg(
    "-30 -40 60 70",
    `<circle cx="0" cy="-35" r="3" fill="none" stroke="#b8962e" stroke-width="1.5"/>` +
      `<rect x="-7" y="-32" width="14" height="7" rx="1.5" fill="#d9b44a"/>` +
      `<path d="M-4-32v7M0-32v7M4-32v7" stroke="#a8862a" stroke-width=".8"/>` +
      `<circle r="${R}" fill="${color}"/>${pattern}` +
      `<circle r="${R}" fill="url(#xm-shade)"/><circle r="${R}" fill="url(#xm-shine)"/>` +
      `<ellipse cx="-10" cy="-12" rx="5" ry="2.6" transform="rotate(-35 -10 -12)" fill="#fff" opacity=".75"/>`,
  );
}

// ── Holly sprig for the top corners ──────────────────────────────────────────

const HOLLY_LEAF = "M0 0Q8-4 13-11Q18-5 26-12Q32-5 40-10Q44-3 52 0Q44 3 40 10Q32 5 26 12Q18 5 13 11Q8 4 0 0Z";

export function hollySprig(): string {
  const leaf = (rot: number, fill: string) =>
    `<g transform="translate(34 30) rotate(${rot})"><path d="${HOLLY_LEAF}" fill="${fill}" stroke="#0f4a22" stroke-width="1"/><path d="M3 0H48" stroke="#0f4a22" stroke-width="1.1"/></g>`;
  const berry = (x: number, y: number) =>
    `<circle cx="${x}" cy="${y}" r="5.4" fill="#c8102e"/><circle cx="${x - 1.7}" cy="${y - 1.8}" r="1.5" fill="#fff" opacity=".75"/>`;
  return svg(
    "0 0 130 130",
    `<g fill="none">${pine([-6, 10, 60, 28, 128, 4], { count: 34, length: 13, taper: 0.5 })}${pine(
      [10, -6, 28, 60, 4, 128],
      { count: 34, length: 13, taper: 0.5 },
    )}</g>` +
      leaf(8, "#1c7a3a") +
      leaf(58, "#22883f") +
      leaf(104, "#1a6e34") +
      berry(34, 30) +
      berry(43, 26) +
      berry(32, 40),
  );
}

// ── Santa's sleigh, led by a reindeer with a glowing nose ────────────────────

function reindeer(x: number, y: number, nose: boolean): string {
  return (
    `<g transform="translate(${x} ${y})">` +
    `<ellipse cx="30" cy="40" rx="20" ry="8"/><path d="M44 36L52 21L57 24L50 40Z"/>` +
    `<ellipse cx="57" cy="21" rx="6.5" ry="4"/><path d="M12 36l-6-4 3 7z"/>` +
    `<g fill="none" stroke="currentColor" stroke-linecap="round">` +
    `<path stroke-width="2" d="M54 17L50 7M51.5 11L46 9M58 17L61 7M59.8 11L65 9"/>` +
    `<path stroke-width="3.2" d="M16 44L7 53M22 46L18 57M38 46L47 54M43 44L54 49"/></g>` +
    (nose ? `<circle class="xm-nose" cx="63.5" cy="21" r="5" fill="#ff2a2a" opacity=".35"/><circle cx="63.5" cy="21" r="2.4" fill="#ff3b3b"/>` : "") +
    `</g>`
  );
}

export const SLEIGH = svg(
  "-90 -6 360 96",
  `<g class="xm-dust" fill="#ffd968">` +
    [[-12, 52, 0.55], [-30, 44, 0.4], [-46, 58, 0.5], [-64, 48, 0.32], [-82, 55, 0.28]]
      .map(([x, y, s], i) => `<path d="${GLINT}" transform="translate(${x} ${y}) scale(${s})" style="animation-delay:${-i * 0.23}s"/>`)
      .join("") +
    `</g>` +
    `<g fill="currentColor">${reindeer(148, 6, false)}${reindeer(200, 0, true)}` +
    `<path d="M15 62H95Q110 62 112 40H100Q98 52 85 52H40L30 30H15Z"/>` +
    `<circle cx="34" cy="38" r="11"/><rect x="27" y="22" width="8" height="8" rx="1" transform="rotate(-12 31 26)"/>` +
    `<rect x="36" y="24" width="6" height="6" rx="1" transform="rotate(10 39 27)"/>` +
    `<circle cx="60" cy="40" r="12"/><circle cx="64" cy="24" r="7"/>` +
    `<path d="M57 21L71 19L60 7Z"/><circle cx="59" cy="6" r="2.6"/></g>` +
    `<g fill="none" stroke="currentColor" stroke-linecap="round">` +
    `<path stroke-width="3" d="M-2 72H100Q116 72 119 58M-2 72Q-8 72-8 66M30 62V72M80 62V72"/>` +
    `<path stroke-width="1.4" d="M108 46Q140 46 170 46M108 46Q170 40 222 40"/></g>`,
);

// ── Decorated tree ───────────────────────────────────────────────────────────

const TREE_BAUBLES: [number, number][] = [[54, 46], [66, 40], [48, 76], [72, 70], [60, 92], [40, 118], [84, 112], [62, 128]];
const TREE_LIGHTS: [number, number][] = [
  [64, 24], [53, 31], [44, 56], [58, 58], [70, 52], [36, 90], [50, 96], [64, 96], [78, 88], [30, 126], [46, 132], [62, 134], [78, 130], [92, 122],
];

export function tree(palette: Palette): string {
  const tier = (top: number, base: number, half: number, fill: string, shade: string) => {
    const l = 60 - half;
    const step = (half * 2) / 4;
    let edge = "";
    for (let i = 4; i > 0; i--) edge += `Q${60 - half + step * (i - 0.5)} ${base + 5} ${l + step * (i - 1)} ${base}`;
    return (
      `<path d="M60 ${top}L${60 + half} ${base}${edge}Z" fill="${fill}"/>` +
      `<path d="M60 ${top}L${60 + half} ${base}Q${60 + half - step / 2} ${base + 5} ${60 + step} ${base}L60 ${base - 4}Z" fill="${shade}" opacity=".55"/>` +
      `<path d="M${l} ${base}Q${l + step / 2} ${base + 5} ${l + step} ${base}" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".85"/>`
    );
  };
  return svg(
    "0 0 120 160",
    `<rect x="52" y="136" width="16" height="20" rx="2" fill="#6b4423"/>` +
      tier(50, 140, 44, "#1e6b35", "#123f20") +
      tier(28, 102, 34, "#237a3d", "#154a26") +
      tier(8, 64, 22, "#2a8a45", "#18562b") +
      `<g fill="none" stroke="#e8c547" stroke-width="1.8" opacity=".9"><path d="M45 50Q60 58 75 44M30 86Q60 100 88 80M24 122Q62 140 98 116"/></g>` +
      TREE_BAUBLES.map(
        ([x, y], i) =>
          `<circle cx="${x}" cy="${y}" r="4.6" fill="${pick(palette.baubles, i)}"/><circle cx="${x - 1.5}" cy="${y - 1.6}" r="1.4" fill="#fff" opacity=".7"/>`,
      ).join("") +
      TREE_LIGHTS.map(
        ([x, y], i) =>
          `<circle class="xm-twinkle" cx="${x}" cy="${y}" r="2.1" fill="${pick(palette.bulbs, i)}" style="animation-delay:${(-between(0, 2.4)).toFixed(2)}s"/>`,
      ).join("") +
      `<g class="xm-topper"><circle cx="60" cy="8" r="9" fill="#ffd968" opacity=".35"/><path d="${GLINT}" transform="translate(60 8) scale(1.05)" fill="#ffd23f"/></g>`,
  );
}

// ── A pile of presents ───────────────────────────────────────────────────────

export const PRESENTS = svg(
  "0 0 130 92",
  // big red box
  `<rect x="2" y="42" width="62" height="48" rx="2" fill="#b3202a"/><rect x="0" y="35" width="66" height="10" rx="2" fill="#8f1820"/>` +
    `<rect x="29" y="35" width="8" height="55" fill="#e8c547"/><rect x="2" y="60" width="62" height="7" fill="#e8c547"/>` +
    bow(33, 35, 1, "#f2d15c", "#b8962e") +
    // green box
    `<rect x="68" y="54" width="50" height="36" rx="2" fill="#1f6b3b"/><rect x="66" y="47" width="54" height="9" rx="2" fill="#17542d"/>` +
    `<rect x="89" y="47" width="7" height="43" fill="#d0252e"/><rect x="68" y="68" width="50" height="6" fill="#d0252e"/>` +
    bow(92.5, 47, 0.85, "#e0373f", "#9c1a20") +
    // small spotted box on top, which wiggles now and then
    `<g class="xm-wiggle"><rect x="20" y="14" width="34" height="22" rx="2" fill="#eef3fa"/>` +
    `<g fill="#3f74c9">${[[25, 19], [33, 27], [45, 18], [49, 30], [27, 31], [40, 33]]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8"/>`)
      .join("")}</g>` +
    `<rect x="18" y="9" width="38" height="7" rx="1.5" fill="#dde6f2"/><rect x="34" y="9" width="6" height="27" fill="#2b5fae"/>` +
    bow(37, 9, 0.7, "#3f74c9", "#22488a") +
    `</g>`,
);

// ── Snowman who waves, blinks and tips his hat ───────────────────────────────

export const SNOWMAN = svg(
  "0 0 100 130",
  `<ellipse cx="50" cy="126" rx="34" ry="4" fill="#000" opacity=".12"/>` +
    `<g fill="#fdfeff" stroke="#c8d4e3" stroke-width="1.5"><circle cx="50" cy="100" r="26"/><circle cx="50" cy="64" r="19"/><circle cx="50" cy="36" r="14"/></g>` +
    `<g stroke="#6b4423" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M33 62L12 50M18 54L12 46"/></g><circle cx="11" cy="49" r="3.6" fill="#c4161c"/>` +
    `<g class="xm-wave"><path d="M67 62L88 46M82 51L88 42" stroke="#6b4423" stroke-width="2.4" stroke-linecap="round" fill="none"/><circle cx="89" cy="45" r="3.6" fill="#c4161c"/></g>` +
    `<g class="xm-blink" fill="#222"><circle cx="45" cy="33" r="1.9"/><circle cx="55" cy="33" r="1.9"/></g>` +
    `<path d="M50 37L63 40L50 41.5Z" fill="#f08a24"/>` +
    `<g fill="#333">${[[44, 43], [47, 44.6], [50, 45], [53, 44.6], [56, 43]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9"/>`).join("")}` +
    `<circle cx="50" cy="58" r="2"/><circle cx="50" cy="67" r="2"/><circle cx="50" cy="92" r="2.2"/><circle cx="50" cy="104" r="2.2"/></g>` +
    `<path d="M36 47Q50 53 64 47L64 52Q50 58 36 52Z" fill="#c4161c"/>` +
    `<path class="xm-scarf" d="M57 50L63 70L56 71L52 52Z" fill="#9c1016"/>` +
    `<g class="xm-hat"><rect x="34" y="21" width="32" height="4" rx="1" fill="#1d1d1d"/><rect x="38" y="2" width="24" height="20" rx="1" fill="#1d1d1d"/>` +
    `<rect x="38" y="15" width="24" height="4" fill="#c4161c"/><ellipse cx="44" cy="15" rx="3.2" ry="1.6" fill="#1c7a3a"/><circle cx="47" cy="15.5" r="1.6" fill="#ff3040"/></g>`,
);

// ── Snowdrift along the bottom edge ──────────────────────────────────────────

export const DRIFT = svg(
  "0 0 1000 100",
  `<path d="M0 58C120 20 220 30 330 50C450 72 560 22 690 38C800 52 900 26 1000 42V100H0Z" fill="#dbe7f3"/>` +
    `<path d="M0 76C90 50 200 56 300 68C420 82 520 48 650 60C760 70 880 52 1000 64V100H0Z" fill="var(--xmas-snow,#fff)" stroke="#c6d4e4" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`,
  'preserveAspectRatio="none"',
);

// ── Snowflake crystal, a glint for the night sky ─────────────────────────────

export const CRYSTAL_SVG = svg(
  "-12 -12 24 24",
  `<path d="${CRYSTAL}" stroke="rgba(70,100,140,.35)" stroke-width="3" stroke-linecap="round" fill="none"/>` +
    `<path d="${CRYSTAL}" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" fill="none"/>`,
);

export const GLINT_SVG = svg("-10 -10 20 20", `<path d="${GLINT}" fill="currentColor"/>`);
