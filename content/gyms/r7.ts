import type { GymDef } from "@/lib/gym/types";
import type { ForbiddenRule } from "@/lib/gym/twist";

/** Recursion Ruins gym (GDD §5.5, CUR §3 R7): recursion, divide and conquer, merge-sort counting, quickselect, fast power. Original statements. */
export const recursionRuinsGym: GymDef = {
  id: "r7-gym",
  region: "R7",
  name: "Wraith Sanctum",
  leader: {
    id: "mirror-wraith",
    name: "Mirror Wraith",
    title: "Keeper of the Split Reflection",
    lines: {
      intro: "Every mirror in my hall holds half of the one above it, all the way down to a single shard. Order the halves and count what crosses between them. But you will not borrow a finished mirror from the library: no ready-made sort, no self-ordering tree. Cast the merge with your own hands.",
      win: "Each half trusted, each crossing counted, and not one borrowed reflection. Take the Split Badge: the ruins open to you.",
      lose: "Your reflections cracked. Trust the smaller halves, count across the seam while both sides are sorted, then merge.",
    },
  },
  badge: { id: "badge-split", name: "Split Badge" },
  blitzSeconds: 20,
  blitz: [
    {
      id: "g7-power", statement: "Compute a^e mod 1000000007, where e can be as large as 10^18.",
      options: ["square-and-multiply: halve the exponent each step, O(log e)", "multiply a into the result e times", "precompute every power of a in a table", "use the floating-point pow and round"],
      answer: "square-and-multiply: halve the exponent each step, O(log e)", why: "a^e = (a^(e/2))^2, times a when e is odd, so each step halves e: about 60 squarings for 10^18. Floating-point pow loses the exact residue long before that.",
    },
    {
      id: "g7-kth", statement: "Return the 3rd largest of 2 million unsorted numbers, once, in expected linear time.",
      options: ["quickselect: partition around a random pivot and recurse into one side only", "sort everything, then index", "binary search on the answer", "a hash set of all values"],
      answer: "quickselect: partition around a random pivot and recurse into one side only", why: "Each partition keeps only the side holding the target rank, so the expected work is n + n/2 + n/4 + … = O(n). Sorting works but costs O(n log n). A heap of size k is the other strong answer when k is small or the data streams.",
    },
    {
      id: "g7-inversions", statement: "Count the pairs i < j with a[i] > a[j] in an array of 200000 numbers.",
      options: ["merge sort, adding mid - i whenever the right run's element wins the merge", "two nested loops over all pairs", "sort once and compare each element with its sorted position", "a sliding window of fixed width"],
      answer: "merge sort, adding mid - i whenever the right run's element wins the merge", why: "When a right element is taken, every element still waiting in the left run is larger and sits before it, so all mid - i of them form pairs. O(n log n) instead of 2·10^10 pair checks.",
    },
    {
      id: "g7-worst-sort", statement: "Sort 10^6 numbers that an attacker chose to defeat your algorithm. You need O(n log n) in the worst case, and equal values must keep their order.",
      options: ["merge sort", "quicksort that always picks the first element as the pivot", "insertion sort", "bubble sort with an early exit"],
      answer: "merge sort", why: "Merge sort always splits in half and merges with <=, so it is O(n log n) on every input and stable. A fixed-pivot quicksort degrades to O(n^2) on sorted or crafted input.",
    },
    {
      id: "g7-brackets", statement: "An expression like 2*3-4*5 can be bracketed in many ways. Report the smallest and the largest value over every bracketing.",
      options: ["split at every operator, solve both sides recursively, and memoise on the (left, right) range", "evaluate it left to right once", "greedy: always bracket the largest product first", "try every permutation of the numbers"],
      answer: "split at every operator, solve both sides recursively, and memoise on the (left, right) range", why: "The last operator applied splits the expression into two independent sub-expressions. The answer for a range depends only on the range, so memoising gives O(n^2) states and O(n^3) time. Track both min and max, because a minus or a negative product can turn a minimum into a maximum.",
    },
    {
      id: "g7-census", statement: "For every position in an array, count how many later elements are strictly smaller than it. n is 10^5.",
      options: ["merge sort on indices, crediting each left element with the right-run elements already placed before it", "for every position, scan everything to its right", "sort the array and read off each element's rank", "a stack of decreasing values"],
      answer: "merge sort on indices, crediting each left element with the right-run elements already placed before it", why: "Right-run elements that go into the merge before a left element are smaller and come later in the original order. Sorting indices instead of values keeps track of whose count to bump. A Fenwick tree over compressed values is the other O(n log n) answer.",
    },
    {
      id: "g5-middle", statement: "Return the middle node of a singly linked list in one pass, without counting its length first.",
      options: ["a slow pointer moving one step and a fast pointer moving two", "copy the nodes into a vector and index the middle", "reverse the list and walk half of it", "recursion that counts on the way back up"],
      answer: "a slow pointer moving one step and a fast pointer moving two", why: "When the fast pointer runs off the end, the slow one has covered half the distance. One pass, O(1) extra memory.", review: true,
    },
    {
      id: "g3-unique-run", statement: "Find the longest stretch of a string in which no character repeats.",
      options: ["a sliding window that jumps its left edge past the last place the incoming character was seen", "check every substring with a set", "sort the characters and count runs", "a stack of characters"],
      answer: "a sliding window that jumps its left edge past the last place the incoming character was seen", why: "The window only ever grows on the right and jumps forward on the left, so each character is handled O(1) times: O(n) overall.", review: true,
    },
  ],
  coreProblemId: "toppled-pillars",
  signatureProblemId: "shattered-mirrors",
  twist: {
    id: "no-borrowed-mirrors",
    title: "No borrowed mirrors",
    rule: "In the signature round the judge rejects, before compiling, any call to the library's ordering tools (sort, stable_sort, partial_sort, nth_element, merge, inplace_merge, qsort and the heap functions, with or without std:: or ranges::) and any self-ordering container (set, multiset, map, multimap, priority_queue, or a policy-based tree). Your own helper named merge or sort is fine. A rejection never costs a heart.",
    teaches: "Asking you to count pairs without the library sort is a real interview follow-up: the pairs are counted inside your own merge step, while both halves are sorted and still on the correct sides. A balanced tree with order statistics would also count them, but the library's std::set cannot report a rank in O(log n), so it is O(n) per query. Writing the merge yourself, with a separate counting pass, is the skill being tested.",
  },
};

/** Library calls that order data for you. Unqualified calls count only when the player has not defined a function of that name. */
const LIBRARY_ORDERING = ["sort", "stable_sort", "partial_sort", "partial_sort_copy", "nth_element", "merge", "inplace_merge", "qsort", "make_heap", "push_heap", "pop_heap", "sort_heap"];

/** True when the blanked code calls one of the library ordering functions (see LIBRARY_ORDERING). */
export function callsLibraryOrdering(code: string): boolean {
  for (const name of LIBRARY_ORDERING) {
    if (new RegExp(`\\b(?:std|ranges)\\s*::\\s*${name}\\s*\\(`).test(code)) return true;
    // A definition: the name, a parameter list without ';' or '{', then the body.
    const defined = new RegExp(`\\b${name}\\s*\\([^;{)]*\\)\\s*(?:const\\s*)?(?:noexcept\\s*)?\\{`).test(code);
    if (!defined && new RegExp(`(?<![\\w.>:])${name}\\s*\\(`).test(code)) return true;
  }
  return false;
}

/** The No borrowed mirrors rule (applied to the signature round): no library sorting, merging or heaps, no self-ordering containers. */
export const noBorrowedMirrorsRules: ForbiddenRule[] = [
  {
    check: callsLibraryOrdering,
    message: "No borrowed mirrors: a library sort, merge or heap call was found. The Wraith wants your own merge: split, recurse, count across the seam, then merge into a buffer yourself.",
  },
  {
    pattern: /\b(?:set|multiset|map|multimap|priority_queue)\s*<|__gnu_pbds|\btree\s*</,
    message: "No borrowed mirrors: a self-ordering container (set, map, priority_queue or a policy-based tree) keeps the order for you. Count the pairs inside your own merge sort instead.",
  },
];

export const allR7Gyms: GymDef[] = [recursionRuinsGym];
