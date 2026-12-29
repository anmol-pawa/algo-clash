import { describe, expect, it } from "vitest";
import { parseNumbers } from "@/lib/visualiser/parse";
import { clampRecursionArg, recursionCallCount, traceRecursionTree } from "@/lib/visualiser/recursion";
import { mergeSortInversions, traceMergeSort } from "@/lib/visualiser/mergesort";
import { crossingGroups, maxBoundProbes, traceAnswerSearch, traceBound } from "@/lib/visualiser/bisect";
import { traceSort, type SortKind } from "@/lib/visualiser/sort";
import { BUCKET_MAX, COUNTING_MAX_KEYS, traceFastSort, type FastSortKind } from "@/lib/visualiser/fastsorts";
import { traceLongestDistinct, tracePairSum, traceWindowMax } from "@/lib/visualiser/window";

function rng(seed: number) {
  let s = seed >>> 0;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 2 ** 32);
}
const randArr = (r: () => number, n: number, span = 20) => Array.from({ length: n }, () => Math.floor(r() * span) - span / 2);
const sameMultiset = (x: number[], y: number[]) => [...x].sort((a, b) => a - b).join() === [...y].sort((a, b) => a - b).join();

describe("sort traces", () => {
  const kinds: SortKind[] = ["bubble", "selection", "insertion"];
  it("sorts random inputs, every frame is a permutation, last frame is sorted", () => {
    const r = rng(7);
    for (const kind of kinds) {
      for (let t = 0; t < 60; t++) {
        const input = randArr(r, Math.floor(r() * 12));
        const tr = traceSort(kind, input);
        expect(tr.result).toEqual([...input].sort((a, b) => a - b));
        for (const f of tr.frames) expect(sameMultiset(f.array, input)).toBe(true);
        expect(tr.frames[tr.frames.length - 1].array).toEqual(tr.result);
        for (const f of tr.frames) for (const m of f.marks) expect(m.index >= 0 && m.index < input.length).toBe(true);
      }
    }
  });
  it("bubble sort stops early on sorted input", () => {
    const tr = traceSort("bubble", [1, 2, 3, 4, 5]);
    expect(tr.frames.some((f) => f.note.includes("stop early"))).toBe(true);
    expect(tr.frames.length).toBeLessThan(12);
  });
  it("handles empty and single inputs", () => {
    for (const k of kinds) {
      expect(traceSort(k, []).result).toEqual([]);
      expect(traceSort(k, [3]).result).toEqual([3]);
    }
  });
});

describe("window traces", () => {
  it("pair sum agrees with brute force", () => {
    const r = rng(11);
    for (let t = 0; t < 200; t++) {
      const a = randArr(r, Math.floor(r() * 10)).sort((x, y) => x - y);
      const target = Math.floor(r() * 30) - 15;
      let exists = false;
      for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (a[i] + a[j] === target) exists = true;
      const tr = tracePairSum(a, target);
      expect(tr.result !== null).toBe(exists);
      if (tr.result) {
        const [i, j] = tr.result as number[];
        expect(i).toBeLessThan(j);
        expect(a[i] + a[j]).toBe(target);
      }
      expect(tr.frames.length).toBeLessThanOrEqual(a.length + 1); // O(n) steps
    }
  });
  it("window max agrees with brute force and windows stay size k", () => {
    const r = rng(5);
    for (let t = 0; t < 200; t++) {
      const a = randArr(r, 1 + Math.floor(r() * 12));
      const k = 1 + Math.floor(r() * a.length);
      let best = -Infinity;
      for (let i = 0; i + k <= a.length; i++) best = Math.max(best, a.slice(i, i + k).reduce((s, v) => s + v, 0));
      const tr = traceWindowMax(a, k);
      expect(tr.result).toBe(best);
      for (const f of tr.frames) expect(f.window![1] - f.window![0] + 1).toBe(k);
    }
    expect(traceWindowMax([1, 2], 5).result).toBeNull();
  });
  it("longest distinct agrees with brute force and window never holds a repeat", () => {
    const r = rng(3);
    for (let t = 0; t < 300; t++) {
      const a = randArr(r, Math.floor(r() * 14), 6);
      let best = 0;
      for (let i = 0; i < a.length; i++) for (let j = i; j < a.length; j++) if (new Set(a.slice(i, j + 1)).size === j - i + 1) best = Math.max(best, j - i + 1);
      const tr = traceLongestDistinct(a);
      expect(tr.result).toBe(best);
      for (const f of tr.frames) if (f.window) expect(new Set(a.slice(f.window[0], f.window[1] + 1)).size).toBe(f.window[1] - f.window[0] + 1);
    }
  });
});

describe("parseNumbers", () => {
  it("parses commas and spaces, rejects junk and oversize", () => {
    expect(parseNumbers("5, 2 -9\n1")).toEqual({ ok: true, values: [5, 2, -9, 1] });
    expect(parseNumbers("").ok).toBe(true);
    expect(parseNumbers("1 x").ok).toBe(false);
    expect(parseNumbers(Array(20).fill("1").join(" ")).ok).toBe(false);
    expect(parseNumbers("99999").ok).toBe(false);
  });
});

import { traceKadane, tracePrefixCount, traceTwoSumMap } from "@/lib/visualiser/hashprefix";

describe("hash and prefix traces", () => {
  it("two-sum map agrees with brute force", () => {
    const r = rng(21);
    for (let t = 0; t < 300; t++) {
      const a = randArr(r, Math.floor(r() * 10));
      const target = Math.floor(r() * 30) - 15;
      let exists = false;
      for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (a[i] + a[j] === target) exists = true;
      const tr = traceTwoSumMap(a, target);
      expect(tr.result !== null).toBe(exists);
      if (tr.result) {
        const [i, j] = tr.result as number[];
        expect(i).toBeLessThan(j);
        expect(a[i] + a[j]).toBe(target);
      }
      expect(tr.frames.length).toBeGreaterThan(0);
    }
  });
  it("prefix count agrees with brute force (negatives included)", () => {
    const r = rng(33);
    for (let t = 0; t < 300; t++) {
      const a = randArr(r, Math.floor(r() * 12), 10);
      const k = Math.floor(r() * 10) - 5;
      let n = 0;
      for (let i = 0; i < a.length; i++) { let s = 0; for (let j = i; j < a.length; j++) { s += a[j]; if (s === k) n++; } }
      expect(tracePrefixCount(a, k).result).toBe(n);
    }
  });
  it("kadane agrees with brute force and highlights the best stretch", () => {
    const r = rng(44);
    for (let t = 0; t < 300; t++) {
      const a = randArr(r, 1 + Math.floor(r() * 12), 12);
      let best = -Infinity;
      for (let i = 0; i < a.length; i++) { let s = 0; for (let j = i; j < a.length; j++) { s += a[j]; best = Math.max(best, s); } }
      const tr = traceKadane(a);
      expect(tr.result).toBe(best);
      for (const f of tr.frames) for (const m of f.marks) expect(m.index >= 0 && m.index < a.length).toBe(true);
    }
    expect(traceKadane([]).result).toBeNull();
    expect(traceKadane([-3, -1, -2]).result).toBe(-1);
  });
});

import { traceDequeMax, traceShortestAtLeast } from "@/lib/visualiser/deque";

describe("window and deque traces", () => {
  it("shortest-at-least agrees with brute force", () => {
    const r = rng(77);
    for (let t = 0; t < 300; t++) {
      const a = randArr(r, Math.floor(r() * 12), 9).map(Math.abs);
      const target = 1 + Math.floor(r() * 20);
      let best = 0;
      for (let i = 0; i < a.length; i++) { let s = 0; for (let j = i; j < a.length; j++) { s += a[j]; if (s >= target) { if (!best || j - i + 1 < best) best = j - i + 1; break; } } }
      const tr = traceShortestAtLeast(a, target);
      expect(tr.result).toBe(best);
      expect(tr.frames.length).toBeGreaterThan(0);
    }
  });
  it("deque max agrees with brute force", () => {
    const r = rng(78);
    for (let t = 0; t < 300; t++) {
      const a = randArr(r, 1 + Math.floor(r() * 12), 9);
      const k = 1 + Math.floor(r() * a.length);
      const want: number[] = [];
      for (let i = 0; i + k <= a.length; i++) want.push(Math.max(...a.slice(i, i + k)));
      expect(traceDequeMax(a, k).result).toEqual(want);
    }
    expect(traceDequeMax([1, 2], 5).result).toEqual([]);
  });
});

import { traceChainedTable, traceRollingRepeats, ROLL_MOD } from "@/lib/visualiser/hashtable";

describe("hash table and rolling key traces", () => {
  it("chained table keeps every distinct key in the right bucket with load factor <= 1", () => {
    const r = rng(91);
    for (let t = 0; t < 300; t++) {
      const a = randArr(r, Math.floor(r() * 14), 30);
      const b0 = 1 + Math.floor(r() * 8);
      const tr = traceChainedTable(a, b0);
      const lens = tr.result as number[];
      const distinct = [...new Set(a)];
      expect(lens.reduce((x, y) => x + y, 0)).toBe(distinct.length);
      expect(lens.length).toBeGreaterThanOrEqual(b0);
      expect(distinct.length).toBeLessThanOrEqual(lens.length);
      expect(Number.isInteger(Math.log2(lens.length / b0))).toBe(true);
      lens.forEach((n, j) => expect(n).toBe(distinct.filter((k) => ((k % lens.length) + lens.length) % lens.length === j).length));
      const last = tr.frames[tr.frames.length - 1]!;
      expect(last.table!.flatMap((row) => row.items).sort()).toEqual(distinct.map(String).sort());
    }
    expect(traceChainedTable([1], 0).result).toBeNull();
    expect(traceChainedTable([1], 9).result).toBeNull();
  });
  it("chained table rehashes exactly when a key would exceed load 1", () => {
    const tr = traceChainedTable([1, 2, 3], 2);
    expect(tr.frames.filter((f) => f.note.startsWith("Adding")).length).toBe(1);
    expect(tr.result).toEqual([0, 1, 1, 1]);
  });
  it("rolling repeats agree with a brute-force content comparison, and collisions are flagged", () => {
    const r = rng(92);
    let collisions = 0;
    for (let t = 0; t < 400; t++) {
      const a = randArr(r, 1 + Math.floor(r() * 16), 60);
      const k = 1 + Math.floor(r() * a.length);
      const want: number[] = [];
      for (let s = 1; s + k <= a.length; s++) {
        for (let p = 0; p < s; p++) if (a.slice(p, p + k).every((v, d) => v === a[s + d])) { want.push(s); break; }
      }
      const tr = traceRollingRepeats(a, k);
      expect(tr.result).toEqual(want);
      collisions += tr.frames.filter((f) => f.note.includes("a collision")).length;
    }
    expect(ROLL_MOD).toBe(101);
    expect(collisions).toBeGreaterThan(0);
    expect(traceRollingRepeats([1, 2], 5).result).toEqual([]);
  });
});

import { traceContainer, traceNextGreater } from "@/lib/visualiser/stack";

describe("stack, queue and monotonic stack traces", () => {
  it("stack and queue match a plain array model, with empty pops reported", () => {
    const r = rng(101);
    for (let t = 0; t < 300; t++) {
      const ops = randArr(r, Math.floor(r() * 14), 6);
      for (const kind of ["stack", "queue"] as const) {
        const model: number[] = [];
        let emptyPops = 0;
        for (const op of ops) {
          if (op !== 0) model.push(op);
          else if (!model.length) emptyPops++;
          else if (kind === "stack") model.pop();
          else model.shift();
        }
        const tr = traceContainer(kind, ops);
        expect(tr.result).toEqual(model);
        expect(tr.frames.filter((f) => f.note.includes("empty")).length).toBeGreaterThanOrEqual(emptyPops);
        for (const f of tr.frames) for (const m of f.marks) expect(m.index >= 0 && m.index < f.array.length).toBe(true);
      }
    }
  });
  it("next greater agrees with brute force, stack stays non-increasing", () => {
    const r = rng(102);
    for (let t = 0; t < 400; t++) {
      const a = randArr(r, Math.floor(r() * 14), 12);
      const want = a.map((v, i) => { for (let j = i + 1; j < a.length; j++) if (a[j] > v) return j - i; return 0; });
      const tr = traceNextGreater(a);
      expect(tr.result).toEqual(want);
      for (const f of tr.frames) for (const m of f.marks) expect(m.index >= 0 && m.index < a.length).toBe(true);
    }
    expect(traceNextGreater([73, 74, 75, 71, 69, 72, 76, 73]).result).toEqual([1, 1, 4, 2, 1, 1, 0, 0]);
  });
});

import { traceFastSlow, traceMerge, traceReverse, walk } from "@/lib/visualiser/linked";

describe("linked-list pointer diagrams", () => {
  it("reverse really rewires next and matches an array reverse", () => {
    const r = rng(201);
    for (let t = 0; t < 300; t++) {
      const a = randArr(r, Math.floor(r() * 14), 20);
      const tr = traceReverse(a);
      expect(tr.result).toEqual([...a].reverse());
      const last = tr.frames[tr.frames.length - 1].chain!;
      const head = last.pointers.find((p) => p.label === "head")!.id;
      expect(walk(last.nodes, head)).toEqual([...a].reverse());
      for (const f of tr.frames) {
        expect(f.chain).toBeDefined();
        for (const p of f.chain!.pointers) if (p.id !== null) expect(p.id >= 0 && p.id < a.length).toBe(true);
      }
    }
  });
  it("fast/slow finds the middle without a cycle and the entry with one", () => {
    const r = rng(202);
    for (let t = 0; t < 400; t++) {
      const n = Math.floor(r() * 14);
      const a = randArr(r, n, 20);
      const pos = n && r() < 0.6 ? Math.floor(r() * n) : -1;
      const tr = traceFastSlow(a, pos);
      expect(tr.result).toEqual(n === 0 ? null : pos >= 0 ? pos : Math.floor(n / 2));
      if (pos >= 0) expect(tr.frames[0].chain!.nodes[n - 1].next).toBe(pos);
    }
    expect(traceFastSlow([1, 2, 3], 7).result).toBe(1);
  });
  it("merge is stable, uses every node once and matches a sort", () => {
    const r = rng(203);
    for (let t = 0; t < 400; t++) {
      const a = randArr(r, Math.floor(r() * 15), 10);
      const k = Math.floor(r() * (a.length + 3)) - 1;
      const tr = traceMerge(a, k);
      expect(tr.result).toEqual([...a].sort((x, y) => x - y));
      const last = tr.frames[tr.frames.length - 1].chain!;
      const head = last.pointers.find((p) => p.label === "head")!.id;
      expect(walk(last.nodes, head, last.nodes.length + 1)).toHaveLength(a.length);
    }
    expect(traceMerge([1, 4, 7, 9, 2, 3, 8], 4).result).toEqual([1, 2, 3, 4, 7, 8, 9]);
  });
});

describe("recursion trees and the merge-sort stepper", () => {
  const fib = (n: number) => { let a = 0, b = 1; for (let i = 0; i < n; i++) [a, b] = [b, a + b]; return a; };
  it("plain Fibonacci makes 2 F(n+1) - 1 calls and returns F(n)", () => {
    for (let n = 0; n <= 6; n++) {
      const tr = traceRecursionTree("fib", n);
      expect(tr.result).toBe(fib(n));
      expect(recursionCallCount("fib", n)).toBe(2 * fib(n + 1) - 1);
      const last = tr.frames[tr.frames.length - 1].tree!;
      expect(last.nodes.every((v) => v.kind === "sorted" || v.kind === "found")).toBe(true);
      expect(last.nodes.some((v) => v.memo)).toBe(false);
    }
  });
  it("memoised Fibonacci makes 2n - 1 calls with n - 2 memo hits, and hits have no children", () => {
    for (let n = 2; n <= 12; n++) {
      const tr = traceRecursionTree("fibMemo", n);
      expect(tr.result).toBe(fib(n));
      const last = tr.frames[tr.frames.length - 1];
      const nodes = last.tree!.nodes;
      expect(nodes).toHaveLength(2 * n - 1);
      const hits = nodes.filter((v) => v.memo);
      expect(hits).toHaveLength(n - 2);
      for (const h of hits) expect(nodes.some((v) => v.parent === h.id)).toBe(false);
      expect(last.state?.["memo hits"]).toBe(n - 2);
    }
    expect(traceRecursionTree("fibMemo", 1).frames.at(-1)!.tree!.nodes).toHaveLength(1);
  });
  it("two-call power makes 2^(floor(log2 e) + 2) - 1 calls (the lesson's formula) and returns 2^e", () => {
    for (let e = 1; e <= 15; e++) {
      expect(traceRecursionTree("power", e).result).toBe(2 ** e);
      expect(recursionCallCount("power", e)).toBe(2 ** (Math.floor(Math.log2(e)) + 2) - 1);
    }
    expect(traceRecursionTree("power", 0).result).toBe(1);
  });
  it("layout is stable: a node keeps its position in every frame, children sit one row below their parent", () => {
    const tr = traceRecursionTree("fib", 6);
    const final = new Map(tr.frames.at(-1)!.tree!.nodes.map((v) => [v.id, v]));
    for (const f of tr.frames) for (const v of f.tree!.nodes) {
      expect(v.x).toBe(final.get(v.id)!.x);
      if (v.parent !== null) expect(v.depth).toBe(final.get(v.parent)!.depth + 1);
    }
    const xs = [...final.values()].filter((v) => !tr.frames.at(-1)!.tree!.nodes.some((c) => c.parent === v.id)).map((v) => v.x);
    expect(new Set(xs).size).toBe(xs.length);
  });
  it("clamps out-of-range arguments", () => {
    expect(clampRecursionArg("fib", 40)).toBe(6);
    expect(clampRecursionArg("power", -3)).toBe(0);
    expect(traceRecursionTree("fib", 40).result).toBe(fib(6));
  });
  it("merge sort sorts, keeps a permutation in every frame, and counts inversions like an all-pairs brute force", () => {
    const r = rng(301);
    const brute = (a: number[]) => { let c = 0; for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (a[i] > a[j]) c++; return c; };
    for (let t = 0; t < 400; t++) {
      const a = randArr(r, Math.floor(r() * 17), 12);
      const tr = traceMergeSort(a);
      expect(tr.result).toEqual([...a].sort((x, y) => x - y));
      for (const f of tr.frames) expect(sameMultiset(f.array, a)).toBe(true);
      expect(mergeSortInversions(a)).toBe(brute(a));
      for (const f of tr.frames) for (const p of f.pointers) expect(p.index >= 0 && p.index < a.length).toBe(true);
    }
    expect(mergeSortInversions([5, 2, 9, 1, 7, 3, 8, 4])).toBe(13);
  });
});

describe("memo table timing", () => {
  it("a value appears in the memo only after its call returns", () => {
    const tr = traceRecursionTree("fibMemo", 8);
    for (const f of tr.frames) {
      const memoRow = f.table!.find((r) => r.label === "memo")!;
      const done = new Set(f.tree!.nodes.filter((v) => !v.memo && v.value !== undefined).map((v) => v.label));
      for (const item of memoRow.items) expect(done.has(item.split("=")[0])).toBe(true);
    }
  });
});

describe("binary search invariant view (Bisect Bay)", () => {
  it("lower and upper bound match a linear count, keep the no/yes shading true, and stay within ceil(log2(n + 1)) probes", () => {
    const r = rng(808);
    for (let t = 0; t < 500; t++) {
      const n = Math.floor(r() * 17);
      const a = randArr(r, n, 10);
      const target = Math.floor(r() * 14) - 7;
      const sorted = [...a].sort((x, y) => x - y);
      for (const kind of ["lower", "upper"] as const) {
        const isNo = (v: number) => (kind === "lower" ? v < target : v <= target);
        const tr = traceBound(kind, a, target);
        expect(tr.result).toBe(sorted.filter(isNo).length);
        for (const f of tr.frames) {
          expect(f.array).toEqual(sorted);
          for (const m of f.marks) {
            if (m.kind === "no") expect(isNo(sorted[m.index])).toBe(true);
            if (m.kind === "yes") expect(isNo(sorted[m.index])).toBe(false);
          }
          for (const p of f.pointers) expect(p.index >= 0 && p.index < n).toBe(true);
        }
        const probes = Number(tr.frames.at(-1)!.state!.probes);
        expect(probes).toBeLessThanOrEqual(maxBoundProbes(n));
        expect(tr.frames.length).toBe(probes + 2);
        // The unknown part shrinks on every probe.
        const unknown = tr.frames.map((f) => Number(f.state!.unknown));
        for (let k = 1; k < unknown.length - 1; k++) expect(unknown[k]).toBeLessThan(unknown[k - 1]);
        expect(unknown.at(-1)).toBe(0);
      }
    }
  });
  it("marks the first copy of a present target as found", () => {
    const tr = traceBound("lower", [9, 4, 4, 2, 4], 4);
    expect(tr.result).toBe(1);
    expect(tr.frames.at(-1)!.marks.find((m) => m.kind === "found")?.index).toBe(1);
    expect(traceBound("upper", [9, 4, 4, 2, 4], 4).result).toBe(4);
    expect(traceBound("lower", [], 3).result).toBe(0);
  });

  // Independent brute force: try every way to cut the crates into at most `days` contiguous runs.
  const bestCapacity = (w: number[], days: number) => {
    const n = w.length;
    const pre = [0];
    for (const x of w) pre.push(pre.at(-1)! + x);
    // dp[k][i]: smallest possible largest run when the first i crates use exactly k runs.
    let dp = Array.from({ length: n + 1 }, (_, i) => (i === 0 ? 0 : Infinity));
    let best = Infinity;
    for (let k = 1; k <= Math.min(days, n); k++) {
      const next = Array.from({ length: n + 1 }, () => Infinity);
      for (let i = 1; i <= n; i++) for (let j = 0; j < i; j++) next[i] = Math.min(next[i], Math.max(dp[j], pre[i] - pre[j]));
      dp = next;
      best = Math.min(best, dp[n]);
    }
    return best;
  };

  it("answer search matches a cut-every-way brute force and keeps the fail/work zones true", () => {
    const r = rng(909);
    for (let t = 0; t < 300; t++) {
      const n = 1 + Math.floor(r() * 10);
      const w = Array.from({ length: n }, () => 1 + Math.floor(r() * 20));
      const days = 1 + Math.floor(r() * 6);
      const tr = traceAnswerSearch(w, days);
      expect(tr.result).toBe(bestCapacity(w, days));
      for (const f of tr.frames) {
        const g = f.range!;
        expect(g.min).toBe(Math.max(...w));
        expect(g.max).toBe(w.reduce((s, x) => s + x, 0));
        if (g.lo > g.min) expect(crossingGroups(w, g.lo - 1).length).toBeGreaterThan(days);
        expect(crossingGroups(w, g.hi).length).toBeLessThanOrEqual(days);
        if (g.mid !== undefined) expect(g.verdict).toBe(crossingGroups(w, g.mid).length <= days ? "yes" : "no");
      }
      expect(Number(tr.frames.at(-1)!.state!.probes)).toBeLessThanOrEqual(Math.ceil(Math.log2(tr.frames[0].range!.max - tr.frames[0].range!.min + 1)) + 1);
    }
  });
  it("greedy groups keep the crates in order and respect the capacity", () => {
    const g = crossingGroups([3, 2, 2, 4, 1, 4, 6, 5], 10);
    expect(g.flat()).toEqual([3, 2, 2, 4, 1, 4, 6, 5]);
    expect(g).toEqual([[3, 2, 2], [4, 1, 4], [6], [5]]);
    expect(traceAnswerSearch([3, 2, 2, 4, 1, 4, 6, 5], 3).result).toBe(11);
  });
  it("rejects empty or out-of-range crates and clamps days", () => {
    expect(traceAnswerSearch([], 3).result).toBeNull();
    expect(traceAnswerSearch([0, 3], 3).result).toBeNull();
    expect(traceAnswerSearch([5, 5], 0).result).toBe(10);
    expect(traceAnswerSearch([5, 5], 99).result).toBe(5);
  });
});

describe("fast sorts and key-based sorts (Sorting Steppes)", () => {
  const kinds: FastSortKind[] = ["lomuto", "hoare", "threeway", "heap", "counting", "radix", "bucket"];
  const asc = (a: number[]) => [...a].sort((x, y) => x - y);
  const last = (k: FastSortKind, a: number[]) => traceFastSort(k, a).frames.at(-1)!;
  const allArrays = (len: number, values: number): number[][] => len === 0 ? [[]] : allArrays(len - 1, values).flatMap((a) => Array.from({ length: values }, (_, v) => [...a, v]));

  it("sorts, keeps a permutation in every frame, and never points outside the array", () => {
    const r = rng(91);
    for (const kind of kinds) for (let t = 0; t < 150; t++) {
      const input = randArr(r, Math.floor(r() * 17), t % 3 === 0 ? 4 : 16);
      const tr = traceFastSort(kind, input);
      expect(tr.result).toEqual(asc(input));
      expect(tr.frames.at(-1)!.array).toEqual(tr.result);
      expect(tr.frames.at(-1)!.marks.filter((m) => m.kind === "sorted")).toHaveLength(input.length);
      for (const f of tr.frames) {
        expect(sameMultiset(f.array, input)).toBe(true);
        for (const p of [...f.marks, ...f.pointers]) expect(p.index >= 0 && p.index < input.length).toBe(true);
        expect(f.note).not.toMatch(/undefined|NaN|null/);
      }
    }
  });
  it("sorts every array of length up to 5 over 0..3, and wide values with every sort except counting", () => {
    for (const kind of kinds) for (let n = 0; n <= 5; n++) for (const a of allArrays(n, 4)) expect(traceFastSort(kind, a).result).toEqual(asc(a));
    const wide = [9999, -9999, 0, 17, -4, 512, 9999, 1000];
    for (const kind of kinds) expect(traceFastSort(kind, wide).result).toEqual(kind === "counting" ? null : asc(wide));
  });
  it("a cell marked green really is in its final place", () => {
    const r = rng(17);
    for (const kind of kinds) for (let t = 0; t < 80; t++) {
      const input = randArr(r, 2 + Math.floor(r() * 12), 12);
      const want = asc(input);
      for (const f of traceFastSort(kind, input).frames) for (const m of f.marks) if (m.kind === "sorted") expect(f.array[m.index]).toBe(want[m.index]);
    }
  });
  it("comparison and swap counters match independent versions of the lesson's partitions", () => {
    const count = (kind: string, input: number[]) => {
      const v = [...input];
      let c = 0, s = 0;
      const sw = (i: number, j: number) => { const t = v[i]; v[i] = v[j]; v[j] = t; s++; };
      const go = (lo: number, hi: number): void => {
        if (lo >= hi) return;
        const p = v[(lo + hi) >> 1];
        if (kind === "lomuto") {
          let b = lo;
          for (let i = lo; i < hi; i++) { c++; if (v[i] < v[hi]) sw(i, b++); }
          sw(b, hi); go(lo, b - 1); go(b + 1, hi);
        } else if (kind === "hoare") {
          let i = lo, j = hi;
          while (true) {
            while (c++, v[i] < p) i++;
            while (c++, v[j] > p) j--;
            if (i >= j) break;
            sw(i++, j--);
          }
          go(lo, j); go(j + 1, hi);
        } else {
          let lt = lo, i = lo, gt = hi;
          while (i <= gt) { c++; if (v[i] < p) sw(lt++, i++); else if (v[i] > p) sw(i, gt--); else i++; }
          go(lo, lt - 1); go(gt + 1, hi);
        }
      };
      go(0, v.length - 1);
      return { c, s };
    };
    const r = rng(5);
    for (const kind of ["lomuto", "hoare", "threeway"] as const) for (let t = 0; t < 150; t++) {
      const a = randArr(r, 2 + Math.floor(r() * 14), 10);
      const { c, s } = count(kind, a);
      expect(last(kind, a).state).toMatchObject({ comparisons: c, swaps: s });
    }
    const rising = Array.from({ length: 12 }, (_, i) => i);
    const equal = new Array<number>(12).fill(4);
    expect(last("lomuto", rising).state!.comparisons).toBe(66); // n(n - 1) / 2
    expect(last("lomuto", equal).state!.comparisons).toBe(66);
    expect(last("threeway", equal).state!.comparisons).toBe(12); // one pass
    expect(Number(last("hoare", equal).state!.comparisons)).toBeLessThan(66);
  });
  it("heap sort: heap part and green suffix are correct after the build, and the tree mirrors the array", () => {
    const r = rng(33);
    for (let t = 0; t < 120; t++) {
      const n = 2 + Math.floor(r() * 15);
      const { frames } = traceFastSort("heap", randArr(r, n, 20));
      const built = frames.findIndex((f) => f.note.startsWith("The heap is built"));
      expect(built).toBeGreaterThan(0);
      const isHeap = (v: number[]) => v.every((x, i) => i === 0 || v[(i - 1) >> 1] >= x);
      expect(isHeap(frames[built].array)).toBe(true);
      frames.forEach((f, k) => {
        const size = Number(f.state!["heap size"]);
        const nodes = f.tree!.nodes;
        expect(nodes.map((v) => Number(v.label))).toEqual(f.array.slice(0, size));
        for (const v of nodes) if (v.parent !== null) expect(v.parent).toBe((v.id - 1) >> 1);
        for (const v of nodes) for (const w of nodes) if (v.id < w.id && v.depth === w.depth) expect(Math.abs(v.x - w.x)).toBeGreaterThanOrEqual(1); // boxes never overlap
        // Each extraction starts from a heap whose only fault can be at the root.
        if (k > built && f.note.startsWith("Swap the root")) expect(nodes.every((v) => !v.parent || f.array[v.parent] >= f.array[v.id])).toBe(true);
      });
      expect(Number(frames.at(-1)!.state!.comparisons)).toBeLessThanOrEqual(2 * n + 2 * n * Math.floor(Math.log2(n)));
    }
  });
  it("counting sort counts, turns counts into start positions, and refuses a huge range", () => {
    const { frames } = traceFastSort("counting", [3, 1, 4, 1, 5]);
    const strip = (start: string) => frames.find((f) => f.note.startsWith(start))!.strips![0];
    expect(strip("Turn counts").heads).toEqual(["1", "2", "3", "4", "5"]);
    expect(strip("Turn counts").cells).toEqual(["0", "2", "2", "3", "4"]);
    expect(frames[5].strips![0].cells).toEqual(["2", "0", "1", "1", "1"]);
    expect(traceFastSort("counting", [0, COUNTING_MAX_KEYS - 1]).result).toEqual([0, COUNTING_MAX_KEYS - 1]);
    const refused = traceFastSort("counting", [0, COUNTING_MAX_KEYS]);
    expect(refused.result).toBeNull();
    expect(refused.frames[0].note).toContain(`${COUNTING_MAX_KEYS + 1} counters`);
  });
  it("radix sort: after pass d the array equals a stable sort by the last d digits", () => {
    const r = rng(77);
    for (let t = 0; t < 80; t++) {
      const input = randArr(r, 2 + Math.floor(r() * 14), 3000);
      const off = Math.max(0, -Math.min(...input));
      const joins = traceFastSort("radix", input).frames.filter((f) => f.note.startsWith("Join"));
      expect(joins).toHaveLength(String(Math.max(...input) + off).length);
      joins.forEach((f, d) => expect(f.array).toEqual([...input].sort((x, y) => ((x + off) % 10 ** (d + 1)) - ((y + off) % 10 ** (d + 1)))));
    }
  });
  it("bucket sort: every value lies in the range its bucket's label states", () => {
    const r = rng(88);
    for (let t = 0; t < 120; t++) {
      const input = randArr(r, 2 + Math.floor(r() * 14), 5 + Math.floor(r() * 300));
      for (const f of traceFastSort("bucket", input).frames) {
        expect(f.table!.length).toBeLessThanOrEqual(BUCKET_MAX);
        for (const row of f.table!) {
          const [lo, hi = lo] = row.label.split(" to ").map(Number);
          for (const it of row.items) expect(Number(it) >= lo && Number(it) <= hi).toBe(true);
        }
      }
    }
    expect(last("bucket", [1, 2, 3, 4, 5, 6, 7, 999]).note).toContain("needs an even spread");
  });
});
