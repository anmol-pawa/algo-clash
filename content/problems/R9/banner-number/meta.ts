import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "banner-number",
  region: "R9",
  title: "Banner Number",
  difficulty: "M",
  patterns: ["sorting", "greedy"],
  signals: ["arrange the pieces to make the largest result", "the order between two items depends on both of them", "custom comparator", "concatenate numbers as text"],
  prerequisites: ["crate-order"],
  parSeconds: 1200,
  complexity: { time: "O(n log n)", space: "O(n)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [{ name: "Largest Number", lcNumber: 179 }],
  spec: { kind: "function", name: "bannerNumber", returns: "string", params: [{ type: "const vector<int>&", name: "plates" }] },
};
