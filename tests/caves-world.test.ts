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
import { DELTA, DIRS, isBlocked, parseMap, tileAt } from "@/lib/overworld/map";
import { newWorld, tickWorld, STEP_MS } from "@/lib/overworld/mover";
import { CAVES_DIALOGUES } from "@/lib/dialogue/caves";
import { WORLD_DIALOGUES } from "@/lib/dialogue/world";
import { advance, awaitingChoice, choose, startDialogue, validateScript } from "@/lib/dialogue/script";
import { SONGS } from "@/lib/audio/songs";
import { loopSeconds, stepCount } from "@/lib/audio/tracker";
import { buildCharacter, DELVER, KEEPER } from "@/game/sprites/character";

const maps = {
  mainville: parseMap(MAINVILLE), "route-1": parseMap(ROUTE_1), "array-atoll": parseMap(ARRAY_ATOLL),
  "window-woods": parseMap(WINDOW_WOODS), "hashwood-harbor": parseMap(HASHWOOD_HARBOR), stackspire: parseMap(STACKSPIRE),
  "chainlink-caves": parseMap(CHAINLINK_CAVES), "recursion-ruins": parseMap(RECURSION_RUINS), "bisect-bay": parseMap(BISECT_BAY),
};
const caves = maps["chainlink-caves"];

describe("Chainlink Caves in the world", () => {
  it("every warp lands on a walkable tile of a known map", () => {
    for (const m of Object.values(maps))
      for (const w of m.warps) {
        const dest = maps[w.to as keyof typeof maps];
        expect(dest, `${m.id} -> ${w.to}`).toBeDefined();
        expect(dest.solid.has(tileAt(dest, w.tx, w.ty)!)).toBe(false);
        expect(m.solid.has(tileAt(m, w.x, w.y)!), `${m.id} warp tile`).toBe(false);
      }
  });
  it("the spire's east gate leads into the caves and the west lane leads back", () => {
    const s = newWorld(maps.stackspire);
    s.player = { x: 20, y: 11, facing: "right" };
    s.held = "right";
    expect(tickWorld(s, STEP_MS, () => 0.99, maps)).toContainEqual({ type: "map", id: "chainlink-caves" });
    expect(s.player).toMatchObject({ x: 1, y: 10 });
    s.player = { x: 1, y: 10, facing: "left" };
    s.held = "left";
    expect(tickWorld(s, STEP_MS, () => 0.99, maps)).toContainEqual({ type: "map", id: "stackspire" });
    expect(s.player).toMatchObject({ x: 20, y: 11 });
  });
  it("the east gate is reachable on foot from the spire's spawn", () => {
    const spire = maps.stackspire;
    const seen = new Set([`${spire.spawn.x},${spire.spawn.y}`]);
    const q = [[spire.spawn.x, spire.spawn.y]];
    while (q.length) {
      const [x, y] = q.shift()!;
      for (const d of DIRS) {
        const nx = x + DELTA[d].dx, ny = y + DELTA[d].dy, k = `${nx},${ny}`;
        if (seen.has(k) || isBlocked(spire, nx, ny)) continue;
        seen.add(k); q.push([nx, ny]);
      }
    }
    expect(seen.has("21,11")).toBe(true);
  });
  it("the node pads trigger the caves encounter pool", () => {
    const s = newWorld(caves);
    s.player = { x: 7, y: 10, facing: "right" }; // node pad at 8,10
    s.held = "right";
    expect(tickWorld(s, STEP_MS, () => 0, maps)).toContainEqual({ type: "encounter", pool: "chain-node" });
  });
  it("NPCs stand on walkable tiles off the link path, with valid scripts", () => {
    for (const s of Object.values(CAVES_DIALOGUES)) expect(validateScript(s)).toEqual([]);
    for (const n of CHAINLINK_CAVES.npcs ?? []) {
      expect(WORLD_DIALOGUES[n.dialogue]).toBeDefined();
      const t = tileAt(caves, n.x, n.y)!;
      expect(caves.solid.has(t)).toBe(false);
      expect(["linkpath", "nodepad", "bridge"]).not.toContain(t);
    }
  });
  it("Tamsin's story beat raises the Dangler flag and teaches Bound links", () => {
    let st = startDialogue(CAVES_DIALOGUES["caves-tamsin"]);
    expect(st.raised).toContain("story.dangler");
    while (!awaitingChoice(st)) st = advance(st);
    st = choose(st, 0);
    expect(st.nodeId).toBe("safe");
    const again = startDialogue(CAVES_DIALOGUES["caves-tamsin"], new Set(["caves.tamsin"]));
    expect(again.nodeId).toBe("again");
    const text = JSON.stringify(CAVES_DIALOGUES);
    expect(text).toMatch(/Bound links/);
    expect(text).toMatch(/O\(1\) extra space/);
    expect(text).toMatch(/dummy node/);
  });
  it("has region music and the two new villager looks build", () => {
    expect(SONGS.caves.id).toBe("caves");
    expect(stepCount(SONGS.caves)).toBe(64);
    expect(loopSeconds(SONGS.caves)).toBeGreaterThan(8);
    for (const look of [DELVER, KEEPER]) expect(Object.keys(buildCharacter(look).anims).length).toBeGreaterThan(0);
  });
});
