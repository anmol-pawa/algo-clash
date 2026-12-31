import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";
import { joinTree, makeStemTree, makeTree, treeLiteral, type N, type TreeShape } from "../../../../lib/content/treegen";

const lit = (t: N | null): string[] => [treeLiteral(t)];
const mk = (r: Rng, n: number, shape: TreeShape) => lit(makeTree(r, n, shape, 0, 9));
/** A chain of `stem` nodes that ends in a fork with two chains of `arm` nodes each. */
const lowFork = (r: Rng, stem: number, arm: number): N => {
  let t = joinTree(0, makeTree(r, arm, "left", 0, 9), makeTree(r, arm, "right", 0, 9));
  for (let i = 0; i < stem; ++i) t = i % 2 ? joinTree(r.int(0, 9), t, null) : joinTree(r.int(0, 9), null, t);
  return t;
};

export const gen: GenModule = {
  small: (r) => (r.int(0, 3) === 0 ? lit(lowFork(r, r.int(0, 3), r.int(0, 3))) : mk(r, r.int(1, 11), "random")),
  groups: {
    basic: [["[1,2,3,4,5]"], ["[1,2,null,3,4,5,null,null,6]"], ["[1,2]"], (r) => mk(r, 12, "random"), (r) => mk(r, 7, "complete")],
    edge: [["[5]"], ["[1,null,2]"], ["[1,2,3]"], ["[1,2,null,3]"], ["[1,null,2,3]"], ["[2,2,2,2,2]"]],
    adversarial: [
      // The longest path turns far below the root.
      (r) => lit(lowFork(r, 1, 5)),
      (r) => lit(lowFork(r, 30, 60)),
      // The longest path misses the root even though the root has two children.
      (r) => lit(joinTree(1, lowFork(r, 2, 40), makeTree(r, 5, "right", 0, 9))),
      // The longest path starts at the root of a chain.
      (r) => mk(r, 300, "zigzag"),
      (r) => mk(r, 400, "random"),
      (r) => lit(makeStemTree(r, 20, 127, "left", 0, 9)),
    ],
    perf: [
      (r) => lit(makeStemTree(r, 2900, 1048575, "left", 0, 9)),
      (r) => lit(makeStemTree(r, 2900, 262143, "zigzag", 0, 9)),
      (r) => lit(lowFork(r, 1000, 1900)),
    ],
  },
};
