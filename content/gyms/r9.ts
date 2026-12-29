import type { GymDef } from "@/lib/gym/types";
import { hasRecursion, type ForbiddenRule } from "@/lib/gym/twist";
import { callsLibraryOrdering } from "./r7";

/** Sorting Steppes gym (GDD §5.5, CUR §3 R9): partitioning, comparators, stability, counting and bucket sorts. Original statements. */
export const sortingSteppesGym: GymDef = {
  id: "r9-gym",
  region: "R9",
  name: "Cogsorter Works",
  leader: {
    id: "cogsorter-automaton",
    name: "Cogsorter Automaton",
    title: "Engine of the Ordered Herds",
    lines: {
      intro: "Tick. State your order: which goes first, and why? I have weighed one rod against another since the steppe was grass, and no engine that only weighs pairs can beat n log n. So for the last round I stop my comparator. Yours stops too. Tock. Place each value by what it is, not by what it beats.",
      win: "Tick. Every value found its own bin, and nothing was weighed against its neighbour. My gears could not have done it faster. Take the Cog Badge: the steppes keep your order.",
      lose: "Tock. Your order jammed. Ask how many bins you can afford, what one bin can never hide, and what an empty bin is telling you. Then wind up again.",
    },
  },
  badge: { id: "badge-cog", name: "Cog Badge" },
  blitzSeconds: 20,
  blitz: [
    {
      id: "g9-three-values", statement: "A row of tokens holds only the marks L, M and R. Rearrange it in place so all L come first, then M, then R, in a single pass with O(1) extra memory.",
      options: ["three pointers: grow an L zone from the left, an R zone from the right, and scan the middle", "a stable merge sort with a buffer", "a hash map from mark to its positions", "a min-heap of marks"],
      answer: "three pointers: grow an L zone from the left, an R zone from the right, and scan the middle", why: "Each step either grows a zone or moves the scan, so one pass is enough. After swapping with the right zone, look at the same position again: the token that came back has not been checked. Counting the marks and rewriting also works, but it needs two passes.",
    },
    {
      id: "g9-join", statement: "You are given whole numbers written on cards. Lay the cards side by side in the order that spells the largest possible number.",
      options: ["sort the cards as text with the rule: a before b when a+b > b+a", "sort the numbers from largest to smallest", "sort the cards alphabetically, last to first", "try every order of the cards"],
      answer: "sort the cards as text with the rule: a before b when a+b > b+a", why: "Which card goes first depends on both cards: 3 and 30 must give 330, not 303, although 30 is larger as a number and later as text. Comparing the two joined strings settles each pair, and the rule is a valid strict weak ordering.",
    },
    {
      id: "g9-small-range", statement: "Sort the ages, in whole years from 0 to 120, of 50 million people.",
      options: ["counting sort: one counter per age, then write the ages back", "quicksort with a random pivot", "insertion sort", "a balanced search tree of ages"],
      answer: "counting sort: one counter per age, then write the ages back", why: "Only 121 different keys exist, so counting costs O(n + 121) time and 121 counters. Every comparison sort does several comparisons per person; counting looks at each age once.",
    },
    {
      id: "g9-stable", statement: "Orders are already sorted by date. Regroup them by customer so that each customer's orders are still in date order, without looking at the dates again.",
      options: ["a stable sort by customer", "heap sort by customer", "std::sort by customer", "quickselect on the customer"],
      answer: "a stable sort by customer", why: "A stable sort keeps items with equal keys in the order they came in, so the date order survives inside each customer. std::sort and heap sort may shuffle equal keys. In C++ the tool is std::stable_sort.",
    },
    {
      id: "g9-nearly", statement: "A log of 10^6 records is almost in order: no record is more than 4 places from where it belongs. Sort it with O(1) extra memory in O(n) time.",
      options: ["insertion sort", "merge sort", "selection sort", "quicksort with the last record as the pivot"],
      answer: "insertion sort", why: "Each record passes only a few larger ones on its way back, so the shifts add up to O(n·k) with k = 4. Selection sort still scans the whole rest every time, O(n^2). A min-heap of k + 1 records is the streaming answer: O(n log k) time and O(k) memory.",
    },
    {
      id: "g9-one-room", statement: "Given the start and end times of n bookings for a single room, decide whether any two of them overlap.",
      options: ["sort by start time, then compare each booking with the one before it", "compare every pair of bookings", "sort by length and keep the shortest", "a hash set of start times"],
      answer: "sort by start time, then compare each booking with the one before it", why: "In start order, if any two bookings overlap then some neighbouring pair overlaps as well, so n - 1 checks are enough: O(n log n) in total. A hash set only finds bookings that begin at the same moment.",
    },
    {
      id: "g8-deadline", statement: "A printer must finish a stack of jobs within H hours. A higher speed never takes longer. Find the lowest whole speed that still makes it.",
      options: ["binary search on the speed, checking the total time for each guess", "sort the jobs and print the longest first", "average the pages per hour and round up", "a prefix sum over the jobs"],
      answer: "binary search on the speed, checking the total time for each guess", why: "The speeds read too slow…too slow, fast enough…fast enough, so binary search finds the first one that works: O(n log maxSpeed). The plain average can be too low when each job rounds up to whole hours.", review: true,
    },
    {
      id: "g3-cover", statement: "Find the shortest stretch of a long text that contains every letter of a given word, repeats included.",
      options: ["a sliding window: grow right until all letters are covered, then shrink from the left", "check every stretch of the text", "sort the text and scan it", "binary search for each letter on its own"],
      answer: "a sliding window: grow right until all letters are covered, then shrink from the left", why: "Growing a stretch never uncovers a letter, so both ends only move forward: O(n) with a count of the letters still missing. Sorting destroys the positions, and a stretch is made of positions.", review: true,
    },
  ],
  coreProblemId: "trail-rank",
  signatureProblemId: "dry-stretch",
  twist: {
    id: "stopped-comparator",
    title: "Stopped comparator",
    rule: "In the signature round the judge rejects, before compiling, any call to the library's ordering tools (sort, stable_sort, partial_sort, nth_element, merge, inplace_merge, qsort and the heap functions, with or without std:: or ranges::), any self-ordering container (set, multiset, map, multimap, priority_queue, or a policy-based tree), and any function that calls itself, which is how merge sort and quicksort are usually written by hand. min, max and minmax_element are fine. A rejection never costs a heart.",
    teaches: "\"Can you do it in linear time?\" is a real follow-up once you have a sorting solution. No sort that only compares pairs can beat n log n comparisons in the worst case, so you have to use the values themselves: count them when the range is small, as in the core round, and group them into buckets or sort them digit by digit when the range is wide. With n - 1 gaps sharing the whole distance, the widest gap is at least the average, so buckets of that width never hide it.",
  },
};

/** The Stopped comparator rule (applied to the signature round): nothing that sorts by comparing, from the library or by recursion. */
export const stoppedComparatorRules: ForbiddenRule[] = [
  {
    check: callsLibraryOrdering,
    message: "Stopped comparator: a library sort, merge or heap call was found. The Cogsorter wants linear time: place each value in a bucket worked out from the value itself.",
  },
  {
    pattern: /\b(?:set|multiset|map|multimap|priority_queue)\s*<|__gnu_pbds|\btree\s*</,
    message: "Stopped comparator: a self-ordering container (set, map, priority_queue or a policy-based tree) compares values for you, at O(log n) each. Use a plain vector of buckets.",
  },
  {
    check: hasRecursion,
    message: "Stopped comparator: a function that calls itself was found. A hand-written merge sort or quicksort still compares pairs, so it still needs n log n. One loop to fill buckets and one to read them is enough.",
  },
];

export const allR9Gyms: GymDef[] = [sortingSteppesGym];
