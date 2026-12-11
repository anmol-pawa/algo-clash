import { describe, expect, it } from "vitest";
import { BAY_PIER, BISECT_BAY, pierWindows } from "@/lib/overworld/bay";
import { isBlocked, parseMap, DELTA, DIRS, type GameMap } from "@/lib/overworld/map";
import { BAY_SOLID, BAY_TILE_NAMES } from "@/game/sprites/bayTiles";
import { BAY_GAUGE_CELLS, BAY_GAUGE_TARGET, GYM_PLATFORMS, LW, PLATFORMS, bayGaugeWindow, drawBayBackdrop } from "@/game/battle/backdrop";

const reach = (map: GameMap, blocked: ReadonlySet<string> = new Set()) => {
  const seen = new Set([`${map.spawn.x},${map.spawn.y}`]);
  const q = [[map.spawn.x, map.spawn.y]];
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

describe("Bisect Bay map", () => {
  const map = parseMap(BISECT_BAY);
  const door = BISECT_BAY.doors![0];
  it("is a rectangle that only uses bay tiles", () => {
    expect(map.width).toBe(24);
    expect(map.height).toBe(14);
    for (const row of map.tiles) for (const t of row) expect(BAY_TILE_NAMES as readonly string[]).toContain(t);
  });
  it("keeps its solid list in sync with the tileset", () => {
    expect([...BISECT_BAY.solid!].sort()).toEqual([...BAY_SOLID].sort());
  });
  it("reaches the gate, the stairs back to the ruins and the east beach on foot from the spawn", () => {
    const seen = reach(map);
    expect(map.tiles[door.y][door.x]).toBe("door");
    expect(seen.has(`${door.x},${door.y + 1}`)).toBe(true);
    expect(map.tiles[13][2]).toBe("stairs");
    expect(seen.has("2,13")).toBe(true);
    expect(seen.has("23,11")).toBe(true); // the beach runs off the east edge toward the Sorting Steppes
  });
  it("builds the pier as a bisection: each walkway is the half of the last that holds the target", () => {
    const wins = pierWindows(BAY_PIER.lo, BAY_PIER.hi, BAY_PIER.target);
    expect(wins.map((w) => w.hi - w.lo)).toEqual([16, 8, 4, 2, 1]);
    expect(wins).toHaveLength(BAY_PIER.rows.length);
    wins.forEach((w, k) => {
      expect(w.lo).toBeLessThanOrEqual(BAY_PIER.target);
      expect(w.hi).toBeGreaterThanOrEqual(BAY_PIER.target);
      const y = BAY_PIER.rows[k];
      const row = map.tiles[y];
      // the walkway spans exactly the posts [lo, hi]; water on both sides
      for (let p = w.lo; p <= w.hi; p++) expect(["boardwalk", "chart"]).toContain(row[BAY_PIER.x0 + p]);
      expect(BAY_SOLID.has(row[BAY_PIER.x0 + w.lo - 1] as never)).toBe(true);
      expect(BAY_SOLID.has(row[BAY_PIER.x0 + w.hi + 1] as never)).toBe(true);
      if (w.mid === null) return;
      // the probe is a chart plaque, and the only way up is the connector at the probe
      expect(row[BAY_PIER.x0 + w.mid]).toBe("chart");
      expect(map.tiles[y - 1][BAY_PIER.x0 + w.mid]).toBe("boardwalk");
      map.tiles[y - 1].forEach((t, x) => { if (x !== BAY_PIER.x0 + w.mid!) expect(BAY_SOLID.has(t as never)).toBe(true); });
      const next = wins[k + 1];
      expect(next.lo === w.mid || next.hi === w.mid).toBe(true);
    });
    expect(door.x).toBe(BAY_PIER.x0 + wins[wins.length - 1].lo);
    expect(door.y + 1).toBe(BAY_PIER.rows[BAY_PIER.rows.length - 1]);
  });
  it("cannot reach the gate without stepping on every probe", () => {
    const probes = pierWindows(BAY_PIER.lo, BAY_PIER.hi, BAY_PIER.target).filter((w) => w.mid !== null);
    expect(probes).toHaveLength(4);
    probes.forEach((w, k) => {
      const seen = reach(map, new Set([`${BAY_PIER.x0 + w.mid!},${BAY_PIER.rows[k]}`]));
      expect(seen.has(`${door.x},${door.y + 1}`)).toBe(false);
    });
  });
});

describe("bay battle backdrop", () => {
  const recorder = () => {
    const calls: Array<[number, number, number, number, string]> = [];
    const ctx: { fillStyle: string; fillRect: (x: number, y: number, w: number, h: number) => void } = {
      fillStyle: "",
      fillRect: (x, y, w, h) => { calls.push([x, y, w, h, ctx.fillStyle]); },
    };
    return { calls, ctx: ctx as unknown as CanvasRenderingContext2D };
  };
  it("draws a non-trivial scene for battles and the gym and keeps both platforms on screen", () => {
    const { calls, ctx } = recorder();
    for (const gym of [false, true]) {
      calls.length = 0;
      drawBayBackdrop(ctx, 1234, gym);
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
    drawBayBackdrop(a.ctx, 0, true);
    drawBayBackdrop(b.ctx, 900, true);
    expect(JSON.stringify(a.calls)).not.toBe(JSON.stringify(b.calls));
  });
  it("runs a real binary search on the tide gauge: the window halves toward the target and keeps it", () => {
    let prev = bayGaugeWindow(0);
    expect(prev).toEqual({ lo: 0, hi: BAY_GAUGE_CELLS, mid: 8 });
    for (let s = 1; s <= 4; s++) {
      const w = bayGaugeWindow(s);
      expect(w.hi - w.lo).toBe((prev.hi - prev.lo) / 2);
      expect(w.lo === prev.lo || w.lo === prev.mid).toBe(true);
      expect(BAY_GAUGE_TARGET).toBeGreaterThanOrEqual(w.lo);
      expect(BAY_GAUGE_TARGET).toBeLessThan(w.hi);
      expect(w.mid).toBe(w.lo + Math.floor((w.hi - w.lo) / 2));
      prev = w;
    }
    expect(bayGaugeWindow(4)).toEqual({ lo: BAY_GAUGE_TARGET, hi: BAY_GAUGE_TARGET + 1, mid: BAY_GAUGE_TARGET });
    expect(bayGaugeWindow(9)).toEqual(bayGaugeWindow(4));
  });
  it("lights the probed gauge cell white", () => {
    const { calls, ctx } = recorder();
    drawBayBackdrop(ctx, 0, false); // step 0: probe cell 8
    expect(calls.some(([x, , w, , col]) => col === "#ffffff" && x === 109 && w === 6)).toBe(true);
  });
});
