"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import VisualiserPlayer from "@/components/VisualiserPlayer";
import { parseNumbers } from "@/lib/visualiser/parse";
import { traceFastSort, type FastSortKind } from "@/lib/visualiser/fastsorts";
import { SORT_COMPLEXITY, SORT_NAMES, traceSort, type SortKind } from "@/lib/visualiser/sort";
import type { Trace } from "@/lib/visualiser/types";
import { traceKadane, tracePrefixCount, traceTwoSumMap } from "@/lib/visualiser/hashprefix";
import { traceChainedTable, traceRollingRepeats } from "@/lib/visualiser/hashtable";
import { traceDequeMax, traceShortestAtLeast } from "@/lib/visualiser/deque";
import { traceContainer, traceNextGreater } from "@/lib/visualiser/stack";
import { traceFastSlow, traceMerge, traceReverse } from "@/lib/visualiser/linked";
import { RECURSION_LIMITS, clampRecursionArg, traceRecursionTree } from "@/lib/visualiser/recursion";
import { traceMergeSort } from "@/lib/visualiser/mergesort";
import { ANSWER_LIMITS, traceAnswerSearch, traceBound } from "@/lib/visualiser/bisect";
import { traceLongestDistinct, tracePairSum, traceWindowMax } from "@/lib/visualiser/window";

type VisId = SortKind | FastSortKind | "pair" | "window" | "distinct" | "hashpair" | "prefix" | "kadane" | "shortest" | "deque" | "chain" | "rolling" | "stack" | "queue" | "nextgreater" | "reverse" | "fastslow" | "merge" | "fib" | "fibMemo" | "power" | "mergesort" | "lowerbound" | "upperbound" | "answersearch";

interface VisDef {
  id: VisId;
  title: string;
  group: string;
  sample: string;
  hasParam?: { label: string; sample: number };
  /** The visualiser only reads the number field (the list input is hidden). */
  paramOnly?: boolean;
  blurb: string;
  cost: string;
}

const DEFS: VisDef[] = [
  ...(["bubble", "selection", "insertion"] as SortKind[]).map((k) => ({
    id: k, title: SORT_NAMES[k], group: "Array and sort stepper", sample: "5 2 9 1 7 3",
    blurb: SORT_COMPLEXITY[k].note, cost: `Time ${SORT_COMPLEXITY[k].time} · space ${SORT_COMPLEXITY[k].space} · ${SORT_COMPLEXITY[k].stable ? "stable" : "not stable"}`,
  })),
  { id: "pair", title: "Two pointers: pair sum", group: "Two pointers and windows", sample: "1 3 4 6 8 11", hasParam: { label: "Target", sample: 14 },
    blurb: "On a sorted array, one pointer per end. A sum that is too small can only be fixed by moving L right; too big only by moving R left. Neither pointer ever backs up.", cost: "Time O(n) · space O(1)" },
  { id: "window", title: "Sliding window: best sum of k", group: "Two pointers and windows", sample: "2 1 5 1 3 2 8 1", hasParam: { label: "Window size k", sample: 3 },
    blurb: "Keep a running sum. Each slide adds one value and drops one, so no window is ever re-summed from scratch.", cost: "Time O(n) · space O(1)" },
  { id: "distinct", title: "Variable window: longest with no repeat", group: "Two pointers and windows", sample: "4 1 2 1 3 4 2 5",
    blurb: "Grow on the right. On a repeat, jump the left edge just past the old copy. Each index enters and leaves at most once.", cost: "Time O(n) · space O(n) for the last-seen map" },
  { id: "hashpair", title: "Hash map: pair sum in one pass", group: "Hashing and prefix sums", sample: "3 8 1 6 4 9", hasParam: { label: "Target", sample: 10 },
    blurb: "For each value ask the map: have I already seen target minus this? If yes, done. If not, store this value and move on. The map trades O(n) memory for O(1) average lookups.", cost: "Time O(n) average · space O(n)" },
  { id: "prefix", title: "Prefix sums: count stretches summing to k", group: "Hashing and prefix sums", sample: "3 -1 2 1 -2 4", hasParam: { label: "Target k", sample: 3 },
    blurb: "A stretch sums to k exactly when two prefix sums differ by k. Count earlier prefixes equal to prefix minus k. It works with negatives, where a sliding window cannot.", cost: "Time O(n) average · space O(n)" },
  { id: "kadane", title: "Kadane: best stretch sum", group: "Hashing and prefix sums", sample: "-2 1 -3 4 -1 2 1 -5 4",
    blurb: "Carry the best stretch ending here. If it went negative it can only hurt the next value, so restart. Take the max over all ends.", cost: "Time O(n) · space O(1)" },
  { id: "shortest", title: "Variable window: shortest stretch with sum at least T", group: "Window Woods", sample: "2 3 1 2 4 3", hasParam: { label: "Target T", sample: 7 },
    blurb: "Grow on the right until the sum reaches T, then shrink from the left while it still does, recording the length each time. Values must be non-negative: that is why shrinking never skips a better answer.", cost: "Time O(n) · space O(1)" },
  { id: "deque", title: "Monotonic deque: window maximum", group: "Window Woods", sample: "1 3 -1 -3 5 3 6 7", hasParam: { label: "Window size k", sample: 3 },
    blurb: "Keep indices whose values decrease from front to back. A new value pops every smaller-or-equal one from the back; the front is always the window maximum, and it leaves from the front when it ages out.", cost: "Time O(n) · space O(k)" },
  { id: "chain", title: "Hash table: buckets, chains, rehash", group: "Hashwood Harbor", sample: "12 5 20 7 15 3 28 10 5", hasParam: { label: "Starting buckets (1 to 8)", sample: 2 },
    blurb: "Each key lands in bucket (key mod bucket count). Keys sharing a bucket form a chain. When one more key would push the load factor above 1, the table doubles and re-places every key. (libstdc++ uses prime bucket counts; doubling is easier to follow.)", cost: "Insert and lookup O(1) average, O(n) worst case · rehash O(n) but amortised away" },
  { id: "rolling", title: "Rolling key: repeated windows", group: "Hashwood Harbor", sample: "1 2 3 1 2 3 4 9 2 3 1", hasParam: { label: "Window length k", sample: 3 },
    blurb: "Hash every window of length k in O(1) per slide by removing the leftmost share, shifting, and adding the new value. A hash match only makes a window a suspect: compare the real values. This demo uses a tiny modulus (101) so you can see collisions.", cost: "Time O(n) average with verification · space O(n)" },
  { id: "stack", title: "Stack: push and pop", group: "Stackspire", sample: "4 7 0 2 0 0 9 0 0 0",
    blurb: "Each number is one operation: 0 pops, anything else is pushed. Only the top is reachable, so the newest item always leaves first (LIFO). Try popping more than you pushed.", cost: "push, pop, top: O(1) each · space O(n)" },
  { id: "queue", title: "Queue: push and pop", group: "Stackspire", sample: "4 7 0 2 0 0 9 0 0 0",
    blurb: "Same operations as the stack, different order: items leave from the front, the one who waited longest (FIFO). Compare the two on identical input.", cost: "push, pop, front: O(1) each · space O(n)" },
  { id: "nextgreater", title: "Monotonic stack: wait for a greater value", group: "Stackspire", sample: "73 74 75 71 69 72 76 73",
    blurb: "The stack holds indices still waiting for something bigger, with values that never increase going up. A new value pops every smaller index and answers it with the distance. This is the Heat Wave pattern.", cost: "Time O(n) · space O(n)" },
  { id: "reverse", title: "Linked list: reverse in place", group: "Chainlink Caves", sample: "1 2 3 4 5",
    blurb: "Three pointers walk the chain once. Save curr->next, flip curr->next back to prev, then step both forward. Watch each arrow turn around while nothing is copied. This is the Flip Chain pattern.", cost: "Time O(n) · space O(1)" },
  { id: "fastslow", title: "Fast and slow: middle or cycle entry", group: "Chainlink Caves", sample: "3 8 1 6 4 9 2", hasParam: { label: "Tail links to index (-1 for no cycle)", sample: 2 },
    blurb: "slow takes one step, fast takes two. With no cycle fast hits null and slow is at the middle. With a cycle they must meet; then one walker restarts from head and both step once until they meet again, at the cycle entry (Floyd).", cost: "Time O(n) · space O(1)" },
  { id: "merge", title: "Merge two sorted lists (dummy node)", group: "Chainlink Caves", sample: "1 4 7 9 2 3 8", hasParam: { label: "How many numbers go to list A", sample: 4 },
    blurb: "Each list is sorted for you. tail starts at a dummy node and always links the smaller front, so the merged chain is built by rewiring existing nodes. When one list runs out, the rest of the other is attached in one step.", cost: "Time O(n + m) · space O(1)" },
  { id: "fib", title: "Recursion tree: plain Fibonacci", group: "Recursion Ruins", sample: "", paramOnly: true,
    hasParam: { label: `n (${RECURSION_LIMITS.fib.min} to ${RECURSION_LIMITS.fib.max})`, sample: 5 },
    blurb: "f(n) = f(n - 1) + f(n - 2) with no memory. Every call spawns two more, so the same small calls are rebuilt again and again. Count the f(2) boxes.", cost: "Time O(1.62^n) calls · space O(n) stack depth" },
  { id: "fibMemo", title: "Recursion tree: Fibonacci with a memo", group: "Recursion Ruins", sample: "", paramOnly: true,
    hasParam: { label: `n (${RECURSION_LIMITS.fibMemo.min} to ${RECURSION_LIMITS.fibMemo.max})`, sample: 6 },
    blurb: "Same recursion, plus a table of answers. The first f(k) computes and stores; every later f(k) is a memo hit that returns at once with no subtree. The tree collapses to a spine.", cost: "Time O(n) · space O(n) for the memo and the stack" },
  { id: "power", title: "Recursion tree: fast power called twice (the bug)", group: "Recursion Ruins", sample: "", paramOnly: true,
    hasParam: { label: `Exponent e (${RECURSION_LIMITS.power.min} to ${RECURSION_LIMITS.power.max})`, sample: 11 },
    blurb: "p(e) halves the exponent, which should give log e calls. Writing p(e / 2) * p(e / 2) calls it twice, and the tree doubles at every level. Both halves are identical: compute once, then square.", cost: "Two calls: O(e) calls · one call: O(log e)" },
  { id: "mergesort", title: "Merge sort: split, merge, count inversions", group: "Recursion Ruins", sample: "5 2 9 1 7 3 8 4",
    blurb: "Split [lo, hi) at mid until pieces have one element, then merge sorted halves through a shared buffer. When the right run wins, it passes every value still in the left run: that is mid - i inversions at once (Toppled Pillars).", cost: "Time O(n log n) · space O(n) · stable" },
  { id: "lowerbound", title: "Binary search: first value >= target", group: "Bisect Bay", sample: "2 4 4 4 7 9 9 12 15", hasParam: { label: "Target", sample: 4 },
    blurb: "The half-open template on a sorted array (sorted for you). Left of lo is proved \"no\" (a[i] < target), hi and right is proved \"yes\". Each probe turns half the unknown part into one or the other; lo == hi is the first yes (Tide Span).", cost: "Time O(log n) · space O(1)" },
  { id: "upperbound", title: "Binary search: first value > target", group: "Bisect Bay", sample: "2 4 4 4 7 9 9 12 15", hasParam: { label: "Target", sample: 4 },
    blurb: "The same loop with one character changed: a[mid] <= target sends lo right, so equal values join the \"no\" side. The boundary is one past the last target, and upper - lower is how many times it appears.", cost: "Time O(log n) · space O(1)" },
  { id: "answersearch", title: "Binary search on the answer: ship within D days", group: "Bisect Bay", sample: "3 2 2 4 1 4 6 5", hasParam: { label: `Days D (1 to ${ANSWER_LIMITS.maxDays})`, sample: 3 },
    blurb: `Crate weights (1 to ${ANSWER_LIMITS.maxWeight}) ship in order. A capacity that works keeps working when it grows, so search the capacities from the heaviest crate to the total. Each probe runs the greedy fill and counts crossings (Ferry Ledger).`, cost: "Time O(n log(sum)) · space O(1)" },
  { id: "lomuto", title: "Quicksort: Lomuto partition", group: "Sorting Steppes", sample: "5 2 9 1 7 3 8 4",
    blurb: "One scan and one border: every value smaller than the pivot is swapped to the left of the border, then the pivot lands on it for good. The pivot is the last value here, so try 1 2 3 4 5 6 7 8 and count the comparisons.", cost: "Time O(n log n) average, O(n^2) worst · space O(log n) stack if the smaller side goes first · not stable" },
  { id: "hoare", title: "Quicksort: Hoare partition", group: "Sorting Steppes", sample: "5 2 9 1 7 3 8 4",
    blurb: "Two fingers walk toward each other and swap the values that are on the wrong side. The result is a cut, not a finished pivot, so the parts are [lo, j] and [j + 1, hi]. Try 4 4 4 4 4 4 4 4: the swaps look pointless, but they keep the cut in the middle.", cost: "Time O(n log n) average, O(n^2) worst · space O(log n) stack if the smaller side goes first · not stable" },
  { id: "threeway", title: "Quicksort: three-way partition", group: "Sorting Steppes", sample: "4 2 4 7 4 1 4 9",
    blurb: "Smaller, equal, larger. The whole equal block is final after one pass, so many duplicates make it faster, not slower. A value swapped in from the back has not been checked yet, so i must wait (Three Herds).", cost: "Time O(n log n) average, O(n) when all values are equal, O(n^2) worst · space O(log n) stack if the smaller side goes first · not stable" },
  { id: "heap", title: "Heap sort", group: "Sorting Steppes", sample: "3 1 4 1 5 9 2 6",
    blurb: "Build a max-heap from the last parent up to the root, then move the root to the back and let the new root sink. The array is always a heap followed by its finished suffix. The tree and the array show the same memory.", cost: "Time O(n log n) in every case · space O(1) · not stable" },
  { id: "counting", title: "Counting sort", group: "Sorting Steppes", sample: "3 1 4 1 5 2 3 1",
    blurb: "Count each key, turn the counts into starting positions, then place the values in arrival order. The key is the address, so the n log n limit for comparisons does not apply.", cost: "Time O(n + K) for K possible keys · space O(n + K) · stable" },
  { id: "radix", title: "Radix sort (decimal digits)", group: "Sorting Steppes", sample: "284 91 607 215 684 30 211",
    blurb: "Sort by one digit at a time, the ones digit first. Each pass must be stable: values with the same digit keep the order of the earlier passes. Real code uses a counting pass per digit, often in base 256.", cost: "Time O(d (n + b)) for d digits in base b · space O(n + b) · stable" },
  { id: "bucket", title: "Bucket sort", group: "Sorting Steppes", sample: "29 25 3 49 9 37 21 43",
    blurb: "Split the value range into equal buckets, sort each bucket, then join them. An even spread leaves about one value per bucket. Try 1 2 3 4 5 6 7 999 to see it fail.", cost: "Time O(n) expected for evenly spread values and about n buckets, O(n^2) worst · space O(n) · stable with a stable inner sort" },
];

function build(def: VisDef, values: number[], param: number): Trace {
  switch (def.id) {
    case "pair": return tracePairSum([...values].sort((a, b) => a - b), param);
    case "window": return traceWindowMax(values, param);
    case "distinct": return traceLongestDistinct(values);
    case "hashpair": return traceTwoSumMap(values, param);
    case "prefix": return tracePrefixCount(values, param);
    case "kadane": return traceKadane(values);
    case "shortest": return traceShortestAtLeast(values, param);
    case "deque": return traceDequeMax(values, param);
    case "chain": return traceChainedTable(values, param);
    case "rolling": return traceRollingRepeats(values, param);
    case "stack": return traceContainer("stack", values);
    case "queue": return traceContainer("queue", values);
    case "nextgreater": return traceNextGreater(values);
    case "reverse": return traceReverse(values);
    case "fastslow": return traceFastSlow(values, param);
    case "merge": return traceMerge(values, param);
    case "fib": case "fibMemo": case "power": return traceRecursionTree(def.id, param);
    case "mergesort": return traceMergeSort(values);
    case "lowerbound": return traceBound("lower", values, param);
    case "upperbound": return traceBound("upper", values, param);
    case "answersearch": return traceAnswerSearch(values, param);
    case "lomuto": case "hoare": case "threeway": case "heap": case "counting": case "radix": case "bucket": return traceFastSort(def.id, values);
    default: return traceSort(def.id, values);
  }
}

/** Library (`/library`): the visualisers, each driven by tested solver code; the player types their own input. */
export default function LibraryScreen() {
  const [id, setId] = useState<VisId>("bubble");
  const def = DEFS.find((d) => d.id === id)!;
  const [text, setText] = useState(def.sample);
  const [param, setParam] = useState(def.hasParam?.sample ?? 0);
  const parsed = parseNumbers(text);
  const trace = useMemo(() => (parsed.ok ? build(def, parsed.values, param) : null), [def, parsed.ok, text, param]); // eslint-disable-line react-hooks/exhaustive-deps
  const details = useRef<HTMLElement>(null);
  // The picker is taller than a phone screen, so jump to the chosen visualiser.
  const choose = (d: VisDef) => { setId(d.id); setText(d.sample); setParam(d.hasParam?.sample ?? 0); details.current?.scrollIntoView({ block: "start" }); };
  const groups = [...new Set(DEFS.map((d) => d.group))];
  return (
    <main className="min-h-dvh p-3 sm:p-6">
      <header className="mx-auto mb-3 flex max-w-3xl items-baseline justify-between pr-14">
        <h1 className="font-display text-2xl text-[var(--gold)]">Library</h1>
        <Link href="/" className="text-sm underline opacity-80">Title</Link>
      </header>
      <div className="mx-auto flex max-w-3xl flex-col gap-3">
        <p className="text-sm">Watch an algorithm run one step at a time, then type your own numbers. Every frame comes from tested solver code.</p>
        {groups.map((g) => (
          <div key={g} className="flex flex-col gap-1">
            <h2 className="text-xs uppercase opacity-70">{g}</h2>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {DEFS.filter((d) => d.group === g).map((d) => (
                <button key={d.id} className={`px-btn min-h-11 px-2 text-left text-sm ${d.id === id ? "border-amber-300 bg-amber-400/20" : ""}`} aria-pressed={d.id === id} data-vis={d.id} onClick={() => choose(d)}>{d.title}</button>
              ))}
            </div>
          </div>
        ))}
        <section ref={details} className="panel flex scroll-mt-3 flex-col gap-2 p-3">
          <h2 className="font-display text-lg text-[var(--gold)]">{def.title}</h2>
          <p className="text-sm">{def.blurb}</p>
          <p className="text-xs opacity-80">{def.cost}</p>
          {!def.paramOnly && <label className="flex flex-col gap-1 text-sm">
            Your numbers (up to 16, separated by spaces or commas)
            <input className="min-h-11 border-2 border-white/30 bg-black/40 px-2 font-mono text-base" value={text} onChange={(e) => setText(e.target.value)} inputMode="text" data-testid="vis-input" aria-invalid={!parsed.ok} />
          </label>}
          {def.hasParam && (
            <label className="flex flex-col gap-1 text-sm">
              {def.hasParam.label}
              <input className="min-h-11 w-28 border-2 border-white/30 bg-black/40 px-2 font-mono text-base" type="number" value={param} onChange={(e) => setParam(Math.trunc(Number(e.target.value) || 0))} data-testid="vis-param" />
            </label>
          )}
          {(def.id === "fib" || def.id === "fibMemo" || def.id === "power") && clampRecursionArg(def.id, param) !== param && (
            <p className="text-sm text-amber-200" role="status" data-testid="vis-clamped">The tree stays readable up to {RECURSION_LIMITS[def.id].max}, so this run uses {clampRecursionArg(def.id, param)}.</p>
          )}
          {def.id === "answersearch" && (param < 1 || param > ANSWER_LIMITS.maxDays) && (
            <p className="text-sm text-amber-200" role="status" data-testid="vis-clamped">Days run from 1 to {ANSWER_LIMITS.maxDays}, so this run uses {Math.max(1, Math.min(ANSWER_LIMITS.maxDays, param))}.</p>
          )}
          {!parsed.ok && <p className="text-sm text-red-300" role="alert" data-testid="vis-error">{parsed.error}</p>}
        </section>
        {trace && <VisualiserPlayer key={`${id}|${text}|${param}`} trace={trace} />}
      </div>
    </main>
  );
}
