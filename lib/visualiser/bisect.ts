import type { Frame, Mark, Pointer, RangeView, TableRow, Trace } from "./types";

/**
 * Binary search invariant view (Bisect Bay, CUR §6 #6). Two steppers that mirror the region's
 * references line for line:
 * - `traceBound`: the half-open [lo, hi) template from Tide Span (`firstAtLeast` / `firstGreater`).
 *   Every index left of lo is a known "no", every index from hi on is a known "yes", and only
 *   [lo, hi) is still unknown. Each probe shrinks the unknown part and never breaks the shading.
 * - `traceAnswerSearch`: binary search on the answer from Ferry Ledger. The "array" being searched
 *   is the range of capacities [max crate, total weight]; each probe runs the greedy check.
 */

export type BoundKind = "lower" | "upper";

/** Probes the half-open template needs at most: ceil(log2(n + 1)). */
export function maxBoundProbes(n: number): number {
  return Math.ceil(Math.log2(n + 1));
}

export function traceBound(kind: BoundKind, input: readonly number[], target: number): Trace {
  const a = [...input].sort((x, y) => x - y);
  const n = a.length;
  const frames: Frame[] = [];
  const yesRule = kind === "lower" ? `a[i] >= ${target}` : `a[i] > ${target}`;
  const noRule = kind === "lower" ? `a[i] < ${target}` : `a[i] <= ${target}`;
  const isNo = (v: number) => (kind === "lower" ? v < target : v <= target);
  let lo = 0;
  let hi = n;
  let probes = 0;

  const shade = (extra: Mark[] = []): Mark[] => {
    const marks: Mark[] = [];
    for (let i = 0; i < lo; i++) marks.push({ index: i, kind: "no" });
    for (let i = hi; i < n; i++) marks.push({ index: i, kind: "yes" });
    return [...marks, ...extra];
  };
  const ptrs = (mid?: number): Pointer[] => [
    ...(lo < n ? [{ label: "lo", index: lo }] : []),
    ...(mid !== undefined ? [{ label: "mid", index: mid }] : []),
    ...(hi < n ? [{ label: "hi", index: hi }] : []),
  ];
  const push = (note: string, marks: Mark[], pointers: Pointer[]) => {
    frames.push({
      array: [...a],
      marks,
      pointers,
      ...(lo < hi ? { window: [lo, hi - 1] as [number, number] } : {}),
      note,
      state: { lo, hi, probes, unknown: hi - lo },
    });
  };

  push(
    `The array is sorted for you. Find the first index where ${yesRule}. Start with lo = 0 and hi = n = ${n}: nothing is known yet, so the whole range [0, ${n}) is unknown. Invariant: left of lo is all "no" (${noRule}), from hi on is all "yes". hi = n is a sentinel that stands for "past the end".`,
    shade(),
    ptrs(),
  );

  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    probes++;
    const v = a[mid];
    const wasLo = lo;
    const wasHi = hi;
    if (isNo(v)) {
      lo = mid + 1;
      push(
        `Probe ${probes}: mid = ${wasLo} + (${wasHi} - ${wasLo}) / 2 = ${mid}, a[mid] = ${v}. ${kind === "lower" ? `${v} < ${target}` : `${v} <= ${target}`}, so mid and everything left of it is "no": lo = mid + 1 = ${lo}. ${lo < hi ? `Unknown now [${lo}, ${hi}).` : "lo met hi."}`,
        shade([{ index: mid, kind: "compare" }]),
        ptrs(mid),
      );
    } else {
      hi = mid;
      push(
        `Probe ${probes}: mid = ${wasLo} + (${wasHi} - ${wasLo}) / 2 = ${mid}, a[mid] = ${v}. ${kind === "lower" ? `${v} >= ${target}` : `${v} > ${target}`}, so mid is "yes" and so is everything right of it. It could be the answer, so keep it: hi = mid = ${hi} (not mid - 1). ${lo < hi ? `Unknown now [${lo}, ${hi}).` : "lo met hi."}`,
        shade([{ index: mid, kind: "compare" }]),
        ptrs(mid),
      );
    }
  }

  const found = kind === "lower" && lo < n && a[lo] === target;
  const tail = lo === n
    ? `lo = n = ${n}: every value is "no", so the answer is past the end.${kind === "lower" ? ` ${target} is not in the array.` : ""}`
    : kind === "lower"
      ? found
        ? `a[${lo}] = ${target}, so this is the first ${target}.`
        : `a[${lo}] = ${a[lo]} is not ${target}, so ${target} is missing; ${lo} is where it would be inserted.`
      : `a[${lo}] = ${a[lo]} is the first value above ${target}; ${kind === "upper" && lo > 0 && a[lo - 1] === target ? `the last ${target} sits at ${lo - 1} = lo - 1.` : `${lo} values are <= ${target}.`}`;
  push(
    `lo == hi = ${lo}: no unknown index is left, so lo is the boundary, after ${probes} probe${probes === 1 ? "" : "s"} (at most ceil(log2(n + 1)) = ${maxBoundProbes(n)}). ${tail}`,
    shade(found ? [{ index: lo, kind: "found" }] : []),
    lo < n ? [{ label: "lo=hi", index: lo }] : [],
  );
  return { frames, result: lo };
}

/** Ferry Ledger's greedy check: fill each crossing as far as the capacity allows. Needs capacity >= max crate. */
export function crossingGroups(crates: readonly number[], capacity: number): number[][] {
  const groups: number[][] = [[]];
  let load = 0;
  for (const w of crates) {
    if (load + w > capacity) {
      groups.push([]);
      load = 0;
    }
    groups[groups.length - 1].push(w);
    load += w;
  }
  return groups;
}

export const ANSWER_LIMITS = { maxWeight: 99, maxDays: 16 } as const;

export function traceAnswerSearch(input: readonly number[], daysIn: number): Trace {
  const crates = [...input];
  const days = Math.max(1, Math.min(ANSWER_LIMITS.maxDays, Math.trunc(daysIn)));
  const frames: Frame[] = [];
  if (crates.length === 0 || crates.some((w) => w < 1 || w > ANSWER_LIMITS.maxWeight)) {
    frames.push({
      array: crates,
      marks: [],
      pointers: [],
      note: crates.length === 0
        ? "Type at least one crate weight: with no crates there is nothing to ship."
        : `Every crate must weigh from 1 to ${ANSWER_LIMITS.maxWeight}: a crate of weight 0 or less is not a crate, and big weights make the range too wide to show.`,
    });
    return { frames, result: null };
  }
  const min = Math.max(...crates);
  const max = crates.reduce((s, w) => s + w, 0);
  let lo = min;
  let hi = max;
  let probes = 0;
  const history: string[] = [];

  const range = (mid?: number, verdict?: "yes" | "no"): RangeView => ({
    min, max, lo, hi, ...(mid !== undefined ? { mid } : {}), ...(verdict ? { verdict } : {}), label: "capacity",
  });
  const push = (note: string, opts: { mid?: number; verdict?: "yes" | "no"; groups?: number[][]; marks?: Mark[]; final?: boolean } = {}) => {
    const table: TableRow[] = [];
    if (opts.groups) opts.groups.forEach((g, k) => table.push({ label: `crossing ${k + 1}`, items: [`${g.join("+")}=${g.reduce((s, w) => s + w, 0)}`], hot: k >= days }));
    if (history.length) table.push({ label: "probes", items: [...history] });
    frames.push({
      array: crates,
      marks: opts.marks ?? [],
      pointers: [],
      note,
      state: { lo, hi, ...(opts.mid !== undefined && !opts.final ? { mid: opts.mid } : {}), days, probes },
      range: opts.final ? range() : range(opts.mid, opts.verdict),
      ...(table.length ? { table, tableTitle: opts.groups ? `Greedy check at capacity ${opts.mid} (then the probe log, capacity:crossings)` : "Probes so far (capacity:crossings)" } : {}),
    });
  };

  push(
    `Ship these crates in order within ${days} day${days === 1 ? "" : "s"}. The answer is a capacity, so search capacities, not indices. Below the heaviest crate (${min}) nothing works; at the total weight (${max}) one crossing carries everything. So lo = ${min}, hi = ${max}. Invariant: every capacity below lo fails, and hi always works.`,
  );

  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    probes++;
    const groups = crossingGroups(crates, mid);
    const ok = groups.length <= days;
    history.push(`${mid}:${groups.length}`);
    const wasLo = lo;
    const wasHi = hi;
    if (ok) hi = mid; else lo = mid + 1;
    // Colour crates by crossing so the greedy split is visible on the array too: even crossings compare, odd ones key.
    const marks: Mark[] = [];
    let idx = 0;
    groups.forEach((g, k) => g.forEach(() => marks.push({ index: idx++, kind: k >= days ? "swap" : k % 2 === 0 ? "compare" : "key" })));
    push(
      `Probe ${probes}: mid = ${wasLo} + (${wasHi} - ${wasLo}) / 2 = ${mid}. Greedy fill: ${groups.length} crossing${groups.length === 1 ? "" : "s"}. ${ok
        ? `${groups.length} <= ${days}, so capacity ${mid} works, and so does every bigger one (monotone). Keep it: hi = mid = ${hi}.`
        : `${groups.length} > ${days} (red crates miss the deadline), so ${mid} fails, and so does every smaller capacity. lo = mid + 1 = ${lo}.`}`,
      { mid, verdict: ok ? "yes" : "no", groups, marks },
    );
  }

  push(
    `lo == hi = ${lo}: the smallest capacity that ships everything in ${days} day${days === 1 ? "" : "s"}, found in ${probes} probe${probes === 1 ? "" : "s"} over ${max - min + 1} candidate capacities. Each probe is one O(n) greedy pass: O(n log(sum)) in all.`,
    { groups: crossingGroups(crates, lo), mid: lo, final: true, marks: crates.map((_, i) => ({ index: i, kind: "found" as const })) },
  );
  return { frames, result: lo };
}
