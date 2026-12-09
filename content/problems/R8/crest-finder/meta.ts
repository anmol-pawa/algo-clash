import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "crest-finder",
  region: "R8",
  title: "Crest Finder",
  difficulty: "M",
  patterns: ["binary-search"],
  signals: ["rises then falls", "compare with the next element to know which slope you are on", "a value can appear once on each side", "leftmost index", "many lookups on a read-only array"],
  prerequisites: ["tide-span"],
  parSeconds: 1200,
  complexity: { time: "O((q + 1) log n)", space: "O(q)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [
    { name: "Find Peak Element", lcNumber: 162 },
    { name: "Peak Index in a Mountain Array", lcNumber: 852 },
    { name: "Find in Mountain Array", lcNumber: 1095 },
  ],
  spec: { kind: "function", name: "crestFinder", returns: "vector<int>", params: [{ type: "const vector<int>&", name: "wave" }, { type: "const vector<int>&", name: "queries" }] },
};
