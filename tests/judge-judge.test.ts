import { describe, expect, it } from "vitest";
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { judgeProblem, parseProbeUsage, type JudgeDeps } from "@/lib/judge/judge";
import type { FunctionSpec } from "@/lib/judge/harness/driver";

/** Native stand-in for the workers: g++ compiles, the binary runs with a timeout. Same orchestration, real programs. */
const dir = mkdtempSync(join(tmpdir(), "judge-"));
let n = 0;
const bins = new Map<Uint8Array, string>();
const deps: JudgeDeps = {
  async compile(source) {
    const base = join(dir, `p${n++}`);
    writeFileSync(`${base}.cpp`, source);
    const r = spawnSync("g++", ["-std=c++20", "-fno-exceptions", "-O1", `${base}.cpp`, "-o", base], { encoding: "utf8" });
    const handle = new Uint8Array(1);
    bins.set(handle, base);
    return { ok: r.status === 0, wasm: r.status === 0 ? handle : undefined, diagnostics: r.stderr, timings: { compileMs: 1 } };
  },
  async run(wasm, stdin, timeoutMs) {
    const t0 = performance.now();
    const r = spawnSync(bins.get(wasm)!, [], { input: stdin, encoding: "utf8", timeout: timeoutMs });
    const wallMs = Math.round(performance.now() - t0);
    if (r.error || r.signal === "SIGTERM") return { status: "TLE", exitCode: -1, stdout: "", stderr: "", wallMs: timeoutMs, detail: "timeout", memPages: 0 };
    if (r.status !== 0) return { status: "RE", exitCode: r.status ?? -1, stdout: r.stdout, stderr: r.stderr, wallMs, detail: "non-zero exit", memPages: 0 };
    return { status: "ok", exitCode: 0, stdout: r.stdout, stderr: r.stderr, wallMs, detail: "", memPages: 0 };
  },
};

const spec: FunctionSpec = {
  kind: "function",
  name: "twoSum",
  returns: "vector<int>",
  params: [{ type: "vector<int>&", name: "nums" }, { type: "int", name: "target" }],
};
const tests = [
  { input: "[2,7,11,15]\n9", expected: "[0,1]" },
  { input: "[3,2,4]\n6", expected: "[1,2]" },
  { input: "[3,3]\n6", expected: "[0,1]" },
];
const wrap = (body: string) => `class Solution { public: vector<int> twoSum(vector<int>& nums, int target) { ${body} } };`;
const opts = { timeLimitMs: 1000, batchCapMs: 3000 };

describe("judgeProblem", () => {
  it("accepts a correct solution", async () => {
    const code = wrap("unordered_map<int,int> m; for (int i = 0; i < (int)nums.size(); ++i) { auto it = m.find(target - nums[i]); if (it != m.end()) return {it->second, i}; m[nums[i]] = i; } return {};");
    const r = await judgeProblem(spec, code, tests, opts, deps);
    expect(r.verdict).toBe("AC");
    expect(r.outcomes).toHaveLength(3);
  });
  it("reports the first wrong answer", async () => {
    const r = await judgeProblem(spec, wrap("return {0, 1};"), tests, opts, deps);
    expect(r.verdict).toBe("WA");
    expect(r.failedAt).toBe(1);
    expect(r.outcomes[1]).toMatchObject({ got: "[0,1]", expected: "[1,2]" });
  });
  const burn = (ms: string) => `const auto t0 = chrono::steady_clock::now(); while (chrono::steady_clock::now() - t0 < chrono::milliseconds(${ms})) {} for (int i = 0; ; ++i) for (int j = 0; j < i; ++j) if (nums[i] + nums[j] == target) return {j, i};`;
  it("rejects one slow test although the whole batch fits its larger budget", async () => {
    // 700 ms on test 1 only: under the batch budget of 1500 ms, over the per-test limit of 500 ms.
    const r = await judgeProblem(spec, wrap(burn("nums.size() == 3 ? 700 : 0")), tests, { timeLimitMs: 500 }, deps);
    expect(r.verdict).toBe("TLE");
    expect(r.failedAt).toBe(1);
  });
  it("accepts a batch over one test's limit when every single test is within it", async () => {
    const r = await judgeProblem(spec, wrap(burn("250")), tests, { timeLimitMs: 600 }, deps);
    expect(r.verdict).toBe("AC");
    expect(r.outcomes).toHaveLength(3);
    expect(r.maxMs).toBeGreaterThanOrEqual(250);
  });
  it("blames the crashing test, not the batch", async () => {
    const r = await judgeProblem(spec, wrap("if (nums.size() == 3) return {nums.at(9)}; return {0, 1};"), tests, opts, deps);
    expect(r.verdict).toBe("RE");
    expect(r.failedAt).toBe(1);
  });
  it("reports TLE on the test that hangs", async () => {
    const r = await judgeProblem(spec, wrap("if (nums.size() == 3) { volatile long x = 0; while (true) x = x + 1; } return {0, 1};"), tests, { timeLimitMs: 300, batchCapMs: 1000 }, deps);
    expect(r.verdict).toBe("TLE");
    expect(r.failedAt).toBe(1);
  });
  it("returns CE with a friendly first error", async () => {
    const r = await judgeProblem(spec, wrap("return undefinedName;"), tests, opts, deps);
    expect(r.verdict).toBe("CE");
    expect(r.firstError?.line).toBeGreaterThan(0);
    expect(r.diagnostics).toContain("undefinedName");
  });
});

describe("interactive judge (probe budget)", async () => {
  const { meta } = await import("@/content/problems/R8/first-flood/meta");
  const { readFileSync } = await import("node:fs");
  const dirOf = join(process.cwd(), "content", "problems", "R8", "first-flood");
  const src = (f: string) => readFileSync(join(dirOf, f), "utf8");
  const cases = [
    { input: "8\n5", expected: "5" },
    { input: "4\n4", expected: "4" },
    { input: "1\n1", expected: "1" },
    { input: "2147483647\n2000000000", expected: "2000000000" },
  ];
  it("accepts the reference and reports the tightest probe usage", async () => {
    const r = await judgeProblem(meta.spec, src("solution.cpp"), cases, { timeLimitMs: 2000 }, deps);
    expect(r.verdict).toBe("AC");
    // Every test here is tight (n = 4 uses 2 of 2, n = 1 uses 0 of 0); ties go to the most probes used.
    expect(r.probes).toEqual({ used: 31, budget: 31, test: 3 });
  });
  it("rejects one probe over the budget with the judge's message", async () => {
    const r = await judgeProblem(meta.spec, src("wrong/closed-range-extra-probe.cpp"), cases, { timeLimitMs: 2000 }, deps);
    expect(r.verdict).toBe("WA");
    expect(r.failedAt).toBe(1);
    expect(r.outcomes[1].got).toBe("judge: probe budget exceeded: more than 2 calls to isFlooded (at most ceil(log2 n) calls per test)");
    expect(r.outcomes[1].reason).toMatch(/^Rejected by the judge: probe budget exceeded/);
  });
  it("rejects a probe outside 1..n (the overflowing midpoint)", async () => {
    const r = await judgeProblem(meta.spec, src("wrong/overflow-mid.cpp"), cases, { timeLimitMs: 2000 }, deps);
    expect(r.verdict).toBe("WA");
    expect(r.failedAt).toBe(3);
    expect(r.outcomes[3].got).toMatch(/^judge: isFlooded\(-\d+\) is outside the allowed range$/);
  });
  it("stops a linear scan or a non-shrinking loop at the budget instead of timing out", async () => {
    for (const f of ["wrong/tle-walk-every-chart.cpp", "wrong/upper-mid-loops.cpp"]) {
      const r = await judgeProblem(meta.spec, src(f), cases, { timeLimitMs: 2000 }, deps);
      expect(r.verdict, f).toBe("WA");
      expect(r.outcomes[r.failedAt!].got, f).toMatch(/^judge: probe budget exceeded/);
    }
  });
  it("lifts the budget only when asked (brute force in native stress)", async () => {
    const { generateSource } = await import("@/lib/judge/harness/driver");
    expect(generateSource(meta.spec, "", { unlimitedProbes: true })).toContain("budget = LLONG_MAX");
    expect(generateSource(meta.spec, "")).toContain("budget = static_cast<long long>(ceilLog2(n))");
    const r = await judgeProblem(meta.spec, src("brute.cpp"), cases.slice(0, 1), { timeLimitMs: 2000 }, deps);
    expect(r.verdict).toBe("WA");
  });
});

describe("parseProbeUsage", () => {
  it("picks the test with the least slack, ignoring other stderr", () => {
    expect(parseProbeUsage("lch-probes 3 5\nnoise\nlch-probes 4 4\nlch-probes 1 9\n")).toEqual({ used: 4, budget: 4, test: 1 });
    expect(parseProbeUsage("")).toBeUndefined();
  });
});
