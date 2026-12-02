import { Frame, Grid, SpriteSheet, silhouette } from "./grid";

// Mirror Wraith (96x96 gym boss of Recursion Ruins, front view facing the player on the left). A hooded
// spectre that holds a bronze hand mirror. The mirror shows a smaller, flipped copy of the wraith, which
// holds its own mirror, whose glass holds a single glint: a recursive drawing with a base case. The sprite
// is rendered exactly that way: `sample` calls itself for pixels inside the glass with a smaller scale.
// Attack: it raises the mirror and the glass flashes. Faint: the reflections go out innermost first (the
// call stack unwinding), the glass cracks, and the robe dissolves from the hem up.
const LINE = 1, V0 = 2, V1 = 3, V2 = 4, V3 = 5; // spectral violet ramp (dark -> light)
const F0 = 6, F1 = 7, F2 = 8; // bronze frame
const M0 = 9, M1 = 10, M2 = 11; // mirror glass
const WHITE = 12, EYE = 13, STONE = 14, CRACK = 15;

export const WRAITH_PALETTE = [
  "", "#140b22", "#2b1d4f", "#4a3488", "#7a5cc4", "#b8a2f0",
  "#5c3d1c", "#b07c34", "#f0cc72",
  "#1f4a66", "#4f9cc4", "#b8eeff",
  "#ffffff", "#6ff7e8", "#8c8676", "#ff6b8a",
];

const SIZE = 96;
const GROUND = 92;
const ROBE = [V0, V1, V2, V3];
// the reflection is drawn in deep glass tones so it reads against the bright glass behind it
const REFLECT: Record<number, number> = { [V0]: LINE, [V1]: M0, [V2]: M0, [V3]: V2, [F0]: M0, [F1]: F1, [F2]: F2, [STONE]: M1, [M0]: M0, [M1]: M2, [M2]: WHITE };

// Part ids, back to front. Outlines are drawn where a part meets a part further back (or empty space).
const P_ROBE = 1, P_SLEEVE = 2, P_HOOD = 3, P_FACE = 4, P_FRAME = 5, P_GLASS = 6, P_HAND = 7, P_SHARD = 8;

export interface WraithPose {
  bob?: number; // vertical float offset in px
  flutter?: number; // 0..1 phase of the tattered hem
  eyes?: "open" | "closed" | "x" | "wide";
  lean?: number; // upper body shift toward the player (negative = left)
  raise?: number; // mirror lift in px (attack)
  flash?: boolean; // glass blazes white
  depth?: number; // reflection levels still lit: 2 = reflection + glint, 1 = reflection only, 0 = dark glass
  crack?: boolean;
  dissolve?: number; // faint: rows of robe eaten from the hem up
  shards?: number; // orbit phase 0..1 of the floating stone shards
  white?: boolean;
}

interface Hit { c: number; part: number; depth: number }

const tri = (v: number): number => Math.abs(((v % 2) + 2) % 2 - 1);
const inEll = (x: number, y: number, cx: number, cy: number, rx: number, ry: number): boolean =>
  ((x - cx) * (x - cx)) / (rx * rx) + ((y - cy) * (y - cy)) / (ry * ry) <= 1;
const ramp = (t: number, x: number, y: number): number => {
  const bayer = [0, 0.5, 0.75, 0.25][((Math.floor(y) & 1) << 1) | (Math.floor(x) & 1)];
  const v = t + (bayer - 0.5) * 0.12;
  return ROBE[Math.max(0, Math.min(3, Math.floor(v * 4)))];
};

/** Distance from point to segment, and the segment parameter. */
function seg(x: number, y: number, ax: number, ay: number, bx: number, by: number): [number, number] {
  const dx = bx - ax, dy = by - ay;
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
  return [Math.hypot(x - ax - t * dx, y - ay - t * dy), t];
}

// Figure in local units: x = 0 is the body's centre line, y = 0 the hood tip, height about 86.
const GLASS = { cx: 0, cy: 55, rx: 10.5, ry: 13.5 };
const CHILD_SCALE = 0.42; // the reflection shows the wraith from the hood to its own mirror
const CHILD_TOP = GLASS.cy - GLASS.ry - 2;

function sample(x: number, y: number, p: WraithPose, depth: number): Hit | null {
  const lean = depth === 0 ? (p.lean ?? 0) : 0;
  const raise = depth === 0 ? (p.raise ?? 0) : 0;
  const flutter = depth === 0 ? (p.flutter ?? 0) : 0.3;
  const dissolve = depth === 0 ? (p.dissolve ?? 0) : 0;
  const ux = x - lean * Math.max(0, Math.min(1, (60 - y) / 40)); // upper body leans, hem stays
  const hit = (c: number, part: number): Hit => ({ c, part, depth });

  // hands gripping the frame (front-most)
  const my = GLASS.cy - raise;
  for (const side of [-1, 1]) {
    const hx = side * 13.5, hy = my + 1;
    if (inEll(ux, y, hx, hy, 3.6, 4.2)) {
      // pale knuckles with three dark claw gaps curling over the frame
      const gap = y > hy - 0.5 && Math.abs(ux - hx) < 2.8 && Math.floor(y - hy + 10) % 2 === 1;
      return hit(gap ? V1 : y < hy - 1.5 ? WHITE : ux * side > 13.5 ? V2 : V3, P_HAND);
    }
  }
  // mirror: frame ring, finial and handle
  const ox = ux - GLASS.cx, oy = y - my;
  const inGlass = inEll(ox, oy, 0, 0, GLASS.rx, GLASS.ry);
  if (inGlass) {
    if (p.flash && depth === 0) return hit((Math.floor(x) + Math.floor(y)) % 5 === 0 ? M2 : WHITE, P_GLASS);
    if (p.crack && depth === 0) {
      const [d1] = seg(ox, oy, -6, -9, 2, 1), [d2] = seg(ox, oy, 2, 1, -3, 11), [d3] = seg(ox, oy, 2, 1, 8, -2);
      if (Math.min(d1, d2, d3) < 0.7) return hit(CRACK, P_GLASS);
    }
    const lit = depth === 0 ? (p.depth ?? 2) : 2 - depth;
    if (lit >= 1 && depth < 1) {
      // recursive case: a smaller, flipped wraith inside the glass
      const child = sample(-(ux - GLASS.cx) / CHILD_SCALE, (y - (CHILD_TOP - raise)) / CHILD_SCALE, p, depth + 1);
      if (child) {
        if (child.c === WHITE && child.part === P_GLASS && lit < 2) return hit(M0, P_GLASS); // glint out
        return { c: REFLECT[child.c] ?? child.c, part: child.part, depth: child.depth };
      }
    } else if (depth >= 1 && lit >= 1) {
      // base case: the innermost mirror holds one glint
      if (inEll(ox, oy, 0, -1, 5.5, 7)) return hit(WHITE, P_GLASS);
    }
    const g = 0.5 - ox / GLASS.rx * 0.3 - oy / GLASS.ry * 0.35;
    const stripe = Math.abs(ox + oy * 0.6 + 3) < 1.4 || Math.abs(ox + oy * 0.6 + 7) < 0.7;
    return hit(stripe ? M2 : depth > 0 ? M1 : g > 0.3 ? M1 : M0, P_GLASS);
  }
  if (inEll(ox, oy, 0, 0, GLASS.rx + 3, GLASS.ry + 3)) {
    const a = Math.atan2(oy, ox);
    const t = 0.5 - Math.cos(a + 0.8) * 0.5;
    const stud = Math.abs(Math.sin(a * 4)) > 0.97;
    return hit(stud ? F2 : t > 0.66 ? F2 : t > 0.3 ? F1 : F0, P_FRAME);
  }
  if (Math.abs(ox) + Math.abs(oy + GLASS.ry + 4.5) < 3.5) return hit(Math.abs(ox) < 1 ? F2 : F1, P_FRAME); // finial
  if (Math.abs(ox) < 2 && oy > GLASS.ry + 2 && oy < GLASS.ry + 8) return hit(ox < 0 ? F1 : F0, P_FRAME); // handle
  if (inEll(ox, oy, 0, GLASS.ry + 9, 3, 2)) return hit(F1, P_FRAME);

  // hood with a peak swept back (away from the player), face opening and eyes
  const inHood = inEll(ux, y, 0, 20, 14, 13.5) || (y >= 0 && y < 14 && ux > -9 + y * 0.2 && ux < 3 + y * 0.9 && ux > (y < 6 ? 8 - y * 1.6 : -9));
  const inFace = inEll(ux, y, -3, 22, 8, 9);
  if (inFace) {
    const eyes = depth === 0 ? (p.eyes ?? "open") : "open";
    for (const ex of [-8, 0]) {
      const dx = ux - ex, dy = y - 21;
      if (eyes === "closed" && dx >= 0 && dx < 4 && dy >= 0.5 && dy < 1.5) return hit(EYE, P_FACE);
      if (eyes === "x" && dx >= 0 && dx < 4 && dy >= -1 && dy < 3 && Math.abs(Math.abs(dx - 1.5) - Math.abs(dy - 1)) < 0.6) return hit(CRACK, P_FACE);
      const h = eyes === "wide" ? 4 : 2.5;
      if ((eyes === "open" || eyes === "wide") && dx >= 0 && dx < 4 && dy >= 0 && dy < h) return hit(dx < 1.2 && dy < 1.2 ? WHITE : EYE, P_FACE);
    }
    return hit(inEll(ux, y, -3, 22, 6, 7) ? LINE : V0, P_FACE);
  }
  if (inHood) return hit(ramp(0.75 - ux / 30 - (y - 6) / 34, ux, y), P_HOOD);

  // bell sleeves from shoulder to hand
  for (const side of [-1, 1]) {
    const [d, t] = seg(ux, y, side * 11, 34, side * 14.5, my - 1);
    if (d < 3.5 + t * 2.5) {
      const fold = Math.abs(d - (2 + t * 1.5)) < 0.5 && t > 0.3;
      return hit(fold ? V0 : ramp(0.62 - side * 0.3 - t * 0.2, ux, y), P_SLEEVE);
    }
  }

  // robe: widens from the mantle to a tattered hem
  if (y >= 28 && y < 92) {
    const hw = 12 + (y - 28) * 0.34;
    if (Math.abs(x) <= hw) {
      const hem = 74 + 10 * tri((x + flutter * 6) / 5) + 2 * Math.sin(x * 0.4 + flutter * 6.28);
      if (y <= hem && y <= 92 - dissolve) {
        if (dissolve > 0 && y > 88 - dissolve && (Math.floor(x * 3.7 + y * 2.3) % 3) === 0) return null;
        const fold = Math.abs(((x + 60) % 9) - 4.5) < 0.5 && y > 40;
        const mantle = inEll(ux, y, 0, 31, 16, 5.5);
        const t = mantle ? 0.85 - ux / 40 : 0.6 - x / hw * 0.32 - (y - 28) / 60 * 0.45 + (fold ? -0.25 : 0);
        return hit(ramp(t, x, y), P_ROBE);
      }
    }
  }
  return null;
}

function shard(g: Grid, parts: Uint8Array, cx: number, cy: number, big: boolean): void {
  const r = big ? 4 : 3;
  for (let y = -r - 1; y <= r + 1; y++) for (let x = -r; x <= r; x++) {
    const inside = Math.abs(x) * 1.3 + Math.abs(y) <= r;
    if (!inside) continue;
    const px = cx + x, py = cy + y;
    if (px < 0 || py < 0 || px >= SIZE || py >= SIZE || parts[py * SIZE + px]) continue;
    const edge = Math.abs(x) * 1.3 + Math.abs(y) > r - 1.2;
    g.set(px, py, edge ? LINE : x === 0 && Math.abs(y) <= 1 ? F2 : x + y < 0 ? STONE : V1);
    parts[py * SIZE + px] = P_SHARD;
  }
}

export function drawWraith(p: WraithPose): Grid {
  const g = new Grid(SIZE, SIZE);
  const parts = new Uint8Array(SIZE * SIZE);
  const depths = new Uint8Array(SIZE * SIZE);
  const bob = p.bob ?? 0;
  const ox = 52, oy = 3 + bob;

  // ground shadow shrinks as the wraith rises
  const sr = 20 - Math.round(bob * -0.6);
  for (let y = -2; y <= 2; y++) for (let x = -sr; x <= sr; x++)
    if ((x * x) / (sr * sr) + (y * y) / 4 <= 1) g.set(ox + x, GROUND + y, Math.abs(x) < sr - 6 ? V1 : V0);

  for (let py = 0; py < SIZE; py++) for (let px = 0; px < SIZE; px++) {
    const h = sample(px + 0.5 - ox, py + 0.5 - oy, p, 0);
    if (!h) continue;
    g.set(px, py, h.c);
    parts[py * SIZE + px] = h.part;
    depths[py * SIZE + px] = h.depth;
  }
  // outlines: where a part meets one further back or empty space (reflections get a glass-dark line)
  const lines: Array<[number, number]> = [];
  for (let py = 0; py < SIZE; py++) for (let px = 0; px < SIZE; px++) {
    const i = py * SIZE + px, part = parts[i];
    if (!part || part === P_FACE || part === P_GLASS) continue;
    const d = depths[i];
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const qx = px + dx, qy = py + dy;
      const j = qy * SIZE + qx;
      const out = qx < 0 || qy < 0 || qx >= SIZE || qy >= SIZE;
      const q = out ? 0 : parts[j];
      const behind = !q || (depths[j] === d && q < part && !(part === P_HOOD && q === P_ROBE && py > 30)) || depths[j] < d;
      if (behind) { lines.push([i, d]); break; }
    }
  }
  for (const [i] of lines) g.d[i] = LINE;
  // outer outline around the whole body (the hem tatters and hood tip)
  for (let py = 0; py < SIZE; py++) for (let px = 0; px < SIZE; px++) {
    const i = py * SIZE + px;
    if (parts[i] || py >= GROUND - 2) continue;
    if (parts[i - 1] || parts[i + 1] || (py > 0 && parts[i - SIZE]) || (py < SIZE - 1 && parts[i + SIZE])) g.d[i] = LINE;
  }

  // floating stone shards from the ruins, orbiting behind the wraith
  const a = (p.shards ?? 0) * Math.PI * 2;
  shard(g, parts, Math.round(ox + 30 + Math.cos(a) * 3), Math.round(oy + 30 + Math.sin(a) * 4), true);
  shard(g, parts, Math.round(ox + 34 + Math.cos(a + 2) * 2), Math.round(oy + 58 + Math.sin(a + 2) * 3), false);
  shard(g, parts, Math.round(ox - 30 + Math.cos(a + 4) * 2), Math.round(oy + 14 + Math.sin(a + 4) * 3), false);

  return p.white ? silhouette(g, WHITE) : g;
}

const frame = (grid: Grid, ox = 0, oy = 0, alpha = 1): Frame => ({ grid, ox, oy, alpha });

export function buildWraith(): SpriteSheet {
  const P = (p: WraithPose) => drawWraith(p);
  const idle = [
    frame(P({ bob: 0, flutter: 0, shards: 0 })),
    frame(P({ bob: -1, flutter: 0.25, shards: 0.25 })),
    frame(P({ bob: -2, flutter: 0.5, shards: 0.5 })),
    frame(P({ bob: -1, flutter: 0.75, shards: 0.75, eyes: "closed" })),
  ];
  const attack = [
    frame(P({ bob: -2, flutter: 0.2, raise: 5, eyes: "wide", shards: 0.1 })), // lift the mirror
    frame(P({ bob: -3, flutter: 0.4, raise: 9, lean: -3, eyes: "wide", shards: 0.2 }), -2, 0),
    frame(P({ bob: -3, flutter: 0.6, raise: 9, lean: -6, eyes: "wide", flash: true, shards: 0.3 }), -6, 0), // glare
    frame(P({ bob: -1, flutter: 0.8, raise: 3, lean: -2, shards: 0.4 }), -2, 0),
  ];
  const hurt = [
    frame(P({ white: true, bob: 0 }), 3, 0),
    frame(P({ eyes: "closed", lean: 3, bob: 1, flutter: 0.4, crack: true }), 3, 1),
  ];
  const faint = [
    frame(P({ eyes: "x", depth: 1, bob: 0 })), // the innermost glint goes out first
    frame(P({ eyes: "x", depth: 0, bob: 1, dissolve: 4 }), 0, 0, 0.9), // then the reflection
    frame(P({ eyes: "x", depth: 0, crack: true, bob: 3, dissolve: 12 }), 0, 0, 0.7),
    frame(P({ eyes: "x", depth: 0, crack: true, bob: 6, dissolve: 26 }), 0, 0, 0.4),
    frame(P({ eyes: "x", depth: 0, crack: true, bob: 9, dissolve: 44 }), 0, 0, 0.12),
  ];
  return {
    w: SIZE, h: SIZE, palette: WRAITH_PALETTE,
    anims: { idle, attack, hurt, faint },
    frameMs: { idle: 360, attack: 120, hurt: 120, faint: 220 },
  };
}
