import { between } from "../art/kit";
import { DRIFT, PRESENTS, SNOWMAN, tree as treeArt } from "../art/scenery";
import { flag, node, type Decoration, type Teardown } from "./base";

function standing(className: string, art: string, name: string): Decoration {
  return {
    moving: false,
    mount(scene) {
      const el = node(className, art);
      scene.layer.appendChild(el);
      const unflag = flag(scene, name);
      return () => {
        unflag();
        el.remove();
      };
    },
  };
}

/** Snow banked along the bottom of the window. It piles up over the first half-minute. */
export const drifts: Decoration = {
  moving: false,
  mount(scene) {
    let glints = "";
    for (let i = 0; i < 9; i++) {
      glints += `<i style="left:${between(2, 98).toFixed(1)}%;bottom:${between(8, 55).toFixed(0)}%;animation-delay:-${between(0, 4).toFixed(1)}s"></i>`;
    }
    const el = node("xm-drifts", DRIFT + glints);
    scene.layer.appendChild(el);
    const unflag: Teardown = flag(scene, "drifts");
    return () => {
      unflag();
      el.remove();
    };
  },
};

export const tree: Decoration = {
  moving: false,
  mount(scene) {
    return standing("xm-tree", treeArt(scene.palette), "tree").mount(scene);
  },
};

export const presents = standing("xm-presents", PRESENTS, "presents");
export const snowman = standing("xm-snowman", SNOWMAN, "snowman");
