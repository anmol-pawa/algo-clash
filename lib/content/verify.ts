/** Native verification of one problem package (ARCH §2.4). Node-only; never imported by the app. */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { checkAnswer } from "../judge/checkers";
import { outputsMatch } from "../judge/lc";
import { CACHE_DIR, compileNative, findRejection, runNative, slowestTest, type GenModule, type ProblemPackage } from "./native";
import { makeRng, seedFor } from "./rng";
import { TEST_GROUPS, type HiddenTest, type TestGroup } from "./types";
import { validateComplexityClaim, validateEditorial, validateHints, validateMeta, validateStatement, validateTests } from "./validate";

export interface VerifyOptions {
  /** Random small cases for reference-vs-brute stress. Default 200. */
  stress?: number;
  /** Rewrite `tests.json` when it is missing or stale instead of failing. */
  write?: boolean;
  /** Ids of every known problem, for prerequisite checks. */
  knownIds?: ReadonlySet<string>;
}

export interface VerifyResult {
  id: string;
  errors: string[];
  tests: HiddenTest[];
  /** Wall time of the reference over all hidden tests. */
  referenceMs: number;
}

/** Build the hidden tests from the generator, without expected outputs. Deterministic. */
export function generateInputs(id: string, gen: GenModule): { input: string[]; group: TestGroup }[] {
  const out: { input: string[]; group: TestGroup }[] = [];
  const seen = new Set<string>();
  for (const group of TEST_GROUPS) {
    const rng = makeRng(seedFor(id, group));
    const entries = gen.groups[group] ?? [];
    const calls = entries.map((e) => (typeof e === "function" ? e : () => e));
    const fns = entries.filter((e) => typeof e === "function") as ((r: typeof rng) => string[])[];
    for (const c of calls) push(c(rng));
    const extra = gen.randomCount?.[group] ?? 0;
    for (let i = 0; i < extra && fns.length > 0; i++) push(fns[i % fns.length](rng));
    function push(input: string[]) {
      const key = group + "\n" + input.join("\n");
      if (!seen.has(key)) {
        seen.add(key);
        out.push({ input, group });
      }
    }
  }
  return out;
}

export function verifyPackage(pkg: ProblemPackage, opts: VerifyOptions = {}): VerifyResult {
  const errors: string[] = [];
  const fail = (m: string) => errors.push(m);
  const { meta } = pkg;
  const spec = meta.spec;
  // Problems with many valid answers are judged by their checker, exactly as in the browser.
  const checker = spec.kind === "function" ? spec.checker : undefined;
  const reject = (input: string, expected: string, got: string): string | null =>
    checker ? checkAnswer(checker, input, got) : outputsMatch(expected, got) ? null : "differs";
  const res: VerifyResult = { id: pkg.id, errors, tests: [], referenceMs: 0 };

  // 5. Metadata and markdown structure.
  const known = opts.knownIds ?? new Set<string>([pkg.id, ...meta.prerequisites]);
  for (const e of validateMeta(meta, known)) fail(`meta: ${e}`);
  for (const e of validateStatement(pkg.statement)) fail(`statement: ${e}`);
  for (const e of validateHints(pkg.hints)) fail(`hints: ${e}`);
  for (const e of validateEditorial(pkg.editorial)) fail(`editorial: ${e}`);
  for (const e of validateComplexityClaim(meta.complexity, pkg.editorial)) fail(`complexity: ${e}`);
  if (pkg.wrong.length < 2) fail(`needs at least 2 wrong solutions (has ${pkg.wrong.length})`);
  if (meta.difficulty !== "E" && !pkg.wrong.some((w) => /tle/i.test(w.name))) fail("mediums and hards need a wrong/*tle*.cpp brute force");

  // 1. Compile everything with the same harness.
  const ref = compileNative(spec, pkg.solution);
  if (!ref.ok) return (fail(`solution.cpp does not compile:\n${ref.diagnostics}`), res);
  // Interactive problems: the brute force may probe without a budget; it checks answers, not efficiency.
  const brute = compileNative(spec, pkg.brute, CACHE_DIR, { unlimitedProbes: true });
  if (!brute.ok) return (fail(`brute.cpp does not compile:\n${brute.diagnostics}`), res);
  const wrongBins: { name: string; bin: string }[] = [];
  for (const w of pkg.wrong) {
    const c = compileNative(spec, w.code);
    if (c.ok) wrongBins.push({ name: w.name, bin: c.bin });
    else fail(`wrong/${w.name}.cpp does not compile:\n${c.diagnostics}`);
  }

  // 2. Generate hidden tests with reference outputs.
  const inputs = generateInputs(pkg.id, pkg.gen);
  const refRun = runNative(ref.bin, inputs.map((t) => t.input), meta.timeLimitMs * inputs.length);
  res.referenceMs = refRun.wallMs;
  if (refRun.status !== "ok") return (fail(`reference ${refRun.status} on hidden tests: ${refRun.detail}`), res);
  // The limit is per test, as in the browser. A batch within it proves that every test is.
  if (refRun.wallMs > meta.timeLimitMs) {
    const slowest = slowestTest(ref.bin, inputs.map((t) => t.input), meta.timeLimitMs);
    if (slowest.status !== "ok") fail(`reference ${slowest.status} on hidden test ${slowest.test}: ${slowest.detail}`);
  }
  const tests: HiddenTest[] = inputs.map((t, i) => ({ input: t.input.join("\n"), expected: refRun.outputs[i], group: t.group }));
  res.tests = tests;
  if (checker) tests.forEach((t, i) => {
    const why = checkAnswer(checker, t.input, t.expected);
    if (why) fail(`reference answer to hidden test ${i} is rejected by ${checker}: ${why}`);
  });
  for (const e of validateTests(tests, meta)) fail(`tests: ${e}`);

  // Stale check: committed tests.json must equal the regenerated tests.
  const fresh = JSON.stringify(tests, null, 1) + "\n";
  if (!pkg.tests || JSON.stringify(pkg.tests, null, 1) + "\n" !== fresh) {
    if (opts.write) writeFileSync(join(pkg.dir, "tests.json"), fresh);
    else fail(pkg.tests ? "tests.json is stale (run `npm run content:gen`)" : "tests.json is missing (run `npm run content:gen`)");
  }

  // 3. Stress: reference vs brute on random small cases.
  const rng = makeRng(seedFor(pkg.id, "stress"));
  const small = Array.from({ length: opts.stress ?? 200 }, () => pkg.gen.small(rng));
  const a = runNative(ref.bin, small, 30000);
  const b = runNative(brute.bin, small, 30000);
  if (a.status !== "ok" || b.status !== "ok") fail(`stress run failed: reference ${a.status} ${a.detail}; brute ${b.status} ${b.detail}`);
  else {
    const bad = small.findIndex((t, i) => {
      const input = t.join("\n");
      return reject(input, b.outputs[i], a.outputs[i]) !== null || reject(input, a.outputs[i], b.outputs[i]) !== null;
    });
    if (bad >= 0) fail(`reference and brute disagree on small case ${bad}: input ${JSON.stringify(small[bad])} reference ${a.outputs[bad]} brute ${b.outputs[bad]}`);
  }

  // A TLE solution stands for "right idea, too slow": it must be correct on small cases, or its rejection proves nothing about speed.
  for (const w of wrongBins.filter((x) => /tle/i.test(x.name) && spec.kind !== "interactive")) {
    const r = runNative(w.bin, small, 5000);
    if (r.status === "TLE") continue; // too slow even here: Rune Surge inverts the base with 10^9 multiplications
    const bad = r.status === "ok" && a.status === "ok" ? small.findIndex((t, i) => reject(t.join("\n"), a.outputs[i], r.outputs[i]) !== null) : -1;
    if (r.status !== "ok") fail(`wrong/${w.name}.cpp is meant to be slow but correct, yet ends with ${r.status} on small cases: ${r.detail}`);
    else if (bad >= 0) fail(`wrong/${w.name}.cpp is meant to be slow but correct, yet differs on small case ${bad}: input ${JSON.stringify(small[bad])} expected ${a.outputs[bad]} got ${r.outputs[bad]}`);
  }

  // 4. Every wrong solution must fail at least one hidden test (WA, RE, or TLE beyond the time limit of a single test).
  const lines = tests.map((t) => t.input.split("\n"));
  for (const w of wrongBins) {
    const why = findRejection(w.bin, lines, meta.timeLimitMs, (i, out) => reject(tests[i].input, tests[i].expected, out) === null);
    if (why === null) fail(`wrong/${w.name}.cpp passes every hidden test (not rejected)`);
  }
  return res;
}
