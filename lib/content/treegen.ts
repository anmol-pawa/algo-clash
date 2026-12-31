/** Level-order tree literals for problem generators (pure; seeded by the caller's Rng). */
import type { Rng } from "./rng";

export interface N { val: number; left: N | null; right: N | null }

/** LeetCode level-order literal: `null` for missing children, trailing nulls trimmed. */
export function treeLiteral(root: N | null): string {
  if (!root) return "[]";
  const out: (number | null)[] = [];
  const q: (N | null)[] = [root];
  for (let i = 0; i < q.length; ++i) {
    const n = q[i];
    if (!n) { out.push(null); continue; }
    out.push(n.val);
    q.push(n.left, n.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return `[${out.map((v) => (v === null ? "null" : String(v))).join(",")}]`;
}

export type TreeShape = "random" | "left" | "right" | "zigzag" | "complete";

/** A tree with `n` nodes, values in [lo, hi], of the requested shape. */
export function makeTree(r: Rng, n: number, shape: TreeShape, lo: number, hi: number): N | null {
  if (n <= 0) return null;
  const nodes: N[] = [];
  const mk = (): N => ({ val: r.int(lo, hi), left: null, right: null });
  nodes.push(mk());
  const open: N[] = [nodes[0]];
  for (let i = 1; i < n; ++i) {
    const c = mk();
    const parent = shape === "complete" ? nodes[(i - 1) >> 1] : shape === "random" ? open[r.int(0, open.length - 1)] : nodes[i - 1];
    let side: "left" | "right";
    if (shape === "complete") side = i % 2 === 1 ? "left" : "right";
    else if (shape === "left") side = "left";
    else if (shape === "right") side = "right";
    else if (shape === "zigzag") side = i % 2 === 1 ? "left" : "right";
    else side = parent.left === null && (parent.right !== null || r.next() < 0.5) ? "left" : parent.right === null ? "right" : "left";
    parent[side] = c;
    nodes.push(c);
    if (shape !== "random") continue; // only random trees pick from `open`; keeping it up to date is quadratic
    open.push(c);
    if (parent.left && parent.right) open.splice(open.indexOf(parent), 1);
  }
  return nodes[0];
}

/** A chain of `stem` nodes with a complete tree of `bush` nodes hanging from its last node. Recomputing heights at every node costs about stem * bush. */
export function makeStemTree(r: Rng, stem: number, bush: number, shape: "left" | "right" | "zigzag", lo: number, hi: number): N | null {
  const root = makeTree(r, stem, shape, lo, hi);
  const crown = makeTree(r, bush, "complete", lo, hi);
  if (!root) return crown;
  let end = root;
  for (let next = end.left ?? end.right; next; next = end.left ?? end.right) end = next;
  if (shape === "right") end.right = crown;
  else end.left = crown;
  return root;
}

/** A node with the given subtrees. */
export const joinTree = (val: number, left: N | null, right: N | null): N => ({ val, left, right });

/** A mirrored copy: left and right swapped at every node. */
export function mirrorTree(root: N | null): N | null {
  return root ? { val: root.val, left: mirrorTree(root.right), right: mirrorTree(root.left) } : null;
}
