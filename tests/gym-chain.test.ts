import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { chainlinkGym as gym, boundLinksRules } from "../content/gyms/r5";
import { chainGymKits } from "../content/gyms/kitsR5";
import { answerBlitz, battleResult, shuffledOptions, startGym } from "../lib/gym/machine";
import { applyGymWin, hasBadge } from "../lib/gym/progress";
import { findForbidden } from "../lib/gym/twist";
import { newCoreSave } from "../lib/save/schema";
import { buildMatriarch } from "../game/sprites/matriarch";
import { CHAINLINK_CAVES } from "../lib/overworld/chain";
import { parseMap, isBlocked, DIRS, DELTA } from "../lib/overworld/map";

const dir = (id: string): string => join(process.cwd(), "content", "problems", "R5", id);
const read = (id: string, f: string): string => readFileSync(join(dir(id), f), "utf8");
const wrap = (body: string): string => `class Solution {\npublic:\n    ListNode* flipRelays(ListNode* head, int k) {\n${body}\n    }\n};`;

describe("Chainlink gym content", () => {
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
  it("core and signature are real R5 packages (a medium, then a hard)", () => {
    for (const id of [gym.coreProblemId, gym.signatureProblemId]) expect(existsSync(join(dir(id), "solution.cpp"))).toBe(true);
    expect(chainGymKits[gym.coreProblemId].difficulty).toBe("M");
    expect(chainGymKits[gym.signatureProblemId].difficulty).toBe("H");
    for (const id of [gym.coreProblemId, gym.signatureProblemId]) {
      expect(chainGymKits[id].statement).toBe(read(id, "problem.md"));
      expect(chainGymKits[id].starter).toContain("// TODO");
    }
  });
  it("walks blitz, core, signature to the Link Badge and one shard, once", () => {
    let s = startGym(gym);
    for (const b of gym.blitz) s = answerBlitz(gym, s, b.answer, 4);
    s = battleResult(gym, battleResult(gym, s, "won"), "won");
    expect(s.phase).toBe("won");
    const c = applyGymWin(newCoreSave(0), gym);
    expect(hasBadge(c, gym)).toBe(true);
    expect(applyGymWin(c, gym)).toBe(c);
  });
  it("the Matriarch sheet has the stage animations", () => {
    const sheet = buildMatriarch();
    for (const a of ["idle", "attack", "hurt", "faint"]) expect(sheet.anims[a]?.length).toBeGreaterThan(0);
  });
  it("the caves map has a gym door at /gym/chain/ that is reachable on foot", () => {
    const door = CHAINLINK_CAVES.doors!.find((d) => d.href === "/gym/chain/");
    expect(door).toBeTruthy();
    const map = parseMap(CHAINLINK_CAVES);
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

describe("Bound links twist", () => {
  it("accepts the reference, the starter and every documented wrong solution (they fail on tests, not on the rule)", () => {
    expect(findForbidden(read("relay-flip", "solution.cpp"), boundLinksRules)).toBeNull();
    expect(findForbidden(chainGymKits["relay-flip"].starter, boundLinksRules)).toBeNull();
    for (const f of readdirSync(join(dir("relay-flip"), "wrong"))) expect(findForbidden(read("relay-flip", `wrong/${f}`), boundLinksRules)).toBeNull();
  });
  it("rejects copying into a container", () => {
    const vec = wrap("        vector<ListNode*> nodes;\n        for (ListNode* n = head; n; n = n->next) nodes.push_back(n);\n        return head;");
    const stk = wrap("        std::stack<ListNode*> st;\n        return head;");
    const dq = wrap("        deque <int> d;\n        return head;");
    for (const src of [vec, stk, dq]) expect(findForbidden(src, boundLinksRules)).toMatch(/no containers/);
  });
  it("rejects new nodes", () => {
    expect(findForbidden(wrap("        ListNode* dummy = new ListNode(0, head);\n        return dummy->next;"), boundLinksRules)).toMatch(/no new nodes/);
  });
  it("rejects writing or swapping values", () => {
    for (const body of ["a->val = b->val;", "a.val += 1;", "swap(a->val, b->val);", "std::swap(p->val, q->val);", "++p->val;", "p->val--;", "a->val ^= b->val;", "int t = exchange(p->val, 3);"]) {
      expect(findForbidden(wrap(`        ${body}\n        return head;`), boundLinksRules)).toMatch(/val was written/);
    }
  });
  it("allows reading and comparing values, a stack dummy node, and words in comments", () => {
    const src = wrap("        ListNode anchor; // a vector<int> would be cheating; never write p->val = 0\n        anchor.next = head;\n        int v = head ? head->val : 0;\n        if (head && head->val == v && head->val <= v && head->val >= v && head->val != v + 1) swap(anchor.next, head);\n        return anchor.next;");
    expect(findForbidden(src, boundLinksRules)).toBeNull();
  });
});
