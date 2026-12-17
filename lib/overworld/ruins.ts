import type { MapDef } from "./map";

/**
 * Recursion Ruins (R7): a sunken sandstone temple built as a recursion. Its heart is three nested courts, each
 * a smaller copy of the one around it: a ring of pillars, then a ring of Sierpinski mosaic with two mirror
 * pools, then a small mosaic frame around a single rune pad, the base case at the centre (12,6). The
 * processional path is the call stack: it enters at the west lane (x=0, y=10), runs east, climbs north through
 * every court (the calls going down to the base case), and comes out on the far side to the Mirror Wraith's
 * sealed gate in the north wall (the return). Rune pads stir wild Structlings. Stairs in the south-east corner
 * lead down to Bisect Bay. Uses the ruins tileset (game/sprites/ruinsTiles.ts).
 *
 * The west lane (x=0, y=10) is the tunnel back to Chainlink Caves, the way in from Stackspire's side of the world
 * (the Ruins need Stackspire, GDD region graph). Archivist Odo (recursion as induction) waits by the entrance and
 * Mason Yara (the Overflow story beat, fast power done safely, the No borrowed mirrors rule) by the gate.
 *
 * Legend: f/F floor, p path, n rune pad, m mosaic, w wall, v void, P pillar, t toppled column, A arch,
 * b brazier, o mirror pool, h vines, s floating shards, a stairs, D gate.
 */
export const RECURSION_RUINS: MapDef = {
  id: "recursion-ruins",
  name: "Recursion Ruins",
  rows: [
    "vvvvvvvvvvvvvvvvvvvvvvvv",
    "whwwAwwwwwAwDwAwwwwwAwhw",
    "wfFbfFfsfFfpppfFfsfFbfFw",
    "wFsfFfFfFfFpnpFfFfFfFsFw",
    "wfFfPfPfPfPpppPfPfPfPFfw",
    "wFtfFmmmmmmmpmmmmmmmFsfw",
    "wfFfbmfooFmFnFmFoofmbfFw",
    "wFsfFmFooFmFpFmFooFmFtfw",
    "wfFfFmmmmmmmpmmmmmmmFFfw",
    "wFfFPfPfPfPpppPfPfPfPfFw",
    "pppnpppppppppppppnpppFfw",
    "wfFtFfFfsfFfFfFfsfFfFFaw",
    "wFfFfFfnFfFfFfFfFfnfFaaw",
    "wwwwwwwwwwwwwwwwwwwwwwww",
  ],
  legend: {
    f: "floor", F: "floor2", p: "path", n: "runepad", m: "mosaic", w: "wall", v: "void", P: "pillar",
    t: "toppled", A: "arch", b: "brazier", o: "pool", h: "vines", s: "shards", a: "stairs", D: "door",
  },
  spawn: { x: 2, y: 10, facing: "right" },
  npcs: [
    { id: "archivist-odo", x: 2, y: 11, facing: "up", sprite: "archivist", dialogue: "ruins-odo" },
    { id: "mason-yara", x: 14, y: 2, facing: "left", sprite: "mason", dialogue: "ruins-yara" },
  ],
  warps: [
    { x: 0, y: 10, to: "chainlink-caves", tx: 22, ty: 10, facing: "left" },
    // The south-east stairs lead down to Bisect Bay; every stair tile is a way down. The arrival is one tile off
    // the bay stairs' column so a held "down" bumps the cliff instead of carrying the player straight back up.
    { x: 22, y: 11, to: "bisect-bay", tx: 3, ty: 12, facing: "right" },
    { x: 21, y: 12, to: "bisect-bay", tx: 3, ty: 12, facing: "right" },
    { x: 22, y: 12, to: "bisect-bay", tx: 3, ty: 12, facing: "right" },
  ],
  encounterRate: 0.25,
  encounterPool: "ruins-rune",
  doors: [{ x: 12, y: 1, href: "/gym/ruins/", label: "Entering the Mirror Wraith's sanctum…", tag: "GYM" }],
  solid: ["wall", "void", "pillar", "toppled", "arch", "brazier", "pool", "vines", "shards"],
};
