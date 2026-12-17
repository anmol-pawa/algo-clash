import { describe, expect, it } from "vitest";
import { ARRAY_ATOLL } from "@/lib/overworld/atoll";
import { MAINVILLE } from "@/lib/overworld/mainville";
import { ROUTE_1 } from "@/lib/overworld/route1";
import { WINDOW_WOODS } from "@/lib/overworld/woods";
import { HASHWOOD_HARBOR } from "@/lib/overworld/harbor";
import { STACKSPIRE } from "@/lib/overworld/spire";
import { CHAINLINK_CAVES } from "@/lib/overworld/chain";
import { RECURSION_RUINS } from "@/lib/overworld/ruins";
import { BAY_PIER, BISECT_BAY, pierWindows } from "@/lib/overworld/bay";
import { DELTA, DIRS, ENCOUNTER_TILES, isBlocked, parseMap, tileAt } from "@/lib/overworld/map";
import { newWorld, tickWorld, STEP_MS } from "@/lib/overworld/mover";
import { BAY_DIALOGUES } from "@/lib/dialogue/bay";
import { WORLD_DIALOGUES } from "@/lib/dialogue/world";
import { advance, awaitingChoice, choose, startDialogue, validateScript } from "@/lib/dialogue/script";
import { SONGS } from "@/lib/audio/songs";
import { loopSeconds, stepCount } from "@/lib/audio/tracker";
import { buildCharacter, PIERHAND, TIDEWATCHER } from "@/game/sprites/character";

const maps = {
  mainville: parseMap(MAINVILLE), "route-1": parseMap(ROUTE_1), "array-atoll": parseMap(ARRAY_ATOLL),
  "window-woods": parseMap(WINDOW_WOODS), "hashwood-harbor": parseMap(HASHWOOD_HARBOR), stackspire: parseMap(STACKSPIRE),
  "chainlink-caves": parseMap(CHAINLINK_CAVES), "recursion-ruins": parseMap(RECURSION_RUINS), "bisect-bay": parseMap(BISECT_BAY),
};
const bay = maps["bisect-bay"];
const ruins = maps["recursion-ruins"];

const reachFrom = (m: (typeof maps)[keyof typeof maps], x0: number, y0: number) => {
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

/** First flooded chart in 1..n (chart `first` is the first flooded one), counting probes. */
const halfOpen = (n: number, first: number) => {
  let lo = 1, hi = n, probes = 0;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    probes++;
    if (mid >= first) hi = mid; else lo = mid + 1;
  }
  return { at: lo, probes };
};
const closed = (n: number, first: number) => {
  let lo = 1, hi = n, probes = 0, ans = n;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    probes++;
    if (mid >= first) { ans = mid; hi = mid - 1; } else lo = mid + 1;
  }
  return { at: ans, probes };
};
/** Off-By-One's loop: the closed condition with the half-open `hi = mid`. Returns null if it spins. */
const mixed = (n: number, first: number, cap = 200) => {
  let lo = 1, hi = n;
  for (let i = 0; i < cap; i++) {
    if (!(lo <= hi)) return lo;
    const mid = lo + Math.floor((hi - lo) / 2);
    if (mid >= first) hi = mid; else lo = mid + 1;
  }
  return null;
};
const ceilLog2 = (n: number) => (n <= 1 ? 0 : Math.ceil(Math.log2(n)));

describe("Bisect Bay in the world", () => {
  it("every warp lands on a walkable tile of a known map", () => {
    for (const m of Object.values(maps))
      for (const w of m.warps) {
        const dest = maps[w.to as keyof typeof maps];
        expect(dest, `${m.id} -> ${w.to}`).toBeDefined();
        expect(dest.solid.has(tileAt(dest, w.tx, w.ty)!)).toBe(false);
        expect(m.solid.has(tileAt(m, w.x, w.y)!), `${m.id} warp tile`).toBe(false);
      }
  });
  it("every stair tile of the ruins leads down to the bay, and the bay stairs lead back up", () => {
    const stairs: string[] = [];
    ruins.tiles.forEach((row, y) => row.forEach((t, x) => { if (t === "stairs") stairs.push(`${x},${y}`); }));
    expect(stairs.length).toBe(3);
    for (const k of stairs) expect(ruins.warps.some((w) => `${w.x},${w.y}` === k && w.to === "bisect-bay"), k).toBe(true);
    const s = newWorld(ruins);
    s.player = { x: 22, y: 11, facing: "down" };
    s.held = "down";
    expect(tickWorld(s, STEP_MS, () => 0.99, maps)).toContainEqual({ type: "map", id: "bisect-bay" });
    expect(s.player).toMatchObject({ x: 3, y: 12 });
    // Still holding "down" after the warp bumps the cliff: no bounce back up the stairs.
    expect(tickWorld(s, STEP_MS, () => 0.99, maps)).toContainEqual({ type: "bump" });
    expect(s.map.id).toBe("bisect-bay");
    s.player = { x: 2, y: 12, facing: "down" };
    expect(tickWorld(s, STEP_MS, () => 0.99, maps)).toContainEqual({ type: "map", id: "recursion-ruins" });
    expect(s.player).toMatchObject({ x: 20, y: 11 });
    // Holding "down" in the ruins takes one step onto the floor, then bumps the wall; it never re-enters the stairs.
    for (let i = 0; i < 3; i++) tickWorld(s, STEP_MS, () => 0.99, maps);
    expect(s.map.id).toBe("recursion-ruins");
    expect(s.player).toMatchObject({ x: 20, y: 12 });
  });
  it("the ruins stairs are reachable on foot from the caves tunnel arrival", () => {
    const seen = reachFrom(ruins, 1, 10);
    for (const k of ["22,11", "21,12", "22,12"]) expect(seen.has(k), k).toBe(true);
  });
  it("the gate, the east beach and every flats tile are reachable from the arrival with the NPCs standing", () => {
    const seen = reachFrom(bay, 3, 12);
    expect(seen.has("14,0")).toBe(true);
    expect(seen.has("23,12")).toBe(true);
    bay.tiles.forEach((row, y) => row.forEach((t, x) => {
      if (t === "flats" && !(BISECT_BAY.npcs ?? []).some((n) => n.x === x && n.y === y)) expect(seen.has(`${x},${y}`), `${x},${y}`).toBe(true);
    }));
  });
  it("the wet flats trigger the bay encounter pool and the boardwalk does not", () => {
    expect(ENCOUNTER_TILES.has("flats")).toBe(true);
    expect(ENCOUNTER_TILES.has("boardwalk")).toBe(false);
    const s = newWorld(bay);
    s.player = { x: 4, y: 12, facing: "up" }; // flats at 4,11
    s.held = "up";
    expect(tickWorld(s, STEP_MS, () => 0, maps)).toContainEqual({ type: "encounter", pool: "bay-flats" });
  });
  it("NPCs stand on walkable tiles with valid scripts, and neither blocks the one-tile pier climb", () => {
    for (const s of Object.values(BAY_DIALOGUES)) expect(validateScript(s)).toEqual([]);
    expect(BISECT_BAY.npcs).toHaveLength(2);
    for (const n of BISECT_BAY.npcs ?? []) {
      expect(WORLD_DIALOGUES[n.dialogue]).toBeDefined();
      const t = tileAt(bay, n.x, n.y)!;
      expect(bay.solid.has(t)).toBe(false);
      expect(["chart", "door", "stairs"]).not.toContain(t);
      // never on a connector: the tile above each walkway's probe is the only way up
      pierWindows(BAY_PIER.lo, BAY_PIER.hi, BAY_PIER.target).forEach((w, k) => {
        if (w.mid !== null) expect(`${n.x},${n.y}`).not.toBe(`${BAY_PIER.x0 + w.mid},${BAY_PIER.rows[k] - 1}`);
      });
    }
  });
  it("Nell's pier facts are true: 16 gaps, 4 probes, and lo + hi overflows an int near two billion", () => {
    const wins = pierWindows(BAY_PIER.lo, BAY_PIER.hi, BAY_PIER.target);
    expect(BAY_PIER.hi - BAY_PIER.lo).toBe(16);
    expect(wins.filter((w) => w.mid !== null)).toHaveLength(4);
    expect(Math.log2(16)).toBe(4);
    const INT_MAX = 2 ** 31 - 1, lo = 1_100_000_000, hi = 2_000_000_000;
    expect(lo + hi).toBeGreaterThan(INT_MAX);
    expect(lo + Math.floor((hi - lo) / 2)).toBeLessThanOrEqual(INT_MAX);
    let st = startDialogue(BAY_DIALOGUES["bay-nell"]);
    while (!awaitingChoice(st)) st = advance(st);
    st = choose(st, 0);
    expect(st.nodeId).toBe("invariant");
    expect(JSON.stringify(BAY_DIALOGUES["bay-nell"])).toMatch(/lo \+ \(hi - lo\) \/ 2/);
  });
  it("Corin's story beat raises the Off-By-One flag and teaches one template and Counted probes", () => {
    let st = startDialogue(BAY_DIALOGUES["bay-corin"]);
    expect(st.raised).toContain("story.offbyone");
    while (!awaitingChoice(st)) st = advance(st);
    st = choose(st, 0);
    expect(st.nodeId).toBe("template");
    expect(startDialogue(BAY_DIALOGUES["bay-corin"], new Set(["bay.corin"])).nodeId).toBe("again");
    const text = JSON.stringify(BAY_DIALOGUES["bay-corin"]);
    expect(text).toMatch(/Counted probes/);
    expect(text).toMatch(/ceil\(log2 n\)/);
  });
  it("Corin's loop claims are true: the mixed loop spins, both templates agree, the closed one overspends on powers of two", () => {
    // Off-By-One's loop never ends once lo meets hi on a flooded chart.
    for (const n of [1, 2, 5, 16, 100]) expect(mixed(n, 1), `n=${n}`).toBeNull();
    for (let n = 1; n <= 300; n++) {
      let worstHalf = 0, worstClosed = 0;
      for (let first = 1; first <= n; first++) {
        const h = halfOpen(n, first), c = closed(n, first);
        expect(h.at).toBe(first);
        expect(c.at).toBe(first);
        worstHalf = Math.max(worstHalf, h.probes);
        worstClosed = Math.max(worstClosed, c.probes);
      }
      expect(worstHalf, `n=${n}`).toBeLessThanOrEqual(ceilLog2(n));
      if (Number.isInteger(Math.log2(n))) expect(worstClosed, `n=${n}`).toBe(ceilLog2(n) + 1);
    }
  });
  it("has region music and the two new villager looks build", () => {
    expect(SONGS.bay.id).toBe("bay");
    expect(stepCount(SONGS.bay)).toBe(64);
    expect(loopSeconds(SONGS.bay)).toBeGreaterThan(8);
    for (const look of [TIDEWATCHER, PIERHAND]) expect(Object.keys(buildCharacter(look).anims).length).toBeGreaterThan(0);
  });
});
