/** judgeProblem(): compile once, run the tests, map to a verdict (ARCH §2.2). Workers are injected so it tests natively. */
import { explainFirstError, type ClangDiagnostic } from "./clangErrors";
import { generateSource, encodeInput, type DriverSpec } from "./harness/driver";
import type { CompileResult, RunResult } from "./client";
import { judgeOne, summarise, type TestCase, type TestOutcome, type Verdict } from "./verdict";

export interface JudgeDeps {
  compile(source: string): Promise<CompileResult>;
  run(wasm: Uint8Array, stdin: string, timeoutMs: number): Promise<RunResult>;
}

export interface JudgeOptions {
  /**
   * Limit for every single test. The batch run may take `timeLimitMs` per test, capped at `batchCapMs`; if an accepted
   * batch needs more than one test's worth of time, the tests are timed one by one.
   */
  timeLimitMs: number;
  batchCapMs?: number;
  floatTol?: number;
}

export interface JudgeResult {
  verdict: Verdict;
  /** Index of the first failing test, or null on AC. */
  failedAt: number | null;
  outcomes: TestOutcome[];
  maxMs: number;
  /** CE only: raw clang output and the first error with its friendly entry. */
  diagnostics?: string;
  firstError?: ClangDiagnostic | null;
  compileMs?: number;
  /** Interactive problems: probes used on the test that came closest to its budget (all tests that ran). */
  probes?: ProbeUsage;
}

export interface ProbeUsage {
  used: number;
  budget: number;
  test: number;
}

/** Parse the interactive driver's `lch-probes <used> <budget>` stderr lines; the tightest test wins. */
export function parseProbeUsage(stderr: string): ProbeUsage | undefined {
  let best: ProbeUsage | undefined;
  let i = 0;
  for (const m of stderr.matchAll(/^lch-probes (\d+) (\d+)$/gm)) {
    const u = { used: Number(m[1]), budget: Number(m[2]), test: i++ };
    const slack = (x: ProbeUsage) => x.budget - x.used;
    if (!best || slack(u) < slack(best) || (slack(u) === slack(best) && u.used > best.used)) best = u;
  }
  return best;
}

/** A test's `input` holds one harness line per parameter (design problems: ops line, then args line). */
function lines(t: TestCase): string[] {
  return t.input.split("\n");
}

/**
 * Judge `userCode` against `tests`. Runs all tests in one process first. On a crash or timeout, or when the batch was
 * slow enough to hide a test over its limit, re-runs them one by one to blame the right test.
 */
export async function judgeProblem(spec: DriverSpec, userCode: string, tests: TestCase[], opts: JudgeOptions, deps: JudgeDeps): Promise<JudgeResult> {
  const source = generateSource(spec, userCode);
  const compiled = await deps.compile(source);
  if (!compiled.ok || !compiled.wasm) {
    return { verdict: "CE", failedAt: null, outcomes: [], maxMs: 0, diagnostics: compiled.diagnostics, firstError: explainFirstError(compiled.diagnostics), compileMs: compiled.timings.compileMs };
  }
  const wasm = compiled.wasm;
  const oneOpts = { floatTol: opts.floatTol, checker: spec.kind === "function" ? spec.checker : undefined };
  const cap = opts.batchCapMs ?? 20000;
  const batch = await deps.run(wasm, encodeInput(tests.map(lines)), Math.min(cap, opts.timeLimitMs * tests.length));
  let outcomes: TestOutcome[] = [];
  const oneByOne = async () => {
    const timed: TestOutcome[] = [];
    for (const t of tests) {
      const o = judgeOne(t, await deps.run(wasm, encodeInput([lines(t)]), opts.timeLimitMs), oneOpts);
      timed.push(o);
      if (o.verdict !== "AC") break;
    }
    return timed;
  };
  const probes = spec.kind === "interactive" && batch.status === "ok" ? parseProbeUsage(batch.stderr) : undefined;
  if (batch.status === "ok") {
    const outs = batch.stdout.split("\n");
    const each = Math.round(batch.wallMs / Math.max(1, tests.length));
    tests.forEach((t, i) => outcomes.push(judgeOne(t, { ...batch, stdout: outs[i] ?? "", wallMs: each }, oneOpts)));
    if (outs.filter((l) => l !== "").length < tests.length) {
      const missing = outcomes.findIndex((o, i) => o.verdict === "AC" && (outs[i] ?? "") === "" && tests[i].expected.trim() !== "");
      if (missing >= 0) outcomes[missing] = { verdict: "RE", wallMs: each, reason: "The program produced no output for this test." };
    }
    // A batch within one test's limit proves that every test was. A slower one may hide a single slow test among fast
    // ones, so measure each test. Wrong answers keep their verdict.
    if (batch.wallMs > opts.timeLimitMs && outcomes.every((o) => o.verdict === "AC")) outcomes = await oneByOne();
  } else {
    // A crash or timeout kills the whole batch: find which test did it, one process per test.
    outcomes = await oneByOne();
  }
  return { ...summarise(outcomes), outcomes, compileMs: compiled.timings.compileMs, ...(probes ? { probes } : {}) };
}
