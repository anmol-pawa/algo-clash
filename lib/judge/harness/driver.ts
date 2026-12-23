/** Generates the per-problem C++ translation unit: harness + player code + a `main` (ARCH §2.3). */
import type { CheckerId } from "../checkers";
import { LC_HARNESS_H } from "./lcHarness";

export interface Param {
  /** C++ type as written in the signature, e.g. `vector<int>&` or `const string&`. */
  type: string;
  name: string;
}

export interface MethodSpec {
  name: string;
  params: Param[];
  /** C++ return type, or `void` (then `outParam` names the parameter printed after the call). */
  returns: string;
  outParam?: string;
}

/** `class Solution { public: R method(params); }` with one test per stdin group of lines. */
export interface FunctionSpec extends MethodSpec {
  kind: "function";
  className?: string;
  graphNode?: boolean;
  /** `Node` with `val`, `next`, `random` (copy-list-with-random-pointer). Exclusive with graphNode. */
  randomNode?: boolean;
  /** Many valid answers: judge the output by this property instead of comparing it with the stored one. */
  checker?: CheckerId;
}

/** LC operations format: `["LRUCache","put","get"]` then `[[2],[1,1],[1]]`. */
export interface DesignSpec {
  kind: "design";
  className: string;
  ctor: Param[];
  methods: MethodSpec[];
  graphNode?: boolean;
}

/**
 * Interactive mode (First Bad Version style): the solution calls a judge-provided probe instead of reading
 * the hidden data. Each test's stdin holds the method's params, then the hidden params. The probe counts its
 * calls; going over the budget or probing an invalid argument prints a `judge: ...` line and ends the run.
 */
export interface InteractiveSpec extends MethodSpec {
  kind: "interactive";
  className?: string;
  /** The judge-provided function the solution calls, e.g. `bool isFlooded(int chart)`. */
  probe: { name: string; returns: string; param: Param };
  /** Hidden per-test values read after the method params; visible only to the probe. */
  hidden: Param[];
  /** C++ expression for the probe's reply; may use the probe param, method params and hidden params. */
  reply: string;
  /** C++ condition that the probe argument is legal. */
  valid: string;
  /** C++ expression for the call budget (method params in scope; `lch_judge::ceilLog2` is available). */
  budget: string;
  /** The budget in words, for the starter code and statement, e.g. "at most ceil(log2 n) calls". */
  budgetText: string;
}

export type DriverSpec = FunctionSpec | DesignSpec | InteractiveSpec;

export interface GenerateOptions {
  /** Interactive only: ignore the probe budget (used to run the brute force in native stress tests). */
  unlimitedProbes?: boolean;
}

/** Prefix of a judge-written output line (over the probe budget, or an illegal probe). */
export const JUDGE_LINE = "judge: ";

const IDENT = /^[A-Za-z_]\w*$/;

/** `const vector<int>&` -> `vector<int>`; the harness reads into a plain value. */
export function valueType(t: string): string {
  return t.replace(/\bconst\b/g, "").replace(/&/g, "").replace(/\s+/g, " ").trim();
}

function check(spec: DriverSpec): void {
  const names = [spec.kind === "design" ? spec.className : spec.name, ...paramsOf(spec).map((p) => p.name)];
  if (spec.kind === "interactive") names.push(spec.probe.name, spec.probe.param.name, ...spec.hidden.map((p) => p.name));
  for (const n of names) if (!IDENT.test(n)) throw new Error(`bad identifier '${n}'`);
  const methods = spec.kind === "design" ? spec.methods : [spec];
  for (const m of methods) {
    if (!IDENT.test(m.name)) throw new Error(`bad identifier '${m.name}'`);
    if (m.returns.trim() === "void" && !m.outParam && spec.kind !== "design") throw new Error(`void ${m.name} needs outParam`);
    if (m.outParam && !m.params.some((p) => p.name === m.outParam)) throw new Error(`outParam '${m.outParam}' is not a parameter of ${m.name}`);
  }
}

function paramsOf(spec: DriverSpec): Param[] {
  return spec.kind === "design" ? [...spec.ctor, ...spec.methods.flatMap((m) => m.params)] : spec.params;
}

const PRELUDE = `#include <bits/stdc++.h>\nusing namespace std;\n`;

const READ_ARG = `
template <class T> static void readArg(T& v) {
  std::string line;
  if (!std::getline(std::cin, line)) lch::fail("missing input line");
  lch::Reader r(line);
  lch::read(r, v);
}
`;

function declare(params: Param[], indent: string, from: (p: Param) => string): string {
  return params.map((p) => `${indent}${valueType(p.type)} ${p.name}{};\n${indent}${from(p)}\n`).join("");
}

function emitPrint(indent: string, expr: string): string {
  return `${indent}lch::print(out, ${expr});\n`;
}

/** Interactive judge state and the probe; emitted before the player's code so the probe is declared. */
function interactivePrelude(spec: InteractiveSpec, opts: GenerateOptions): string {
  const vars = [...spec.params, ...spec.hidden].map((p) => `  ${valueType(p.type)} ${p.name}{};\n`).join("");
  const { probe } = spec;
  const budget = opts.unlimitedProbes ? "LLONG_MAX" : `static_cast<long long>(${spec.budget})`;
  return `namespace lch_judge {
${vars}  long long probes = 0;
  long long budget = 0;
  // Smallest k with 2^k >= n (0 for n <= 1).
  inline long long ceilLog2(long long n) { long long k = 0; while ((1LL << k) < n) ++k; return k; }
  [[noreturn]] inline void stop(const std::string& why) {
    std::printf("${JUDGE_LINE}%s\\n", why.c_str());
    std::fflush(stdout);
    std::exit(0);
  }
  inline void reset() { probes = 0; budget = ${budget}; }
}  // namespace lch_judge

${probe.returns} ${probe.name}(${valueType(probe.param.type)} ${probe.param.name}) {
  using namespace lch_judge;
  if (!(${spec.valid})) stop("${probe.name}(" + std::to_string(${probe.param.name}) + ") is outside the allowed range");
  if (++probes > budget) stop("probe budget exceeded: more than " + std::to_string(budget) + " calls to ${probe.name} (${spec.budgetText})");
  return ${spec.reply};
}
`;
}

function interactiveMain(spec: InteractiveSpec): string {
  const call = `sol.${spec.name}(${spec.params.map((p) => p.name).join(", ")})`;
  const readAll = [...spec.params, ...spec.hidden].map((p) => `    readArg(lch_judge::${p.name});\n`).join("");
  const copies = spec.params.map((p) => `    ${valueType(p.type)} ${p.name} = lch_judge::${p.name};\n`).join("");
  const body = spec.returns.trim() === "void"
    ? `    ${call};\n${emitPrint("    ", spec.outParam!)}`
    : `    auto result = ${call};\n${emitPrint("    ", "result")}`;
  return `${READ_ARG}
int main() {
  std::ios::sync_with_stdio(false);
  std::string header;
  if (!std::getline(std::cin, header)) lch::fail("missing test count");
  const int tests = std::atoi(header.c_str());
  for (int t = 0; t < tests; ++t) {
${readAll}    lch_judge::reset();
${copies}    ${spec.className ?? "Solution"} sol;
    std::string out;
${body}    std::puts(out.c_str());
    std::fprintf(stderr, "lch-probes %lld %lld\\n", lch_judge::probes, lch_judge::budget);
  }
  return 0;
}
`;
}

function functionMain(spec: FunctionSpec): string {
  const call = `sol.${spec.name}(${spec.params.map((p) => p.name).join(", ")})`;
  const body = spec.returns.trim() === "void"
    ? `    ${call};\n${emitPrint("    ", spec.outParam!)}`
    : `    auto result = ${call};\n${emitPrint("    ", "result")}`;
  return `${READ_ARG}
int main() {
  std::ios::sync_with_stdio(false);
  std::string header;
  if (!std::getline(std::cin, header)) lch::fail("missing test count");
  const int tests = std::atoi(header.c_str());
  for (int t = 0; t < tests; ++t) {
${declare(spec.params, "    ", (p) => `readArg(${p.name});`)}    ${spec.className ?? "Solution"} sol;
    std::string out;
${body}    std::puts(out.c_str());
  }
  return 0;
}
`;
}

function designMain(spec: DesignSpec): string {
  const readArgs = (params: Param[]) =>
    params
      .map((p, i) => `${i ? "        args.expect(',');\n" : ""}        ${valueType(p.type)} ${p.name}{};\n        lch::read(args, ${p.name});\n`)
      .join("");
  const ctorArgs = spec.ctor.map((p) => p.name).join(", ");
  const branches = spec.methods.map((m) => {
    const call = `obj->${m.name}(${m.params.map((p) => p.name).join(", ")})`;
    const use =
      m.returns.trim() === "void"
        ? `        ${call};\n        out += "null";\n`
        : `        auto result = ${call};\n${emitPrint("        ", "result")}`;
    return `      } else if (ops[i] == "${m.name}") {\n        if (!obj) lch::fail("method called before construction");\n${readArgs(m.params)}${use}`;
  });
  return `${READ_ARG}
int main() {
  std::ios::sync_with_stdio(false);
  std::string header;
  if (!std::getline(std::cin, header)) lch::fail("missing test count");
  const int tests = std::atoi(header.c_str());
  for (int t = 0; t < tests; ++t) {
    std::vector<std::string> ops;
    readArg(ops);
    std::string argsLine;
    if (!std::getline(std::cin, argsLine)) lch::fail("missing arguments line");
    lch::Reader args(argsLine);
    args.expect('[');
    std::unique_ptr<${spec.className}> obj;
    std::string out = "[";
    for (size_t i = 0; i < ops.size(); ++i) {
      if (i) { args.expect(','); out += ','; }
      args.expect('[');
      if (ops[i] == "${spec.className}") {
${readArgs(spec.ctor)}        obj = std::make_unique<${spec.className}>(${ctorArgs});
        out += "null";
${branches.join("")}      } else {
        lch::fail("unknown operation");
      }
      args.expect(']');
    }
    out += ']';
    std::puts(out.c_str());
  }
  return 0;
}
`;
}

/** The complete source handed to the compiler: harness, then the player's code, then `main`. */
export function generateSource(spec: DriverSpec, userCode: string, opts: GenerateOptions = {}): string {
  check(spec);
  const graph = spec.kind !== "interactive" && spec.graphNode;
  const macros = (graph ? "#define LCH_GRAPH_NODE 1\n" : "") + (spec.kind === "function" && spec.randomNode ? "#define LCH_RANDOM_NODE 1\n" : "");
  const main = spec.kind === "function" ? functionMain(spec) : spec.kind === "design" ? designMain(spec) : interactiveMain(spec);
  const judge = spec.kind === "interactive" ? `#line 1 "judge.cpp"\n${interactivePrelude(spec, opts)}` : "";
  return `${macros}${PRELUDE}${LC_HARNESS_H}\n${judge}#line 1 "solution.cpp"\n${userCode}\n#line 1 "driver.cpp"\n${main}`;
}

/** Stdin for a batch of tests: the count, then one line per parameter (or ops + args for design). */
export function encodeInput(tests: string[][]): string {
  return `${tests.length}\n${tests.map((t) => t.join("\n")).join("\n")}\n`;
}
