import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";
import { joinTree, makeStemTree, makeTree, treeLiteral, type N, type TreeShape } from "../../../../lib/content/treegen";

const lit = (t: N | null, slack: number): string[] => [treeLiteral(t), String(slack)];
const mk = (r: Rng, n: number, shape: TreeShape, slack: number) => lit(makeTree(r, n, shape, 0, 9), slack);

export const gen: GenModule = {
  small: (r) => mk(r, r.int(0, 11), r.pick(["random", "random", "random", "left", "zigzag", "complete"] as const), r.int(0, 3)),
  groups: {
    basic: [["[1,2,null,3]", "1"], ["[1,2,null,3]", "0"], ["[4,2,6,1,3]", "1"], ["[1,2,2,3,null,null,3,4,null,null,4]", "1"], (r) => mk(r, 12, "random", 1)],
    edge: [["[]", "0"], ["[1]", "0"], ["[1,2]", "0"], ["[1,2]", "1"], ["[1,null,2]", "0"], ["[1,2,3]", "0"], ["[1,2,null,3]", "3000"]],
    adversarial: [
      // The root is level; every swaying fork is deeper down.
      (r) => lit(joinTree(1, makeTree(r, 40, "left", 0, 9), makeTree(r, 40, "right", 0, 9)), 1),
      // Differences land exactly on the slack.
      (r) => mk(r, 50, "left", 7),
      // The shallowest leaf on each side says nothing about the height.
      (r) => lit(joinTree(1, joinTree(2, null, makeTree(r, 1, "left", 0, 9)), joinTree(3, joinTree(4, null, null), makeTree(r, 30, "zigzag", 0, 9))), 2),
      (r) => mk(r, 400, "random", 0),
      (r) => mk(r, 400, "random", 2),
      (r) => mk(r, 300, "complete", 0),
    ],
    perf: [
      (r) => lit(makeStemTree(r, 2900, 1048575, "left", 0, 9), 1),
      (r) => lit(makeStemTree(r, 2900, 262143, "zigzag", 0, 9), 0),
      (r) => lit(makeStemTree(r, 2900, 8191, "right", 0, 9), 1000),
      (r) => mk(r, 65000, "complete", 0),
    ],
  },
};
