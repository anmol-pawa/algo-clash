"use client";

import { useState } from "react";
import { compileCpp, runWasm } from "@/lib/judge/client";
import { judgeProblem } from "@/lib/judge/judge";
import type { FunctionSpec } from "@/lib/judge/harness/driver";
import { meta as firstFlood } from "@/content/problems/R8/first-flood/meta";

const TWO_SUM: FunctionSpec = {
  kind: "function",
  name: "twoSum",
  returns: "vector<int>",
  params: [{ type: "vector<int>&", name: "nums" }, { type: "int", name: "target" }],
};
const TWO_SUM_TESTS = [
  { input: "[2,7,11,15]\n9", expected: "[0,1]" },
  { input: "[3,2,4]\n6", expected: "[1,2]" },
  { input: "[3,3]\n6", expected: "[0,1]" },
];

/** Interactive mode (ARCH §2.3): First Flood with a probe budget of ceil(log2 n). */
const FLOOD_TESTS = [
  { input: "8\n5", expected: "5" },
  { input: "4\n4", expected: "4" },
  { input: "1\n1", expected: "1" },
  { input: "2147483647\n2000000000", expected: "2000000000" },
];

const SAMPLE = `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;
        for (int i = 0; i < (int)nums.size(); ++i) {
            auto it = seen.find(target - nums[i]);
            if (it != seen.end()) return {it->second, i};
            seen[nums[i]] = i;
        }
        return {};
    }
};

int depth(int n) { volatile int pad[8]; pad[0] = n; return n == 0 ? 0 : 1 + depth(n - 1) + pad[0] * 0; }

int main(int argc, char** argv) {
    int n; cin >> n;
    vector<int> v(n);
    for (auto& x : v) cin >> x;
    int target; cin >> target;
    Solution s;
    auto r = s.twoSum(v, target);
    priority_queue<int> pq(v.begin(), v.end());
    map<string, int> m; m["top"] = pq.top();
    cout << r[0] << " " << r[1] << " top=" << m["top"] << "\\n";
    if (argc > 1) cout << "depth " << depth(atoi(argv[1])) << "\\n";
}
`;

/** Judge playground for the A2 toolchain spike: compile + run C++ in workers and report timings. */
export default function DevJudge() {
  const [src, setSrc] = useState(SAMPLE);
  const [stdin, setStdin] = useState("4\n2 7 11 15\n9\n");
  const [arg, setArg] = useState("");
  const [flag, setFlag] = useState("-O2");
  const [log, setLog] = useState("");
  const [busy, setBusy] = useState(false);

  async function go() {
    setBusy(true);
    setLog("compiling… (first compile downloads ~105 MB of toolchain)");
    const c = await compileCpp(src, [flag]);
    let text = `compile ${c.ok ? "OK" : "FAILED"}  ${JSON.stringify(c.timings)}  wasm=${c.wasm?.length ?? 0} bytes\n${c.diagnostics}\n`;
    if (c.ok && c.wasm) {
      const r = await runWasm(c.wasm, stdin, 5000, arg ? [arg] : []);
      text += `run ${r.status} exit=${r.exitCode} wall=${r.wallMs}ms pages=${r.memPages} ${r.detail}\n--- stdout ---\n${r.stdout}\n--- stderr ---\n${r.stderr}`;
    }
    setLog(text);
    setBusy(false);
  }

  /** Judge the editor contents (a bare `class Solution`) against the two-sum tests via the real workers. */
  async function judge() {
    setBusy(true);
    setLog("judging…");
    const r = await judgeProblem(TWO_SUM, src, TWO_SUM_TESTS, { timeLimitMs: 2000 }, {
      compile: (source) => compileCpp(source),
      run: runWasm,
    });
    const first = r.firstError;
    setLog(`verdict ${r.verdict} failedAt=${r.failedAt} maxMs=${r.maxMs}\n${r.outcomes.map((o, i) => `#${i} ${o.verdict} ${o.reason ?? ""} ${o.got ?? ""}`).join("\n")}${first ? `\nfirst error L${first.line}: ${first.entry?.title ?? first.message}` : ""}`);
    setBusy(false);
  }

  /** Judge the editor contents against First Flood: the solution calls the judge's isFlooded probe. */
  async function judgeInteractive() {
    setBusy(true);
    setLog("judging…");
    const r = await judgeProblem(firstFlood.spec, src, FLOOD_TESTS, { timeLimitMs: 2000 }, {
      compile: (source) => compileCpp(source),
      run: runWasm,
    });
    const probes = r.probes ? `\nprobes ${r.probes.used}/${r.probes.budget} on test ${r.probes.test}` : "";
    setLog(`verdict ${r.verdict} failedAt=${r.failedAt} maxMs=${r.maxMs}${probes}\n${r.outcomes.map((o, i) => `#${i} ${o.verdict} ${o.reason ?? ""} ${o.got ?? ""}`).join("\n")}${r.diagnostics ? `\n${r.diagnostics}` : ""}`);
    setBusy(false);
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col gap-3 px-4 py-6">
      <h1 className="font-display text-2xl text-[var(--gold)]">Judge playground</h1>
      <textarea aria-label="source" className="panel h-64 w-full p-2 font-mono text-xs" value={src} onChange={(e) => setSrc(e.target.value)} />
      <textarea aria-label="stdin" className="panel h-16 w-full p-2 font-mono text-xs" value={stdin} onChange={(e) => setStdin(e.target.value)} />
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <label>
          flags{" "}
          <select aria-label="flags" className="panel p-1" value={flag} onChange={(e) => setFlag(e.target.value)}>
            <option>-O0</option>
            <option>-O1</option>
            <option>-O2</option>
          </select>
        </label>
        <label>
          arg <input aria-label="arg" className="panel w-28 p-1" value={arg} onChange={(e) => setArg(e.target.value)} />
        </label>
        <button id="go" className="px-btn px-5" disabled={busy} onClick={go}>
          {busy ? "Running…" : "Compile & run"}
        </button>
        <button id="judge" className="px-btn px-5" disabled={busy} onClick={judge}>
          Judge two-sum
        </button>
        <button id="judge-interactive" className="px-btn px-5" disabled={busy} onClick={judgeInteractive}>
          Judge First Flood (interactive)
        </button>
      </div>
      <pre id="log" className="panel min-h-24 overflow-x-auto whitespace-pre-wrap p-2 text-xs">{log}</pre>
    </main>
  );
}
