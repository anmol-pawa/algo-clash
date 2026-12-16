import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "first-flood",
  region: "R8",
  title: "First Flood",
  difficulty: "E",
  patterns: ["binary-search"],
  signals: ["you can only ask yes/no questions", "from some point on every answer is yes", "a strict limit on the number of questions", "n up to 2^31 - 1"],
  prerequisites: ["shelf-rank", "tide-span"],
  parSeconds: 600,
  complexity: { time: "O(log n)", space: "O(1)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.3, adversarial: 0.35, perf: 0.15 },
  similar: [{ name: "First Bad Version", lcNumber: 278 }, { name: "Guess Number Higher or Lower", lcNumber: 374 }],
  spec: {
    kind: "interactive",
    name: "firstFlooded",
    returns: "int",
    params: [{ type: "int", name: "n" }],
    probe: { name: "isFlooded", returns: "bool", param: { type: "int", name: "chart" } },
    hidden: [{ type: "int", name: "firstWet" }],
    reply: "chart >= firstWet",
    valid: "chart >= 1 && chart <= n",
    budget: "ceilLog2(n)",
    budgetText: "at most ceil(log2 n) calls per test",
  },
};
