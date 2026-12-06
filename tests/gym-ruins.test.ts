import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { recursionRuinsGym as gym, noBorrowedMirrorsRules } from "../content/gyms/r7";
import { ruinsGymKits } from "../content/gyms/kitsR7";
import { answerBlitz, battleResult, shuffledOptions, startGym } from "../lib/gym/machine";
import { applyGymWin, hasBadge } from "../lib/gym/progress";
import { findForbidden } from "../lib/gym/twist";
import { newCoreSave } from "../lib/save/schema";
import { buildWraith } from "../game/sprites/wraith";
import { RECURSION_RUINS } from "../lib/overworld/ruins";
import { parseMap, isBlocked, DIRS, DELTA } from "../lib/overworld/map";

const dir = (id: string): string => join(process.cwd(), "content", "problems", "R7", id);
const read = (id: string, f: string): string => readFileSync(join(dir(id), f), "utf8");
const wrap = (body: string, extra = ""): string =>
  `class Solution {\npublic:\n    long long shatteredMirrors(vector<int>& shards, int k) {\n${body}\n    }\n${extra}};`;

describe("Recursion Ruins gym content", () => {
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
  it("core and signature are real R7 packages (a medium, then a hard follow-up)", () => {
    for (const id of [gym.coreProblemId, gym.signatureProblemId]) expect(existsSync(join(dir(id), "solution.cpp"))).toBe(true);
    expect(ruinsGymKits[gym.coreProblemId].difficulty).toBe("M");
    expect(ruinsGymKits[gym.signatureProblemId].difficulty).toBe("H");
    for (const id of [gym.coreProblemId, gym.signatureProblemId]) {
      expect(ruinsGymKits[id].statement).toBe(read(id, "problem.md"));
      expect(ruinsGymKits[id].starter).toContain("// TODO");
    }
  });
  it("walks blitz, core, signature to the Split Badge and one shard, once", () => {
    let s = startGym(gym);
    for (const b of gym.blitz) s = answerBlitz(gym, s, b.answer, 4);
    s = battleResult(gym, battleResult(gym, s, "won"), "won");
    expect(s.phase).toBe("won");
    const c = applyGymWin(newCoreSave(0), gym);
    expect(hasBadge(c, gym)).toBe(true);
    expect(applyGymWin(c, gym)).toBe(c);
  });
  it("the Wraith sheet has the stage animations", () => {
    const sheet = buildWraith();
    for (const a of ["idle", "attack", "hurt", "faint"]) expect(sheet.anims[a]?.length).toBeGreaterThan(0);
  });
  it("the ruins map has a gym door at /gym/ruins/ that is reachable on foot", () => {
    const door = RECURSION_RUINS.doors!.find((d) => d.href === "/gym/ruins/");
    expect(door).toBeTruthy();
    const map = parseMap(RECURSION_RUINS);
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

describe("No borrowed mirrors twist", () => {
  it("accepts the reference, the starter and every documented wrong solution (they fail on tests, not on the rule)", () => {
    expect(findForbidden(read("shattered-mirrors", "solution.cpp"), noBorrowedMirrorsRules)).toBeNull();
    expect(findForbidden(ruinsGymKits["shattered-mirrors"].starter, noBorrowedMirrorsRules)).toBeNull();
    for (const f of readdirSync(join(dir("shattered-mirrors"), "wrong"))) {
      expect(findForbidden(read("shattered-mirrors", `wrong/${f}`), noBorrowedMirrorsRules)).toBeNull();
    }
  });
  it("rejects library sorting, merging and heaps, qualified or not", () => {
    for (const body of [
      "sort(shards.begin(), shards.end());",
      "std::sort(shards.begin(), shards.end());",
      "std::ranges::sort(shards);",
      "ranges::stable_sort(shards);",
      "stable_sort (begin(shards), end(shards));",
      "nth_element(shards.begin(), shards.begin() + 1, shards.end());",
      "inplace_merge(shards.begin(), shards.begin() + 2, shards.end());",
      "vector<int> out(4); merge(shards.begin(), shards.begin() + 2, shards.begin() + 2, shards.end(), out.begin());",
      "make_heap(shards.begin(), shards.end());",
      "qsort(shards.data(), shards.size(), sizeof(int), nullptr);",
    ]) expect(findForbidden(wrap(`        ${body}\n        return 0;`), noBorrowedMirrorsRules), body).toMatch(/library sort, merge or heap/);
  });
  it("rejects self-ordering containers and policy-based trees", () => {
    for (const body of ["multiset<long long> seen;", "std::set <int> s;", "map<int, int> rank;", "priority_queue<int> pq;", "__gnu_pbds::tree<int, __gnu_pbds::null_type> t;"]) {
      expect(findForbidden(wrap(`        ${body}\n        return 0;`), noBorrowedMirrorsRules), body).toMatch(/self-ordering container/);
    }
  });
  it("allows the player's own merge and sort helpers, member calls, hash maps and words in comments", () => {
    const helpers = [
      "    void merge(vector<int>& a, int lo, int mid, int hi) {\n        (void)a; (void)lo; (void)mid; (void)hi;\n    }",
      "    long long sort(vector<int>& a, int lo, int hi) {\n        if (hi - lo < 2) return 0;\n        const int mid = lo + (hi - lo) / 2;\n        long long c = sort(a, lo, mid) + sort(a, mid, hi);\n        merge(a, lo, mid, hi);\n        return c;\n    }",
    ].join("\n");
    const src = wrap("        // std::sort would be a borrowed mirror; so would a multiset<int>\n        unordered_map<int, int> counts;\n        const char* note = \"sort(v.begin(), v.end())\";\n        (void)note; (void)counts; (void)k;\n        return sort(shards, 0, static_cast<int>(shards.size()));", helpers);
    expect(findForbidden(src, noBorrowedMirrorsRules)).toBeNull();
  });
});
