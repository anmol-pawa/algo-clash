import type { MapDef } from "./map";

/**
 * The merge tree that the Sorting Steppes canyon is built from: a bottom-up merge sort of eight herds. Each
 * bridge over the brook is one sorted run of length 1; `rows` are the rows of the merge passes, first pass
 * first; `gateX` is where the single run left after the last pass comes out.
 */
export const STEPPES_MERGE = { leaves: [5, 7, 9, 11, 13, 15, 17, 19], brookRow: 8, rows: [7, 5, 2], gateX: 12 } as const;

export interface MergeJoin {
  /** Merge pass, counted from 0. After pass k every run holds 2^(k+1) herds. */
  pass: number;
  /** Columns of the two incoming runs, and the column (their midpoint) where the merged run leaves. */
  left: number;
  right: number;
  out: number;
}

/** Pair neighbouring runs until one is left. `leaves.length` must be a power of two. Pure; drives the map test. */
export function mergeTree(leaves: readonly number[]): MergeJoin[] {
  const joins: MergeJoin[] = [];
  let runs = [...leaves];
  for (let pass = 0; runs.length > 1; pass++) {
    const next: number[] = [];
    for (let i = 0; i + 1 < runs.length; i += 2) {
      const out = (runs[i] + runs[i + 1]) / 2;
      joins.push({ pass, left: runs[i], right: runs[i + 1], out });
      next.push(out);
    }
    runs = next;
  }
  return joins;
}

/**
 * Sorting Steppes (R9): dry golden grassland under red mesas. A caravan trail crosses the south from Bisect
 * Bay's east beach (0,11) to the frontier in the east (23,11). North of it a brook is crossed by eight
 * bridges, and the canyon behind them is a merge tree (`STEPPES_MERGE`): trails join in pairs, each join is a
 * brass merge plate, and after three passes one trail reaches the Cogsorter Automaton's gate (12,0). Whichever
 * bridge the player takes, the walk crosses exactly log2(8) = 3 plates, which is why merge sort touches every
 * element O(log n) times. Uses the steppes tileset (game/sprites/steppesTiles.ts).
 *
 * Tall grass south of the brook stirs wild Structlings; the grass pockets in the mesas are scenery and cannot be
 * reached. The gate leads to the gym (`/gym/steppes/`). The west end of the trail (0,11) returns to Bisect Bay's
 * east beach; the east end (23,11) waits for Treetop Grove (R10). Drover Bex (the canyon as a merge sort, the
 * comparison bound, stability) stands north of the trail near the bay end, and Wagoner Maude (the Iterator
 * Invalidator story beat, the Stopped comparator rule) by her wagon below the middle bridges.
 *
 * Legend: g/G grass, p trail, m merge plate, h tall grass, w mesa, o brook, b bridge, c cairns, f pennants,
 * y tent, W windmill, v wagon, F campfire, D gate.
 */
export const SORTING_STEPPES: MapDef = {
  id: "sorting-steppes",
  name: "Sorting Steppes",
  rows: [
    "wwwwwwwwwwwwDwwwwwwwwwww",
    "wgGhgwcWwwwfpfwwWfwhgGgw",
    "whgygwwwppppmppppwgyghhw",
    "whhgFwwwpycfvfcypwwggFhw",
    "wghggwwwpwFgWgFwpwwghggw",
    "wggwwwppmppwcwppmppwwghw",
    "wGgwwwpwFwpwwwpwFwpwwgGw",
    "whgwwpmpwpmpwpmpwpmpwhgw",
    "oooooboboboboboboboboooo",
    "whhgppppppppppppppppghhw",
    "wghhgghhGgggvggGhhgghhgw",
    "pppppppppppppppppppppppp",
    "wyGgFgygchhgghhfgyGgWgvw",
    "wwwwwwwwwwwwwwwwwwwwwwww",
  ],
  legend: {
    g: "grass", G: "grass2", p: "trail", m: "plate", h: "tallgrass", w: "mesa", o: "brook", b: "bridge",
    c: "cairns", f: "pennants", y: "tent", W: "windmill", v: "wagon", F: "campfire", D: "door",
  },
  spawn: { x: 1, y: 11, facing: "right" },
  npcs: [
    { id: "drover-bex", x: 4, y: 10, facing: "down", sprite: "drover", dialogue: "steppes-bex" },
    { id: "wagoner-maude", x: 11, y: 10, facing: "down", sprite: "wagoner", dialogue: "steppes-maude" },
  ],
  warps: [{ x: 0, y: 11, to: "bisect-bay", tx: 22, ty: 12, facing: "left" }],
  encounterRate: 0.25,
  encounterPool: "steppes-grass",
  doors: [{ x: 12, y: 0, href: "/gym/steppes/", label: "Entering the Cogsorter Works…", tag: "GYM" }],
  solid: ["mesa", "brook", "cairns", "pennants", "tent", "windmill", "wagon", "campfire"],
};
