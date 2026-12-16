import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { bisectBayGym as gym, callsLibraryBound, countedProbesRules } from "../content/gyms/r8";
import { bayGymKits } from "../content/gyms/kitsR8";
import { answerBlitz, battleResult, shuffledOptions, startGym } from "../lib/gym/machine";
import { applyGymWin, hasBadge } from "../lib/gym/progress";
import { blankNonCode, findForbidden } from "../lib/gym/twist";
import { newCoreSave } from "../lib/save/schema";
import { buildSage } from "../game/sprites/sage";
import { BISECT_BAY } from "../lib/overworld/bay";
import { parseMap, isBlocked, DIRS, DELTA } from "../lib/overworld/map";
import { probeTally } from "../lib/ui/probeTally";

const dir = (id: string): string => join(process.cwd(), "content", "problems", "R8", id);
const read = (id: string, f: string): string => readFileSync(join(dir(id), f), "utf8");
const wrap = (body: string, extra = ""): string =>
  `class Solution {\npublic:\n    int firstFlooded(int n) {\n${body}\n    }\n${extra}};`;

describe("Bisect Bay gym content", () => {
  it("has 8 well-formed blitz items, 2 of them review", () => {
    expect(gym.blitz).toHaveLength(8);
    expect(gym.blitz.filter((b) => b.review)).toHaveLength(2);
    expect(new Set(gym.blitz.map((b) => b.id)).size).toBe(8);
    for (const b of gym.blitz) {
      expect(b.options).toHaveLength(4);
      expect(new Set(b.options).size).toBe(4);
      expect(b.options.filter((o) => o === b.answer)).toHaveLength(1);
      expect(shuffledOptions(b, 5).sort()).toEqual([...b.options].sort());
    }
  });
  it("core is an R8 medium and the signature is the interactive round with a probe budget", () => {
    for (const id of [gym.coreProblemId, gym.signatureProblemId]) expect(existsSync(join(dir(id), "solution.cpp"))).toBe(true);
    expect(bayGymKits[gym.coreProblemId].difficulty).toBe("M");
    const sig = bayGymKits[gym.signatureProblemId];
    expect(sig.spec.kind).toBe("interactive");
    if (sig.spec.kind === "interactive") expect(sig.spec.budget).toBe("ceilLog2(n)");
    for (const id of [gym.coreProblemId, gym.signatureProblemId]) {
      expect(bayGymKits[id].statement).toBe(read(id, "problem.md"));
      expect(bayGymKits[id].starter).toContain("// TODO");
    }
    expect(bayGymKits[gym.signatureProblemId].foeLevel).toBeGreaterThan(bayGymKits[gym.coreProblemId].foeLevel);
  });
  it("walks blitz, core, signature to the Halving Badge and one shard, once", () => {
    let s = startGym(gym);
    for (const b of gym.blitz) s = answerBlitz(gym, s, b.answer, 4);
    s = battleResult(gym, battleResult(gym, s, "won"), "won");
    expect(s.phase).toBe("won");
    const c = applyGymWin(newCoreSave(0), gym);
    expect(hasBadge(c, gym)).toBe(true);
    expect(applyGymWin(c, gym)).toBe(c);
  });
  it("the Sage sheet has the stage animations", () => {
    const sheet = buildSage();
    for (const a of ["idle", "attack", "hurt", "faint"]) expect(sheet.anims[a]?.length).toBeGreaterThan(0);
  });
  it("the bay map has a gym door at /gym/bay/ that is reachable on foot", () => {
    const door = BISECT_BAY.doors!.find((d) => d.href === "/gym/bay/");
    expect(door).toBeTruthy();
    const map = parseMap(BISECT_BAY);
    expect(isBlocked(map, door!.x, door!.y)).toBe(false);
    const seen = new Set([`${map.spawn.x},${map.spawn.y}`]);
    const q = [[map.spawn.x, map.spawn.y]];
    while (q.length) {
      const [x, y] = q.shift()!;
      for (const d of DIRS) {
        const nx = x + DELTA[d].dx, ny = y + DELTA[d].dy, k = `${nx},${ny}`;
        if (!seen.has(k) && !isBlocked(map, nx, ny)) { seen.add(k); q.push([nx, ny]); }
      }
    }
    expect(seen.has(`${door!.x},${door!.y}`)).toBe(true);
  });
});

describe("Counted probes twist", () => {
  it("accepts the reference, the starter and every documented wrong solution (the judge rejects those, not the rule)", () => {
    expect(findForbidden(read("first-flood", "solution.cpp"), countedProbesRules)).toBeNull();
    expect(findForbidden(bayGymKits["first-flood"].starter, countedProbesRules)).toBeNull();
    const wrong = readdirSync(join(dir("first-flood"), "wrong"));
    expect(wrong.length).toBeGreaterThanOrEqual(2);
    for (const f of wrong) expect(findForbidden(read("first-flood", `wrong/${f}`), countedProbesRules)).toBeNull();
  });
  it("rejects library binary searches, qualified or not", () => {
    for (const body of [
      "auto it = std::ranges::partition_point(std::views::iota(1, n), [](int c) { return !isFlooded(c); });\n        return *it;",
      "vector<int> v(n); return int(lower_bound(v.begin(), v.end(), 1) - v.begin());",
      "vector<int> v(n); return int(std::upper_bound (v.begin(), v.end(), 1) - v.begin());",
      "vector<int> v(n); auto r = equal_range(v.begin(), v.end(), 0); return int(r.first - v.begin());",
      "vector<int> v(n); return binary_search(v.begin(), v.end(), 3) ? 1 : n;",
      "vector<int> v(n); return int(ranges::lower_bound(v, 1) - v.begin());",
    ]) expect(findForbidden(wrap(`        ${body}`), countedProbesRules), body).toMatch(/library binary search/);
  });
  it("allows the player's own helper named lower_bound, and the words in comments and strings", () => {
    const helper = "    int lower_bound(int lo, int hi) {\n        while (lo < hi) {\n            const int mid = lo + (hi - lo) / 2;\n            if (isFlooded(mid)) hi = mid; else lo = mid + 1;\n        }\n        return lo;\n    }";
    const src = wrap("        // std::lower_bound would be a borrowed bound\n        const char* note = \"partition_point(\";\n        (void)note;\n        return lower_bound(1, n);", helper);
    expect(findForbidden(src, countedProbesRules)).toBeNull();
    expect(callsLibraryBound(blankNonCode("int x = my_lower_bound(1, 2);"))).toBe(false);
  });
});

describe("probe tally", () => {
  it("is empty before the first judged run", () => {
    expect(probeTally(undefined)).toBeUndefined();
  });
  it("reports exact, spare and over-budget usage on the tightest test", () => {
    expect(probeTally({ used: 31, budget: 31, test: 3 })).toMatchObject({ text: "31 of 31 probes on test 4: exactly on budget.", tone: "win" });
    const t = probeTally({ used: 2, budget: 3, test: 0 })!;
    expect(t.cells).toEqual([true, true, false]);
    expect(t.text).toBe("2 of 3 probes on test 1: 1 to spare.");
    expect(probeTally({ used: 0, budget: 0, test: 0 })).toMatchObject({ cells: [], text: "0 of 0 probes on test 1: exactly on budget." });
    expect(probeTally({ used: 1, budget: 1, test: 0 })!.text).toBe("1 of 1 probe on test 1: exactly on budget.");
    expect(probeTally({ used: 5, budget: 4, test: 1 })).toMatchObject({ cells: [true, true, true, true], text: "5 of 4 probes on test 2: 1 over budget.", tone: "warn" });
    expect(probeTally({ used: 60, budget: 62, test: 0 })!.cells).toHaveLength(40);
  });
});
