import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "rune-surge",
  region: "R7",
  title: "Rune Surge",
  difficulty: "M",
  patterns: ["recursion", "math"],
  signals: ["exponent can be negative", "exponent as low as -2^31", "far fewer than |n| multiplications", "answer modulo a prime"],
  prerequisites: ["echo-chamber"],
  parSeconds: 900,
  complexity: { time: "O(log |n|)", space: "O(log |n|)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.3, adversarial: 0.2, perf: 0.3 },
  similar: [{ name: "Pow(x, n)", lcNumber: 50 }],
  spec: { kind: "function", name: "runeSurge", returns: "int", params: [{ type: "int", name: "base" }, { type: "int", name: "n" }] },
};
