import type { GenModule } from "../../../../lib/content/native";
import type { Rng } from "../../../../lib/content/rng";
import { joinTree, makeStemTree, makeTree, mirrorTree, treeLiteral, type N } from "../../../../lib/content/treegen";

/** A symmetric tree whose left half is `half`. */
const paired = (half: N | null, val = 1): N => joinTree(val, half, mirrorTree(half));
const lit = (t: N | null): string[] => [treeLiteral(t)];
/** The last node reached by always stepping into an existing child, left first. */
const tip = (t: N): N => {
  let at = t;
  for (let next = at.left ?? at.right; next; next = at.left ?? at.right) at = next;
  return at;
};
/** A symmetric tree with one value changed at the tip of the left half. */
const spoiled = (half: N): N => {
  const t = paired(half);
  t.left = cloneTree(half);
  tip(t.left).val += 1;
  return t;
};
function cloneTree(t: N): N {
  return mirrorTree(mirrorTree(t)) as N;
}
const tree = (r: Rng, n: number) => makeTree(r, n, "random", 0, 9) as N;

export const gen: GenModule = {
  small: (r) => {
    const kind = r.int(0, 3);
    const half = makeTree(r, r.int(0, 5), "random", 0, r.pick([0, 1, 9]));
    if (kind === 0 || !half) return lit(paired(half));
    if (kind === 1) return lit(spoiled(half));
    // Same half on both sides: symmetric only if the half itself is.
    if (kind === 2) return lit(joinTree(1, half, half));
    return lit(makeTree(r, r.int(1, 7), "random", 0, 1));
  },
  groups: {
    basic: [["[1,2,2,3,4,4,3]"], ["[1,2,2,null,3,null,3]"], ["[6,2,5]"], (r) => lit(paired(tree(r, 6))), (r) => lit(spoiled(tree(r, 6)))],
    edge: [["[]"], ["[1]"], ["[1,2]"], ["[1,null,2]"], ["[1,2,2]"], ["[1,2,2,3,null,null,3]"], ["[1,2,2,3,null,null,4]"]],
    adversarial: [
      // The in-order value sequence is a palindrome, but the tree is not symmetric.
      ["[1,2,2,2,null,2]"],
      // Equal halves rather than mirrored halves.
      ["[1,2,2,3,4,3,4]"],
      // The two outer pairs match; the inner pair does not.
      ["[1,2,2,3,4,5,3]"],
      (r) => lit(spoiled(tree(r, 150))),
      (r) => lit(paired(tree(r, 150))),
      (r) => { const h = tree(r, 80); return lit(joinTree(1, h, h)); },
      // All values equal, so only the shape can tell the halves apart.
      (r) => { const h = makeTree(r, 80, "random", 5, 5); return lit(joinTree(5, h, h)); },
    ],
    perf: [
      (r) => lit(paired(makeTree(r, 32767, "complete", 0, 9))),
      (r) => lit(paired(makeStemTree(r, 2900, 8191, "left", 0, 9))),
      (r) => lit(spoiled(makeStemTree(r, 2900, 8191, "zigzag", 0, 9) as N)),
      (r) => lit(paired(makeTree(r, 2999, "zigzag", 0, 9))),
    ],
  },
};
