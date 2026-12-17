import { describe, expect, it } from "vitest";
import { ARRAY_ATOLL } from "@/lib/overworld/atoll";
import { MAINVILLE } from "@/lib/overworld/mainville";
import { ROUTE_1 } from "@/lib/overworld/route1";
import { WINDOW_WOODS } from "@/lib/overworld/woods";
import { HASHWOOD_HARBOR } from "@/lib/overworld/harbor";
import { STACKSPIRE } from "@/lib/overworld/spire";
import { CHAINLINK_CAVES } from "@/lib/overworld/chain";
import { RECURSION_RUINS } from "@/lib/overworld/ruins";
import { BISECT_BAY } from "@/lib/overworld/bay";
import { DELTA, DIRS, ENCOUNTER_TILES, isBlocked, parseMap, tileAt } from "@/lib/overworld/map";
import { newWorld, tickWorld, STEP_MS } from "@/lib/overworld/mover";
import { RUINS_DIALOGUES } from "@/lib/dialogue/ruins";
import { WORLD_DIALOGUES } from "@/lib/dialogue/world";
import { advance, awaitingChoice, choose, startDialogue, validateScript } from "@/lib/dialogue/script";
import { SONGS } from "@/lib/audio/songs";
import { loopSeconds, stepCount } from "@/lib/audio/tracker";
import { ARCHIVIST, buildCharacter, MASON } from "@/game/sprites/character";

const maps = {
  mainville: parseMap(MAINVILLE), "route-1": parseMap(ROUTE_1), "array-atoll": parseMap(ARRAY_ATOLL),
  "window-woods": parseMap(WINDOW_WOODS), "hashwood-harbor": parseMap(HASHWOOD_HARBOR), stackspire: parseMap(STACKSPIRE),
  "chainlink-caves": parseMap(CHAINLINK_CAVES), "recursion-ruins": parseMap(RECURSION_RUINS), "bisect-bay": parseMap(BISECT_BAY),
};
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

describe("Recursion Ruins in the world", () => {
  it("every warp lands on a walkable tile of a known map", () => {
    for (const m of Object.values(maps))
      for (const w of m.warps) {
        const dest = maps[w.to as keyof typeof maps];
        expect(dest, `${m.id} -> ${w.to}`).toBeDefined();
        expect(dest.solid.has(tileAt(dest, w.tx, w.ty)!)).toBe(false);
        expect(m.solid.has(tileAt(m, w.x, w.y)!), `${m.id} warp tile`).toBe(false);
      }
  });
  it("the caves' east tunnel leads into the ruins and the west lane leads back", () => {
    const s = newWorld(maps["chainlink-caves"]);
    s.player = { x: 22, y: 10, facing: "right" };
    s.held = "right";
    expect(tickWorld(s, STEP_MS, () => 0.99, maps)).toContainEqual({ type: "map", id: "recursion-ruins" });
    expect(s.player).toMatchObject({ x: 1, y: 10 });
    s.player = { x: 1, y: 10, facing: "left" };
    s.held = "left";
    expect(tickWorld(s, STEP_MS, () => 0.99, maps)).toContainEqual({ type: "map", id: "chainlink-caves" });
    expect(s.player).toMatchObject({ x: 22, y: 10 });
  });
  it("the east tunnel is reachable on foot from the caves' spawn and from the spire gate arrival", () => {
    const caves = maps["chainlink-caves"];
    expect(reachFrom(caves, caves.spawn.x, caves.spawn.y).has("23,10")).toBe(true);
    expect(reachFrom(caves, 1, 10).has("23,10")).toBe(true);
  });
  it("the gym gate, the stairs and every rune pad are reachable from the arrival tile with the NPCs standing", () => {
    const seen = reachFrom(ruins, 1, 10);
    expect(seen.has("12,2")).toBe(true);
    expect(seen.has("22,12")).toBe(true);
    ruins.tiles.forEach((row, y) => row.forEach((t, x) => { if (t === "runepad") expect(seen.has(`${x},${y}`), `${x},${y}`).toBe(true); }));
  });
  it("the rune pads trigger the ruins encounter pool", () => {
    expect(ENCOUNTER_TILES.has("runepad")).toBe(true);
    const s = newWorld(ruins);
    s.player = { x: 2, y: 10, facing: "right" }; // rune pad at 3,10
    s.held = "right";
    expect(tickWorld(s, STEP_MS, () => 0, maps)).toContainEqual({ type: "encounter", pool: "ruins-rune" });
  });
  it("NPCs stand on walkable tiles off the path, with valid scripts", () => {
    for (const s of Object.values(RUINS_DIALOGUES)) expect(validateScript(s)).toEqual([]);
    expect(RECURSION_RUINS.npcs).toHaveLength(2);
    for (const n of RECURSION_RUINS.npcs ?? []) {
      expect(WORLD_DIALOGUES[n.dialogue]).toBeDefined();
      const t = tileAt(ruins, n.x, n.y)!;
      expect(ruins.solid.has(t)).toBe(false);
      expect(["path", "runepad", "door", "stairs"]).not.toContain(t);
    }
  });
  it("Odo teaches induction and stack depth", () => {
    let st = startDialogue(RUINS_DIALOGUES["ruins-odo"]);
    while (!awaitingChoice(st)) st = advance(st);
    st = choose(st, 0);
    expect(st.nodeId).toBe("depth");
    const text = JSON.stringify(RUINS_DIALOGUES["ruins-odo"]);
    expect(text).toMatch(/base case/);
    expect(text).toMatch(/induction/);
    expect(text).toMatch(/memoisation/);
  });
  it("Yara's story beat raises the Overflow flag and teaches safe fast power and No borrowed mirrors", () => {
    let st = startDialogue(RUINS_DIALOGUES["ruins-yara"]);
    expect(st.raised).toContain("story.overflow");
    while (!awaitingChoice(st)) st = advance(st);
    st = choose(st, 0);
    expect(st.nodeId).toBe("safe");
    const again = startDialogue(RUINS_DIALOGUES["ruins-yara"], new Set(["ruins.yara"]));
    expect(again.nodeId).toBe("again");
    const text = JSON.stringify(RUINS_DIALOGUES["ruins-yara"]);
    expect(text).toMatch(/No borrowed mirrors/);
    expect(text).toMatch(/long long/);
    expect(text).toMatch(/O\(log e\)/);
  });
  it("the overflow claim in Yara's lines is true: (MOD-1)^2 fits in a long long but MOD^2 does not fit in an int", () => {
    const B = (v: number | string) => BigInt(v);
    const MOD = B(1_000_000_007), sq = (MOD - B(1)) * (MOD - B(1));
    expect(sq < (B(2) ** B(63)) - B(1)).toBe(true);
    expect(sq > B("1000000000000000000")).toBe(true); // "about 10^18", not "below"
    expect(2 ** 31 - 1).toBeLessThan(2_200_000_000); // "past about two billion"
  });
  it("has region music and the two new villager looks build", () => {
    expect(SONGS.ruins.id).toBe("ruins");
    expect(stepCount(SONGS.ruins)).toBe(64);
    expect(loopSeconds(SONGS.ruins)).toBeGreaterThan(8);
    for (const look of [ARCHIVIST, MASON]) expect(Object.keys(buildCharacter(look).anims).length).toBeGreaterThan(0);
  });
});
