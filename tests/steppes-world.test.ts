import { describe, expect, it } from "vitest";
import { SORTING_STEPPES, STEPPES_MERGE, mergeTree } from "@/lib/overworld/steppes";
import { DELTA, DIRS, ENCOUNTER_TILES, isBlocked, tileAt, type GameMap } from "@/lib/overworld/map";
import { WORLD_MAP_DEFS, parseWorldMaps } from "@/lib/overworld/registry";
import { newWorld, tickWorld, STEP_MS } from "@/lib/overworld/mover";
import { STEPPES_DIALOGUES } from "@/lib/dialogue/steppes";
import { WORLD_DIALOGUES } from "@/lib/dialogue/world";
import { advance, awaitingChoice, choose, startDialogue, validateScript } from "@/lib/dialogue/script";
import { SONGS, STEPPES_MOTIF, STEPPES_THEME } from "@/lib/audio/songs";
import { noteFreq, songEvents } from "@/lib/audio/tracker";
import { DROVER, WAGONER, buildCharacter } from "@/game/sprites/character";
import { runProgram } from "@/lib/content/cardsNative";

const maps = parseWorldMaps();
const bay = maps["bisect-bay"];
const steppes = maps["sorting-steppes"];

const reachFrom = (m: GameMap, x0: number, y0: number) => {
  const seen = new Set([`${x0},${y0}`]);
  const q = [[x0, y0]];
  while (q.length) {
    const [x, y] = q.shift()!;
    for (const d of DIRS) {
      const nx = x + DELTA[d].dx, ny = y + DELTA[d].dy, k = `${nx},${ny}`;
      if (seen.has(k) || isBlocked(m, nx, ny)) continue;
      seen.add(k); q.push([nx, ny]);
    }
  }
  return seen;
};
const pageText = (id: string, node: string) => STEPPES_DIALOGUES[id].nodes[node].pages.join(" ");

describe("map registry", () => {
  it("lists every map under its own id, and every warp lands on a free tile that is not another warp", () => {
    for (const [id, def] of Object.entries(WORLD_MAP_DEFS)) expect(def.id).toBe(id);
    for (const m of Object.values(maps))
      for (const w of m.warps) {
        const dest = maps[w.to as keyof typeof maps];
        expect(dest, `${m.id} -> ${w.to}`).toBeDefined();
        expect(isBlocked(dest, w.tx, w.ty), `${m.id} -> ${w.to} arrival`).toBe(false);
        expect(m.solid.has(tileAt(m, w.x, w.y)!), `${m.id} warp tile`).toBe(false);
        expect(dest.warps.some((o) => o.x === w.tx && o.y === w.ty), `${m.id} -> ${w.to} bounces`).toBe(false);
      }
  });
  it("every map can be walked to from Mainville", () => {
    const seen = new Set<string>(["mainville"]);
    const q: Array<{ m: GameMap; x: number; y: number }> = [{ m: maps.mainville, x: maps.mainville.spawn.x, y: maps.mainville.spawn.y }];
    while (q.length) {
      const { m, x, y } = q.shift()!;
      const on = reachFrom(m, x, y);
      for (const w of m.warps) {
        if (!on.has(`${w.x},${w.y}`) || seen.has(w.to)) continue;
        seen.add(w.to);
        q.push({ m: maps[w.to as keyof typeof maps], x: w.tx, y: w.ty });
      }
    }
    expect([...seen].sort()).toEqual(Object.keys(maps).sort());
  });
});

describe("Sorting Steppes in the world", () => {
  it("both tiles of the bay's east beach lead to the caravan trail, and the trail leads back", () => {
    for (const y of [11, 12]) {
      const s = newWorld(bay);
      s.player = { x: 22, y, facing: "right" };
      s.held = "right";
      expect(tickWorld(s, STEP_MS, () => 0.99, maps)).toContainEqual({ type: "map", id: "sorting-steppes" });
      expect(s.player).toMatchObject({ x: 1, y: 11, facing: "right" });
      s.held = "left";
      expect(tickWorld(s, STEP_MS, () => 0.99, maps)).toContainEqual({ type: "map", id: "bisect-bay" });
      expect(s.player).toMatchObject({ x: 22, y: 12, facing: "left" });
      tickWorld(s, STEP_MS, () => 0.99, maps); // still holding "left" walks on along the beach
      expect(s.map.id).toBe("bisect-bay");
    }
  });
  it("the gate, the frontier, all eight bridges and the southern grass are reachable with the NPCs standing", () => {
    const seen = reachFrom(steppes, 1, 11);
    for (const k of ["12,0", "23,11", ...STEPPES_MERGE.leaves.map((x) => `${x},${STEPPES_MERGE.brookRow}`)]) expect(seen.has(k), k).toBe(true);
    steppes.tiles.forEach((row, y) => row.forEach((t, x) => {
      if (t === "tallgrass" && y > STEPPES_MERGE.brookRow && y < 12) expect(seen.has(`${x},${y}`), `${x},${y}`).toBe(true);
    }));
  });
  it("tall grass triggers the steppes pool; the trail and the plates do not", () => {
    for (const t of ["trail", "plate", "bridge", "grass"]) expect(ENCOUNTER_TILES.has(t)).toBe(false);
    const s = newWorld(steppes);
    s.player = { x: 2, y: 11, facing: "up" };
    s.held = "up";
    expect(tileAt(steppes, 2, 10)).toBe("tallgrass");
    expect(tickWorld(s, STEP_MS, () => 0, maps)).toContainEqual({ type: "encounter", pool: "steppes-grass" });
  });
  it("both NPCs stand off the trail and can be spoken to from it", () => {
    for (const s of Object.values(STEPPES_DIALOGUES)) expect(validateScript(s)).toEqual([]);
    const seen = reachFrom(steppes, 1, 11);
    expect(SORTING_STEPPES.npcs).toHaveLength(2);
    for (const n of SORTING_STEPPES.npcs!) {
      expect(WORLD_DIALOGUES[n.dialogue]).toBeDefined();
      expect(steppes.solid.has(tileAt(steppes, n.x, n.y)!)).toBe(false);
      expect(tileAt(steppes, n.x, n.y)).not.toBe("trail");
      expect(tileAt(steppes, n.x, n.y + 1)).toBe("trail");
      expect(seen.has(`${n.x},${n.y + 1}`)).toBe(true);
    }
  });
});

describe("Sorting Steppes dialogue facts", () => {
  it("Bex's canyon: eight bridges, three plates each, lines 8 -> 4 -> 2 -> 1", () => {
    const joins = mergeTree(STEPPES_MERGE.leaves);
    const lines: number[] = [STEPPES_MERGE.leaves.length];
    for (let pass = 0; pass < STEPPES_MERGE.rows.length; pass++) lines.push(joins.filter((j) => j.pass === pass).length);
    expect(lines).toEqual([8, 4, 2, 1]);
    expect(Math.log2(8)).toBe(3);
  });
  it("Bex's bound: 8! is 40,320, fifteen answers give 32,768 outcomes, sixteen are enough to cover it", () => {
    let orders = 1;
    for (let i = 2; i <= 8; i++) orders *= i;
    const text = pageText("steppes-bex", "limit");
    expect(text).toContain(orders.toLocaleString("en-US"));
    expect(text).toContain((2 ** 15).toLocaleString("en-US"));
    expect(2 ** 15).toBeLessThan(orders);
    expect(2 ** 16).toBeGreaterThanOrEqual(orders);
  });
  it("Bex's tie rule: taking from the left keeps equals in arrival order, taking from the right does not", () => {
    type Animal = { v: number; at: number };
    const mergeSort = (a: Animal[], leftFirst: boolean): Animal[] => {
      if (a.length < 2) return a;
      const l = mergeSort(a.slice(0, a.length >> 1), leftFirst), r = mergeSort(a.slice(a.length >> 1), leftFirst);
      const out: Animal[] = [];
      let i = 0, j = 0;
      while (i < l.length && j < r.length) out.push((leftFirst ? l[i].v <= r[j].v : l[i].v < r[j].v) ? l[i++] : r[j++]);
      return [...out, ...l.slice(i), ...r.slice(j)];
    };
    const stable = (a: Animal[]) => a.every((x, i) => i === 0 || a[i - 1].v < x.v || (a[i - 1].v === x.v && a[i - 1].at < x.at));
    let broken = 0;
    for (let code = 0; code < 3 ** 6; code++) {
      const a = Array.from({ length: 6 }, (_, i) => ({ v: Math.floor(code / 3 ** i) % 3, at: i }));
      expect(stable(mergeSort(a, true))).toBe(true);
      if (!stable(mergeSort(a, false))) broken++;
    }
    expect(broken).toBeGreaterThan(0);
  });
  it("Maude's ox, compiled: a full vector moves on push_back; a sort keeps index and iterator valid on another value", () => {
    const head = "#define _GLIBCXX_DEBUG\n#include <algorithm>\n#include <iostream>\n#include <utility>\n#include <vector>\nint main() {\n";
    // The library's debug mode stops the program when it reads an iterator that push_back invalidated.
    const stale = runProgram(`${head}std::vector<int> herd{7, 3, 5};\nherd.shrink_to_fit();\nif (herd.size() != herd.capacity()) return 0;\nauto ox = herd.begin();\nherd.push_back(1);\nstd::cout << *ox;\n}\n`);
    expect(stale).toMatchObject({ ok: false, runtime: true });
    const safe = runProgram(`${head}std::vector<std::pair<int, int>> herd{{7, 100}, {3, 101}, {5, 102}};  // value, brand
const std::size_t at = 0;
herd.push_back({1, 103});
std::cout << herd[at].second << ' ';               // the index still finds brand 100
auto it = herd.begin();
std::sort(herd.begin(), herd.end());
std::cout << it->second << ' ' << herd[at].second << ' ';  // both valid, both another animal
auto ox = std::find_if(herd.begin(), herd.end(), [](const auto& a) { return a.second == 100; });
std::cout << ox->first << '\\n';
}
`);
    expect(safe).toEqual({ ok: true, stdout: "100 103 103 7\n" });
  }, 60_000);
  it("Maude's erase loop removes neighbours correctly, and always stepping forward does not", () => {
    const run = (body: string) => runProgram(`#include <iostream>\n#include <vector>\nint main() {\nstd::vector<int> herd{2, 4, 1, 6, 8, 3, 10};\n${body}\nfor (int x : herd) std::cout << x << ' ';\n}\n`);
    expect(pageText("steppes-maude", "safe")).toContain("it = herd.erase(it)");
    expect(run("for (auto it = herd.begin(); it != herd.end();) { if (*it % 2 == 0) it = herd.erase(it); else ++it; }")).toEqual({ ok: true, stdout: "1 3 " });
    // Indices show the skip without undefined behaviour: the element after each erased one is never looked at.
    expect(run("for (std::size_t i = 0; i < herd.size(); ++i) if (herd[i] % 2 == 0) herd.erase(herd.begin() + static_cast<long>(i));")).toEqual({ ok: true, stdout: "4 1 8 3 " });
  }, 60_000);
  it("Maude raises the story flag, reaches the safe answer and names the gym rule", () => {
    let st = startDialogue(STEPPES_DIALOGUES["steppes-maude"]);
    expect(st.raised).toContain("story.iterator");
    while (!awaitingChoice(st)) st = advance(st);
    st = choose(st, 0);
    expect(st.nodeId).toBe("safe");
    expect(startDialogue(STEPPES_DIALOGUES["steppes-maude"], new Set(["steppes.maude"])).nodeId).toBe("again");
    expect(startDialogue(STEPPES_DIALOGUES["steppes-bex"], new Set(["steppes.bex"])).nodeId).toBe("again");
    expect(pageText("steppes-maude", "safe")).toMatch(/Stopped comparator/);
  });
});

describe("Sorting Steppes music and looks", () => {
  it("the melody is a bottom-up merge sort of its first bar", () => {
    const bars = [0, 1, 2, 3].map((b) => STEPPES_THEME.channels[0].pattern.split(/\s+/).slice(b * 16, b * 16 + 16).filter((t) => t !== "_"));
    expect(bars[0]).toEqual([...STEPPES_MOTIF]);
    bars.forEach((bar, pass) => {
      const run = 2 ** pass;
      const expected: string[] = [];
      for (let i = 0; i < 8; i += run) expected.push(...bars[0].slice(i, i + run).sort((a, b) => noteFreq(a)! - noteFreq(b)!));
      expect(bar, `bar ${pass + 1}`).toEqual(expected);
    });
    expect(SONGS.steppes).toBe(STEPPES_THEME);
    expect(songEvents(STEPPES_THEME).length).toBeGreaterThan(30);
  });
  it("the two new looks build with every facing", () => {
    for (const look of [DROVER, WAGONER]) expect(Object.keys(buildCharacter(look).anims)).toEqual(expect.arrayContaining(["idle-up", "idle-down", "idle-left", "idle-right"]));
  });
});
