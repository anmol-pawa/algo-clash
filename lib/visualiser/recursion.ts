import type { Frame, MarkKind, TableRow, Trace, TreeNodeView } from "./types";

/**
 * Recursion trees (CUR §6 #5, Recursion Ruins). The tracer really runs the recursion, records every call in
 * DFS order, and lays the finished tree out once so nodes never jump between frames. Each frame reveals the
 * calls made so far: a call on the stack is amber, a returned call is green with its value, and a memo hit is
 * violet and has no children (that missing subtree is the work memoisation saves).
 */

export type RecursionKind = "fib" | "fibMemo" | "power";

export const RECURSION_LIMITS: Record<RecursionKind, { min: number; max: number }> = {
  fib: { min: 0, max: 6 },
  fibMemo: { min: 0, max: 12 },
  power: { min: 0, max: 15 },
};

interface Spec {
  label: (arg: number) => string;
  /** Child arguments in call order; empty for a base case. */
  children: (arg: number) => number[];
  /** Value from the children's values (empty for a base case). */
  combine: (arg: number, childValues: number[]) => number;
  memo: boolean;
  /** Plain-English description of the combine step, for the return note. */
  how: (arg: number, childValues: number[]) => string;
}

const fibSpec = (memo: boolean): Spec => ({
  label: (n) => `f(${n})`,
  children: (n) => (n < 2 ? [] : [n - 1, n - 2]),
  combine: (n, v) => (n < 2 ? n : v[0] + v[1]),
  memo,
  how: (n, v) => (n < 2 ? `base case: f(${n}) = ${n}` : `f(${n - 1}) + f(${n - 2}) = ${v[0]} + ${v[1]}`),
});

// The "two calls" bug from the fast-power lesson: pow(x, e) calls pow(x, e / 2) twice instead of once. x = 2.
const powerSpec: Spec = {
  label: (e) => `p(${e})`,
  children: (e) => (e === 0 ? [] : [e >> 1, e >> 1]),
  combine: (e, v) => (e === 0 ? 1 : v[0] * v[1] * (e & 1 ? 2 : 1)),
  memo: false,
  how: (e, v) => (e === 0 ? "base case: 2^0 = 1" : `${v[0]} * ${v[1]}${e & 1 ? " * 2 (odd exponent)" : ""}`),
};

const SPECS: Record<RecursionKind, Spec> = { fib: fibSpec(false), fibMemo: fibSpec(true), power: powerSpec };

interface Call {
  id: number;
  arg: number;
  parent: number | null;
  depth: number;
  children: number[];
  memoHit: boolean;
  value?: number;
  x: number;
}

type Event = { type: "call" | "hit" | "return"; id: number };

/** Clamp the user's n into the range this tree can draw legibly. */
export function clampRecursionArg(kind: RecursionKind, n: number): number {
  const { min, max } = RECURSION_LIMITS[kind];
  return Math.max(min, Math.min(max, Math.trunc(n)));
}

export function traceRecursionTree(kind: RecursionKind, rawArg: number): Trace {
  const spec = SPECS[kind];
  const arg = clampRecursionArg(kind, rawArg);
  const calls: Call[] = [];
  const events: Event[] = [];
  const memo = new Map<number, number>();

  const run = (a: number, parent: number | null, depth: number): number => {
    const id = calls.length;
    calls.push({ id, arg: a, parent, depth, children: [], memoHit: false, x: 0 });
    if (parent !== null) calls[parent].children.push(id);
    if (spec.memo && memo.has(a)) {
      calls[id].memoHit = true;
      calls[id].value = memo.get(a)!;
      events.push({ type: "hit", id });
      return calls[id].value!;
    }
    events.push({ type: "call", id });
    const values = spec.children(a).map((c) => run(c, id, depth + 1));
    const v = spec.combine(a, values);
    calls[id].value = v;
    if (spec.memo) memo.set(a, v);
    events.push({ type: "return", id });
    return v;
  };
  const result = run(arg, null, 0);

  // Layout: leaves take consecutive columns left to right; a parent sits midway over its first and last child.
  let nextLeaf = 0;
  const place = (id: number): number => {
    const c = calls[id];
    if (!c.children.length) c.x = nextLeaf++;
    else {
      const xs = c.children.map(place);
      c.x = (xs[0] + xs[xs.length - 1]) / 2;
    }
    return c.x;
  };
  place(0);

  const frames: Frame[] = [];
  const revealed = new Set<number>();
  const returned = new Set<number>();
  const stack: number[] = [];
  const memoShown = new Map<number, number>(); // the memo as it is at this frame, not after the whole run
  let hits = 0;

  const snapshot = (note: string, focus: number | null): Frame => {
    const nodes: TreeNodeView[] = calls.filter((c) => revealed.has(c.id)).map((c) => {
      let kind: MarkKind | undefined;
      if (c.memoHit) kind = "key";
      else if (returned.has(c.id)) kind = "sorted";
      else kind = "compare";
      if (c.id === focus && !c.memoHit && returned.has(c.id)) kind = "found";
      return {
        id: c.id, label: spec.label(c.arg), parent: c.parent, x: c.x, depth: c.depth, kind,
        ...(returned.has(c.id) || c.memoHit ? { value: String(c.value) } : {}),
        ...(c.memoHit ? { memo: true } : {}),
      };
    });
    const table: TableRow[] = [{ label: "call stack", items: stack.map((id) => spec.label(calls[id].arg)), hot: true }];
    if (spec.memo) table.push({ label: "memo", items: [...memoShown.entries()].sort((p, q) => p[0] - q[0]).map(([k, v]) => `${spec.label(k)}=${v}`) });
    return {
      array: [], marks: [], pointers: [], note,
      tree: { nodes, width: nextLeaf, depth: Math.max(...calls.map((c) => c.depth)) + 1, focus },
      table, tableTitle: spec.memo ? "Call stack (top on the right) and memo table" : "Call stack (top on the right)",
      state: { calls: revealed.size, depth: stack.length, ...(spec.memo ? { "memo hits": hits } : {}) },
    };
  };

  frames.push(snapshot(kind === "power"
    ? `Compute 2^${arg} with the buggy version that calls p(e / 2) twice. Watch the same subtree get built again on the right.`
    : kind === "fib"
      ? `Compute f(${arg}) = f(n - 1) + f(n - 2) with no memo. Watch how often the same call appears.`
      : `Compute f(${arg}) with a memo table. Each value is computed once; any later call for it is a memo hit.`, null));

  for (const ev of events) {
    const c = calls[ev.id];
    const label = spec.label(c.arg);
    if (ev.type === "call") {
      revealed.add(c.id);
      stack.push(c.id);
      const kids = spec.children(c.arg);
      frames.push(snapshot(kids.length
        ? `Call ${label}. Not a base case, so it must call ${kids.map(spec.label).join(" and then ")} first.${spec.memo ? " Not in the memo yet." : ""}`
        : `Call ${label}: a base case, answered without recursing.`, c.id));
    } else if (ev.type === "hit") {
      revealed.add(c.id);
      hits++;
      frames.push(snapshot(`Call ${label}: already in the memo (= ${c.value}). Return at once; its whole subtree is skipped.`, c.id));
    } else {
      stack.pop();
      returned.add(c.id);
      if (spec.memo) memoShown.set(c.arg, c.value!);
      const vals = c.children.map((k) => calls[k].value!);
      frames.push(snapshot(`${label} returns ${c.value} (${spec.how(c.arg, vals)}).${spec.memo && c.children.length ? ` Store it in the memo.` : ""}${c.parent !== null ? ` Back in ${spec.label(calls[c.parent].arg)}.` : ""}`, c.id));
    }
  }

  const total = calls.length;
  const distinct = new Set(calls.map((c) => c.arg)).size;
  const summary = kind === "fib"
    ? `Done: f(${arg}) = ${result} after ${total} calls, but only ${distinct} distinct arguments. The plain tree grows like 1.6^n; a memo cuts it to O(n) calls.`
    : kind === "fibMemo"
      ? `Done: f(${arg}) = ${result} after ${total} calls (${hits} of them memo hits). Each argument is computed once: O(n) time, O(n) space for the memo and the stack.`
      : `Done: 2^${arg} = ${result} after ${total} calls, but only ${distinct} distinct exponents. Calling p(e / 2) once and squaring the result needs one call per level: O(log e).`;
  frames.push(snapshot(summary, 0));
  return { frames, result };
}

/** Number of calls each version makes, used by tests and the lesson's claims. */
export function recursionCallCount(kind: RecursionKind, arg: number): number {
  const tr = traceRecursionTree(kind, arg);
  return tr.frames[tr.frames.length - 1].tree!.nodes.length;
}
