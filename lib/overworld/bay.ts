import type { MapDef } from "./map";

/**
 * The bisection that the Bisect Bay search pier is built from. The pier is a real-valued binary search over
 * the fence posts 0..16 for the tide line at 11.4: each walkway spans the closed window [lo, hi] of posts,
 * its probe is the midpoint post (a chart plaque), and the next walkway is the half that still holds the
 * target, so both halves share the probe post (as in bisection of a continuous interval). The search stops
 * when the window is one gap wide, in front of the Bisect Sage's tidehouse gate.
 */
export const BAY_PIER = { lo: 0, hi: 16, target: 11.4, x0: 3, rows: [9, 7, 5, 3, 1] } as const;

export interface PierWindow {
  lo: number;
  hi: number;
  /** The probed post, or null on the last window (one gap wide). */
  mid: number | null;
}

/** Halve [lo, hi] toward `target` until the window is one gap wide. Pure; drives the map test. */
export function pierWindows(lo: number, hi: number, target: number): PierWindow[] {
  const out: PierWindow[] = [];
  while (hi - lo > 1) {
    const mid = lo + Math.floor((hi - lo) / 2);
    out.push({ lo, hi, mid });
    if (target < mid) hi = mid;
    else lo = mid;
  }
  out.push({ lo, hi, mid: null });
  return out;
}

/**
 * Bisect Bay (R8): a sunlit tidal bay under a sea cliff. A boardwalk leaves the beach and runs north over the
 * water as a binary search (`BAY_PIER`): the first walkway is 17 posts wide, every walkway after it is the
 * half of the one below that holds the tide line, and the only way up is the connector at each walkway's
 * midpoint, marked by a chart plaque (the probe). Four probes later the window is one gap wide and the
 * Bisect Sage's tidehouse gate stands in the cliff above it (14,0). The halves not taken are dead-end piers.
 * The tide gauge stands in the shallows at the west end of the first walkway; a sorted sand terrace sits on
 * the beach. Stairs in the south cliff lead back up to Recursion Ruins, and the beach runs off the east edge
 * toward the Sorting Steppes. Uses the bay tileset (game/sprites/bayTiles.ts).
 *
 * The warp, encounters, NPCs and music are wired in D7e when the map is registered in `WorldCanvas`.
 *
 * Legend: s/S sand, b boardwalk, c chart plaque (a probe), f wet flats, w cliff, d deep water, o shallows,
 * g tide gauge, u buoy, r rocks, h reeds, t terrace, L beacon, a stairs, D gate.
 */
export const BISECT_BAY: MapDef = {
  id: "bisect-bay",
  name: "Bisect Bay",
  rows: [
    "wwwwwwwwwwwwwwDwwwwwLwww",
    "rrddddddddddddbbddddddrr",
    "rdddddddudddddbddddddddr",
    "ddddddrddddddbcbdudddddd",
    "dddddddddddddbdddddrdddd",
    "ddrddddddddbbcbbdddddddd",
    "oooooooooooooooboooouooo",
    "ooooouooooobbbbcbbbboooo",
    "oooooooooooboooooooooooo",
    "ogobbbbbbbbcbbbbbbbboooo",
    "ooooooooooobooooooooohho",
    "hfffffffSfsbsffffftttfff",
    "SsssSssSsssbssSsssSsssSs",
    "wwawwwwwwwwwwwwwwwwwwwww",
  ],
  legend: {
    s: "sand", S: "sand2", b: "boardwalk", c: "chart", f: "flats", w: "cliff", d: "deep", o: "shallows",
    g: "gauge", u: "buoy", r: "rocks", h: "reeds", t: "terrace", L: "beacon", a: "stairs", D: "door",
  },
  spawn: { x: 2, y: 12, facing: "right" },
  doors: [{ x: 14, y: 0, href: "/gym/bay/", label: "Entering the Bisect Sage's tidehouse…", tag: "GYM" }],
  solid: ["cliff", "deep", "shallows", "gauge", "buoy", "rocks", "reeds", "terrace", "beacon"],
};
