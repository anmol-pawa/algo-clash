import { describe, expect, it } from "vitest";
import {
  BAY_PALETTE, BAY_SOLID, BAY_TILE, BAY_TILE_NAMES, bisectTicks, buildBayTileset, chartWindow, terraceHeights,
} from "@/game/sprites/bayTiles";

describe("Bisect Bay tileset", () => {
  const sheet = buildBayTileset();
  it("has a 16x16 opaque tile for every name, using only palette slots", () => {
    expect(sheet.w).toBe(BAY_TILE);
    expect(BAY_TILE_NAMES.length).toBe(16);
    expect(BAY_PALETTE.length).toBeLessThanOrEqual(32);
    for (const n of BAY_TILE_NAMES) {
      for (const f of sheet.anims[n]) {
        expect(f.grid.w).toBe(16);
        expect(f.grid.h).toBe(16);
        for (const v of f.grid.d) {
          expect(v).toBeGreaterThan(0);
          expect(v).toBeLessThan(BAY_PALETTE.length);
        }
      }
    }
  });
  it("animates the water, flats, reeds, buoy, beacon, gauge and chart with frames that differ", () => {
    for (const n of ["chart", "flats", "deep", "shallows", "gauge", "buoy", "reeds", "beacon"]) {
      const fr = sheet.anims[n];
      expect(fr.length).toBe(2);
      expect(Array.from(fr[0].grid.d)).not.toEqual(Array.from(fr[1].grid.d));
    }
  });
  it("ticks the tide gauge by bisection: tick level at p is 3 minus the trailing zeros of p", () => {
    const ticks = bisectTicks(0, 16, 3);
    expect(ticks.map((t) => t.pos)).toEqual([2, 4, 6, 8, 10, 12, 14]);
    for (const { pos, level } of ticks) {
      let tz = 0;
      while (((pos >> tz) & 1) === 0) tz++;
      expect(level).toBe(3 - tz);
    }
    // the drawn board has the gold level-0 tick at row 8, 5 px long, and no tick on odd rows
    const g = sheet.anims.gauge[0].grid;
    const gold = 25;
    expect([6, 7, 8, 9, 10].every((x) => g.get(x, 8) === gold)).toBe(true);
    expect(g.get(11, 8)).not.toBe(gold);
    for (let y = 1; y < 12; y += 2) expect(g.get(6, y)).not.toBe(1);
  });
  it("builds the terrace from sorted heights, and the chart window halves toward the target", () => {
    const hs = terraceHeights();
    expect(hs.length).toBe(4);
    for (let i = 1; i < hs.length; i++) expect(hs[i]).toBeGreaterThanOrEqual(hs[i - 1]);
    expect(new Set(hs).size).toBeGreaterThanOrEqual(3); // real steps, not a flat bar
    const w0 = chartWindow(0), w1 = chartWindow(1);
    expect(w0).toEqual({ lo: 0, hi: 8, mid: 4 });
    expect(w1.hi - w1.lo).toBe((w0.hi - w0.lo) / 2);
    expect(5).toBeGreaterThanOrEqual(w1.lo);
    expect(5).toBeLessThan(w1.hi);
  });
  it("is deterministic and keeps solids a subset of the names", () => {
    const again = buildBayTileset();
    for (const n of BAY_TILE_NAMES) expect(Array.from(again.anims[n][0].grid.d)).toEqual(Array.from(sheet.anims[n][0].grid.d));
    for (const s of BAY_SOLID) expect(BAY_TILE_NAMES).toContain(s);
    for (const w of ["sand", "sand2", "boardwalk", "chart", "flats", "stairs", "door"]) expect(BAY_SOLID.has(w as never)).toBe(false);
  });
});
