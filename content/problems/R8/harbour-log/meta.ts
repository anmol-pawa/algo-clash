import type { ProblemMeta } from "../../../../lib/content/types";

export const meta: ProblemMeta = {
  id: "harbour-log",
  region: "R8",
  title: "Harbour Log",
  difficulty: "M",
  patterns: ["binary-search", "hash-design", "design-ds"],
  signals: ["what was the value at time t", "the latest entry at or before a moment", "timestamps arrive in increasing order", "one sorted history per key"],
  prerequisites: ["tide-span", "locker-board"],
  parSeconds: 1200,
  complexity: { time: "O(log n)", space: "O(N)" },
  timeLimitMs: 1000,
  testWeights: { basic: 0.2, edge: 0.25, adversarial: 0.2, perf: 0.35 },
  similar: [{ name: "Time Based Key-Value Store", lcNumber: 981 }],
  spec: {
    kind: "design",
    className: "HarbourLog",
    ctor: [],
    methods: [
      { name: "record", returns: "void", params: [{ type: "const string&", name: "ship" }, { type: "const string&", name: "port" }, { type: "int", name: "time" }] },
      { name: "lookup", returns: "string", params: [{ type: "const string&", name: "ship" }, { type: "int", name: "time" }] },
    ],
  },
};
