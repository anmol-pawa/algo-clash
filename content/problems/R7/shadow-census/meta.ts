import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "shadow-census",
  region: "R7",
  title: "Shadow Census",
  difficulty: "H",
  patterns: ["recursion", "sorting"],
  signals: [
    "for every element, count the smaller elements to its right",
    "n up to 10^5, so no O(n^2) scan",
    "sorting moves the elements, but the answer belongs to the original position",
    "an unbalanced search tree degrades to O(n^2) on sorted input",
  ],
  prerequisites: ["toppled-pillars"],
  parSeconds: 2100,
  complexity: { time: "O(n log n)", space: "O(n)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.15, edge: 0.15, adversarial: 0.3, perf: 0.4 },
  similar: [{ name: "Count of Smaller Numbers After Self", lcNumber: 315 }],
  spec: { kind: "function", name: "shadowCensus", returns: "vector<int>", params: [{ type: "vector<int>&", name: "heights" }] },
};
