import type { Frame, Mark, Pointer, TableRow, Trace } from "./types";

/**
 * Merge sort split/merge stepper (Recursion Ruins). Same shape as the Shard Order and Toppled Pillars
 * references: half-open ranges [lo, hi), one shared buffer, `<=` so ties take the left run (stable), and
 * `mid - i` crossing pairs credited whenever the right run wins. The array only changes on copy-back,
 * exactly like the real code, so the frames show what memory really holds.
 */
export function traceMergeSort(input: readonly number[]): Trace {
  const a = [...input];
  const n = a.length;
  const frames: Frame[] = [];
  let inversions = 0;
  let depthNow = 0;

  const push = (note: string, opts: { lo?: number; hi?: number; marks?: Mark[]; pointers?: Pointer[]; table?: TableRow[] } = {}) => {
    frames.push({
      array: [...a],
      // Shade the active range first; later marks (compare, sorted) win where they overlap.
      marks: [...(opts.lo !== undefined && opts.hi !== undefined ? Array.from({ length: opts.hi - opts.lo }, (_, k) => ({ index: opts.lo! + k, kind: "inWindow" as const })) : []), ...(opts.marks ?? [])],
      pointers: opts.pointers ?? [],
      ...(opts.lo !== undefined && opts.hi !== undefined && opts.hi > opts.lo ? { window: [opts.lo, opts.hi - 1] as [number, number] } : {}),
      note,
      state: { depth: depthNow, inversions },
      ...(opts.table ? { table: opts.table, tableTitle: "Merge: the two sorted runs and the shared buffer" } : {}),
    });
  };

  if (n < 2) {
    push(n === 0 ? "Empty array: nothing to sort, and the recursion never splits." : "One element is already sorted: the base case, hi - lo < 2.");
    return { frames, result: a };
  }
  push(`Sort [0, ${n}) with merge sort: split in half until each piece has one element, then merge sorted halves back together. The counter tracks inversions (pairs i < j with a[i] > a[j]) found during the merges.`, { lo: 0, hi: n });

  const sortRange = (lo: number, hi: number) => {
    if (hi - lo < 2) return;
    const mid = lo + Math.floor((hi - lo) / 2);
    depthNow++;
    push(`Split [${lo}, ${hi}) at mid = ${mid} into [${lo}, ${mid}) and [${mid}, ${hi}).${mid - lo === 1 && hi - mid === 1 ? " Both halves have one element, so both are already sorted." : ""}`, {
      lo, hi, pointers: [{ label: "mid", index: mid }],
    });
    sortRange(lo, mid);
    sortRange(mid, hi);
    merge(lo, mid, hi);
    depthNow--;
  };

  const merge = (lo: number, mid: number, hi: number) => {
    const left = a.slice(lo, mid);
    const right = a.slice(mid, hi);
    const buf: number[] = [];
    let i = lo;
    let j = mid;
    const rows = (hotBuf = true): TableRow[] => [
      { label: `left [${lo},${mid})`, items: left.map((v, k) => (lo + k < i ? `(${v})` : String(v))) },
      { label: `right [${mid},${hi})`, items: right.map((v, k) => (mid + k < j ? `(${v})` : String(v))) },
      { label: "buffer", items: buf.map(String), hot: hotBuf },
    ];
    const ptrs = (): Pointer[] => [...(i < mid ? [{ label: "i", index: i }] : []), ...(j < hi ? [{ label: "j", index: j }] : [])];
    push(`Merge [${left.join(" ")}] and [${right.join(" ")}]. Both runs are sorted, so the smaller front value is always the next smallest overall.`, {
      lo, hi, pointers: ptrs(), table: rows(false),
    });
    while (i < mid && j < hi) {
      const marks: Mark[] = [{ index: i, kind: "compare" }, { index: j, kind: "compare" }];
      if (a[i] <= a[j]) {
        const note = `${a[i]} <= ${a[j]}: take ${a[i]} from the left${a[i] === a[j] ? " (a tie goes left, which keeps the sort stable)" : ""}. No crossing pair: ${a[i]} is not bigger than anything left in the right run.`;
        buf.push(a[i]);
        i++;
        push(note, { lo, hi, marks, pointers: ptrs(), table: rows() });
      } else {
        const jumped = mid - i;
        inversions += jumped;
        const note = `${a[j]} < ${a[i]}: take ${a[j]} from the right. It jumps over all ${jumped} values still waiting in the left run (mid - i = ${mid} - ${i}), so add ${jumped} inversion${jumped === 1 ? "" : "s"}.`;
        buf.push(a[j]);
        j++;
        push(note, { lo, hi, marks, pointers: ptrs(), table: rows() });
      }
    }
    if (i < mid || j < hi) {
      const fromLeft = i < mid;
      const rest = fromLeft ? a.slice(i, mid) : a.slice(j, hi);
      buf.push(...rest);
      if (fromLeft) i = mid; else j = hi;
      push(`The ${fromLeft ? "right" : "left"} run is used up. Copy the rest of the ${fromLeft ? "left" : "right"} run (${rest.join(" ")}) as it is: it is already sorted and ${fromLeft ? "every crossing pair for it was counted when the right values passed it" : "nothing is left on the other side to count against"}.`, {
        lo, hi, table: rows(),
      });
    }
    for (let k = 0; k < buf.length; k++) a[lo + k] = buf[k];
    const sorted: Mark[] = [];
    for (let k = lo; k < hi; k++) sorted.push({ index: k, kind: "sorted" });
    push(`Copy the buffer back into [${lo}, ${hi}): ${buf.join(" ")}. This range is now sorted.`, { lo, hi, marks: sorted });
  };

  sortRange(0, n);
  const all: Mark[] = a.map((_, k) => ({ index: k, kind: "sorted" }));
  push(`Sorted, with ${inversions} inversion${inversions === 1 ? "" : "s"} counted. Every level of the tree merges all n elements and there are about log2 n levels: O(n log n) time, O(n) for the buffer.`, { marks: all });
  return { frames, result: a };
}

/** The inversion count the stepper reports in its last frame (for tests and the Toppled Pillars link). */
export function mergeSortInversions(input: readonly number[]): number {
  const tr = traceMergeSort(input);
  return Number(tr.frames[tr.frames.length - 1].state?.inversions ?? 0);
}
