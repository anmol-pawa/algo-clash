import { describe, expect, it } from "vitest";
import { SORTING_STEPPES, STEPPES_MERGE, mergeTree } from "@/lib/overworld/steppes";
import { isBlocked, parseMap, DELTA, DIRS, type GameMap } from "@/lib/overworld/map";
import { STEPPES_SOLID, STEPPES_TILE_NAMES } from "@/game/sprites/steppesTiles";
import { GYM_PLATFORMS, LW, PLATFORMS } from "@/game/battle/backdrop";
import {
  STONE_BASE, STONE_COLOURS, STONE_INPUT, STONE_PITCH, STONE_STEP_MS, STONE_UNIT, STONE_X, drawSteppesBackdrop,
  heapSortStates, stoneState,
} from "@/game/battle/steppesBackdrop";

const reach = (map: GameMap, from: readonly [number, number], blocked: ReadonlySet<string> = new Set()) => {
  const seen = new Set([`${from[0]},${from[1]}`]);
  const q: Array<readonly [number, number]> = [from];
  while (q.length) {
    const [x, y] = q.shift()!;
    for (const d of DIRS) {
      const nx = x + DELTA[d].dx, ny = y + DELTA[d].dy, k = `${nx},${ny}`;
      if (seen.has(k) || blocked.has(k) || isBlocked(map, nx, ny)) continue;
      seen.add(k); q.push([nx, ny]);
    }
  }
  return seen;
};

describe("Sorting Steppes map", () => {
  const map = parseMap(SORTING_STEPPES);
  const { leaves, brookRow, rows, gateX } = STEPPES_MERGE;
  const joins = mergeTree(leaves);
  const spawn = [map.spawn.x, map.spawn.y] as const;

  it("is a 24x14 rectangle that only uses steppes tiles, with the tileset's solid list", () => {
    expect([map.width, map.height]).toEqual([24, 14]);
    for (const row of map.tiles) for (const t of row) expect(STEPPES_TILE_NAMES as readonly string[]).toContain(t);
    expect([...SORTING_STEPPES.solid!].sort()).toEqual([...STEPPES_SOLID].sort());
  });
  it("reaches the gate and both ends of the caravan trail on foot from the spawn", () => {
    const seen = reach(map, spawn);
    expect(map.tiles[0][gateX]).toBe("door");
    for (const k of [`${gateX},1`, "0,11", "23,11"]) expect(seen.has(k)).toBe(true);
  });
  it("crosses the brook only on the eight bridges", () => {
    map.tiles[brookRow].forEach((t, x) => expect(t).toBe((leaves as readonly number[]).includes(x) ? "bridge" : "brook"));
  });
  it("lays the canyon out as the merge tree, with a plate at every join and no other way through", () => {
    expect(joins.map((j) => j.pass)).toEqual([0, 0, 0, 0, 1, 1, 2]);
    expect(joins[joins.length - 1].out).toBe(gateX);
    const expected = new Set<string>();
    for (const { pass, left, right, out } of joins) {
      const y = rows[pass];
      for (let x = left; x <= right; x++) {
        expected.add(`${x},${y}`);
        expect(map.tiles[y][x]).toBe(x === out ? "plate" : "trail");
      }
      for (let yy = y - 1; yy > (rows[pass + 1] ?? 0); yy--) expected.add(`${out},${yy}`);
    }
    const north = [...reach(map, spawn)].filter((k) => { const y = Number(k.split(",")[1]); return y > 0 && y < brookRow; });
    expect(north.sort()).toEqual([...expected].sort());
  });
  it("takes every bridge over exactly log2(n) plates, one per pass", () => {
    for (const leaf of leaves) {
      const closed = new Set(leaves.filter((l) => l !== leaf).map((l) => `${l},${brookRow}`));
      let run: number = leaf;
      const mine = joins.filter((j) => (j.left === run || j.right === run ? ((run = j.out), true) : false));
      expect(mine).toHaveLength(Math.log2(leaves.length));
      for (const j of joins) {
        const open = reach(map, spawn, new Set([...closed, `${j.out},${rows[j.pass]}`])).has(`${gateX},1`);
        expect(open).toBe(!mine.includes(j)); // blocking a plate shuts the way exactly when it is on this run's path
      }
    }
  });
});

describe("Sorting Steppes backdrop", () => {
  type Call = [number, number, number, number, string];
  const record = (time: number, gym: boolean): Call[] => {
    const calls: Call[] = [];
    const ctx = { fillStyle: "", fillRect(x: number, y: number, w: number, h: number) { calls.push([x, y, w, h, this.fillStyle]); } };
    drawSteppesBackdrop(ctx as unknown as CanvasRenderingContext2D, time, gym);
    return calls;
  };
  it("draws a scene for battles and the gym on whole pixels, and animates", () => {
    for (const gym of [false, true]) {
      const calls = record(1234, gym);
      expect(calls.length).toBeGreaterThan(300);
      for (const [x, y, w, h] of calls) for (const v of [x, y, w, h]) expect(Number.isInteger(v)).toBe(true);
      expect(JSON.stringify(calls)).not.toBe(JSON.stringify(record(2100, gym)));
    }
  });
  it("keeps the stones clear of the foe's ledge and mostly clear of the player's sprite", () => {
    const right = STONE_X + STONE_INPUT.length * STONE_PITCH;
    expect(right).toBeLessThanOrEqual(PLATFORMS.foe.cx - PLATFORMS.foe.rx);
    expect(STONE_X).toBeGreaterThanOrEqual(PLATFORMS.player.cx + 24);
    expect(GYM_PLATFORMS.foe.cx + GYM_PLATFORMS.foe.rx).toBeLessThanOrEqual(LW);
  });
  it("heap sort keeps a max-heap in front of a sorted suffix, on every array over 1..3 up to length 7", () => {
    for (let n = 1; n <= 7; n++) {
      for (let code = 0; code < 3 ** n; code++) {
        const input = Array.from({ length: n }, (_, i) => 1 + (Math.floor(code / 3 ** i) % 3));
        const sorted = [...input].sort((a, b) => a - b);
        const states = heapSortStates(input);
        if (states.length !== n + 1) throw new Error(`steps for ${input}`);
        for (const { values, heap } of states.slice(1)) {
          const ok = values.every((v, i) => (i >= heap! ? v === sorted[i] : i === 0 || values[(i - 1) >> 1] >= v))
            && [...values].sort((a, b) => a - b).join() === sorted.join();
          if (!ok) throw new Error(`heap sort of ${input}: ${values} with heap ${heap}`);
        }
        if (states[states.length - 1].values.join() !== sorted.join()) throw new Error(`result for ${input}`);
      }
    }
  });
  it("draws each stone at its value's height, in the colour of its part of the array", () => {
    const n = STONE_INPUT.length;
    expect([...STONE_INPUT].sort((a, b) => a - b)).toEqual(Array.from({ length: n }, (_, i) => i + 1));
    for (let beat = 0; beat <= n + 3; beat++) {
      const time = beat * STONE_STEP_MS;
      const { values, heap } = stoneState(time);
      const calls = record(time, true);
      values.forEach((v, i) => {
        const h = v * STONE_UNIT;
        const col = heap === null ? STONE_COLOURS.waiting : i >= heap || heap === 1 ? STONE_COLOURS.sorted : i === 0 ? STONE_COLOURS.root : STONE_COLOURS.heap;
        expect(calls).toContainEqual([STONE_X + i * STONE_PITCH, STONE_BASE - h, STONE_PITCH - 1, h, col]);
      });
    }
    expect(stoneState((n + 3) * STONE_STEP_MS).heap).toBe(1); // rests on the sorted row
    expect(stoneState((n + 4) * STONE_STEP_MS).heap).toBeNull(); // then starts over
  });
});
