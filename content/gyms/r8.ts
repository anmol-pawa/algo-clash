import type { GymDef } from "@/lib/gym/types";
import type { ForbiddenRule } from "@/lib/gym/twist";

/** Bisect Bay gym (GDD §5.5, CUR §3 R8): binary search on indices, on the answer, on shaped data, and the interactive probe round. Original statements. */
export const bisectBayGym: GymDef = {
  id: "r8-gym",
  region: "R8",
  name: "Sage's Tidehouse",
  leader: {
    id: "bisect-sage",
    name: "Bisect Sage",
    title: "Keeper of the Halving Tide",
    lines: {
      intro: "Every question you ask me costs a breath of tide. Find the line where dry turns to wet, first in a chart you can read, then in a sealed chest where you may only ask. I count each question: one more than the halving allows and the round is mine. And draw your own bounds; the library's searches stay on my shelf.",
      win: "Not one question wasted, not one bound borrowed. The unknown halved every time you asked. Take the Halving Badge: the bay's charts are yours.",
      lose: "You asked one question too many, or asked about a chart that was not there. Keep lo on the dry side and hi on the wet side, never ask about what you already know, and halve again.",
    },
  },
  badge: { id: "badge-halving", name: "Halving Badge" },
  blitzSeconds: 20,
  blitz: [
    {
      id: "g8-capacity", statement: "Parcels must leave the dock in the order given, in at most D trips. Find the smallest boat capacity that makes it.",
      options: ["binary search on the capacity, checking each guess with a greedy fill", "sort the parcels and pack the largest first", "try every capacity from 1 upward", "a min-heap of trip loads"],
      answer: "binary search on the capacity, checking each guess with a greedy fill", why: "If a capacity works, every larger one works too, so the answers are no…no yes…yes. Search between the heaviest parcel and the total, and check a guess by filling each trip greedily: O(n log S). The parcels keep their order, so sorting changes the question.",
    },
    {
      id: "g8-rotated", statement: "A sorted list of distinct numbers was cut once and the two pieces swapped. Find where a value sits in O(log n).",
      options: ["binary search, using a comparison with the last element to tell which run mid is in", "scan for the cut, then binary search", "sort the list again first", "a hash map from value to index"],
      answer: "binary search, using a comparison with the last element to tell which run mid is in", why: "a[mid] <= a[n-1] is true exactly in the right run, so that test is monotone: binary search finds the cut, then one more search finds the value. Scanning for the cut is O(n), and so is building a hash map.",
    },
    {
      id: "g8-peak", statement: "No two neighbours are equal. Return any index whose value beats both of its neighbours (an end only has to beat its one neighbour), in O(log n).",
      options: ["compare a[mid] with a[mid+1] and keep the half on the rising side", "return the index of the maximum", "sort and take the last element", "a monotonic stack of increasing values"],
      answer: "compare a[mid] with a[mid+1] and keep the half on the rising side", why: "If a[mid] < a[mid+1], the values keep rising to the right until they fall or the array ends, and either way a peak lies right of mid. The maximum is a peak too, but finding it is O(n).",
    },
    {
      id: "g8-timeline", statement: "Store (key, value, time) entries arriving with increasing times, and answer: what was key's value at time t (the latest entry at or before t)?",
      options: ["per key, a vector of (time, value); answer with upper_bound on t, then step back one", "per key, scan its entries from the newest", "one global map from time to value", "re-sort each key's entries on every query"],
      answer: "per key, a vector of (time, value); answer with upper_bound on t, then step back one", why: "Times arrive increasing, so each key's vector is already sorted: append is O(1), and a query is O(log m). The entry just before the first time greater than t is the last one at or before t. Scanning is O(m) per query.",
    },
    {
      id: "g8-median", statement: "Return the median of two sorted arrays of sizes m and n in O(log(min(m, n))).",
      options: ["binary search the cut in the shorter array so that both left parts hold half the items", "merge both arrays and index the middle", "binary search the median value over the whole range", "two heaps fed from both arrays"],
      answer: "binary search the cut in the shorter array so that both left parts hold half the items", why: "Choosing how many items the shorter array gives to the left half fixes the other cut. A cut is too far right exactly when its last left item exceeds the other side's first right item, which is monotone. Merging is O(m + n).",
    },
    {
      id: "g8-pair-gap", statement: "Among all pairs of 10^5 numbers, return the k-th smallest absolute difference.",
      options: ["sort, then binary search the gap value, counting pairs with gap <= g by two pointers", "compute every pair's gap and sort them", "a max-heap of size k over all pairs", "quickselect over all pair gaps"],
      answer: "sort, then binary search the gap value, counting pairs with gap <= g by two pointers", why: "There are 5·10^9 pairs, so any method that lists them is out. The count of gaps <= g grows with g, so search the smallest g whose count reaches k. Each count is a sliding window over the sorted array: O(n log n + n log W).",
    },
    {
      id: "g6-warmer", statement: "For each day, report how many days you wait until a strictly warmer one (0 if never). n is 10^5.",
      options: ["a monotonic stack of days still waiting, popped when a warmer day arrives", "for each day, scan forward", "binary search in the sorted temperatures", "a prefix maximum array"],
      answer: "a monotonic stack of days still waiting, popped when a warmer day arrives", why: "Each day is pushed once and popped once, when the first warmer day appears, so the whole pass is O(n). The days on the stack always have non-increasing temperatures.", review: true,
    },
    {
      id: "g2-sum-k", statement: "Count the contiguous stretches of an integer array (negatives allowed) whose sum is exactly k.",
      options: ["prefix sums with a hash map counting how often each prefix has appeared", "a sliding window that shrinks when the sum is too big", "sort the array and use two pointers", "binary search on the stretch length"],
      answer: "prefix sums with a hash map counting how often each prefix has appeared", why: "A stretch (i, j] sums to k exactly when prefix[j] - prefix[i] = k, so count earlier prefixes equal to prefix[j] - k. Negative values break the sliding window, because growing the window no longer only increases the sum.", review: true,
    },
  ],
  coreProblemId: "tide-span",
  signatureProblemId: "first-flood",
  twist: {
    id: "counted-probes",
    title: "Counted probes",
    rule: "In the signature round you cannot see the charts: you may only call isFlooded, at most ceil(log2 n) times per test and only with 1 <= chart <= n. One call too many, or a chart outside the chest, ends the test as a wrong answer. Library binary searches (lower_bound, upper_bound, equal_range, partition_point, binary_search, with or without std:: or ranges::) are rejected before compiling, so draw the bounds yourself. A rejection never costs a heart.",
    teaches: "First Bad Version style questions check whether your binary search is exact, not just roughly logarithmic. The closed-range loop spends one probe on a chart already known to be flooded, so it goes over budget when n is a power of two, and (lo + hi) / 2 overflows when n is near 2^31. The skill is writing the half-open loop by hand and justifying the probe count from its invariant: each probe at least halves the set of charts that could still be the answer.",
  },
};

/** Library calls that run a binary search for you. Unqualified calls count only when the player has not defined a function of that name. */
const LIBRARY_BOUNDS = ["lower_bound", "upper_bound", "equal_range", "partition_point", "binary_search"];

/** True when the blanked code calls one of the library binary searches (see LIBRARY_BOUNDS). */
export function callsLibraryBound(code: string): boolean {
  for (const name of LIBRARY_BOUNDS) {
    if (new RegExp(`\\b(?:std|ranges)\\s*::\\s*${name}\\s*\\(`).test(code)) return true;
    // A definition: the name, a parameter list without ';' or '{', then the body.
    const defined = new RegExp(`\\b${name}\\s*\\([^;{)]*\\)\\s*(?:const\\s*)?(?:noexcept\\s*)?\\{`).test(code);
    if (!defined && new RegExp(`(?<![\\w.>:])${name}\\s*\\(`).test(code)) return true;
  }
  return false;
}

/** The Counted probes rule (applied to the signature round); the probe budget itself is enforced by the interactive judge. */
export const countedProbesRules: ForbiddenRule[] = [
  {
    check: callsLibraryBound,
    message: "Counted probes: a library binary search (lower_bound, upper_bound, equal_range, partition_point or binary_search) was found. The Sage wants your own loop: keep lo on the dry side, hi on the flooded side, and halve.",
  },
];

export const allR8Gyms: GymDef[] = [bisectBayGym];
