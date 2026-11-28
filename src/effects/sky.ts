import { between } from "../art/kit";
import { GLINT_SVG, SLEIGH } from "../art/scenery";
import { node, visits, type Decoration } from "./base";

/** A night sky of twinkling stars, with a shooting star every so often. */
export const stars: Decoration = {
  moving: false,
  mount(scene) {
    const { layer, mood } = scene;
    let html = "";
    for (let i = 0; i < mood.stars; i++) {
      const glint = Math.random() < 0.3;
      const size = glint ? between(8, 15) : between(2, 4.5);
      html +=
        `<i class="${glint ? "xm-glint" : ""}" style="left:${between(1, 99).toFixed(1)}%;top:${between(2, 52).toFixed(1)}%;` +
        `--size:${size.toFixed(1)}px;animation-duration:${between(2, 5).toFixed(1)}s;animation-delay:-${between(0, 5).toFixed(1)}s">` +
        `${glint ? GLINT_SVG : ""}</i>`;
    }
    const field = node("xm-stars", html);
    layer.appendChild(field);

    const meteors = scene.still
      ? () => {}
      : visits(scene, [9000, 20000], 3000, () =>
          node(
            "xm-meteor",
            "",
            `top:${between(4, 32).toFixed(1)}%;left:${between(30, 95).toFixed(1)}%;--tilt:${(-between(14, 32)).toFixed(0)}deg`,
          ),
        );
    return () => {
      meteors();
      field.remove();
    };
  },
};

/** Santa's sleigh crosses the sky on a gentle arc, trailing stardust. */
export const sleigh: Decoration = {
  moving: true,
  mount(scene) {
    return visits(
      scene,
      [14000, 26000],
      16000,
      () => {
        const westward = Math.random() < 0.5;
        const y0 = between(10, 34);
        return node(
          westward ? "xm-sleigh xm-west" : "xm-sleigh",
          SLEIGH,
          `--y0:${y0.toFixed(1)}vh;--ym:${(y0 - between(4, 10)).toFixed(1)}vh;--y1:${(y0 + between(-6, 8)).toFixed(1)}vh`,
        );
      },
      0.2,
    );
  },
};
