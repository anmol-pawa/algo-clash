import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";
import { joinTree, makeStemTree, makeTree, treeLiteral, type TreeShape } from "../../../../lib/content/treegen";

const mk = (r: Rng, n: number, shape: TreeShape) => [treeLiteral(makeTree(r, n, shape, -9, 9))];

export const gen: GenModule = {
  small: (r) => mk(r, r.int(0, 9), "random"),
  groups: {
    basic: [["[5,3,8,1,4]"], ["[1,2]"], ["[1,2,3,null,4]"], (r) => mk(r, 10, "random")],
    edge: [["[]"], ["[7]"], ["[1,null,2]"], ["[4,4,4]"], ["[1,2,null,3]"], ["[1,2,null,null,3]"]],
    adversarial: [
      // Swapping only the root's children, or only the values, looks right on small full trees.
      ["[1,2,3,4,5,6,7]"],
      ["[1,2,3,4,null,null,5,6]"],
      // One heavy side, one light side.
      (r) => [treeLiteral(joinTree(0, makeTree(r, 150, "random", -9, 9), makeTree(r, 3, "right", -9, 9)))],
      (r) => mk(r, 300, "zigzag"),
      (r) => mk(r, 400, "random"),
    ],
    perf: [
      (r) => mk(r, 3000, "left"),
      (r) => mk(r, 3000, "zigzag"),
      (r) => mk(r, 65535, "complete"),
      (r) => [treeLiteral(makeStemTree(r, 2900, 32767, "right", 0, 9))],
    ],
  },
};
