import type { GymDef } from "@/lib/gym/types";
import type { ForbiddenRule } from "@/lib/gym/twist";

/** Chainlink Caves gym (GDD §5.5, CUR §3 R5): pointers, dummy nodes, fast/slow runners, reversal, merging, LRU. Original statements. */
export const chainlinkGym: GymDef = {
  id: "r5-gym",
  region: "R5",
  name: "Matriarch Gym",
  leader: {
    id: "chainwyrm-matriarch",
    name: "Chainwyrm Matriarch",
    title: "Keeper of the Bound Links",
    lines: {
      intro: "Every coil of me is a node, and every node knows only the one after it. Lose a pointer and the rest of me is gone for good. In my den you may not copy my coils into a box or paint new numbers on them: you rewire the links you were given, or you do not pass.",
      win: "Not one link dropped, not one coil copied. You held the next pointer before you cut it. Take the Link Badge: the caves open to you.",
      lose: "A link slipped and the chain fell away. Save the next pointer first, then cut, then step.",
    },
  },
  badge: { id: "badge-link", name: "Link Badge" },
  blitzSeconds: 20,
  blitz: [
    {
      id: "g5-loop", statement: "A singly linked list may loop back on itself somewhere. Decide whether it does, using O(1) extra memory.",
      options: ["two runners, one twice as fast; they meet only if there is a loop", "store every visited node in a hash set", "count nodes and stop after a fixed number of steps", "reverse the list and compare heads"],
      answer: "two runners, one twice as fast; they meet only if there is a loop", why: "Inside a loop the fast runner closes the gap by one node per step, so it must land on the slow one. The hash set also works but costs O(n) memory, which the statement forbids.",
    },
    {
      id: "g5-kth-end", statement: "Unlink the node that sits k places from the end of a singly linked list, walking the list only once.",
      options: ["two pointers k apart behind a dummy node; when the front one falls off, the back one is just before the target", "copy the nodes into a vector and erase index size - k", "reverse the list, delete the k-th node, reverse back", "recursion that counts on the way back up"],
      answer: "two pointers k apart behind a dummy node; when the front one falls off, the back one is just before the target", why: "A fixed gap turns \"k from the end\" into \"k behind the leader\". The dummy node covers removing the head with no special case.",
    },
    {
      id: "g5-junction", statement: "Two singly linked lists of different lengths merge into one shared tail. Return the first shared node, or null if they never meet, in O(1) extra memory.",
      options: ["two walkers that jump to the other list's head when they run out; they meet at the junction", "compare node values pairwise", "a hash set of the first list's nodes", "sort both lists and merge"],
      answer: "two walkers that jump to the other list's head when they run out; they meet at the junction", why: "After the switch both walkers have covered a + b + c nodes when they reach the junction, so they arrive together; with no junction they both reach null at once. Values can repeat, so only node identity counts.",
    },
    {
      id: "g5-recent", statement: "Build a key-value store with a fixed capacity. Both get and put must be O(1), and when it is full the entry used longest ago is thrown out.",
      options: ["hash map from key to a node in a doubly linked list ordered by recency", "a min-heap keyed by last-use time", "a sorted map from time to key", "a vector scanned for the oldest entry"],
      answer: "hash map from key to a node in a doubly linked list ordered by recency", why: "The map finds the node in O(1), and the doubly linked list can unlink it and move it to the front in O(1). A heap would make every touch O(log n).",
    },
    {
      id: "g5-k-merge", statement: "There are 10000 sorted linked lists with a million nodes in total. Merge them into one sorted list.",
      options: ["a min-heap holding the front node of each list", "merge them into an accumulator one list at a time", "copy every value into a vector and sort it", "repeatedly scan every front for the smallest"],
      answer: "a min-heap holding the front node of each list", why: "The heap gives the smallest front in O(log k), so the merge is O(N log k). Merging one by one re-walks the growing accumulator and costs O(N k) in the worst case.",
    },
    {
      id: "g5-mirror", statement: "Decide whether the values of a singly linked list read the same forwards and backwards, in O(1) extra memory.",
      options: ["find the middle with fast/slow, reverse the second half, compare, then restore it", "push every value onto a stack and pop to compare", "recursion that compares on the way back up", "sort the values and check the counts"],
      answer: "find the middle with fast/slow, reverse the second half, compare, then restore it", why: "Reversing the back half in place lets two pointers walk towards the middle. The stack and the recursion both hold O(n) values, the recursion on the call stack.",
    },
    {
      id: "g6-undo", statement: "A text editor must undo the most recent edit first, any number of times in a row.",
      options: ["a stack of edits", "a queue of edits", "a hash map from edit number to edit", "a sorted array of edits"],
      answer: "a stack of edits", why: "The last edit made is the first one undone: last in, first out.", review: true,
    },
    {
      id: "g2-pair-sorted", statement: "In a sorted array of 200000 numbers, find two entries that add up to a target, using O(1) extra memory.",
      options: ["two pointers from both ends, moving the one that fixes the sum", "a hash set of values seen", "for each entry, scan the rest", "sliding window of fixed width"],
      answer: "two pointers from both ends, moving the one that fixes the sum", why: "If the sum is too small only moving the left pointer can raise it; too big, only the right one can lower it. One pass, no extra memory.", review: true,
    },
  ],
  coreProblemId: "weave-ends",
  signatureProblemId: "relay-flip",
  twist: {
    id: "bound-links",
    title: "Bound links",
    rule: "In the signature round you must rewire the nodes you were given. The judge rejects, before compiling, any code that copies the chain into a container (vector, array, stack, deque, list, map…), allocates with new or malloc, or writes to a node's val (including swapping values). A stack-allocated dummy node is allowed. A rejection never costs a heart.",
    teaches: "Copying the values into a vector and rebuilding is O(n) extra memory and dodges the actual skill, and swapping values breaks callers that hold pointers to nodes. Interviewers ask for this follow-up on purpose: keep a dummy node, save next before you cut, and the reversal runs in O(1) extra space.",
  },
};

/** The Bound links rule (applied to the signature round): pointers only, no copies, no new nodes, no value writes. */
export const boundLinksRules: ForbiddenRule[] = [
  {
    pattern: /\b(?:vector|array|stack|queue|deque|priority_queue|list|forward_list|map|set|multimap|multiset|unordered_map|unordered_set|unordered_multimap|unordered_multiset|span)\s*</,
    message: "Bound links: no containers in the Matriarch's den. Copying the chain into a vector (or a stack, deque or map) is O(n) extra memory. Rewire the next pointers you already have.",
  },
  { pattern: /\b(?:new|malloc|calloc|realloc)\b/, message: "Bound links: no new nodes. Reuse the nodes you were given; a dummy node can live on the stack (ListNode anchor;)." },
  {
    pattern: /(?:->|\.)\s*val\s*(?:[-+*/%&|^]|<<|>>)?=(?!=)|(?:->|\.)\s*val\s*(?:\+\+|--)|(?:\+\+|--)\s*[\w\]\)]+\s*(?:->|\.)\s*val\b|\bswap\s*\([^;]*\bval\b|\bexchange\s*\([^;]*\bval\b/,
    message: "Bound links: a node's val was written or swapped. Callers may hold pointers to these nodes, so the values must stay with them. Move the nodes, not the numbers.",
  },
];

export const allR5Gyms: GymDef[] = [chainlinkGym];
