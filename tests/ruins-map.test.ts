import { describe, expect, it } from "vitest";
import { RECURSION_RUINS } from "@/lib/overworld/ruins";
import { isBlocked, parseMap, DELTA, DIRS } from "@/lib/overworld/map";
import { RUINS_SOLID, RUINS_TILE_NAMES } from "@/game/sprites/ruinsTiles";
import { LW, GYM_PLATFORMS, PLATFORMS, RUINS_ARCH_DEPTH, drawRuinsBackdrop, ruinsArch } from "@/game/battle/backdrop";

describe("Recursion Ruins map", () => {
  const map = parseMap(RECURSION_RUINS);
  const reach = () => {
    const seen = new Set([`${map.spawn.x},${map.spawn.y}`]);
    const q = [[map.spawn.x, map.spawn.y]];
    while (q.length) {
      const [x, y] = q.shift()!;
      for (const d of DIRS) {
        const nx = x + DELTA[d].dx, ny = y + DELTA[d].dy, k = `${nx},${ny}`;
        if (seen.has(k) || isBlocked(map, nx, ny)) continue;
        seen.add(k); q.push([nx, ny]);
      }
    }
    return seen;
  };
  it("is a rectangle that only uses ruins tiles", () => {
    expect(map.width).toBe(24);
    expect(map.height).toBe(14);
    for (const row of map.tiles) for (const t of row) expect(RUINS_TILE_NAMES as readonly string[]).toContain(t);
  });
  it("keeps its solid list in sync with the tileset", () => {
    expect([...RECURSION_RUINS.solid!].sort()).toEqual([...RUINS_SOLID].sort());
  });
  it("reaches the gate, the west lane, the stairs and every rune pad on foot from the spawn", () => {
    const seen = reach();
    expect(map.tiles[1][12]).toBe("door");
    expect(seen.has("12,2")).toBe(true); // in front of the gate
    expect(seen.has("0,10")).toBe(true); // west lane back toward the earlier regions
    expect(seen.has("22,12")).toBe(true); // stairs toward Bisect Bay
    map.tiles.forEach((row, y) => row.forEach((t, x) => { if (t === "runepad") expect(seen.has(`${x},${y}`)).toBe(true); }));
  });
  it("nests three courts around a single base-case rune pad, mirror-symmetric about the path", () => {
    expect(map.tiles[6][12]).toBe("runepad");
    // outer ring of pillars, middle ring of mosaic, inner frame of mosaic either side of the base case
    for (const x of [4, 20]) { expect(map.tiles[4][x]).toBe("pillar"); expect(map.tiles[9][x]).toBe("pillar"); }
    for (const x of [5, 19]) for (let y = 5; y <= 8; y++) expect(map.tiles[y][x]).toBe("mosaic");
    for (const x of [10, 14]) for (const y of [6, 7]) expect(map.tiles[y][x]).toBe("mosaic");
    for (let y = 4; y <= 9; y++) for (let d = 1; d <= 8; d++) expect(map.tiles[y][12 - d]).toBe(map.tiles[y][12 + d]);
  });
  it("only enters the courts along the path: the base case is reached through the call stack", () => {
    for (let y = 2; y <= 10; y++) expect(["path", "runepad"]).toContain(map.tiles[y][12]);
  });
});

describe("ruins battle backdrop", () => {
  const recorder = () => {
    const calls: Array<[number, number, number, number]> = [];
    const ctx = { fillStyle: "", fillRect: (x: number, y: number, w: number, h: number) => calls.push([x, y, w, h]) } as unknown as CanvasRenderingContext2D;
    return { calls, ctx };
  };
  it("draws a non-trivial scene for battles and the gym and keeps both platforms on screen", () => {
    const { calls, ctx } = recorder();
    for (const gym of [false, true]) {
      calls.length = 0;
      drawRuinsBackdrop(ctx, 1234, gym);
      expect(calls.length).toBeGreaterThan(300);
      const plats = gym ? GYM_PLATFORMS : PLATFORMS;
      for (const p of [plats.foe, plats.player]) {
        expect(p.cx - p.rx).toBeGreaterThanOrEqual(0);
        expect(p.cx + p.rx).toBeLessThanOrEqual(LW);
      }
    }
  });
  it("animates (two times draw differently)", () => {
    const a = recorder(), b = recorder();
    drawRuinsBackdrop(a.ctx, 0, true);
    drawRuinsBackdrop(b.ctx, 900, true);
    expect(JSON.stringify(a.calls)).not.toBe(JSON.stringify(b.calls));
  });
  it("draws the nested archway by recursion: depth + 1 arches, each inside the one before", () => {
    const { calls, ctx } = recorder();
    expect(ruinsArch(ctx, 76, 34, 70, 48, RUINS_ARCH_DEPTH, 1)).toBe(RUINS_ARCH_DEPTH + 1);
    // the first fillRect of each arch is its full frame; collect the frames by their size ordering
    const frames = calls.filter(([, , w, h]) => w >= 8 && h >= 8);
    expect(frames.length).toBeGreaterThanOrEqual(RUINS_ARCH_DEPTH + 1);
    for (let i = 1; i <= RUINS_ARCH_DEPTH; i++) {
      const [px, py, pw, ph] = frames[i - 1], [x, y, w, h] = frames[i];
      expect(x).toBeGreaterThan(px);
      expect(y).toBeGreaterThan(py);
      expect(x + w).toBeLessThan(px + pw);
      expect(y + h).toBe(py + ph); // every arch stands on the same threshold
      expect(w).toBeLessThan(pw);
    }
  });
});
