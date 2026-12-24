"use client";

import { useMemo } from "react";
import { SpriteCanvas } from "@/components/SpriteCanvas";
import { buildArrayling } from "@/game/sprites/arrayling";
import { buildVectorling } from "@/game/sprites/vectorling";
import { EvolutionScene } from "@/components/EvolutionScene";
import { TileScene } from "@/components/TileScene";
import { ARRAY_ATOLL } from "@/lib/overworld/atoll";
import { GymScene } from "@/components/GymScene";
import { buildWarden } from "@/game/sprites/warden";
import { buildTidecaller } from "@/game/sprites/tidecaller";
import { buildPaneWarden } from "@/game/sprites/paneWarden";
import { buildHydra } from "@/game/sprites/hydra";
import { buildSentinel } from "@/game/sprites/sentinel";
import { buildMatriarch } from "@/game/sprites/matriarch";
import { buildWraith } from "@/game/sprites/wraith";
import { buildSage } from "@/game/sprites/sage";
import { buildCogsorter } from "@/game/sprites/cogsorter";
import { TILE_NAMES, buildTileset } from "@/game/sprites/tiles";
import { ATOLL_TILE_NAMES, buildAtollTileset } from "@/game/sprites/atollTiles";
import { WINDOW_WOODS } from "@/lib/overworld/woods";
import { WOODS_TILE_NAMES, buildWoodsTileset } from "@/game/sprites/woodsTiles";
import { STACKSPIRE } from "@/lib/overworld/spire";
import { CHAINLINK_CAVES } from "@/lib/overworld/chain";
import { RECURSION_RUINS } from "@/lib/overworld/ruins";
import { BISECT_BAY } from "@/lib/overworld/bay";
import { SORTING_STEPPES } from "@/lib/overworld/steppes";
import { HASHWOOD_HARBOR } from "@/lib/overworld/harbor";
import { HARBOR_TILE_NAMES, buildHarborTileset } from "@/game/sprites/harborTiles";
import { SPIRE_TILE_NAMES, buildSpireTileset } from "@/game/sprites/spireTiles";
import { CHAIN_TILE_NAMES, buildChainTileset } from "@/game/sprites/chainTiles";
import { RUINS_TILE_NAMES, buildRuinsTileset } from "@/game/sprites/ruinsTiles";
import { BAY_TILE_NAMES, buildBayTileset } from "@/game/sprites/bayTiles";
import { STEPPES_TILE_NAMES, buildSteppesTileset } from "@/game/sprites/steppesTiles";
import { IOTA, TRAINER, buildCharacter, buildPortrait } from "@/game/sprites/character";

const HARBOR_LEGEND: Record<string, string> = {
  s: "sand", S: "sand2", c: "cobble", p: "planks", d: "dockEdge", w: "water", h: "shore", x: "crate", b: "barrel",
  o: "bollard", l: "lamp", B: "boat", W: "warehouse", L: "lockers", n: "netRack", D: "door",
};
const HARBOR_SAMPLE = [
  "WWWWWLLWWWWDWWWWWWWW",
  "ssSsscccccccccsSsxbs",
  "sSsnsccsSsscccsxxsSs",
  "ssSsscccccccccsSbsss",
  "hhhhhhhhhhhhhhhhhhhh",
  "wwwwwwwwwwwwwwwwwwww",
  "dpppppppppppdwwwwwww",
  "wolpplppopwwwwBwwwww",
];

const SPIRE_LEGEND: Record<string, string> = {
  f: "floor", F: "floor2", r: "rune", p: "path", w: "wall", s: "slabs", i: "pillar", t: "torch", b: "banner", k: "sky",
  e: "ledge", c: "crates", u: "statue", a: "stairs", T: "tower", D: "door",
};
const SPIRE_SAMPLE = [
  "kkkkkkkkkkkkkkkkkkkk",
  "eeeeeeeeeeeeeeeeeeee",
  "TwwbwwwiDiwwbwwwwwwT",
  "TfFfftfpppfftfFfcsfT",
  "TfFrffFpppfffFfrfcfT",
  "TfufffFpppfFfifffufT",
  "TfFfFfaaaaaffFfsfFfT",
  "TwwwwwwwwwwwwwwwwwwT",
];

const BAY_LEGEND: Record<string, string> = {
  s: "sand", S: "sand2", b: "boardwalk", c: "chart", f: "flats", w: "cliff", d: "deep", o: "shallows",
  g: "gauge", u: "buoy", r: "rocks", h: "reeds", t: "terrace", L: "beacon", a: "stairs", D: "door",
};
const BAY_SAMPLE = [
  "wwwwwwwDwwwwwwawwwww",
  "sSsLsssbsssSssbsrsSs",
  "sssssSsbsscsssbssssS",
  "hhfSsssbbbbbbbbbsssr",
  "fhffssSsssbsssbsffhf",
  "ffftfffffffbffbffttf",
  "oooooogoooooboboouoo",
  "ddoduddddodddbddddod",
];

const STEPPES_LEGEND: Record<string, string> = {
  g: "grass", G: "grass2", p: "trail", m: "plate", h: "tallgrass", w: "mesa", o: "brook", b: "bridge",
  c: "cairns", f: "pennants", y: "tent", W: "windmill", v: "wagon", F: "campfire", a: "stairs", D: "door",
};
const STEPPES_SAMPLE = [
  "wwwwwwwwwDwwwwwwwaww",
  "wgGgWggfgpgfggWggpgw",
  "ghhggggggmgggGgggpgg",
  "hhhhgcgggpgggcggppgG",
  "pppppppppppppppppggg",
  "gGgggyFygpggggvgghhg",
  "oooooooooboooooooooo",
  "hhgGgggggpggghhhhgGg",
];

const RUINS_LEGEND: Record<string, string> = {
  f: "floor", F: "floor2", p: "path", n: "runepad", m: "mosaic", w: "wall", v: "void", P: "pillar",
  t: "toppled", A: "arch", b: "brazier", o: "pool", h: "vines", s: "shards", a: "stairs", D: "door",
};
const RUINS_SAMPLE = [
  "vvvvvvvvvvvvvvvvvvvv",
  "wwhwwAwwwDwwAwwhwwww",
  "wfPfbfFfpppFfbfPfsfw",
  "wFffffftpnpffFfffffw",
  "wfPfmmffpppffoofPftw",
  "wffFmmfnppppfoofffFw",
  "wfPffffFpnpFffffPfaw",
  "wwwwwwwwwwwwwwwwwwww",
];

const CHAIN_LEGEND: Record<string, string> = {
  f: "floor", F: "floor2", p: "linkpath", n: "nodepad", w: "wall", v: "void", s: "stalag", c: "crystal",
  h: "chains", l: "lantern", o: "pool", b: "bridge", r: "ring", u: "boulder", a: "stairs", D: "door",
};
const CHAIN_SAMPLE = [
  "vvvvvvvvvvvvvvvvvvvv",
  "wwhwwrwwwDwwrwwhwwww",
  "wfFfflfpppfflfFfcsfw",
  "wfsfffFpnpfffFfffufw",
  "wFfffoopppoofFfcffFw",
  "wfFfboobpbooFfffsffw",
  "wfffaoopnpoofFfuffFw",
  "wwwwwwwwwwwwwwwwwwww",
];

const ANIMS = ["idle", "attack", "hurt", "faint", "evolve"];
const WALKS = ["down", "up", "left", "right"];

const WOODS_LEGEND: Record<string, string> = {
  g: "grass", G: "grass2", p: "path", e: "pathEdge", P: "pine", w: "glassPane", s: "stump", f: "fern",
  r: "stream", b: "bridge", m: "mushroom", o: "boulder", l: "leafPile", F: "fence",
};
const WOODS_SAMPLE = [
  "PPPPPPPPPPPPPPPPPPPP",
  "PgGgPwwgGgPgwwgGgPgP",
  "PGgmgggeeepegggoGgPP",
  "PgfffgGpppppgsgggGgP",
  "PGfffggpppppggglllgP",
  "PgfffggepepegGllllgP",
  "rrrrrrrrbbrrrrrrrrrr",
  "rrrrrrrrbbrrrrrrrrrr",
  "PgGgFFFFpppFFFFgGgPP",
  "PPgGgggGpppgGgGgggPP",
];

export default function SpritesDev() {
  const sheets = useMemo(() => ({ front: buildArrayling("front"), back: buildArrayling("back") }), []);
  const chars = useMemo(() => [TRAINER, IOTA].map((l) => ({ l, sheet: buildCharacter(l), portrait: buildPortrait(l) })), []);
  const vec = useMemo(() => ({ front: buildVectorling("front"), back: buildVectorling("back") }), []);
  const warden = useMemo(() => buildWarden(), []);
  const tidecaller = useMemo(() => buildTidecaller(), []);
  const paneWarden = useMemo(() => buildPaneWarden(), []);
  const hydra = useMemo(() => buildHydra(), []);
  const sentinel = useMemo(() => buildSentinel(), []);
  const matriarch = useMemo(() => buildMatriarch(), []);
  const wraith = useMemo(() => buildWraith(), []);
  const sage = useMemo(() => buildSage(), []);
  const cogsorter = useMemo(() => buildCogsorter(), []);
  const tiles = useMemo(() => buildTileset(), []);
  const atoll = useMemo(() => buildAtollTileset(), []);
  const woods = useMemo(() => buildWoodsTileset(), []);
  const harbor = useMemo(() => buildHarborTileset(), []);
  const spire = useMemo(() => buildSpireTileset(), []);
  const chain = useMemo(() => buildChainTileset(), []);
  const ruins = useMemo(() => buildRuinsTileset(), []);
  const bay = useMemo(() => buildBayTileset(), []);
  const steppes = useMemo(() => buildSteppesTileset(), []);
  return (
    <main className="mx-auto max-w-5xl p-4">
      <h1 className="mb-1 text-xl font-bold">Sprites</h1>
      <p className="mb-4 text-sm opacity-70">Arrayling (starter), trainer and Professor Iota.</p>
      {(["front", "back"] as const).map((v) => (
        <section key={v} className="mb-6">
          <h2 className="mb-2 font-semibold capitalize">Arrayling {v}</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {ANIMS.map((a) => (
              <figure key={a} className="min-w-0 rounded bg-[#cfe8c4] p-2 text-center">
                <SpriteCanvas sheet={sheets[v]} anim={a} scale={3} />
                <figcaption className="text-xs text-black">{a}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
      {(["front", "back"] as const).map((v) => (
        <section key={"v" + v} className="mb-6">
          <h2 className="mb-2 font-semibold capitalize">Vectorling {v} (Arrayling stage 2)</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {ANIMS.map((a) => (
              <figure key={a} className="min-w-0 rounded bg-[#cfe8c4] p-2 text-center">
                <SpriteCanvas sheet={vec[v]} anim={a} scale={3} />
                <figcaption className="text-xs text-black">{a}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
      <section className="mb-6">
        <h2 className="mb-2 font-semibold">Evolution scene</h2>
        <div className="max-w-md"><EvolutionScene onDone={() => {}} /></div>
      </section>
      <section className="mb-6">
        <h2 className="mb-2 font-semibold">Warden Brace (96x96 gym leader)</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {["idle", "attack", "hurt", "faint"].map((a) => (
            <figure key={a} className="min-w-0 rounded bg-[#cfe8c4] p-2 text-center">
              <SpriteCanvas sheet={warden} anim={a} scale={3} />
              <figcaption className="text-xs text-black">{a}</figcaption>
            </figure>
          ))}
        </div>
        <h3 className="mb-1 mt-3 text-sm font-semibold">Gym backdrop (idle / attack)</h3>
        <div className="grid gap-3 md:grid-cols-2">
          <GymScene sheet={warden} anim="idle" scale={3} />
          <GymScene sheet={warden} anim="attack" scale={3} />
        </div>
      </section>
      <section className="mb-6">
        <h2 className="mb-2 font-semibold">Tidecaller Mira (96x96 gym leader, Array Atoll)</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {["idle", "attack", "hurt", "faint"].map((a) => (
            <figure key={a} className="min-w-0 rounded bg-[#cfe8c4] p-2 text-center">
              <SpriteCanvas sheet={tidecaller} anim={a} scale={3} />
              <figcaption className="text-xs text-black">{a}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="mb-6">
        <h2 className="mb-2 font-semibold">Pane Warden Sorrel (96x96 gym leader, Window Woods)</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {["idle", "attack", "hurt", "faint"].map((a) => (
            <figure key={a} className="min-w-0 rounded bg-[#cfe8c4] p-2 text-center">
              <SpriteCanvas sheet={paneWarden} anim={a} scale={3} />
              <figcaption className="text-xs text-black">{a}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="mb-6">
        <h2 className="mb-2 font-semibold">Hydra of Hashwood (96x96 gym boss, Hashwood Harbor)</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {["idle", "attack", "hurt", "faint"].map((a) => (
            <figure key={a} className="min-w-0 rounded bg-[#bfe0ec] p-2 text-center">
              <SpriteCanvas sheet={hydra} anim={a} scale={3} />
              <figcaption className="text-xs text-black">{a}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="mb-6">
        <h2 className="mb-2 font-semibold">Stackspire Sentinel (96x96 gym boss, Stackspire)</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {["idle", "attack", "hurt", "faint"].map((a) => (
            <figure key={a} className="min-w-0 rounded bg-[#c9d6ee] p-2 text-center">
              <SpriteCanvas sheet={sentinel} anim={a} scale={3} />
              <figcaption className="text-xs text-black">{a}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="mb-6">
        <h2 className="mb-2 font-semibold">Chainwyrm Matriarch (96x96 gym boss, Chainlink Caves)</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {["idle", "attack", "hurt", "faint"].map((a) => (
            <figure key={a} className="min-w-0 rounded bg-[#bfe0cc] p-2 text-center">
              <SpriteCanvas sheet={matriarch} anim={a} scale={3} />
              <figcaption className="text-xs text-black">{a}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="mb-6">
        <h2 className="mb-2 font-semibold">Mirror Wraith (96x96 gym boss, Recursion Ruins)</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {["idle", "attack", "hurt", "faint"].map((a) => (
            <figure key={a} className="min-w-0 rounded bg-[#d6d0e6] p-2 text-center">
              <SpriteCanvas sheet={wraith} anim={a} scale={3} />
              <figcaption className="text-xs text-black">{a}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="mb-6" data-testid="sage-section">
        <h2 className="mb-2 font-semibold">Bisect Sage (96x96 gym boss, Bisect Bay)</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {["idle", "attack", "hurt", "faint"].map((a) => (
            <figure key={a} className="min-w-0 rounded bg-[#cfe6ea] p-2 text-center">
              <SpriteCanvas sheet={sage} anim={a} scale={3} />
              <figcaption className="text-xs text-black">{a}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="mb-6" data-testid="sage-section">
        <h2 className="mb-2 font-semibold">Cogsorter Automaton (96x96 gym boss, Sorting Steppes)</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {["idle", "attack", "hurt", "faint"].map((a) => (
            <figure key={a} className="min-w-0 rounded bg-[#ded6aa] p-2 text-center">
              <SpriteCanvas sheet={cogsorter} anim={a} scale={3} />
              <figcaption className="text-xs text-black">{a}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="mb-6">
        <h2 className="mb-2 font-semibold">Mainville tileset (16x16)</h2>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-9">
          {TILE_NAMES.map((n) => (
            <figure key={n} className="min-w-0 rounded bg-[#cfe8c4] p-2 text-center">
              <SpriteCanvas sheet={tiles} anim={n} scale={4} />
              <figcaption className="text-xs text-black">{n}</figcaption>
            </figure>
          ))}
        </div>
        <h3 className="mb-1 mt-3 text-sm font-semibold">Sample scene</h3>
        <TileScene sheet={tiles} />
      </section>
      <section className="mb-6">
        <h2 className="mb-2 font-semibold">Array Atoll tileset (16x16)</h2>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-9">
          {ATOLL_TILE_NAMES.map((n) => (
            <figure key={n} className="min-w-0 rounded bg-[#cfe8c4] p-2 text-center">
              <SpriteCanvas sheet={atoll} anim={n} scale={4} />
              <figcaption className="truncate text-xs text-black">{n}</figcaption>
            </figure>
          ))}
        </div>
        <h3 className="mb-1 mt-3 text-sm font-semibold">Array Atoll map (22x15) and gym backdrop</h3>
        <TileScene sheet={atoll} scale={2} rows={ARRAY_ATOLL.rows} legend={ARRAY_ATOLL.legend} />
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <GymScene sheet={tidecaller} anim="idle" scale={3} region="array-atoll" />
          <GymScene sheet={tidecaller} anim="attack" scale={3} region="array-atoll" />
        </div>
      </section>
      <section className="mb-6">
        <h2 className="mb-2 font-semibold">Window Woods tileset (16x16)</h2>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-9">
          {WOODS_TILE_NAMES.map((n) => (
            <figure key={n} className="min-w-0 rounded bg-[#cfe8c4] p-2 text-center">
              <SpriteCanvas sheet={woods} anim={n} scale={4} />
              <figcaption className="truncate text-xs text-black">{n}</figcaption>
            </figure>
          ))}
        </div>
        <h3 className="mb-1 mt-3 text-sm font-semibold">Sample woods scene</h3>
        <TileScene sheet={woods} scale={2} rows={WOODS_SAMPLE} legend={WOODS_LEGEND} />
        <h3 className="mb-1 mt-3 text-sm font-semibold">Window Woods map (22x15) and gym backdrop</h3>
        <TileScene sheet={woods} scale={2} rows={WINDOW_WOODS.rows} legend={WINDOW_WOODS.legend} />
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <GymScene sheet={paneWarden} anim="idle" scale={3} region="window-woods" />
          <GymScene sheet={paneWarden} anim="attack" scale={3} region="window-woods" />
        </div>
      </section>
      <section className="mb-6">
        <h2 className="mb-2 font-semibold">Hashwood Harbor tileset (16x16)</h2>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-8">
          {HARBOR_TILE_NAMES.map((n) => (
            <figure key={n} className="min-w-0 rounded bg-[#e9dcb8] p-2 text-center">
              <SpriteCanvas sheet={harbor} anim={n} scale={4} />
              <figcaption className="truncate text-xs text-black">{n}</figcaption>
            </figure>
          ))}
        </div>
        <h3 className="mb-1 mt-3 text-sm font-semibold">Sample harbor scene</h3>
        <TileScene sheet={harbor} scale={2} rows={HARBOR_SAMPLE} legend={HARBOR_LEGEND} />
        <h3 className="mb-1 mt-3 text-sm font-semibold">Hashwood Harbor map (22x15) and gym backdrop</h3>
        <TileScene sheet={harbor} scale={2} rows={HASHWOOD_HARBOR.rows} legend={HASHWOOD_HARBOR.legend} />
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <GymScene sheet={hydra} anim="idle" scale={3} region="hashwood-harbor" />
          <GymScene sheet={hydra} anim="attack" scale={3} region="hashwood-harbor" />
        </div>
      </section>
      <section className="mb-6">
        <h2 className="mb-2 font-semibold">Stackspire tileset (16x16)</h2>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-8">
          {SPIRE_TILE_NAMES.map((n) => (
            <figure key={n} className="min-w-0 rounded bg-[#cfc9c0] p-2 text-center">
              <SpriteCanvas sheet={spire} anim={n} scale={4} />
              <figcaption className="truncate text-xs text-black">{n}</figcaption>
            </figure>
          ))}
        </div>
        <h3 className="mb-1 mt-3 text-sm font-semibold">Sample Stackspire scene</h3>
        <TileScene sheet={spire} scale={2} rows={SPIRE_SAMPLE} legend={SPIRE_LEGEND} />
        <h3 className="mb-1 mt-3 text-sm font-semibold">Stackspire map (22x14) and gym backdrop</h3>
        <TileScene sheet={spire} scale={2} rows={STACKSPIRE.rows} legend={STACKSPIRE.legend} />
        <div className="mt-3 flex flex-wrap gap-3">
          <GymScene sheet={sentinel} anim="idle" scale={3} region="stackspire" />
          <GymScene sheet={sentinel} anim="attack" scale={3} region="stackspire" />
        </div>
      </section>
      <section className="mb-6">
        <h2 className="mb-2 font-semibold">Chainlink Caves tileset (16x16)</h2>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-8">
          {CHAIN_TILE_NAMES.map((n) => (
            <figure key={n} className="min-w-0 rounded bg-[#cfc9c0] p-2 text-center">
              <SpriteCanvas sheet={chain} anim={n} scale={4} />
              <figcaption className="truncate text-xs text-black">{n}</figcaption>
            </figure>
          ))}
        </div>
        <h3 className="mb-1 mt-3 text-sm font-semibold">Sample Chainlink Caves scene</h3>
        <TileScene sheet={chain} scale={2} rows={CHAIN_SAMPLE} legend={CHAIN_LEGEND} />
        <h3 className="mb-1 mt-3 text-sm font-semibold">Chainlink Caves map (24x14) and gym backdrop</h3>
        <TileScene sheet={chain} scale={2} rows={CHAINLINK_CAVES.rows} legend={CHAINLINK_CAVES.legend} />
        <div className="mt-3 flex flex-wrap gap-3">
          <GymScene sheet={matriarch} anim="idle" scale={3} region="chainlink-caves" />
          <GymScene sheet={matriarch} anim="attack" scale={3} region="chainlink-caves" />
        </div>
      </section>
      <section className="mb-6">
        <h2 className="mb-2 font-semibold">Recursion Ruins tileset (16x16)</h2>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-8">
          {RUINS_TILE_NAMES.map((n) => (
            <figure key={n} className="min-w-0 rounded bg-[#cfc9c0] p-2 text-center">
              <SpriteCanvas sheet={ruins} anim={n} scale={4} />
              <figcaption className="truncate text-xs text-black">{n}</figcaption>
            </figure>
          ))}
        </div>
        <h3 className="mb-1 mt-3 text-sm font-semibold">Sample Recursion Ruins scene</h3>
        <TileScene sheet={ruins} scale={2} rows={RUINS_SAMPLE} legend={RUINS_LEGEND} />
        <h3 className="mb-1 mt-3 text-sm font-semibold">Recursion Ruins map (24x14) and gym backdrop</h3>
        <TileScene sheet={ruins} scale={2} rows={RECURSION_RUINS.rows} legend={RECURSION_RUINS.legend} />
        <div className="mt-3 flex flex-wrap gap-3">
          <GymScene sheet={wraith} anim="idle" scale={3} region="recursion-ruins" />
          <GymScene sheet={wraith} anim="attack" scale={3} region="recursion-ruins" />
        </div>
      </section>
      <section className="mb-6" data-testid="bay-tiles-section">
        <h2 className="mb-2 font-semibold">Bisect Bay tileset (16x16)</h2>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-8">
          {BAY_TILE_NAMES.map((n) => (
            <figure key={n} className="min-w-0 rounded bg-[#cfc9c0] p-2 text-center">
              <SpriteCanvas sheet={bay} anim={n} scale={4} />
              <figcaption className="truncate text-xs text-black">{n}</figcaption>
            </figure>
          ))}
        </div>
        <h3 className="mb-1 mt-3 text-sm font-semibold">Sample Bisect Bay scene</h3>
        <TileScene sheet={bay} scale={2} rows={BAY_SAMPLE} legend={BAY_LEGEND} />
        <h3 className="mb-1 mt-3 text-sm font-semibold">Bisect Bay map (24x14) and gym backdrop</h3>
        <div data-testid="bay-map"><TileScene sheet={bay} scale={2} rows={BISECT_BAY.rows} legend={BISECT_BAY.legend} /></div>
        <div className="mt-3 flex flex-wrap gap-3" data-testid="bay-gym">
          <GymScene sheet={sage} anim="idle" scale={3} region="bisect-bay" />
          <GymScene sheet={sage} anim="attack" scale={3} region="bisect-bay" />
        </div>
      </section>
      <section className="mb-6" data-testid="steppes-tiles-section">
        <h2 className="mb-2 font-semibold">Sorting Steppes tileset (16x16)</h2>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-8">
          {STEPPES_TILE_NAMES.map((n) => (
            <figure key={n} className="min-w-0 rounded bg-[#cfc9c0] p-2 text-center">
              <SpriteCanvas sheet={steppes} anim={n} scale={4} />
              <figcaption className="truncate text-xs text-black">{n}</figcaption>
            </figure>
          ))}
        </div>
        <h3 className="mb-1 mt-3 text-sm font-semibold">Sample Sorting Steppes scene</h3>
        <TileScene sheet={steppes} scale={2} rows={STEPPES_SAMPLE} legend={STEPPES_LEGEND} />
        <h3 className="mb-1 mt-3 text-sm font-semibold">Sorting Steppes map (24x14) and gym backdrop</h3>
        <div data-testid="steppes-map"><TileScene sheet={steppes} scale={2} rows={SORTING_STEPPES.rows} legend={SORTING_STEPPES.legend} /></div>
        <div className="mt-3 flex flex-wrap gap-3" data-testid="steppes-gym">
          <GymScene sheet={cogsorter} anim="idle" scale={3} region="sorting-steppes" />
          <GymScene sheet={cogsorter} anim="attack" scale={3} region="sorting-steppes" />
        </div>
      </section>
      {chars.map(({ l, sheet, portrait }) => (
        <section key={l.name} className="mb-6">
          <h2 className="mb-2 font-semibold capitalize">{l.name}: overworld walk cycles and portrait</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6">
            {WALKS.map((d) => (
              <figure key={d} className="min-w-0 rounded bg-[#cfe8c4] p-2 text-center">
                <SpriteCanvas sheet={sheet} anim={`walk-${d}`} scale={6} />
                <figcaption className="text-xs text-black">walk-{d}</figcaption>
              </figure>
            ))}
            {["idle", "talk"].map((a) => (
              <figure key={a} className="min-w-0 rounded bg-[#cfe8c4] p-2 text-center">
                <SpriteCanvas sheet={portrait} anim={a} scale={3} />
                <figcaption className="text-xs text-black">portrait {a}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
