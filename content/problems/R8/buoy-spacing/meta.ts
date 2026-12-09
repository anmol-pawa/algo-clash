import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "buoy-spacing",
  region: "R8",
  title: "Buoy Spacing",
  difficulty: "M",
  patterns: ["binary-search", "greedy", "sorting"],
  signals: ["maximise the minimum gap", "largest distance that still fits", "a yes/no check that gets harder as the gap grows", "positions arrive unsorted"],
  prerequisites: ["ferry-ledger"],
  parSeconds: 1200,
  complexity: { time: "O(n log n + n log D)", space: "O(1)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.2, adversarial: 0.25, perf: 0.35 },
  similar: [{ name: "Magnetic Force Between Two Balls", lcNumber: 1552 }],
  spec: { kind: "function", name: "buoySpacing", returns: "int", params: [{ type: "vector<int>", name: "moorings" }, { type: "int", name: "buoys" }] },
};
