import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { sortingSteppesGym as gym, stoppedComparatorRules } from "../content/gyms/r9";
import { steppesGymKits } from "../content/gyms/kitsR9";
import { answerBlitz, battleResult, shuffledOptions, startGym } from "../lib/gym/machine";
import { applyGymWin, hasBadge } from "../lib/gym/progress";
import { findForbidden } from "../lib/gym/twist";
import { newCoreSave } from "../lib/save/schema";
import { buildCogsorter } from "../game/sprites/cogsorter";
import { SORTING_STEPPES } from "../lib/overworld/steppes";
import { parseMap, isBlocked, DIRS, DELTA } from "../lib/overworld/map";

const dir = (id: string): string => join(process.cwd(), "content", "problems", "R9", id);
const read = (id: string, f: string): string => readFileSync(join(dir(id), f), "utf8");
const wrap = (body: string, extra = ""): string =>
  `class Solution {\npublic:\n    int dryStretch(const vector<int>& wells) {\n${body}\n    }\n${extra}};`;

describe("Sorting Steppes gym content", () => {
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
  it("core and signature are R9 mediums whose references are linear, and the signature is the stronger foe", () => {
    for (const id of [gym.coreProblemId, gym.signatureProblemId]) {
      expect(steppesGymKits[id].difficulty).toBe("M");
      expect(read(id, "meta.ts")).toContain('time: "O(n)"');
      expect(steppesGymKits[id].statement).toBe(read(id, "problem.md"));
      expect(steppesGymKits[id].starter).toContain("// TODO");
    }
    expect(steppesGymKits[gym.signatureProblemId].foeLevel).toBeGreaterThan(steppesGymKits[gym.coreProblemId].foeLevel);
  });
  it("walks blitz, core, signature to the Cog Badge and one shard, once", () => {
    let s = startGym(gym);
    for (const b of gym.blitz) s = answerBlitz(gym, s, b.answer, 4);
    s = battleResult(gym, battleResult(gym, s, "won"), "won");
    expect(s.phase).toBe("won");
    const c = applyGymWin(newCoreSave(0), gym);
    expect(hasBadge(c, gym)).toBe(true);
    expect(applyGymWin(c, gym)).toBe(c);
  });
  it("the Cogsorter sheet has the stage animations", () => {
    const sheet = buildCogsorter();
    for (const a of ["idle", "attack", "hurt", "faint"]) expect(sheet.anims[a]?.length).toBeGreaterThan(0);
  });
  it("the steppes map has a gym door at /gym/steppes/ that is reachable on foot", () => {
    const door = SORTING_STEPPES.doors!.find((d) => d.href === "/gym/steppes/");
    expect(door).toBeTruthy();
    const map = parseMap(SORTING_STEPPES);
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

describe("Stopped comparator twist", () => {
  const verdict = (src: string): string | null => findForbidden(src, stoppedComparatorRules);
  it("accepts the reference, the starter and every documented wrong solution (the judge rejects those, not the rule)", () => {
    expect(verdict(read("dry-stretch", "solution.cpp"))).toBeNull();
    expect(verdict(steppesGymKits["dry-stretch"].starter)).toBeNull();
    const wrong = readdirSync(join(dir("dry-stretch"), "wrong"));
    expect(wrong.length).toBeGreaterThanOrEqual(2);
    for (const f of wrong) expect(verdict(read("dry-stretch", `wrong/${f}`)), f).toBeNull();
  });
  it("accepts the other linear answer, a radix sort with counting passes", () => {
    expect(verdict(readFileSync(join(process.cwd(), "tests", "fixtures", "dry-stretch-radix.cpp"), "utf8"))).toBeNull();
  });
  it("rejects library ordering, qualified or not", () => {
    for (const body of [
      "vector<int> v(wells); sort(v.begin(), v.end()); return v[0];",
      "vector<int> v(wells); std::ranges::sort(v); return v[0];",
      "vector<int> v(wells); std::stable_sort (v.begin(), v.end()); return v[0];",
      "vector<int> v(wells); make_heap(v.begin(), v.end()); return v[0];",
    ]) expect(verdict(wrap(`        ${body}`)), body).toMatch(/library sort/);
  });
  it("rejects self-ordering containers but not hash containers", () => {
    for (const type of ["set<int>", "std::multiset<int>", "map<int, int>", "priority_queue<int>"]) {
      expect(verdict(wrap(`        ${type} s; return 0;`)), type).toMatch(/self-ordering container/);
    }
    for (const type of ["unordered_set<int>", "unordered_map<int, int>", "bitset<64>"]) {
      expect(verdict(wrap(`        ${type} s; return 0;`)), type).toBeNull();
    }
  });
  it("rejects a hand-written recursive sort, even when it is named like the library's", () => {
    const quick = (name: string): string => `    void ${name}(vector<int>& v, int lo, int hi) {\n        if (lo >= hi) return;\n        const int p = v[hi];\n        int i = lo;\n        for (int j = lo; j < hi; ++j) if (v[j] < p) swap(v[i++], v[j]);\n        swap(v[i], v[hi]);\n        ${name}(v, lo, i - 1);\n        ${name}(v, i + 1, hi);\n    }\n`;
    for (const name of ["quick", "sort"]) {
      expect(verdict(wrap(`        vector<int> v(wells); ${name}(v, 0, int(v.size()) - 1); return v[0];`, quick(name))), name).toMatch(/calls itself/);
    }
  });
  it("ignores the words in comments and strings", () => {
    expect(verdict(wrap('        // sort(v) would take n log n, and so would a set<int>\n        const char* note = "merge(";\n        (void)note;\n        return 0;'))).toBeNull();
  });
});
