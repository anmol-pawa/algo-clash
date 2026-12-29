import type { Frame, Mark, Pointer, StripView, TableRow, Trace, TreeView } from "./types";

/**
 * Steppers for the sorts of lesson `r9-fast-sorts` (Sorting Steppes). Each trace runs the same algorithm as the
 * lesson's C++ listing: Lomuto takes the last value as its pivot, Hoare and the three-way partition the middle one
 * (a random pivot would make every replay different), heap sort builds bottom-up, and the key-based sorts are stable.
 */
export type FastSortKind = "lomuto" | "hoare" | "threeway" | "heap" | "counting" | "radix" | "bucket";

/** Counting sort draws one counter per possible key, so the demo only accepts a small range of keys. */
export const COUNTING_MAX_KEYS = 16;
/** Bucket sort would normally take n buckets; more than this many rows does not fit on a phone. */
export const BUCKET_MAX = 8;

const span = (from: number, to: number, kind: Mark["kind"]): Mark[] =>
  Array.from({ length: Math.max(0, to - from + 1) }, (_, k) => ({ index: from + k, kind }));
const all = (n: number): Mark[] => span(0, n - 1, "sorted");
const plural = (n: number, word: string, many = `${word}s`) => `${n} ${n === 1 ? word : many}`;

export function traceFastSort(kind: FastSortKind, input: readonly number[]): Trace {
  if (input.length < 2) {
    const note = input.length ? "One value is already sorted." : "Nothing to sort.";
    return { frames: [{ array: [...input], marks: all(input.length), pointers: [], note }], result: [...input] };
  }
  switch (kind) {
    case "heap": return traceHeapSort(input);
    case "counting": return traceCountingSort(input);
    case "radix": return traceRadixSort(input);
    case "bucket": return traceBucketSort(input);
    default: return traceQuickSort(kind, input);
  }
}

const QUICK_LEGEND = {
  lomuto: "Violet: pivot. Blue: smaller than the pivot. Amber: being compared. Red: just swapped. Green: final place.",
  hoare: "Violet: pivot. Blue: the range being split. Amber: where the fingers stopped. Red: just swapped. Green: final place.",
  threeway: "Blue: smaller than the pivot. Violet: equal to it. Amber: being compared. Red: just swapped. Green: final place.",
};

function traceQuickSort(kind: "lomuto" | "hoare" | "threeway", input: readonly number[]): Trace {
  const a = [...input];
  const n = a.length;
  const frames: Frame[] = [];
  const final = new Set<number>();
  let comparisons = 0;
  let swaps = 0;
  let range = `0..${n - 1}`;
  let pivot: number | string = "none yet";

  const push = (note: string, marks: Mark[] = [], pointers: Pointer[] = []) => frames.push({
    array: [...a],
    marks: [...marks.filter((m) => m.kind === "inWindow"), ...[...final].map((index) => ({ index, kind: "sorted" as const })), ...marks.filter((m) => m.kind !== "inWindow")],
    pointers, note, state: { range, pivot, comparisons, swaps },
  });
  const swap = (i: number, j: number) => { [a[i], a[j]] = [a[j]!, a[i]!]; swaps++; };
  /** Describes the parts left to sort; a part with one value is final at once. */
  const describe = (parts: [number, number][]) => parts.map(([lo, hi], k) => {
    const side = k === 0 ? "Left" : "Right";
    if (lo > hi) return `${side} part: empty.`;
    if (lo === hi) { final.add(lo); return `${side} part: only index ${lo}, so it is final.`; }
    return `${side} part: ${lo}..${hi}.`;
  }).join(" ");

  const lomuto = (lo: number, hi: number): [number, number][] => {
    const p = a[hi]!;
    let border = lo;
    push(`Sort ${range}. The pivot is the last value, ${p}. Everything left of border will be smaller than it.`, [{ index: hi, kind: "key" }], [{ label: "border", index: border }]);
    for (let i = lo; i < hi; i++) {
      comparisons++;
      const smaller = a[i]! < p;
      push(smaller ? `${a[i]} < ${p}: it belongs left of the border.` : `${a[i]} is not smaller than ${p}: leave it and move on.`,
        [...span(lo, border - 1, "inWindow"), { index: hi, kind: "key" }, { index: i, kind: "compare" }], [{ label: "border", index: border }, { label: "i", index: i }]);
      if (!smaller) continue;
      const at = border++;
      swap(i, at);
      push(at === i ? `It is already at the border, so the swap changes nothing. The border moves to ${border}.` : `Swap it with the value at the border (${a[i]}), then move the border to ${border}.`,
        [...span(lo, border - 1, "inWindow"), { index: hi, kind: "key" }, { index: at, kind: "swap" }, { index: i, kind: "swap" }], [{ label: "border", index: border }, { label: "i", index: i }]);
    }
    swap(border, hi);
    final.add(border);
    const rest: [number, number][] = [[lo, border - 1], [border + 1, hi]];
    const text = describe(rest);
    push(`${border === hi ? "Nothing was larger or equal, so the pivot stays" : "Swap the pivot onto the border"}: ${p} is final at index ${border}. ${text}`, span(lo, border - 1, "inWindow"), [{ label: "pivot", index: border }]);
    return rest;
  };

  const hoare = (lo: number, hi: number): [number, number][] => {
    const m = lo + Math.floor((hi - lo) / 2);
    const p = a[m]!;
    let i = lo - 1;
    let j = hi + 1;
    push(`Sort ${range}. The pivot is the middle value, ${p}. Two fingers walk in from the ends.`, [...span(lo, hi, "inWindow"), { index: m, kind: "key" }], [{ label: "pivot", index: m }]);
    for (;;) {
      do { i++; comparisons++; } while (a[i]! < p);
      do { j--; comparisons++; } while (a[j]! > p);
      const ptrs = [{ label: "i", index: i }, { label: "j", index: j }];
      const stops: Mark[] = [...span(lo, hi, "inWindow"), { index: i, kind: "compare" }, { index: j, kind: "compare" }];
      if (i >= j) {
        const rest: [number, number][] = [[lo, j], [j + 1, hi]];
        const text = describe(rest);
        push(`The fingers have met (i = ${i}, j = ${j}), so cut after index ${j}: nothing on the left is larger than ${p}, nothing on the right is smaller. ${text}`, stops, ptrs);
        return rest;
      }
      push(`i stops at ${a[i]} (not smaller than ${p}); j stops at ${a[j]} (not larger). Both may be on the wrong side.`, stops, ptrs);
      swap(i, j);
      push(a[i] === a[j] ? `Swap them. Both equal the pivot, so nothing changes, but stopping here keeps the cut near the middle.` : `Swap them: ${a[i]} goes left, ${a[j]} goes right.`,
        [...span(lo, hi, "inWindow"), { index: i, kind: "swap" }, { index: j, kind: "swap" }], ptrs);
    }
  };

  const threeWay = (lo: number, hi: number): [number, number][] => {
    const m = lo + Math.floor((hi - lo) / 2);
    const p = a[m]!;
    let lt = lo;
    let i = lo;
    let gt = hi;
    const zones = (): Mark[] => [...span(lo, lt - 1, "inWindow"), ...span(lt, i - 1, "key")];
    const ptrs = (): Pointer[] => [{ label: "lt", index: lt }, { label: "i", index: i }, { label: "gt", index: gt }].filter((q) => q.index >= lo && q.index <= hi);
    push(`Sort ${range}. The pivot value is ${p} (the middle one). Unknown values lie between i and gt.`, [{ index: m, kind: "key" }], ptrs());
    while (i <= gt) {
      comparisons++;
      const v = a[i]!;
      push(v < p ? `${v} < ${p}: send it to the smaller part.` : v > p ? `${v} > ${p}: send it to the larger part.` : `${v} equals the pivot: it stays in the middle, only i moves.`,
        [...zones(), { index: i, kind: "compare" }], ptrs());
      if (v < p) {
        const [x, y] = [lt, i];
        swap(lt++, i++);
        push(x === y ? "It is already in place, so lt and i both move." : `Swap with the first equal value. That one was already checked, so lt and i both move.`, [...zones(), { index: x, kind: "swap" }, { index: y, kind: "swap" }], ptrs());
      } else if (v > p) {
        const [x, y] = [i, gt];
        swap(i, gt--);
        push(x === y ? "It is already the last unknown value, so only gt moves." : `Swap with position ${y} and move gt. The ${a[x]} that arrived is new, so i stays to check it.`, [...zones(), { index: x, kind: "swap" }, { index: y, kind: "swap" }], ptrs());
      } else i++;
    }
    for (let k = lt; k <= gt; k++) final.add(k);
    const rest: [number, number][] = [[lo, lt - 1], [gt + 1, hi]];
    const text = describe(rest);
    push(`Nothing is unknown any more. ${gt > lt ? `All ${gt - lt + 1} copies of ${p} are` : `${p} is`} final. ${text}`);
    return rest;
  };

  const partition = { lomuto, hoare, threeway: threeWay }[kind];
  const sort = (lo: number, hi: number) => {
    if (lo >= hi) return;
    range = `${lo}..${hi}`;
    pivot = a[kind === "lomuto" ? hi : lo + Math.floor((hi - lo) / 2)]!;
    for (const [l, h] of partition(lo, hi)) sort(l, h);
  };
  push("Quicksort: pick a pivot, split the range around it, then sort each part the same way.");
  sort(0, n - 1);
  range = "done";
  pivot = "none";
  push(`Sorted with ${plural(comparisons, "comparison")} and ${plural(swaps, "swap")}. There was nothing to merge: the work is done while splitting.`);
  return { frames, result: [...a], legend: QUICK_LEGEND[kind] };
}

/** In-order rank of every index of a complete binary tree of size n: neighbours in rank never share a row. */
function heapColumns(n: number): number[] {
  const col = new Array<number>(n).fill(0);
  let next = 0;
  const walk = (i: number) => {
    if (i >= n) return;
    walk(2 * i + 1);
    col[i] = next++;
    walk(2 * i + 2);
  };
  walk(0);
  return col;
}

function traceHeapSort(input: readonly number[]): Trace {
  const a = [...input];
  const n = a.length;
  const frames: Frame[] = [];
  const col = heapColumns(n);
  const depthOf = (i: number) => Math.floor(Math.log2(i + 1));
  let size = n;
  let swaps = 0;
  let comparisons = 0;
  const push = (note: string, marks: Mark[] = [], focus: number | null = null) => {
    const kindOf = new Map(marks.map((m) => [m.index, m.kind]));
    const tree: TreeView = {
      heap: true, width: (n + 1) / 2, depth: depthOf(n - 1) + 1, focus,
      nodes: Array.from({ length: size }, (_, i) => ({ id: i, label: String(a[i]), parent: i === 0 ? null : Math.floor((i - 1) / 2), x: col[i]! / 2, depth: depthOf(i), ...(kindOf.has(i) ? { kind: kindOf.get(i)! } : {}) })),
    };
    frames.push({ array: [...a], marks: [...span(size, n - 1, "sorted"), ...marks], pointers: [], note, state: { "heap size": size, comparisons, swaps }, tree });
  };
  const siftDown = (start: number) => {
    let i = start;
    while (2 * i + 1 < size) {
      const l = 2 * i + 1;
      const r = l + 1;
      let child = l;
      if (r < size) { comparisons++; if (a[r]! > a[l]!) child = r; }
      comparisons++;
      const stays = a[i]! >= a[child]!;
      const kids: Mark[] = [{ index: l, kind: "compare" }, ...(r < size ? [{ index: r, kind: "compare" as const }] : [])];
      const which = r >= size ? `Its only child is ${a[l]}` : a[l] === a[r] ? `Both children are ${a[l]}` : `The larger child of ${a[l]} and ${a[r]} is ${a[child]}`;
      push(`${which}. ${stays ? `${a[i]} is not smaller, so it stays here.` : `${a[i]} is smaller, so it must sink.`}`, [{ index: i, kind: "key" }, ...kids], i);
      if (stays) return;
      [a[i], a[child]] = [a[child]!, a[i]!];
      swaps++;
      push(`Swap: ${a[i]} moves up to index ${i}, ${a[child]} sinks to index ${child}.${2 * child + 1 < size ? "" : " It has no children there, so it stops."}`, [{ index: i, kind: "swap" }, { index: child, kind: "swap" }], child);
      i = child;
    }
  };

  push("Read the array as a tree: the children of index i are 2i + 1 and 2i + 2. First make every parent at least as large as its children.");
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    push(`Build: let index ${i} (value ${a[i]}) sink. Everything below it is already a heap.`, [{ index: i, kind: "key" }], i);
    siftDown(i);
  }
  push(`The heap is built, and the root ${a[0]} is the largest value. Now move the root to the back again and again.`, [{ index: 0, kind: "found" }], 0);
  for (let end = n - 1; end > 0; end--) {
    [a[0], a[end]] = [a[end]!, a[0]!];
    swaps++;
    size = end;
    push(`Swap the root with the last heap value: ${a[end]} is final at index ${end}. The heap shrinks to ${end}, and ${a[0]} is the new root.`, [{ index: 0, kind: "key" }], 0);
    siftDown(0);
  }
  size = 0;
  push(`Sorted with ${plural(comparisons, "comparison")} and ${plural(swaps, "swap")}, and no second array.`);
  return { frames, result: [...a], legend: "Violet: the value that may sink. Amber: its children. Red: just swapped. Green: final place." };
}

function traceCountingSort(input: readonly number[]): Trace {
  const a = [...input];
  const n = a.length;
  const min = Math.min(...a);
  const keys = Math.max(...a) - min + 1;
  if (keys > COUNTING_MAX_KEYS) {
    return {
      frames: [{ array: a, marks: [], pointers: [], note: `These ${n} values span ${keys} possible keys, so counting sort would need ${keys} counters. It pays off only when the range is about as small as n. This demo stops at ${COUNTING_MAX_KEYS} keys: use values closer together, or try radix sort.` }],
      result: null,
    };
  }
  const frames: Frame[] = [];
  const count = new Array<number>(keys).fill(0);
  const heads = count.map((_, k) => String(k + min));
  const out = new Array<number | null>(n).fill(null);
  let table = count;
  let title = "How many of each value";
  const push = (note: string, marks: Mark[] = [], hotKey?: number, hotOut?: number, pointers: Pointer[] = []) => {
    const strips: StripView[] = [
      { label: title, heads, cells: table.map(String), ...(hotKey !== undefined ? { hot: hotKey } : {}) },
      { label: "Output", heads: out.map((_, k) => String(k)), cells: out.map((v) => (v === null ? "" : String(v))), ...(hotOut !== undefined ? { hot: hotOut } : {}) },
    ];
    frames.push({ array: [...a], marks, pointers, note, strips, state: { n, keys, comparisons: 0 } });
  };
  push(`Every value lies between ${min} and ${min + keys - 1}, so ${plural(keys, "counter")} will do. The value itself is the address: nothing is ever compared.`);
  a.forEach((v, i) => {
    count[v - min]!++;
    push(`Read ${v}: its counter goes up to ${count[v - min]}.`, [{ index: i, kind: "compare" }], v - min, undefined, [{ label: "i", index: i }]);
  });
  const next: number[] = [];
  count.reduce((sum, c) => (next.push(sum), sum + c), 0);
  table = next;
  title = "Next free output index";
  push("Turn counts into starting positions with a running sum: the block of a value starts after all smaller values.");
  a.forEach((v, i) => {
    const at = next[v - min]!++;
    out[at] = v;
    push(`Read ${v} again, in arrival order: write it to output index ${at}. The next ${v} would go to ${at + 1}, so equal values keep their order.`, [{ index: i, kind: "compare" }], v - min, at, [{ label: "i", index: i }]);
  });
  const result = out.map((v) => v!);
  a.splice(0, n, ...result);
  push(`Copy the output back: sorted in O(n + K) steps, here n = ${n} and K = ${keys}.`, all(n));
  return { frames, result, legend: "Amber: the value being read, its counter and its output slot. Green: final place." };
}

const PLACES = ["ones", "tens", "hundreds", "thousands", "ten thousands"];

function traceRadixSort(input: readonly number[]): Trace {
  const a = [...input];
  const n = a.length;
  const frames: Frame[] = [];
  // Negative numbers: add an offset so that every key is >= 0. The order does not change.
  const shift = Math.max(0, -Math.min(...a));
  const passes = String(Math.max(...a) + shift).length;
  const show = (v: number) => (shift ? `${v} (key ${v + shift})` : String(v));
  const push = (note: string, pass: number, marks: Mark[] = [], table?: TableRow[], pointers: Pointer[] = []) => frames.push({
    array: [...a], marks, pointers, note, state: { pass: `${pass} of ${passes}`, ...(shift ? { key: `value + ${shift}` } : {}) },
    ...(table ? { table, tableTitle: `Buckets by the ${PLACES[pass - 1]} digit (unused digits hidden)` } : {}),
  });
  push(`${shift ? `Add ${shift} to every value so that no key is negative. ` : ""}The largest key has ${plural(passes, "digit")}, so ${plural(passes, "pass", "passes")} will do. Start with the ones digit.`, 0);
  for (let pass = 1; pass <= passes; pass++) {
    const digit = (v: number) => Math.floor((v + shift) / 10 ** (pass - 1)) % 10;
    const used = [...new Set(a.map(digit))].sort((x, y) => x - y);
    const buckets = new Map(used.map((d) => [d, [] as number[]]));
    const rows = (hot?: number): TableRow[] => used.map((d) => ({ label: `digit ${d}`, items: buckets.get(d)!.map(String), ...(d === hot ? { hot: true } : {}) }));
    push(`Pass ${pass}: look only at the ${PLACES[pass - 1]} digit.`, pass, [], rows());
    a.forEach((v, i) => {
      const d = digit(v);
      buckets.get(d)!.push(v);
      push(`The ${PLACES[pass - 1]} digit of ${show(v)} is ${d}: add it to the end of bucket ${d}.`, pass, [{ index: i, kind: "compare" }], rows(d), [{ label: "i", index: i }]);
    });
    a.splice(0, n, ...used.flatMap((d) => buckets.get(d)!));
    push(pass < passes
      ? `Join the buckets in digit order. The array is now sorted by its last ${pass === 1 ? "digit" : `${pass} digits`}, because values that share a bucket kept their earlier order.`
      : "Join the buckets one last time: every digit has been used, so the array is sorted.", pass, pass < passes ? span(0, n - 1, "inWindow") : all(n), rows());
  }
  return { frames, result: [...a], legend: "Amber: the value being placed. Blue: just rebuilt from the buckets. Green: final place." };
}

function traceBucketSort(input: readonly number[]): Trace {
  const a = [...input];
  const n = a.length;
  const frames: Frame[] = [];
  const min = Math.min(...a);
  const width = Math.max(...a) - min + 1;
  const k = Math.min(n, BUCKET_MAX, width);
  const where = (v: number) => Math.floor(((v - min) * k) / width);
  const buckets: number[][] = Array.from({ length: k }, () => []);
  // Bucket b holds the whole numbers v with b <= (v - min) * k / width < b + 1.
  const from = (b: number) => min + Math.ceil((b * width) / k);
  const label = (b: number) => (from(b) === from(b + 1) - 1 ? `${from(b)}` : `${from(b)} to ${from(b + 1) - 1}`);
  let comparisons = 0;
  const push = (note: string, marks: Mark[] = [], hot?: number, pointers: Pointer[] = []) => frames.push({
    array: [...a], marks, pointers, note, state: { buckets: k, comparisons },
    table: buckets.map((items, b) => ({ label: label(b), items: items.map(String), ...(b === hot ? { hot: true } : {}) })), tableTitle: "Buckets by value range",
  });
  push(`Cut the range ${min} to ${min + width - 1} into ${plural(k, "bucket")} of (almost) equal width.`);
  a.forEach((v, i) => {
    const b = where(v);
    buckets[b]!.push(v);
    push(`${v} falls in the bucket for ${label(b)}. One division finds it, with no comparison.`, [{ index: i, kind: "compare" }], b, [{ label: "i", index: i }]);
  });
  buckets.forEach((items, b) => {
    if (items.length < 2) return;
    const before = comparisons;
    for (let i = 1; i < items.length; i++) {
      const x = items[i]!;
      let j = i;
      while (j > 0) {
        comparisons++;
        if (items[j - 1]! <= x) break;
        items[j] = items[j - 1]!;
        j--;
      }
      items[j] = x;
    }
    push(`Insertion sort inside the bucket for ${label(b)}: ${plural(items.length, "value")}, ${plural(comparisons - before, "comparison")}.`, [], b);
  });
  const crowded = Math.max(...buckets.map((x) => x.length));
  a.splice(0, n, ...buckets.flat());
  push(`Join the buckets from left to right: sorted. The fullest bucket held ${plural(crowded, "value")}.${crowded > n / 2 && n > 3 ? " Most values crowded into one bucket, so the insertion sort did most of the work: bucket sort needs an even spread." : ""}`, all(n));
  return { frames, result: [...a], legend: "Amber: the value being placed. Green: final place." };
}
