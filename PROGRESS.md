# Algo Clash progress

Append a dated entry after every run: what changed, how it was verified (commands, screenshot notes), known gaps, what's next. Newest entries at the bottom.


## 2026-10-28: Project seeded
- Added the design set: `CLAUDE.md` (routine protocol and quality bars), `ROADMAP.md` (phases A–F), `docs/GAME_DESIGN.md`, `docs/CURRICULUM.md` and `docs/ARCHITECTURE.md`.
- Toolchain lead: `@yowasp/clang` ships libc++ headers and `libc++.a` for wasm32-wasip1 (package listing checked; nothing compiled yet). The A2 spike must measure it.
- Next: ROADMAP A1 (scaffold from Query Clash).

## 2026-10-28: A1 Scaffold from Query Clash
- Scaffolded Next.js 16 + React 19 + Pixi 8 + Tailwind 4 + CodeMirror 6 deps, PWA (manifest, `gen-sw.mjs` service worker with the worker-fragment fix, `PwaRegister`), `ci.yml` (lint, typecheck, test, build, build:pages) and `pages.yml` (basePath `/algo-clash`), vitest, eslint, `.gitignore`, README, `.routine/` lock convention.
- No Query/SQL/PGlite references carried over. Added original pixel-brace icons via `scripts/gen-icons.mjs` (dependency-free PNG encoder; `npm run icons`).
- Title screen (`/`) and placeholder `/play` render.
- Verified: `npm run lint`, `typecheck`, `test` (1 test: manifest), `build`, `build:pages` all pass. Playwright (desktop 1280×800 and iPhone 14) on the static export under `/algo-clash/`: no console errors, no horizontal overflow, manifest 200; screenshots show a readable pixel title, panel and a 44px+ START button.
- CI/Pages deploy confirmation skipped (GitHub Actions quota exhausted until 2026-11-01).
- Known gaps: `/play` is a placeholder; CodeMirror/Pixi deps are installed but unused so far; `content:verify` does not exist yet.
- Next: A2 (C++ toolchain spike with `@yowasp/clang`).

## 2026-10-29: A2 C++ toolchain spike
- Added `/dev/judge` (compile + run playground), `public/judge/compile-worker.js` (long-lived clang worker), `public/judge/run-worker.js` (one-shot WASI runner with in-repo shim, terminated on timeout), `lib/judge/client.ts`, the `bits/stdc++.h` shim (`public/judge/stdc++.h`), and `scripts/copy-toolchain.mjs` (copies the 105 MB toolchain to gitignored `public/toolchain/`; the service worker skips it).
- Findings, recorded in `docs/adr/0001-cpp-runtime.md` and ARCH §2.1: about 27 MB gzip download; about 5 s warm compile (8.4 s cold); exceptions do not link, so `-fno-exceptions`; recursion limited to about 5,000 frames by the host stack (`-z stack-size` has no effect); bits/stdc++.h needs the shim.
- Verified: lint, typecheck, test (shim headers checked against the bundled libc++), build, build:pages. Playwright (desktop and iPhone 14 emulation, static export): sample compiles and prints `0 1 top=15`; deep recursion reports RE "stack overflow"; no console errors; no horizontal overflow.
- CI/Pages deploy confirmation skipped (Actions quota exhausted until 2026-11-01).
- Known gaps: real-iPhone Safari memory/time not measured (emulation only); peak compile memory not measured; brotli size not measured; PCH speed-up untried.
- Next: A3 (judge core: harness, verdicts, clang error table).

## 2026-10-29: A3a LC literals and verdict mapping
- Split A3 into A3a–A3d in `ROADMAP.md` (pure TS, C++ harness, clang error table, wiring + smoke test).
- Added `lib/judge/lc.ts` (LC literal parser/printer, level-order tree build/print, judge output comparison with float tolerance) and `lib/judge/verdict.ts` (AC/WA/TLE/RE mapping, friendly runtime reasons, first-failure summary), with 23 unit tests in `tests/judge-lc.test.ts`.
- Verified: `npm run lint`, `typecheck`, `test` (26 pass), `build`, `build:pages` all pass. No visual changes, so no screenshots this run.
- CI/Pages deploy confirmation skipped (GitHub Actions quota exhausted until 2026-11-01).
- Known gaps: CE is not yet in `Verdict` mapping logic (needs A3c); nothing consumes these modules until A3d.
- Next: A3b (C++ harness header and generated `main`, tested natively with g++).

## 2026-10-29: A3b C++ harness and generated driver
- Added `lib/judge/harness/lcHarness.ts` (`LC_HARNESS_H`: `ListNode`, `TreeNode`, optional graph `Node` via `LCH_GRAPH_NODE`, and `lch::read`/`lch::print` for ints, bool, char, double, string, nested vectors, lists, trees, graphs; malformed input aborts since exceptions are off) and `lib/judge/harness/driver.ts` (`generateSource` builds harness + player code + `main`; supports function problems with an out-parameter for in-place `void` methods, and the LC operations format for design problems; `encodeInput` batches many tests per process; identifiers are validated).
- Tests in `tests/judge-harness.test.ts` (15) compile generated programs with `g++ -std=c++20 -fno-exceptions -Wall -Wextra -Werror` (one also with clang++) and check outputs: two-sum, strings/bools/doubles/nested vectors, lists, trees with nulls, graph clone, in-place rotate, MinStack and a constructor-argument design class, malformed input and unknown ops abort.
- Also compiled a function and a design driver with the bundled `@yowasp/clang` (libc++, `-fno-exceptions`) in Node: both compile. Running in the browser is A3d's smoke test.
- Verified: `npm run lint`, `typecheck`, `test` (41 pass), `build`, `build:pages` all pass. No visual changes, so no screenshots.
- CI/Pages deploy confirmation skipped (GitHub Actions quota exhausted until 2026-11-01).
- Known gaps: no cyclic linked lists, N-ary or random-pointer nodes yet (add behind macros when a problem needs them); per-test timing is not emitted by the driver (whole-run wall time only); the harness is not yet wired to the workers.
- Next: A3c (friendly clang-error table).

## 2026-10-29: A3c Friendly clang-error table
- Added `lib/judge/clangErrors.ts`: 41 entries (title, why, fix, pattern, broken snippet) plus `parseClangErrors` (line/column/message with line offset for the injected harness) and `explainFirstError`.
- `tests/judge-clang-errors.test.ts` compiles every snippet with native clang++ (C++20, `-fno-exceptions`, linked) and asserts real clang output maps to the entry's own id, so the table cannot drift from real messages. Free-function arity errors surface from clang as "no matching function", so they share that entry.
- Verified: `npm run lint`, `typecheck`, `test` (84 pass), `build`, `build:pages` all pass. No visual changes, so no screenshots.
- CI/Pages deploy confirmation skipped (GitHub Actions quota exhausted until 2026-11-01).
- Known gaps: matched against native clang 18; the bundled wasm clang version may word a few messages differently (A3d smoke test should compare); not yet shown in any UI.
- Next: A3d (`judgeProblem()` wiring + Playwright smoke test).

## 2026-10-29: A3d judgeProblem() wiring and browser smoke test
- Added `lib/judge/judge.ts`: `judgeProblem(spec, code, tests, opts, deps)` generates the driver source, compiles once, runs all tests in one process, and on a crash or timeout re-runs tests one by one to blame the first failing test (AC/WA/TLE/RE/CE; CE carries raw diagnostics and the friendly first error). Workers are injected via `deps` so it tests natively.
- `tests/judge-judge.test.ts` (5 tests) uses g++ and a native runner as stand-in workers: AC, WA with got/expected, RE blamed on the right test, TLE on the hanging test, CE with friendly first error.
- `/dev/judge` has a "Judge two-sum" button using the real compile and run workers. `scripts/smoke-judge.mjs <baseUrl>` (Playwright, global install) drives it on desktop and iPhone 14 emulation.
- Verified: `npm run lint`, `typecheck`, `test` (89 pass), `build`, `build:pages` pass. Smoke test on the static export: correct solution → AC (3 tests), broken-memo solution → WA, undeclared name → CE with first error "Unknown name" (wasm clang 22 wording matches the table); no console errors, no horizontal overflow on iPhone 14; screenshot is readable with large tap targets.
- CI/Pages deploy confirmation skipped (GitHub Actions quota exhausted until 2026-11-01).
- Known gaps: per-test wall time in batch mode is the average; real-device Safari untested; clang table checked against only one wasm-clang message so far.
- Next: A4 (content pipeline: problem package format and `content:verify`).

## 2026-10-29: A4a Pattern taxonomy and package validators
- Split A4 into A4a–A4d in `ROADMAP.md` (validators, native runner, `content:verify`, three sample problems).
- Added `content/patterns.ts` (37 patterns mapped to regions R0–R22 with signals), `lib/content/types.ts` (`ProblemMeta`, `HiddenTest`, test groups) and `lib/content/validate.ts` (meta, editorial in the eight house-style sections with an O(...) claim in Optimal, 3-rung hints, statement skeleton, hidden-test groups/weights/duplicates, prerequisite-cycle detection). 12 unit tests in `tests/content-validate.test.ts`.
- Verified: `npm run lint`, `typecheck`, `test` (101 pass), `build`, `build:pages` pass. No visual changes, so no screenshots. `content:verify` does not exist yet (A4c).
- CI/Pages deploy confirmation skipped (GitHub Actions quota exhausted until 2026-11-01).
- Known gaps: nothing loads real packages yet; the taxonomy will grow as regions are built.
- Next: A4b (package loader and native g++ runner with seeded RNG and `.cache/`).

## 2026-10-29: A4b Native runner, package loader, seeded RNG
- Added `lib/content/rng.ts` (mulberry32 `Rng` with `int/pick/shuffle/ints`, `seedFor(problemId, label)` for stable per-group seeds), `lib/content/native.ts` (`compileNative` with g++ `-std=c++20 -O2 -fno-exceptions`, binaries cached by source hash in `.cache/native`; `runNative` batch run mapping hang→TLE, crash/bad line count→RE; `GenModule` contract for `gen.ts`; `loadPackage` and `findPackages` for `content/problems/<region>/<slug>/`).
- `tests/content-native.test.ts` (6 tests): RNG determinism/bounds/shuffle, compile + cache hit, compile error, TLE, RE. `.cache/` added to `.gitignore`.
- Verified: `npm run lint`, `typecheck`, `test` (107 pass), `build`, `build:pages` pass. No visual changes, so no screenshots.
- CI/Pages deploy confirmation skipped (GitHub Actions quota exhausted until 2026-11-01).
- Known gaps: `loadPackage` has no test yet (needs a real package; A4d covers it); `GenModule` shape may be adjusted by A4c/A4d.
- Next: A4c (`content:verify`: regenerate tests.json, stale check, 200-case stress vs brute, wrong solutions rejected).

## 2026-10-29: A4c content:verify pipeline
- Added `lib/content/verify.ts` (`verifyPackage`, `generateInputs`): validates meta/statement/hints/editorial, compiles solution/brute/wrong with g++, regenerates hidden tests from the seeded `gen.ts` with reference outputs, checks `tests.json` is fresh (missing or stale fails; `write: true` rewrites), stress-tests reference vs brute on 200 small cases, and requires every `wrong/*.cpp` to be rejected (WA, RE or TLE within the time limit). Mediums/hards need a `wrong/*tle*.cpp`.
- `npm run content:verify` runs `tests/content-problems.test.ts` over `content/problems/**` (no real problems yet, so it checks only ids/cycles); `npm run content:gen` does the same with `CONTENT_WRITE=1` to regenerate `tests.json`.
- `tests/content-verify.test.ts` exercises the whole pipeline on a fixture package (`tests/fixtures/problems/R2/pair-count`, counting pairs with hash lookup; wrong: int overflow, self-pair) and checks the negative paths: missing/stale tests.json, a "wrong" solution that is secretly right, reference disagreeing with brute.
- Verified: `npm run lint` (clean), `typecheck`, `test` (113 pass), `content:verify`, `build`, `build:pages` pass. No visual changes, so no screenshots.
- CI/Pages deploy confirmation skipped (GitHub Actions quota exhausted until 2026-11-01).
- Known gaps: the whole-batch TLE rule means a wrong solution is "rejected by TLE" only if the full hidden batch exceeds `timeLimitMs`; custom checkers (multiple valid answers) are not wired in yet; `loadPackage` is covered only through the fixture.
- Next: A4d (three real sample problems E/M/H as full packages).

## 2026-10-29: A4d Three sample problems (E/M/H)
- Added full packages under `content/problems/`: `R6/crate-brackets` (E, stack), `R3/calm-window` (M, sliding window, at most k distinct), `R6/skyline-hall` (H, monotonic stack, largest histogram area, 64-bit). Each has original statement, reference, brute, 3-4 wrong solutions (including a TLE one for M/H), seeded `gen.ts`, generated `tests.json`, 3-rung hints and an 8-section editorial.
- `content:verify` now checks 3 real problems: reference matches brute on 200 random cases and every wrong solution is rejected. It caught one bad "wrong" solution in calm-window (the `if` instead of `while` shrink is actually correct, the non-shrinking window trick), which I replaced with a real bug and fixed the editorial/hints that had claimed otherwise.
- Verified: `npm run lint`, `typecheck`, `test` (116 pass), `content:verify`, `build`, `build:pages` pass. No visual changes, so no screenshots.
- CI/Pages deploy confirmation skipped (GitHub Actions quota exhausted until 2026-11-01).
- Known gaps: skyline-hall `tests.json` is 3.6 MB (perf arrays); consider storing perf tests as generator seeds before shipping to the client (A5/A6). Problems are not yet playable in a UI.
- Next: A5 (CodeMirror editor and battle-code UI).

## 2026-10-29: A5a CodeMirror C++ editor component
- Split A5 into A5a–A5c in `ROADMAP.md`. Done: A5a.
- Added `components/CodeEditor.tsx` (CodeMirror 6, C++ highlighting, night/paper themes, font size, autocomplete toggle via compartments, closeBrackets, history, Tab indent, mobile symbol toolbar with ≥44 px keys that does not steal focus), pure helpers in `lib/editor/settings.ts` (`sanitizeSettings`, `SYMBOL_KEYS`, `applySymbol`) with 4 unit tests, `/dev/editor` playground and `scripts/smoke-editor.mjs`.
- Verified: `npm run lint`, `typecheck`, `test` (120 pass), `build`, `build:pages` pass. `content:verify` is part of `npm test` and passes. Playwright smoke on the static export at desktop and iPhone 14: typing plus symbol-bar insert works (`int x()`), theme/font toggles work, no console errors, no horizontal overflow; screenshots read well (long lines scroll inside the editor).
- CI/Pages deploy confirmation skipped (GitHub Actions quota exhausted until 2026-11-01).
- Known gaps: vim mode not added (needs `@replit/codemirror-vim`, deferred); settings are not persisted until A6; the symbol bar is always shown (should hide on keyboard-attached desktops later).
- Next: A5b (statement panel, Run/Submit verdict panels wired to `judgeProblem`).

## 2026-10-29: A5b Statement panel and verdict panels
- Added `lib/ui/statement.ts` (safe minimal markdown to blocks, constraints as stat chips), `lib/ui/verdictView.ts` (JudgeResult to headline/tone/per-test chips, WA input/expected/got diff with first differing char, CE friendly explanation), `components/StatementPanel.tsx`, `components/VerdictPanel.tsx`, and `/dev/problem` (statement + editor + Run on the basic tests / Submit on all hidden tests via `judgeProblem`). 5 unit tests in `tests/ui-statement-verdict.test.ts`, including parsing a real `problem.md`.
- Verified: `npm run lint`, `typecheck`, `test` (125 pass, includes content:verify), `build`, `build:pages` pass. Playwright on the static export at desktop and iPhone 14: layout reads well, no console errors, no horizontal overflow. The WASM toolchain was not exercised in the browser this run (large download), so Run/Submit verdict rendering is covered by unit tests only.
- CI/Pages deploy confirmation skipped (GitHub Actions quota exhausted until 2026-11-01).
- Known gaps: dev page hardcodes crate-brackets (a bundled catalogue comes with A7); no hint/editorial UI yet.
- Next: A5c is blocked on A6, so A6 (IndexedDB save system) is the next box.

## 2026-10-29: A6 Save system
- Added `lib/save/`: `schema.ts` (v1 `CoreSave`: profile, party, mastery, settings, flags, plus `Attempt` and `Draft`, with never-throwing sanitisers), `migrations.ts` (versioned chain with a v0 prototype migration; a save from a newer version is refused and never overwritten), `backend.ts` (`SaveBackend` contract and `MemoryBackend`), `idb.ts` (IndexedDB stores `core`, `attempts` indexed by problem, `drafts`), `service.ts` (`SaveService`: load/migrate/rewrite, attempts, drafts, JSON export/import that validates before replacing anything, reset).
- `tests/save.test.ts` (13 tests): sanitising, idempotence, v0 migration, future-version refusal, corrupt fallback, attempts, drafts, export/import round trip, bad imports leave storage untouched.
- `/dev/save` and `scripts/smoke-save.mjs` run a real IndexedDB round trip (save, attempt, draft, export, reset, import) in Chromium.
- Verified: `npm run lint`, `typecheck`, `test` (138 pass, includes content:verify), `build`, `build:pages` pass. Smoke test on the static export at desktop and iPhone 14: round trip OK, no console errors, no horizontal overflow (dev page is a single button and a text line, no art changes).
- CI/Pages deploy confirmation skipped (GitHub Actions quota exhausted until 2026-11-01).
- Known gaps: the SRS fields in `ProblemMastery` are placeholders until `lib/srs/` (a later box); no UI for export/import yet (Settings screen); `/dev/save` is not linked from anywhere.
- Next: A5c (drafts autosave in the editor, every 5 s, using `SaveService`).

## 2026-10-29: A5c Drafts autosave
- Added `lib/save/autosave.ts` (`DraftAutosaver`: throttled to one write per 5 s with the latest text, skips unchanged code, `flush()` on tab hide/unmount, retries after a storage failure, injectable timers) and wired it into `/dev/problem` (restores the saved draft on load and shows "Draft restored"). 3 unit tests in `tests/autosave.test.ts`.
- Fixed a mobile layout bug from A5b: the `/dev/problem` grid column grew to 680 px on iPhone 14 (zoomed-out layout viewport); added `grid-cols-1`/`min-w-0`. The only remaining wide element is the symbol toolbar, which scrolls inside its own container.
- `scripts/smoke-draft.mjs`: types, waits for autosave, reloads and expects the draft back.
- Verified: `npm run lint`, `typecheck`, `test` (141 pass, includes content:verify), `build`, `build:pages` pass. Playwright on the static export at desktop and iPhone 14: draft restored after reload, no console errors, no horizontal overflow; iPhone screenshot reads well and fits the viewport.
- CI/Pages deploy confirmation skipped (GitHub Actions quota exhausted until 2026-11-01).
- Known gaps: the draft is not cleared on an AC submit yet (battle flow, B-phase); restore can race with very fast typing right after load; editor settings are not yet persisted.
- Next: B1 (art: starter and town).

## 2026-11-02: B1a Arrayling sprites and sprite toolkit
- Added `game/sprites/grid.ts` (palette-index grids, dithered shaded rounded boxes, outlines, silhouette, RGBA conversion; no DOM/Pixi), `game/sprites/arrayling.ts` (64×64 front and back sheets: idle ×4, attack ×3, hurt ×2, faint ×4, evolve ×4; green 5-step ramp, amber index tags 0–3 so it reads as an array), `components/SpriteCanvas.tsx` and `/dev/sprites`. 7 unit tests in `tests/sprites-arrayling.test.ts`. ROADMAP B1 split; B1a ticked.
- Verified: lint, typecheck, test, build, build:pages; Playwright on the static export at desktop and iPhone 14: no console errors, no horizontal overflow; screenshots show readable digits, antennae no longer overlap tags, hurt/evolve are white silhouettes, attack no longer clips.
- CI/Pages deploy: Actions quota note ended 2026-11-01, so confirmation is attempted below if possible.
- Known gaps: art is procedural-shaded and fairly simple (could get more face/limb detail later); evolve is a flat silhouette pulse, no morph yet.
- Next: B1b (trainer 4-direction walk cycle, Professor Iota sprite and portrait), then B1c (Mainville tileset).

## 2026-11-02: B1b Trainer and Professor Iota sprites
- Added `game/sprites/character.ts`: 16x24 overworld sheets (down/up/left walk x4 frames, right = mirror, idle) for the trainer and Professor Iota (silver hair, glasses, lab coat), 48x48 dialogue portraits with blink and talk animations; new grid helpers `outline`, `mirrorH`, `shadedBox`. `/dev/sprites` shows them; 9 unit tests in `tests/sprites-character.test.ts`.
- Verified: lint, typecheck, test, build, build:pages; Playwright on the static export at desktop and iPhone 14: no console errors, no overflow; screenshots read well (walk poses, portraits). Glasses were too heavy in the first pass and were thinned.
- Known gaps: side-view legs are simple; the trainer has no gender/skin options yet (customisation later).
- Next: B1c (Mainville tileset: grass, paths, houses, lab, water, trees).

## 2026-11-02: B1c Mainville tileset
- Added `game/sprites/tiles.ts`: 18 deterministic 16x16 tiles (grass x2, flowers, path, path edge, animated water x4, tree, bush, fence, sign, house wall/roof/door/window, teal lab wall/roof/door, animated tall grass x2) on a shared 36-colour palette, plus a `SOLID` set for the overworld's collision (B2). `components/TileScene.tsx` composes an animated sample village on `/dev/sprites`. 4 unit tests in `tests/sprites-tiles.test.ts`.
- Verified: lint, typecheck, test (161 pass), build, build:pages; Playwright on the static export (served under `/algo-clash`) at desktop and iPhone 14: no console errors, no horizontal overflow; screenshots show readable tiles and a coherent village scene.
- Known gaps: no sand/shore edge tiles or paths turning corners yet; lab building uses the generic door/roof (a dedicated lab sign comes with the map in B2).
- Next: B2 (overworld engine: tile map format, camera, collision, movement, dialogue).

## 2026-11-02: fix flaky TLE check in crate-brackets (CI)
- CI on 691e8dd failed once: `wrong/tle-pair-deletion.cpp` was not rejected on the faster CI runner (the old perf group only just exceeded the 1 s limit locally). Added two perf cases with a long unmatched prefix (`)`x50000 + `()`x25000, `]`x40000 + `(`x30000 + `)`x30000); the wrong solution now takes about 9 s total against the 1 s limit; reference unaffected. Regenerated `tests.json`.
- Verified: lint, typecheck, test (161 pass, includes content:verify).
- Lesson: a TLE wrong solution needs a >=5x margin over the limit, not ~1x.

## 2026-11-02: B2a Overworld and dialogue logic
- Split B2 into B2a–B2c in `ROADMAP.md`. Done: B2a (pure logic, no rendering).
- Added `lib/overworld/map.ts` (map format, `parseMap` validation with readable errors, solid/encounter/readable tile sets, NPCs, warps, signs), `walk.ts` (`step` with turn/move/bump/warp/encounter events and an injected RNG, `interact`, `arrive`, `findPath` BFS for tap-to-move that stops next to and faces blocked targets), `mainville.ts` (sample map built from the B1c tiles). Added `lib/dialogue/script.ts` (pages, choices, flags, revisit variants via `when`, `validateScript`, typewriter `visibleText`) and `mainville.ts` (original sample dialogue). 22 tests in `tests/overworld.test.ts`, including a check that `SOLID_TILES` equals the tileset's `SOLID` and a 2000-step random walk that never enters a blocked tile.
- Verified: `npm run lint`, `typecheck`, `test` (183 pass, includes content:verify), `build`, `build:pages` pass. No UI changes this run, so no screenshots.
- Known gaps: no rendering or input yet; the `faceBack` NPC turn and flag persistence are for B2c; the villager sprite does not exist yet (B2b).
- Next: B2b (`/play` canvas scene, camera, d-pad, tap-to-move, warps).

## 2026-11-02: B2b Overworld rendering
- Added `lib/overworld/mover.ts` (pure world tick: held direction and tap-to-move path, 170 ms tile steps, collisions, warps applied after the step, encounter roll, interpolated draw position), `lib/overworld/route1.ts` (second map so warps work both ways; Mainville warp arrival moved to y=1), a villager look, `game/sprites/canvasFrames.ts`, and `components/WorldCanvas.tsx` on `/play`: 11x9 tile camera with clamping, animated water/tall grass, NPCs, trainer walk cycle, keyboard (arrows/WASD, Z/Enter), 56 px on-screen d-pad and A button, tap-to-move, and a basic dialogue box with choices (so no conversation can soft-lock; B2c restyles it with portraits). 8 tests in `tests/overworld-mover.test.ts`; `scripts/smoke-play.mjs`.
- Verified: `npm run lint`, `typecheck`, `test` (191 pass), `build`, `build:pages`; Playwright smoke on the static export at desktop and iPhone 14: talk to Iota with a choice, walk through the south warp to Route 1, no console errors, no horizontal overflow. Screenshots read well; fixed the map label wrapping on iPhone.
- Known gaps: the overworld uses 2D canvas, not Pixi (noted in ARCH); encounters only show a placeholder note until B3/B4; no portraits or typewriter yet; NPC `faceBack` and flag saving are B2c; no transition fade between maps.
- Next: B2c (pixel dialogue box with portraits and typewriter, flags saved via `SaveService`, `faceBack`).

## 2026-11-03: B2c Dialogue box, flags, NPC turning
- Added `components/DialogueBox.tsx` (handheld window with animated 48x48 portrait that talks while typing, name tag, 45 cps typewriter, first tap/Z/A completes the page and the next advances, choices appear after typing, 44 px choice buttons), `lib/dialogue/flags.ts` (`flagSet`, `raiseFlags`), `faceNpc` in `lib/overworld/mover.ts`. `WorldCanvas` loads the save through `SaveService`, starts dialogue with the saved flags (Iota greets a returning trainer), writes raised flags back when a conversation ends, and the NPC turns to face the player. 2 new tests (193 pass).
- Verified: `npm run lint`, `typecheck`, `test`, `build`, `build:pages` pass. `scripts/smoke-play.mjs` (extended: typewriter, flag survives a reload, warp) passes on the static export at desktop and iPhone 14; screenshots show the portrait, readable text, Iota turned toward the player, no console errors, no horizontal overflow.
- Known gaps: two confirm presses within one frame can skip a page (the confirm handler reads the last rendered state); flags are only saved when a conversation ends; only Mainville dialogues exist.
- Next: B3 (battle stage).

## 2026-11-03: B3a Battle stage canvas
- Split B3 into B3a-B3c in `ROADMAP.md`; done: B3a.
- Added `lib/battle/stagefx.ts` (pure effect state: intro slide-in, 60 ms hit-stop, damage-scaled shake, HP drain tween, poses, damage numbers, verdict stingers; ignores non-positive frame gaps), `game/battle/backdrop.ts` (procedural meadow: sky, drifting clouds, hills, flowers, platforms), `components/BattleStage.tsx` (240x135 logical canvas at 3x, arrayling back sprite vs a purple recolour as the placeholder foe, lunges, HP boxes with hearts, ACCEPTED/WRONG ANSWER/TIME LIMIT/RUNTIME ERROR/COMPILE ERROR stingers) and `/dev/battle` with trigger buttons. 6 tests in `tests/stagefx.test.ts`; `scripts/smoke-battle.mjs`.
- Verified: `npm run lint`, `typecheck`, `test` (199 pass), `build`, `build:pages`. Smoke on the static export at desktop and iPhone 14: no console errors, no horizontal overflow; screenshots show readable HP boxes (hearts moved to their own row after overlapping the level), stinger and sprites. Fixed a flaky crash found by the smoke (a negative first-frame dt gave a negative frame index).
- Known gaps: the foe is a recoloured Arrayling placeholder; no per-move sprite effects, evolve play, text box or wipe (B3b); the layouts with editor and mobile tabs are B3c; no audio yet; the stage is 2D canvas, not Pixi.
- Next: B3b.

## 2026-11-03: B3b Battle text box, move effects, faint/evolve, wipe
- Extended `lib/battle/stagefx.ts` (move effects with expiry, wipe progress, typewriter message queue with skip/advance, `faint`/`evolve` poses) and added `game/battle/effects.ts` (5-frame 32x32 pixel effects: slash, burst, bolt, each with its own palette). `BattleStage` draws effects over the target, a handheld text box (typewriter, blinking advance cue), and a black-bar battle wipe; the player platform and HP box moved up so the text box never covers them. `/dev/battle` has Burst, Say, Next line, Foe faints and Evolve buttons. 7 new tests (206 pass).
- Verified: `npm run lint`, `typecheck`, `test`, `build`, `build:pages`; `scripts/smoke-battle.mjs` on the static export at desktop and iPhone 14: no console errors, no horizontal overflow; screenshots show the wipe opening, effects on the right targets, the evolve silhouette, foe fainting, and a readable text box.
- Known gaps: effects are generic per kind (no per-move art yet); the Arrayling evolve is still a flat silhouette pulse; text box wraps to two lines max and does not paginate; no audio.
- Next: B3c (desktop and mobile battle layouts with statement + editor).

## 2026-11-03: B3c Battle layouts (desktop split, mobile tabs)
- Added `lib/ui/battleTabs.ts` (tab list, `tabAfterJudge`, `stepTab`, `battleOutcome`: Run chips the foe by 25% and never costs a heart, a failed Submit costs one heart, an accepted Submit defeats the foe), `components/BattleLayout.tsx` (desktop: stage on top at 32% viewport height with statement and editor panes below; mobile: Stage/Problem/Code tab bar with ARIA tabs, arrow-key navigation, panes stay mounted so the editor keeps its state, Run/Submit bar always visible, verdict chip on the Code tab), `components/BattleArena.tsx` (stage + statement + editor + verdict wired to the judge and draft autosave) and `/dev/arena`. 8 new tests in `tests/battle-tabs.test.ts`; `scripts/smoke-arena.mjs`.
- Verified: `npm run lint`, `typecheck`, `test` (212 pass incl. content:verify), `build:pages`; smoke on the static export at desktop and iPhone 14: wrong submit shows the stinger, heart loss and text line; on iPhone submit jumps to Stage and the Code tab shows `[WA]`; no console errors, no horizontal overflow. Screenshots read well.
- Known gaps: on mobile the Stage tab has empty space under the stage (could show the verdict summary); the foe is still the placeholder recolour; no encounter flow yet (B4).
- Next: B4 (battle logic state machine).

## 2026-11-03: B4 Battle logic
- Added `lib/battle/damage.ts` (type multiplier x1.5/x1.0/x0.5 via `effectiveness`, rust cap 1.25, time bonus, `submitDamage` with group weights, hints and plan bonus, `rewards` for XP/Bits) and `lib/battle/machine.ts` (immutable Scout → Strategise → Plan → Code → Judging → Debrief machine: Run chips 25% once and never costs a heart, a failing Submit costs a heart, compile errors are free, a correct Plan shields one wrong submit, 0 hearts faints and queues the Rematch list, retreat, hints/editorial assisted flags, illegal transitions throw). Design choice: partial submits never reduce the foe below 1 HP; only a full AC defeats it. 22 tests in `tests/battle-logic.test.ts`.
- Verified: `npm run lint`, `typecheck`, `test` (234 pass), `build`, `build:pages`. No UI changes, so no screenshots.
- Known gaps: the machine is not yet wired into `BattleArena` (encounter flow, strategy picker UI come with B5/B6 content); the rematch list is only a flag until the SRS storage lands; `workable` (neutral) patterns are not yet in problem meta.
- Next: B5 (concept-card battles).

## 2026-11-03: B5 Concept-card battles
- Split B5 into B5a (logic + native generation) and B5b (UI); both done.
- Added `lib/cards/` (types for mcq, multi-select, predict, trace, compiler-error, Parsons, cloze; `gradeCard`; `pickDeck`, `parsonsShuffle`, `cardXp`), `lib/content/cardsNative.ts` (g++ compiles and runs each card: predict/trace output, the first real g++ error for compiler-error cards, solved Parsons and cloze programs; every accepted cloze alternative must behave identically; `generated.json` staleness is a test failure; `npm run content:gen` rewrites it), 8 seed R0 cards in `content/cards/R0/syntax.ts`, `components/CardBattle.tsx` (5-step deck, tap-to-place Parsons, inline cloze inputs, explanation after each answer, streak/XP results) and `/dev/cards`. 21 new tests in `tests/cards.test.ts` (255 total).
- Verified: lint, typecheck, test, build, build:pages; `scripts/smoke-cards.mjs` on the static export at desktop and iPhone 14: all card kinds answered, no console errors, no horizontal overflow. Screenshots caught and fixed font ligatures turning `<=` into a single glyph (disabled in code blocks) and an oversized cloze row on iPhone.
- Known gaps: cards are not yet wired into overworld wild encounters or the save/SRS; compiler-error diagnostics are g++ text (the in-browser judge uses clang); no card art or sound; only 8 seed cards (B6/B7 add the real sets).
- Next: B6 (Syntax Shores content, part 1).

## 2026-11-03: B6a Syntax Shores exercises, S1 (5 problems)
- Split B6 into B6a-B6d in `ROADMAP.md`; done: B6a.
- Added five full packages under `content/problems/R0/`: `ledger-digits` (digit sum, negative `%`, 64-bit), `wrap-dial` (floor modulo for negatives), `cargo-total` (`long long` accumulator, `accumulate(..., 0)` trap), `vowel-census` (case folding, `tolower` cast), `safe-midpoint` (`lo + (hi - lo) / 2`). Each has reference, brute, 2-3 wrong solutions, a seeded generator, generated `tests.json`, a 3-rung hint ladder and a house-style editorial.
- Verified: `CONTENT_WRITE=1 npx vitest run tests/content-problems.test.ts` (all 9 pass natively with g++: reference equals brute on random cases, every wrong solution rejected); full lint/typecheck/test/build/build:pages results below in the commit. No UI changes, so no screenshots.
- Known gaps: the problems are not reachable from the game yet (no encounter or lesson wiring); no S2 problems, lessons or cards yet.
- Next: B6b (five S2 exercises).

## 2026-11-03: B6b Syntax Shores exercises, S2 (5 problems)
- Added five full packages under `content/problems/R0/`: `toll-booth` (if/else-if chains with inclusive range boundaries), `charge-meter` (`continue`/early `return`, 64-bit accumulator and limit), `shelf-rank` (pass by `const vector<int>&`; the by-value wrong solution and the linear-scan one both time out on the perf group), `echo-chamber` (recursion that halves the exponent, depth ~60; the one-call-per-bounce recursion overflows the stack at 10^18), `pocket-calendar` (`static` member helper, `static const` table, three-layer leap rule). Each has reference, brute, 3-4 wrong solutions, seeded generator, generated `tests.json`, a 3-rung hint ladder and a house-style editorial.
- Design note: no S2 problem relies on mutable `static` state, because the judge runs all tests of a problem in one process and persistent state would leak between tests; `static` is taught through the static member function and the once-initialised static local table.
- Verified: `CONTENT_WRITE=1 npx vitest run tests/content-problems.test.ts` (14 pass natively with g++: reference equals brute on random cases, every wrong solution rejected), `npm run lint`, `typecheck`, `test` (265 pass), `build`, `build:pages`. No UI changes, so no screenshots.
- Known gaps: the problems are not reachable from the game yet (no encounter or lesson wiring); `echo-chamber` uses `long long` parameters (the harness supports them) but its stack-overflow wrong solution behaves differently under WASM clang than under native g++, which is only a rejection-path concern.
- Next: B6c (S1 lesson screens and 15 S1 cards).

## 2026-11-03: B6c S1 lesson screens and 15 S1 cards
- Added `lib/lessons/` (typed blocks: text, code with optional native run, idiom, pitfall, interview; `verifyLessons`), three S1 lessons in `content/lessons/R0/s1.ts` (first program, types/ranges/overflow, division/modulo/conversions; 7 pages), `components/LessonScreen.tsx` (paged handheld window, real compiled output under runnable listings, then the lesson's practice cards and linked exercises) and `/dev/lesson`. 15 new S1 cards in `content/cards/R0/s1.ts` (all seven kinds); outputs and g++ diagnostics are generated natively into `generated.json`. `/dev/cards` now plays only the 8 seed cards so its smoke stays stable. New `tests/lessons.test.ts`; `scripts/smoke-lesson.mjs`.
- Verified: `npm run lint`, `typecheck`, `test` (284 pass, includes native g++ verification of cards, lessons and problems), `build:pages`; smokes on the static export at desktop and iPhone 14: all lessons paged, practice reached, card smoke still passes, no console errors, no horizontal overflow. Screenshots read well (long code comments scroll inside the listing on iPhone).
- Known gaps: lessons and cards are not wired into the overworld/progression yet; card diagnostics are g++ text, not clang; the exercise links are plain labels until the encounter flow exists.
- Next: B6d (S2 lesson screens and 15 S2 cards).

## 2026-11-03: B6d S2 lesson screens and 15 S2 cards (B6 complete)
- Added three S2 lessons in `content/lessons/R0/s2.ts` (branches and loops; functions and how arguments travel; recursion, call stack and static; 6 pages, 6 runnable listings with natively computed output) and 15 S2 cards in `content/cards/R0/s2.ts` (all kinds: switch fallthrough, dangling else, break/continue trace, switch types, jump-over-initialisation and const-ref compiler errors, by-value TLE, reference vs value, overload resolution, default-argument cloze, recursion trace, missing base case, static local, digit-sum Parsons). Outputs and g++ diagnostics regenerated into the `generated.json` files. New tests in `tests/lessons.test.ts` (S2 listing outputs, every S2 card practised by exactly one S2 lesson).
- Verified: `npm run lint`, `typecheck`, `test` (301 pass, includes native g++ checks), `build`, `build:pages`; `scripts/smoke-lesson.mjs` on the static export (served under `/algo-clash`) at desktop and iPhone 14 across all six lessons: no console errors, no horizontal overflow; screenshots show readable listings, computed output panels and practice cards.
- Known gaps: lessons, cards and exercises are not wired into the overworld/progression yet; card diagnostics are g++ text, not clang.
- Next: B7 (Syntax Shores part 2, S3-S4); it is large, so split it into sub-boxes first.

## 2026-11-03: B7a Syntax Shores exercises, S3 (5 problems)
- Split B7 into B7a-B7d in `ROADMAP.md`; done: B7a.
- Added five full packages under `content/problems/R0/`: `grid-turn` (2D `vector` shape, non-square transpose), `run-squash` (erase cost; `erase(unique(...))`; erase-in-loop TLE), `field-split` (`find` + `substr(pos, len)`, empty fields; `getline` drops the trailing empty field), `letter-tally` (`c - 'a'` buckets, `tolower` with `unsigned char`, ASCII neighbours of the letter ranges), `overlap-count` (`find` with a start position, overlap by advancing 1, per-step `substr` copy TLE). Each has reference, brute, 3 wrong solutions, seeded generator, generated `tests.json`, hints and editorial.
- Build fix: the 14 MB `grid-turn` test file made Tailwind's source scan hang Turbopack's PostCSS step (`npm run build` timed out). Added `@source not "../content/problems";` to `app/globals.css` and cut grid-turn perf to 100k cells.
- Verified: `npm run lint`, `typecheck`, `test` (306 pass, includes native g++ verification), `build`, `build:pages`. No visual changes, so no screenshots.
- Known gaps: problems not reachable from the game yet; no S3 lessons/cards (B7c).
- Next: B7b (seven S4 exercises).

## 2026-11-03: B7b Syntax Shores exercises, S4 (7 problems)
- Added seven full packages under `content/problems/R0/`: `rank-roster` (struct with constructor and `operator<`, sort), `drop-negatives` (`ListNode`, dummy head, `nullptr`), `middle-link` (count then walk), `tree-height` and `leaf-sum` (`TreeNode`, null base case), `step-counter` (first design-format problem: member initialiser list, `this->` shadowing bug, clamp), `forge-chain` (`new` plus tail pointer). Each has reference, brute, 3-4 wrong solutions, seeded generator, generated `tests.json`, hints and editorial.
- Added `lib/content/treegen.ts` (seeded random/skewed/complete tree level-order literals for generators).
- Verified: `CONTENT_WRITE=1 npx vitest run tests/content-problems.test.ts` (26 pass natively with g++), `npm run lint` (2 unused-import warnings in gens), `typecheck`, `test` (313 pass), `build`, `build:pages`. No visual changes, so no screenshots. CI/deploy confirmation skipped: not required by the run notes' quota period was over, but not checked this run.
- Known gaps: problems not reachable from the game yet; `step-counter` and `rank-roster` tests.json are 7-11 MB (large; consider trimming perf sizes); S3/S4 lessons and cards pending.
- Next: B7c (S3 lesson screens and 15 S3 cards).

## 2026-11-03: B7c S3 lesson screens and 15 S3 cards
- Added three S3 lessons in `content/lessons/R0/s3.ts` (vectors and grids; strings, characters and costs; splitting text; 5 pages, 10 runnable listings with natively computed output) and 15 S3 cards in `content/cards/R0/s3.ts` (constructor forms, reserve/resize, indexing, unsigned `size()`, 2D init, erase cost, `auto&`, const-ref error, `substr`, `find`/`npos`, char arithmetic, `to_string`/`stoi`, `substr` TLE, cloze, Parsons). Outputs and g++ diagnostics regenerated into the `generated.json` files. New S3 tests in `tests/lessons.test.ts` (listing outputs; each S3 card practised by exactly one S3 lesson). Hand-typed expectations were wrong in three places and the native results corrected them, which is the point of computing them.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `test` (330 pass, native g++), `build`, `build:pages`; `scripts/smoke-lesson.mjs` on the static export at desktop and iPhone 14 across all nine lessons: no console errors, no horizontal overflow; screenshots readable.
- Known gaps: lessons, cards and exercises are not wired into the overworld/progression yet; card diagnostics are g++ text, not clang.
- Next: B7d (S4 lesson screens and 15 S4 cards).

## 2026-11-03: B7d S4 lesson screens and 15 S4 cards (B7 complete)
- Added three S4 lessons in `content/lessons/R0/s4.ts` (structs, constructors, initialiser lists and `operator<`; ListNode, nullptr, dummy head and `new`; TreeNode, the null base case and `class Solution`; 6 pages, 7 runnable listings with natively computed output) and 15 S4 cards in `content/cards/R0/s4.ts` (all kinds: access defaults, member init order, shadowed parameter, suppressed default constructor, `operator<` cloze, nullptr, list-walk trace, dummy head, `new` assigned to an object, list-append Parsons, tree height, dot vs arrow, missing null base case, leaf cloze, private `Solution` method). Outputs and g++ diagnostics regenerated into the `generated.json` files; the `new` diagnostic differed from my guess until the constructor was made `explicit`, found by the native run. All seven S4 exercises are linked from the lessons; new tests in `tests/lessons.test.ts`.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `test` (347 pass, native g++), `build`, `build:pages`; `smoke-lesson.mjs` and `smoke-cards.mjs` on the static export at desktop and iPhone 14: no console errors, no horizontal overflow. Screenshots caught raw `**bold**` and backticks in card prompts (the renderer only formats inline backticks in lesson text); removed.
- Known gaps: lessons, cards and exercises are not wired into the overworld/progression yet; card diagnostics are g++ text, not clang.
- Next: B8 (The Forge v1).

## 2026-11-03: B8a Forge logic and the first scroll
- Split B8 into B8a (logic + content, done) and B8b (`/forge` UI).
- Added `lib/forge/` (`types.ts`; `cloze.ts`: seeded tokenizer-based masks at 30 %/70 %, comments/keywords never blanked, `diffFills` hint; `progress.ts`: tier unlocking, Trace pass at 4 of 5, status new → forging → inscribed → ingrained, Ingrained = two Blank passes under par at least two days apart). First scroll `content/scrolls/accumulate.ts` (annotated template, common bugs) judged by the new full package `content/problems/R0/pouch-sum` (reference, brute with `__int128`, 4 wrong solutions, seeded gen, hints, editorial) and 5 trace cards in `content/cards/R0/forge.ts` with g++-computed outputs. GDD §6.4 records the rules and that a scroll is a problem package plus scroll metadata.
- Verified: `CONTENT_WRITE=1` problem and card generation, `npm run lint` (2 existing warnings), `typecheck`, `npm test` (368 pass, native g++; template equals the reference, mask round-trips for 25 seeds x 2 ratios), `build`, `build:pages`. No UI changes, so no screenshots. CI/deploy not checked (Actions status was not queried this run).
- Known gaps: no UI yet, progress not persisted, only one scroll (CUR §4 Core scrolls come with their regions).
- Next: B8b (`/forge` UI).

## 2026-11-03: B8b The Forge UI (B8 complete)
- Added `/forge` (`app/forge/page.tsx`, `components/ForgeScreen.tsx`): scroll list with status chips and tier pips; per scroll the four tiers with unlocking (Trace: annotated template + 5 natively computed trace cards, pass at 4/5, common bugs; Cloze 30 % / 70 %: seeded masks with inputs, judged by the real compiler and hidden tests, red outlines as a hint only; Blank: statement, timer vs par, editor, Submit judged by `judgeProblem`, status Inscribed, Under par flag). Progress persists in the save (`CoreSave.forge`, sanitised; no version bump since absent means `{}`). `content/scrolls/kits.ts` holds spec/statement/starter and lazily imports the 3 MB tests (own chunk); test asserts the statement equals `problem.md`.
- Fixed a mobile layout bug found by the smoke: `CardBattle` panels grew to their code's width (`w-full min-w-0` added).
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (369 pass), `build`, `build:pages`; new `scripts/smoke-forge.mjs` on the static export at desktop and iPhone 14: locked tiers, failed trace, passed trace, wrong then right fills in both clozes (judge rejects wrong, accepts reference), Blank AC with the reference, status Inscribed persisted across reload, no console errors, no horizontal overflow. Screenshots read well.
- Known gaps: Forge is not linked from the overworld yet; Ingrained needs two days so is only unit-tested; scroll results do not feed SRS yet (C1); CI/deploy status not checked this run.
- Next: B9 (Mainville Gym).

## 2026-11-03: B9a Gym logic and Syntax Shores gym content
- Split B9 into B9a (logic + content, done), B9b (leader sprite + backdrop) and B9c (gym UI, badge, victory/evolution scenes).
- Added `lib/gym/` (`types.ts`, `machine.ts`): the 8-item recognition blitz (20 s each, late answers count as misses), foe shield (start 4, hit -1, miss +1, max 6), the phase-2 head start (8 HP per shield point broken), core then signature phase flow, faint = retry that phase, retreat = abandon, badge + Compiler Shard reward, seeded `shuffledOptions`. Content `content/gyms/r0.ts`: Warden Brace, Lighthouse Badge, 8 original blitz items (2 review), core `run-squash`, signature `step-counter`, twist "Warnings are errors" (-Wall -Wextra -Werror; applied in B9c). GDD §5.5 records the rules.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (381 pass, incl. 12 new gym tests), `build`, `build:pages`. No UI changes, so no screenshots.
- Known gaps: all R0 problems are Easy, so the gym's core/signature problems are the hardest existing ones, not a true medium/hard; consider a dedicated medium + follow-up for the gym in B9c; the -Werror twist is not wired into the judge yet.
- Next: B9b (Warden Brace sprite and gym backdrop).

## 2026-11-03: B9b Warden Brace sprite and gym backdrop
- Added `game/sprites/warden.ts`: Warden Brace, 96x96 shaded pixel art (navy coat ramp, brass lamp-staff, cap lantern, `{ }` belt buckle) with idle (4), attack (4: wind-up, swing with light beam, flash, recover), hurt (white flash + recoil) and faint (sink, staff drops, fade) animations. Added `drawGymBackdrop` and `GYM_PLATFORMS` in `game/battle/backdrop.ts` (dusk sea, striped lighthouse with sweeping beam, rocky ledges; foe ledge lowered for the 96px leader) and `components/GymScene.tsx`; both are previewed on `/dev/sprites`. New `tests/warden-sprite.test.ts`.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (384 pass), `build`, `build:pages`; Playwright on the static export at desktop and iPhone 14: no console errors, no horizontal overflow; screenshots read well. Fixed a negative-frame-index crash in GymScene found by the smoke. CI/deploy confirmation is normally required now (quota period ended 2026-11-01) but is checked below/next run.
- Known gaps: Warden has a front view only (leaders face the player); no evolve animation (not needed for leaders); the gym battle UI is not built yet.
- Next: B9c (gym UI, badge, victory and evolution scenes).

## 2026-11-03: B9c Gym UI (`/gym`)
- Added `/gym` (`components/GymScreen.tsx`): Warden Brace intro on the lighthouse backdrop, the 8-item recognition blitz (20 s timer bar, shield pips, per-item "why"), a Phase 2 card showing the head start, the core battle (`run-squash`) and the signature battle (`step-counter`) through `BattleArena`, retry after a faint (blitz kept), retreat (two-tap), badge screen with Rematch. The -Werror twist is real: the signature round compiles with `-Wall -Wextra -Werror` in the WASM clang (an unused variable shows as a compile error that costs no heart). A win persists `badge:*`, `gym:*:won` and `compilerShards` in the save flags (`lib/gym/progress.ts`, idempotent). `BattleArena` gained `onResult`/`foeStartHp`/`compileFlags` and tracks hearts; `BattleStage` gained `foeStart`. `content/gyms/kits.ts` holds statements/starters (tested equal to `problem.md`). GDD §5.5 updated.
- **Judge bug fixed:** `public/judge/run-worker.js` capped the whole batch's stdout at 1 MiB and silently dropped the rest, so big problems (Step Counter's perf tests) got empty output and a bogus WA in the browser even with the reference solution. Cap is now 48 MiB and exceeding it is an RE "output limit exceeded". Found by the gym smoke.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (387 pass), `build`, `build:pages`; new `scripts/smoke-gym.mjs` on the static export at desktop and iPhone 14: full run (7/8 blitz, core AC, -Werror CE, signature AC, badge, persisted on reload), no console errors, no horizontal overflow. Screenshots read well (fixed tiny pixel-font option text and an oversized scene during the blitz).
- Known gaps: the battle stage still shows the recoloured Arrayling as the foe (not Warden/lighthouse); no victory/evolution scene; `/gym` is not linked from the title/overworld; the editor shows doubled blank lines when code is inserted via Playwright (not investigated).
- Next: B9d (stage polish, victory + evolution scene, link to `/gym`).

## 2026-11-04: B9d1 Gym stage uses Warden Brace and the lighthouse
- Split B9d into B9d1 (done) and B9d2 (victory scene + Arrayling evolution animation).
- `BattleStage` gained `scene: "meadow" | "gym"`: the gym scene draws the lighthouse backdrop and `GYM_PLATFORMS`, shows Warden Brace (96x96) as the foe with idle/attack/hurt/faint (falls back to idle for missing poses), anchors effects and damage numbers to the leader, and moves the player's HP box under the foe's box so it no longer covers the leader. `BattleArena` takes `scene` and uses a gym intro line; `GymScreen` passes `scene="gym"`. The title page links to `/gym/` and `/forge/`.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (387 pass, native g++), `build`, `build:pages`; `smoke-gym.mjs` on the static export at desktop and iPhone 14 (battle-stage screenshot added; full gym run still passes), no console errors, no horizontal overflow. Screenshots: Warden on the ledge with the lighthouse behind, HP boxes clear of the sprite, readable on mobile. Screenshot-driven fixes: HP box overlap, wild-creature intro text.
- CI/deploy: quota period is over; confirmation attempted below by the routine (no `gh`; see final summary).
- Known gaps: the intro message box hides the lower half of the Arrayling until it fades; no victory/evolution scene yet; title links are plain buttons.
- Next: B9d2.

## 2026-11-04: B9d2 Evolution scene and Vectorling (B9 complete)
- Added the Arrayling's stage-2 form `game/sprites/vectorling.ts` (64x64, front + back, idle/attack/hurt/faint/evolve: five cells with a dashed ghost "capacity" slot, gold three-spike crest, teal ramp), the pure evolution timeline `lib/evolution/timeline.ts` (intro, accelerating silhouette flips, flash, reveal; reduced-motion skips to the end) and `lib/evolution/progress.ts` (`stage:<species>` save flag, idempotent, never lowers). `components/EvolutionScene.tsx` draws it on a canvas (night sky, rings, sparkles, Skip/Continue). `GymScreen` saves the win plus stage 2 together and shows the scene only on the first badge; the end screen reports the new form. Vectorling and the scene are on `/dev/sprites`. GDD §5.5 updated.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (395 pass, native g++), `npm run build`, `build:pages`; `smoke-gym.mjs` extended (evolution morph + finished screens) on the static export at desktop and iPhone 14: full gym run, no console errors, no horizontal overflow. Screenshots read well. The smoke caught a real bug: rAF timestamps earlier than `t0` made the frame index negative (`drawImage` TypeError); clamped.
- Known gaps: the Vectorling is not yet used in battles or the party UI (the party/overworld integration comes with C-phase systems); the scene has no audio (B10).
- Next: B10 (Audio v1).

## 2026-11-04: B10 Audio v1
- Added `lib/audio/`: tracker format and expander (`tracker.ts`), two original songs (Mainville theme in C major, battle theme in A minor, 4 bars x 16 steps, square lead + triangle/saw bass + noise hat), SFX data (menu, hit, hurt, AC fanfare, WA thud, TLE ticks, CE glitch, level-up), device prefs with sanitising (`prefs.ts`) and the lazy WebAudio engine (`engine.ts`: created on the first gesture, look-ahead scheduler, music and SFX buses, no clicks). UI: `AudioDock` (speaker button on every page with Sound switch and Master/Music/Effects sliders, 44 px targets; every `.px-btn` press plays the menu blip), `useMusic`/`Music` (stacked claims). Wired: title and overworld play Mainville; battles and the gym play the battle theme; submit plays the verdict stinger, hits and hurts play effects; badge win and evolution reveal play the level-up jingle. GDD §10 updated.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (405 pass, 10 new audio tests), `build`, `build:pages`; new `scripts/smoke-audio.mjs` with a spy AudioContext on the static export at desktop and iPhone 14 (no context before a gesture, music keeps scheduling, mute zeroes both buses and persists across reload, menu blip on press, no console errors, no overflow); `smoke-gym.mjs` still passes. Screenshots of the sound panel read well after fixing a see-through background.
- Known gaps: sound was verified through a spy context and unit tests, not by ear; no region-specific songs yet (one per region comes with later regions); no tab-hidden auto-pause; SFX volume is not normalised by listening tests.
- CI/deploy: Actions quota note ended 2026-11-01, but `gh` is unavailable here, so CI/deploy status was not confirmed this run.
- Next: B11 (vertical-slice polish pass).

## 2026-11-04: B11a Slice screenshot tour and header overlap fix
- Split B11 into B11a (done), B11b (play the slice end to end and fix the flow gaps) and B11c (slice review entry).
- Added `scripts/tour.mjs` (screenshots title, `/play`, `/forge`, `/gym` and the dev pages at desktop and iPhone 14, reports console errors and horizontal overflow). Reference shots are in `docs/slice/`.
- Slice observations so far: the title, overworld, gym intro and forge list read well and have 44 px targets. Rough edge found and fixed: on iPhone the fixed sound button covered the "Back to the map" link (Forge), the Leave button (Gym) and the Mainville bar. Those headers now reserve 3.5 rem on the right.
- Observed for B11b: the overworld has only Mainville with no door or NPC leading to the lesson, forge or gym (they are reachable only through title buttons); the forge screen is a single scroll; lessons and cards are not wired into progression.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (405 pass), `npm run build`, `build:pages`; `tour.mjs` on the static export: no console errors, no horizontal overflow at either size; screenshots reviewed.
- CI/deploy: `gh` is unavailable in this environment, so CI and the Pages deploy were not confirmed (the Actions quota period ended 2026-11-01).
- Next: B11b.

## 2026-11-04: B11b1 Overworld doors to Forge and Gym
- Split B11b into B11b1 (done) and B11b2 (lesson entry, progression wiring). Maps gained `doors` (`DoorDef`: tile, href, label, tag; validated by `parseMap`); `tickWorld` raises a `door` event when a step ends on a door tile; `WorldCanvas` shows the toast, navigates with the router and draws FORGE/GYM tags above the doors. Mainville: north house door -> `/forge/`, west house door -> `/gym/`. GDD unchanged.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (407 pass), `build`, `build:pages`; new `scripts/smoke-doors.mjs` on the static export at desktop and iPhone 14: both doors navigate, no page errors. Screenshots: tags readable, doors visible.
- CI/deploy: `gh` is unavailable here, so not confirmed.
- Known gaps: no lesson entry point yet; Forge/Gym have no door back to the map beyond their own links.
- Next: B11b2.

## 2026-11-04: B11b2 The Academy (`/learn`) and lesson progress
- Added a third Mainville building (east house, LEARN door at 12,5) leading to `/learn/`; the villager moved to keep the path clear; a LEARN button on the title. `components/LessonsScreen.tsx` lists the 12 lessons (section, summary, Read/Next/New chip, "N of 12 lessons read · up next") and opens `LessonScreen`; reaching the practice page fires the new `onComplete` and persists `lesson:<id>:done` in the core save flags via pure `lib/lessons/progress.ts` (idempotent; `nextLesson` follows curriculum order).
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (409 pass, native g++), `npm run build`, `build:pages`; new `scripts/smoke-learn.mjs` on the static export at desktop and iPhone 14 (walk to the door, read a lesson through, progress survives reload, no console errors, no overflow); `smoke-doors.mjs` still passes. Screenshots: LEARN tag and door readable, list readable on mobile.
- CI/deploy: `gh` is unavailable here, so Actions status was not confirmed.
- Known gaps: cards practised inside lessons and the forge do not feed SRS yet (C1); the gym is not gated on lessons.
- Next: B11c (slice review entry in PROGRESS.md).

## 2026-11-04: B11c Slice review (B11 complete)
- `scripts/tour.mjs` now includes `/learn`; reference shots in `docs/slice/` refreshed (title, play, learn, forge, gym, dev pages; desktop and iPhone 14), shot from the static export served under `/algo-clash`.
- **Slice review.** Feels good: the title's Start/Learn/Gym/Forge hub; Mainville with FORGE/GYM/LEARN doors; the pixel UI and 44 px targets on iPhone; the gym with Warden Brace and the evolution scene; audio dock on every page.
- Feels weak / next: lesson, forge and gym progress are not yet linked (the gym is not gated on lessons; cards do not feed SRS, so C1 is next); the party and Vectorling are not used in battles; one region only; the overworld has no NPC quest pointing at the Academy; audio unverified by ear; the Forge is one long scroll.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (409 pass, native g++), `npm run build`, `build:pages`; `tour.mjs`: no console errors, no horizontal overflow at either size; screenshots reviewed. No new content, so `content:verify` unchanged.
- CI/deploy: `gh` is unavailable here, so not confirmed.
- Next: C1 (SRS and mastery).

## 2026-11-04: C1 SRS and mastery
- Added `lib/srs/` (pure, clock-free): `scheduler.ts` (six tiers unseen→ingrained, `applyAttempt`, `markSeen`, `dueItems`; only due unassisted solves count as spaced, assisted solves reschedule +1 day without advancing, failed reviews lapse one tier), `rust.ts` (rust levels 0-2, ×1.25 multiplier cap), `aggregate.ts` (item score, weighted pattern mastery, Structling level = avg move mastery × 10). Save schema: `MasteryState` widened (legacy `solved`/`rusty` normalised by `tierOf`), optional `spacedSolves`/`firstSolvedAt` sanitised; no version bump needed. GDD §6.2 updated with the exact rules.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (424 pass, 15 new in `tests/srs.test.ts` incl. 300 seeded random-history property runs), `npm run build`, `build:pages`. No visual change, so no screenshots; `content:verify` unchanged (no content).
- CI/deploy: `gh` is unavailable here, so Actions/Pages status was not confirmed.
- Known gaps: nothing calls `applyAttempt` yet (battle/forge/lesson wiring and the sprite rust overlay land with C2/C3/C5); the Interview ×1.25 mastery weight is not modelled.
- Next: C2 (Daily Rift).

## 2026-11-04: C2a Daily Rift planner
- Added pure `lib/rift/` (`planRift`, `advanceStreak`, `visibleStreak`, `riftReward`, cleared-room bitmask helpers): a deterministic five-room plan seeded by the UTC day (round-robin due reviews, blitz cards, frontier problem, debug card, optional bonus hard). GDD §6.3 updated with the exact rules. Split C2 into C2a (done) and C2b (the `/rift` screen).
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (433 pass, 9 new in `tests/rift.test.ts`), `npm run build`, `build:pages`. No visual change, so no screenshots; no new content, so `content:verify` unchanged.
- CI/deploy: `gh` is unavailable here, so Actions/Pages status was not confirmed.
- Known gaps: no UI yet; the card catalog has no `debug` cards tagged, so room 4 is empty until C2b tags the compilerError cards.
- Next: C2b.

## 2026-11-04: C2b Daily Rift screen
- Added `lib/rift/progress.ts` (`applyRoomClear` pays the Bits difference once and advances the streak on completion; `applyRiftProblem` feeds `applyAttempt`), `components/RiftScreen.tsx` + `app/rift/page.tsx` (day, streak, today's earnings, five room cards, Enter/Cleared/skipped states; card rooms via `CardBattle`, problem rooms via `BattleArena`), and a DAILY RIFT button on the title. Debug room = the `compilerError` cards. GDD §6.3 updated; new box C2c (full problem catalog).
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (436 pass), `npm run build`, `build:pages`; new `scripts/smoke-rift.mjs` on the static export at desktop and iPhone 14 (blitz room cleared with all five card kinds, 10 Bits paid, persisted over reload, no console errors, no overflow). Screenshots reviewed: readable, 44 px targets.
- Known gaps: the problem rooms (fresh/reviews/bonus) were not driven end to end in the browser (they need the WASM compiler) and can only serve the two gym-kit problems until C2c; no completion fanfare screen yet; per-problem seconds are passed as 0.
- CI/deploy: `gh` is unavailable here, so CI and the Pages deploy were not confirmed.
- Next: C2c.

## 2026-11-04: C2c Rift problem catalog
- `npm run catalog:gen` (`scripts/gen-catalog.mjs`) writes `content/gyms/catalog.ts`: every problem package (26 across R0/R3/R6) with its meta, embedded `problem.md` statement and lazy `tests.json`. New pure `lib/judge/starter.ts` builds editor starters from the driver spec. `RiftScreen` now plans from the full catalog (real region, difficulty, prerequisites), builds the battle from it, and passes real elapsed seconds and the problem's `parSeconds` to `applyRiftProblem`. Foe level follows difficulty (E 8, M 18, H 30). Gym kits are unchanged.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (440 pass, 4 new in `tests/catalog.test.ts` incl. a stale-catalog check), `npm run build`, `build:pages`; `smoke-rift.mjs` on the static export at desktop and iPhone 14: all checks ok, no console errors, no overflow; iPhone screenshot reviewed. `content:verify` unchanged (no new content).
- CI/deploy: Actions quota note no longer applies (after 2026-11-01), but `gh` is unavailable here, so CI/Pages status was not confirmed.
- Known gaps: problem rooms still not driven end to end in the browser (need WASM compile); after adding a problem, run `npm run catalog:gen` (the test fails if stale).
- Next: C3 (party and moves).

## 2026-11-04: C3 Party, move loadouts and Structdex
- Added `content/moves.ts` (one move per scroll, mastery tied to the scroll's problem), `content/structlings.ts` (Arrayling, Vectorling), pure `lib/party/loadout.ts` (equip/unequip, max 4 moves, unlearned moves refused, ghost moves ignored) and `lib/party/dex.ts` (evolution lines, current form, Structdex status). Save gained optional `loadouts` (sanitised, no version bump). New `/party` screen (party & moves tab with sprite, level from `structlingLevel`, 4 slots; Structdex tab with silhouettes for unmet species) and a PARTY & DEX title button. GDD §5.2 notes the saved loadout.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (450 pass), `npm run build`, `build:pages`; new `scripts/smoke-party.mjs` on the static export at desktop and iPhone 14: all ok, no console errors, no overflow; screenshots reviewed (readable, 44 px targets). No new problems, so `content:verify` unchanged.
- CI/deploy: `gh` is unavailable here, so Actions/Pages status was not confirmed.
- Known gaps: equipping was not driven in the browser (needs an inscribed scroll in IndexedDB; covered by unit tests); only one move and one party member exist so far; moves are not yet used in battle Strategise.
- Next: C4 (Debrief and Solution Journal).

## 2026-11-04: C4a Journal logic and storage
- Split C4 into C4a (done), C4b (catalog embeds editorial + reference; Debrief after a win) and C4c (`/journal` screen). New pure `lib/journal/`: `editorial.ts` (section parser, debrief ordering, innerHTML-free inline tokenizer), `diff.ts` (LCS line diff + stats), `entry.ts` (`JournalEntry`, sanitiser, search by id/title/pattern/code, `previousEntry`). Save: `journal` store (IndexedDB v2 upgrade branch, `addJournal`/`listJournal` on the backend, `SaveService.recordJournal/journal`, included in export/import; older exports without it still import).
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (462 pass; new `tests/journal.test.ts` parses all 26 shipped editorials into the 8 house sections, 200-case diff reconstruction property test, persistence round trip), `npm run build`, `build:pages`. No visual change, so no screenshots; no new content, so `content:verify` unchanged.
- CI/deploy: `gh` is unavailable here, so Actions/Pages status was not confirmed.
- Known gaps: nothing writes journal entries yet (C4b); elaborative-prompt content format still to be defined (plan: optional `prompt.json` per problem, validated by a test).
- Next: C4b.

## 2026-11-04: C4b Debrief after a win
- Catalog now embeds each problem's `editorial.md`, reference `solution.cpp` and an optional `prompt.json` (elaborative question; authored for `cargo-total` and `crate-brackets`, validated by `promptIssues`). New pure `lib/journal/prompt.ts`. New `components/DebriefPanel.tsx`: time vs par, hearts left, quick-check question with explanation, collapsible line diff of your code vs the reference, and the editorial in debrief order. `BattleArena` shows the Debrief after a win for any catalog problem; Continue writes the journal entry (hints/assisted are 0/false until C5) and then reports the win to Gym/Rift.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (466 pass), `npm run build:pages`; `smoke-gym.mjs` (updated to click through the Debrief) on the static export at desktop and iPhone 14: all pass, no console errors, no overflow; both Debrief screenshots reviewed (readable, 44 px targets). `content:verify` unchanged (no new problems).
- Env note: `npm ci` here installed only the musl SWC binary; `npm install --no-save --no-package-lock @next/swc-linux-x64-gnu@16.4.3` fixes `next build` locally.
- CI/deploy: `gh` is unavailable here, so Actions/Pages status was not confirmed.
- Known gaps: only 2 of 26 problems have an elaborative prompt; the Debrief is not shown for non-catalog problems; the journal entry is saved on Continue only.
- Next: C4c (`/journal` screen).

## 2026-11-04: C4c Solution Journal screen (C4 complete)
- New `/journal` page (`components/JournalScreen.tsx`): newest-first list of accepted solutions (title, UTC date, time, hints, assisted, patterns), search by problem/pattern/code, and per entry three views: your code, diff vs your previous attempt of the same problem, diff vs the reference. Empty state links to Gym/Rift. Shared `components/DiffView.tsx` now also renders the Debrief diff. JOURNAL button on the title.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (466 pass), `build:pages`; new `scripts/smoke-journal.mjs` (seeds IndexedDB, checks list/search/both diffs/first-attempt note, no console errors, no overflow) and `smoke-gym.mjs` on the static export at desktop and iPhone 14: all pass; iPhone screenshot reviewed (readable, 44 px targets). No new content, so `content:verify` unchanged.
- CI/deploy: `gh` is unavailable here, so Actions/Pages status was not confirmed.
- Known gaps: journal entries have no delete/export button (export exists in the save service); no link from Debrief or map to the journal; no pagination for very long journals.
- Next: C5 (hints and items).

## 2026-11-05: C5a/C5b Items, Mart logic and the hint ladder
- New pure `lib/items/`: `hints.ts` (parse `hints.md` into the 3 rungs), `items.ts` (four items with prices and carry caps, `buy`/`consume`, one-time starter kit of 3 Hint Tokens, `isAssisted` rule, `applyCompassPenalty`, `rematchNow`). Save gained a sanitised `inventory` (no version bump). The catalog now embeds `hints.md`. `BattleArena` shows a `HintPanel` (collapsed by default; each rung costs one token read-modify-written to the save; the 3rd rung warns that the win becomes assisted) and reports `{hintsUsed, assisted}` to its caller and the journal. The Rift reloads the save after a battle (so spent tokens are not overwritten) and passes `assisted` into `applyRiftProblem`. GDD §6.6 updated.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (477 pass incl. 11 new in `tests/items.test.ts`, which also asserts all shipped problems have a full ladder), `build:pages`; new `scripts/smoke-hints.mjs` (starter kit, 3 reveals, tokens persist over reload, no console errors, no overflow) and `smoke-rift.mjs`, `smoke-journal.mjs` on the static export at desktop and iPhone 14. The first screenshot showed the open ladder squeezing the editor to one line, so revealed hints now scroll in an 18dvh box; re-checked on iPhone. `smoke-rift.mjs` selector widened (today's card used `aria-label=choices` with `role=radiogroup`).
- CI/deploy: `gh` is unavailable here, so Actions/Pages status was not confirmed.
- Known gaps: Debug Lens and Complexity Compass are logic-only (no per-problem complexity data yet); Gym does not yet pass `assisted` into its mastery write; no Mart screen; the 3 starter tokens do not refill except via the Mart (C5c).
- Next: C5c (`/mart`).

## 2026-11-05: C5c Mart screen
- New `/mart` page (`components/MartScreen.tsx`): Bits balance, the four items with price, carry cap, count held and the honest mastery cost, BUY buttons (disabled when short of Bits or at the cap) that read-modify-write the save through `buy()`, and a MART button on the title (third in the second row). Reasons for refusals are shown in a status line.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (477 pass), `build:pages`; new `scripts/smoke-mart.mjs` on the static export at desktop and iPhone 14: seeded 50 Bits, bought a Hint Token and a Rematch Ticket, balance and counts persisted over reload, disabled states, no console errors, no overflow. iPhone screenshots of `/mart` and the title reviewed: readable, 44 px targets. `content:verify` unchanged (no new content).
- CI/deploy: `gh` is unavailable here, so Actions/Pages status was not confirmed.
- Known gaps: no purchase animation or sound; no sell/refund; Bits earning is only via battles and the Rift.
- Next: C5d (Debug Lens and Complexity Compass in the battle; per-problem `complexity` field).

## 2026-11-05: C5d Complexity Compass and per-problem complexity
- `ProblemMeta.complexity` ({time, space}) added to all 26 problems; new `validateComplexityClaim` (run by `content:verify` and a catalog test) requires the editorial's Optimal section to state exactly those bounds, and `validateMeta` checks the O(...) shape. New `components/CompassPanel.tsx` in the battle (hidden when none held; two-tap confirm naming the mastery cost; then shows the target time/space). `ArenaInfo.compass` is passed by the Rift into `applyRiftProblem(..., compass)`, which applies `applyCompassPenalty` on a solve (tests in `tests/rift.test.ts`). Catalog regenerated. GDD §6.6 and ROADMAP updated (C5d done, new C5e for the Debug Lens).
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (483 pass, includes native content verify), `npm run build`, `build:pages`; new `scripts/smoke-compass.mjs` plus `smoke-hints.mjs` and `smoke-rift.mjs` on the static export at desktop and iPhone 14: all ok, no console errors, no overflow; iPhone screenshot reviewed (readable, 44 px target).
- Decision: the Gym has no mastery write (it only records badges), so "Gym passes assisted" was dropped from C5d rather than invented.
- Known gaps: Compass has no animation/sound beyond the menu blip; Debug Lens and Rematch use are in C5e. Note: a stray pre-existing overlap of the sound button on the Code tab at iPhone width (cosmetic).
- Next: C5e.

## 2026-11-05: C5e Debug Lens and Rematch Ticket (C5 complete)
- `VerdictView.failInput` (first failing test's input for WA/RE/TLE), new `components/LensPanel.tsx` (two-tap confirm, spends a Debug Lens, shows the failing input; the win counts as assisted via `ArenaInfo.lens`), and a Rematch Tickets section on the Rift map (`spendRematchTicket` in `lib/items/items.ts`: consume + make due now, then replan). GDD §6.6 updated.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (485 pass; new tests for `failInput` and `spendRematchTicket`), `npm run build`, `build:pages`; new `scripts/smoke-lens.mjs` plus `smoke-rift`, `smoke-compass`, `smoke-hints` on the static export at desktop and iPhone 14: all ok, no console errors, no overflow; iPhone screenshots of the Lens and the Rift rematch section reviewed (readable, 44 px targets). No new content, so `content:verify` unchanged.
- CI/deploy: `gh` is unavailable here, so Actions/Pages status was not confirmed.
- Known gaps: the Lens after a real failing run was not driven in the browser (needs the WASM compiler; `failInput` is unit-tested); the Lens adds little until Interview mode hides the WA diff (C6); the Rift replan after a ticket may reorder today's rooms.
- Next: C6 (scaffolding modes).

## 2026-11-09: C6a/C6b Scaffolding modes
- Split C6 into C6a (done), C6b (done), C6c (own-tests gate, edge-case coverage, hide WA diff in Interview). New pure `lib/modes/modes.ts` and `tests/modes.test.ts`; `components/ModePanel.tsx` (Guided/Standard/Interview/Contest picker, runs-left, Contest clock, approach card); `BattleArena` gates autocomplete, hints, Compass, Run count and the clock by mode; `HintPanel` gained a `free` prop; `ArenaInfo` gained `mode` and `creditMultiplier` (Rift divides elapsed time by it). Code pane now scrolls and the editor keeps 200 px minimum (Guided stacked panels had squeezed it to a line). GDD §6.5 updated.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (492 pass), `npm run build:pages`; new `scripts/smoke-modes.mjs` plus `smoke-hints`, `smoke-rift`, `smoke-compass`, `smoke-lens` on the static export at desktop and iPhone 14: all ok, no console errors, no overflow; screenshots of Interview and Guided reviewed (readable, 44 px targets, editor visible).
- CI/deploy: `gh` is unavailable here, so Actions/Pages status was not confirmed.
- Known gaps: the Run limit and Contest expiry were not driven in the browser (Run needs the WASM compiler); Gym ignores mode credit; Guided win is marked assisted in the journal/Rift only.
- Next: C6c.

## 2026-11-09: C6c Own-tests gate, edge coverage, hidden WA diff (C6 complete)
- New pure `lib/modes/owntests.ts` (edge-class detection, applicable classes derived from each problem's hidden non-basic tests, coverage ratio, Submit gate, diff hiding) with `tests/owntests.test.ts` (also checks all shipped problems reach full coverage with their own edge tests). New `components/OwnTestsPanel.tsx` in Interview/Contest: write input + expected, "Run my tests" judges them on your code (no Run spent), Submit shows a lock until 2 pass. `VerdictPanel` hides the WA diff in those modes. `ArenaInfo.edgeCoverage` added (null outside the gate). GDD §6.5 updated.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (501 pass), `npm run build:pages`; `scripts/smoke-modes.mjs` (extended: gate starts 0/2, Submit locked in Interview, absent in Standard) on the static export at desktop and iPhone 14: ok, no console errors, no overflow; iPhone screenshot reviewed (readable, 44 px targets). `content:verify` unchanged (no new content).
- CI/deploy: `gh` is unavailable here, so Actions/Pages status was not confirmed.
- Known gaps: own-test expected output is not checked against the reference (a wrong-but-consistent test passes); "Run my tests" with a real compile was not driven in the browser (needs WASM); edgeCoverage is not yet shown in the Debrief or journal; the panel is tall on iPhone.
- Next: C7 (Scout School).

## 2026-11-09: C7a Scout School content and solvers
- New pure `lib/complexity/constraints.ts` (constraint to complexity table, op counts, `fits` at ~10^8 ops/s and a 2 s limit) and `recurrence.ts` (Master theorem with log factor, numeric `ratioSettles` check of a closed form, the six textbook recurrences), tests in `tests/complexity.test.ts`. Two R1 lessons (`content/lessons/R1/scout.ts`) and 21 R1 cards (`content/cards/R1/scout.ts`): hand-written loop/amortised/space cards, predict cards computed by g++, and budget and recurrence MCQs generated from the solvers; `tests/r1-content.test.ts` checks keyed answers and lesson coverage. Both lessons appear in the Academy list.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (530 pass), `npm run build:pages`; Playwright on the static export at desktop and iPhone 14 opened an R1 lesson: no console errors, no horizontal overflow, readable text.
- CI/deploy: `gh` is unavailable here, so Actions/Pages status was not confirmed. Pushed with `HEAD:main` from the session branch.
- Known gaps: `content:verify` unchanged (no coding problems added); R1 has no judged exercises; lessons not yet reachable from the map door; mastery does not yet unlock the Compass.
- Next: C7b (recognition blitz).

## 2026-11-10: C7b Recognition blitz statements and grading
- New `lib/recognition/` (`types.ts`, `grade.ts`): statement format (text, constraints, required `answer` patterns, `alsoOk` alternatives, verbatim `signals`, explanation), `gradeRecognition` (exact set match, 20 s in-time flag), deterministic `choicesFor` (distractors from neighbouring regions) and `tally` against the GDD target (>= 90 % on >= 50). 78 original statements in `content/recognition/statements.ts`, covering every pattern from R2 to R22; `tests/recognition.test.ts` checks pattern ids, region, that every signal occurs verbatim, coverage, grading and choices.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (540 pass), `npm run build:pages`. No UI change, so no screenshots; `content:verify` unchanged (no coding problems).
- CI/deploy: skipped because of the Actions quota. Pushed with `HEAD:main` from the session branch.
- Known gaps: no UI yet; labels are single-author judgement (alsoOk lists the defensible alternatives); the Gym blitz still uses cards, not these statements.
- Next: C7c (Scout School screen/door, blitz UI, mastery for the Compass unlock).

## 2026-11-10: C7c Scout School screen (C7 complete)
- New pure `lib/recognition/progress.ts` (per-statement latest outcome in save `flags`, `scoutProgress`, mastery rule, deterministic `pickRound`) with `tests/scout-progress.test.ts`. New `/scout` page (`components/ScoutScreen.tsx`): 10-statement rounds, 20 s timer that locks on expiry, multi-select pattern buttons, feedback with highlighted signals and the explanation, round summary, persisted progress. Title SCOUT button and an Academy link. Mastery gives a free Complexity Compass reading in battle (`CompassPanel` `free`, no penalty). GDD §6.5 area updated.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (544 pass, includes native content verify), `npm run build`, `build:pages`; new `scripts/smoke-scout.mjs` on the static export at desktop and iPhone 14: round of 10, persistence over reload, timeout path, title link, no console errors, no overflow; iPhone screenshots of feedback and title reviewed (readable, 44 px targets, four-button title row fits).
- CI/deploy: Actions quota period is over; confirmation not possible here (no `gh`), see summary. Pushed with `HEAD:main` from the session branch.
- Known gaps: no world-map door for Scout School (reachable from title and Academy); mastery needs 50 seen so is not driven end-to-end in the browser (unit-tested); R1 lessons themselves are not a gated prerequisite.
- Next: C8 (Trainer Card / Readiness Report).

## 2026-11-10: C8 Trainer Card / Readiness Report
- New pure `lib/readiness/` (gates, radar, time vs par, failure causes, next best action) with `tests/readiness.test.ts` (13 tests). `Attempt` gained optional `assisted`; `BattleArena` now records an attempt on every Submit (it was never recorded before). New `/card` page (`components/CardScreen.tsx`, title CARD button): summary, next action, five gate bars, pattern radar, median time vs par, failure histogram.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (557 pass, includes native content verify), `build:pages`; new `scripts/smoke-card.mjs` on the static export at desktop and iPhone 14: seeded attempts show up, five gates, radar, title link, no console errors, no overflow; both screenshots reviewed (readable, 44 px GO button).
- CI/deploy: not confirmed (no `gh` in this session). Pushed to `main` from the session branch.
- Known gaps: radar has no spoke labels (names listed beneath; a 4-spoke radar is a diamond); no confidence calibration or debrief cause tags; Mock gate reads a `mocks:streak` flag that nothing sets yet; Gym fights do not record attempts through this path unless they use BattleArena Submit (they do).
- Next: C9 (visualiser framework).

## 2026-11-10: C9 Visualiser framework, sort stepper, two-pointer/window animator
- New pure `lib/visualiser/` (`types.ts` Frame/Trace, `sort.ts` bubble/selection/insertion traces, `window.ts` pair-sum, fixed-window max sum and longest-distinct-window traces, `parse.ts` input parsing). New `/library` page (`LibraryScreen`, `VisualiserPlayer`): step back/forward, autoplay, replay, own input (up to 16 numbers) with validation, pointer and mark rendering, complexity line. Links from the title and the Academy. Adding a visualiser means writing a solver that returns a `Trace`.
- Verified: `npm run lint` (2 existing warnings), `typecheck`, `npm test` (564 pass; new `tests/visualiser.test.ts` checks every frame is a permutation, sorted result, and pair/window/distinct results against brute force over random inputs), `build:pages`; new `scripts/smoke-library.mjs` on the static export at desktop and iPhone 14: stepping, custom input, autoplay, error path, no console errors, no overflow; screenshots reviewed (readable, 44 px targets). `content:verify` unchanged (no coding problems).
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: no animation between frames (cells just recolour); on iPhone the player sits below the input panel so needs a scroll; no per-visualiser "predict the next step" quiz; no map door.
- Next: D1 (Array Atoll).

## 2026-11-10: D1a Array Atoll problems batch 1 (hashing basics)
- ROADMAP D1 split into D1a-D1f (problems x3, art, lessons/cards, scrolls/gym). D1a done: five new R2 packages in `content/problems/R2/`: Matching Pairs (E, pair count with a frequency map, `long long`), Echo Gate (E, last-seen index within k), Scramble Check (E, 26-slot balance), Badge Chain (M, hash set, start only at chain beginnings), Scramble Clans (M, canonical sorted key). Each has solution, brute, three wrong solutions (TLE ones for the mediums), seeded generator, generated tests in four groups, 3-rung hints and a house-style editorial. `content/gyms/catalog.ts` regenerated (31 problems).
- Verified: native `content:verify` (32 pass; every wrong solution rejected, reference matches brute on 200 random cases each), `npm run lint` (2 existing warnings), `typecheck`, `npm test` (569 pass), `build:pages`. No UI change, so no screenshots.
- CI/deploy: not confirmed (no `gh` in this session). Pushed to `main` from the session branch.
- Known gaps: no `prompt.json` (post-win elaborative question) for the new problems; the problems are not yet placed on an Array Atoll map or gym; no lessons or cards for R2.
- Next: D1b (two-pointer problems batch).

## 2026-11-10: D1b Array Atoll problems batch 2 (two pointers)
- Five new R2 packages in `content/problems/R2/`: Mirror Check (E, palindrome with skipping, opposite-end pointers), Triple Tally (M, count distinct zero-sum trios, sort + two pointers), Widest Basin (M, container with most water, `long long` result), Ferry Pairs (M, heaviest-with-lightest greedy; exhaustive brute force), Tide Pools (H, trapping water in O(n)/O(1), `long long` total). Each has solution, brute, 3-4 wrong solutions (TLE and int-overflow variants for the M/H), seeded generator, generated tests in four groups, 3-rung hints and a house-style editorial. `content/gyms/catalog.ts` regenerated (36 problems).
- Dutch flag was not packaged: the judge compares return values, so an in-place partition cannot be tested without a mutation-observing driver. Planned as a Forge scroll/card in D1e/D1f.
- Verified: native `content:verify` (37 pass; every wrong solution rejected, reference matches brute on random cases), `npm run lint`, `typecheck`, `npm test`, `build:pages` (see the commit for results). No UI change, so no screenshots. Run took ~8 minutes for content verify alone.
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: no `prompt.json` for the new problems; not yet placed on a map or gym; no R2 lessons/cards yet.
- Next: D1c (prefix sums, difference arrays, Kadane).

## 2026-11-10: D1c Array Atoll problems batch 3 (prefix sums, difference arrays, Kadane)
- Five new R2 packages in `content/problems/R2/`: Range Ledger (E, prefix sums, `long long` totals), Hot Streak (M, Kadane, at least one element), Exact Stretches (M, prefix sums + count map, negatives so no sliding window), Sprinkler Lanes (M, difference array), Ring Gain (M, circular Kadane via total minus min stretch, all-negative guard). Each has solution, brute, 3-4 wrong solutions (TLE, int overflow, off-by-one, missing seed/guard variants), seeded generator, generated tests in four groups, 3-rung hints and a house-style editorial. `content/gyms/catalog.ts` regenerated (41 problems).
- Verified: native `content:verify` (every wrong solution rejected, reference matches brute on random cases), `npm run lint` (no warnings from the new files), `typecheck`, `npm test`. No UI change, so no screenshots. A first Hot Streak wrong variant turned out to be equivalent to Kadane and was caught by the verifier and replaced.
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: no `prompt.json` for the new problems; not yet placed on a map or gym; no R2 lessons/cards yet.
- Next: D1d (art: Tidecaller Mira, atoll tileset, backdrop, overworld map).

## 2026-11-10: D1d-1 Tidecaller Mira sprite
- ROADMAP D1d split into D1d-1 (sprite), D1d-2 (tileset), D1d-3 (backdrop + map). D1d-1 done: `game/sprites/tidecaller.ts`, a 96x96 shaded leader sprite (teal coat, aqua hair, shell clip, `[ ]` belt buckle, tide-staff topped with four indexed cells that light in sequence) with idle (4), attack (wind-up, sweep, crest with wave splash, recover), hurt (white flash + eyes-shut) and faint (sink + fade) animations. Shown on `/dev/sprites`; `tests/tidecaller-sprite.test.ts`.
- Verified: `npm run lint` (0 errors, 9 existing warnings), `typecheck`, `build:pages`, `npm test` (582 pass, includes native content verify); Playwright on the static export at desktop and iPhone 14: no console errors, no horizontal overflow; screenshots reviewed, all four animations read cleanly and nothing is clipped at the sprite edge after tightening the wind-up tilt.
- CI/deploy: no `gh` in this session; not confirmed. Pushed to `main` from the session branch.
- Known gaps: Mira is not yet wired into the gym scene; the splash cone is only visible in attack frames 2-4; no portrait yet.
- Next: D1d-2 (atoll tileset).

## 2026-11-10: D1d-2 Array Atoll tileset
- New `game/sprites/atollTiles.ts`: 14 deterministic 16x16 tiles with their own shaded palette (sand x2, wet sand shoreline, animated shallows/deep water/tide pool (4 frames), seagrass (2), palm, boardwalk, boardwalk post, shell, rock, coral, driftwood) plus `ATOLL_SOLID` (deep water, palm, rock, coral, post, driftwood block; shallows are wadeable). Shown on `/dev/sprites`; `tests/atoll-tiles.test.ts`.
- Verified: `npm run lint` (0 errors, 9 existing warnings), `typecheck`, `npm test` (587 pass, includes native content verify), `build`, `build:pages`; Playwright on the static export at desktop and iPhone 14: no console errors, no horizontal overflow; screenshots reviewed (tiles read as intended; palm fronds thickened after the first look; long caption now truncates).
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: tiles are not yet composed into a map or wired into the overworld (D1d-3); no sample scene on the dev page yet.
- Next: D1d-3 (atoll battle/gym backdrop and overworld map).

## 2026-11-10: D1d-3 Array Atoll map and battle/gym backdrop (D1d complete)
- New `lib/overworld/atoll.ts` (22x15 island: boardwalk pier north to a GYM door, palms, tide pools, coral, rocks) built from the atoll tileset; `MapDef.solid` / `GameMap.solid` let a region add solid tile names to the shared `SOLID_TILES` (Mainville sync test untouched). New `drawAtollBackdrop(c, time, gym)` in `game/battle/backdrop.ts` (sunny sky, drifting clouds, sea with foam, far islet with swaying palms, surf line, sand beach, boardwalk strip, sand platforms; gym variant uses the low ledges). `GymScene` takes `region`; `TileScene` takes `rows`/`legend`. `/dev/sprites` shows the map and Mira on the atoll backdrop. `tests/atoll-map.test.ts` (shape, tiles, solid sync, BFS spawn to gym door).
- Verified: `npm run lint` (0 errors), `typecheck`, `npm test` (590 pass, includes native content verify), `build`, `build:pages`; Playwright on the static export at desktop and iPhone 14: no console errors, no horizontal overflow; screenshots reviewed (map and backdrop read cleanly, Mira stands on the foe ledge).
- CI/deploy: skipped (GitHub Actions quota).
- Known gaps: map and backdrop are not wired into the world/battle scene selection yet (no warp from Mainville, no encounters on seagrass, no NPCs); the `/gym` door still opens the Syntax Shores gym. All D1f.
- Next: D1e (Array Atoll lessons, C++ Corner, ~40 cards, recognition set).

## 2026-11-10: D1e Array Atoll lessons and cards
- New `content/lessons/R2/atoll.ts`: three lessons (hash lookup with the unordered_map C++ Corner, two pointers, prefix sums/difference arrays/Kadane), each two pages with natively run listings, linked to the 15 R2 problems. New `content/cards/R2/atoll.ts`: 36 cards (all seven kinds; predict/trace/parsons/cloze/compiler-error results computed by g++ into `generated.json`). Tests: `pickDeck` test no longer hard-codes 99 cards; lesson problem-id check now scans every region.
- Verified: `npm run lint` (0 errors), `typecheck`, `npm test` (626 pass, includes native content verify), `build`, `build:pages`; `scripts/smoke-lesson.mjs` on the static export at desktop and iPhone 14: all lessons readable, no console errors, no overflow; screenshots reviewed (found literal `**bold**`, removed it from the new text).
- CI/deploy: skipped (the run prompt's Actions quota note; no `gh`).
- Known gaps: lesson renderer has no bold support (older R1 lessons still contain `**`); R2 content not yet reachable from the map (D1f).
- Next: D1f (Forge scrolls, visualisers, Mira gym, dialogue, music).

## 2026-11-10: D1f-1 Forge scrolls for Array Atoll
- ROADMAP D1f split into D1f-1..D1f-4. D1f-1 done: two scrolls in `content/scrolls/` (`hashing.ts` Earlier Prefix = Exact Stretches reference; `twoPointers.ts` Closing Walls = Widest Basin reference), each with line annotations, common bugs and 5 trace cards (`content/cards/R2/forge.ts`, outputs computed by g++ into `generated.json`; all match the hand-written explanations). Scroll kits (statement, starter, lazy tests) added to `content/scrolls/kits.ts`; existing forge tests cover template == solution.cpp and statement == problem.md.
- Verified: `npm run lint` (0 errors), `typecheck`, `npm test` (646 pass incl. native content verify), `build:pages`; Playwright on the static export at desktop and iPhone 14: forge list and an opened scroll render, no console errors, no horizontal overflow; screenshot reviewed (annotations line up, trace card readable).
- CI/deploy: confirmation not possible here (no `gh`); pushed to `main`.
- Known gaps: later scroll tiers (cloze/blank) not exercised in a browser for the new scrolls (same code path as the first scroll, unit-tested); scrolls not unlocked by map progress yet.
- Next: D1f-2 (visualisers).

## 2026-11-10: D1f-2 Library visualisers for hashing and prefix sums
- New `lib/visualiser/hashprefix.ts` (pure, no DOM): `traceTwoSumMap` (unordered_map one-pass pair sum, map contents shown per frame), `tracePrefixCount` (prefix sums + count map, seeded with prefix 0, negatives allowed), `traceKadane` (restart when the running sum is negative; best stretch highlighted). Added as a "Hashing and prefix sums" group in `/library` (`components/LibraryScreen.tsx`) with blurbs and complexity lines. Tests in `tests/visualiser.test.ts` compare each against an independent brute force on 300 random inputs.
- Verified: `npm run lint` (0 errors, 10 existing warnings), `typecheck`, `npm test` (649 pass, includes native content verify), `build:pages`; `scripts/smoke-library.mjs` on the static export at desktop and iPhone 14 passes; custom Playwright run stepped all three new visualisers: no console errors, no horizontal overflow; iPhone screenshot reviewed (cells, state line with map, note and 44px controls all readable).
- CI/deploy: no `gh` in this session, so not confirmed. Pushed to `main`.
- Known gaps: the map is shown as a text state line, not drawn as buckets; no "predict the next step" quiz.
- Next: D1f-3 (Mira gym wired to the atoll map door).

## 2026-11-10: D1f-3 Mira gym wired to the atoll door
- New `content/gyms/r2.ts` (Tidecaller Gym: 8-item blitz with 2 review items, core Exact Stretches (M), signature Tide Pools (H), "Dry tide" twist: no map/set/stack/queue, no second vector, no `new`), `content/gyms/kitsR2.ts` (kits built from the generated catalog + `starterFor`), `lib/gym/twist.ts` (comment/string-aware rule checker), route `/gym/atoll/`. `GymScreen` generalised into `GymRunner` with a `GymConfig` (leader sprite, scene, flags/rules, evolution only for Syntax Shores); `BattleStage` gets an `atoll-gym` scene (atoll backdrop + Mira); `BattleArena` takes `forbidden` rules and shows a violation as a compile error (no heart lost). Atoll map door now points to `/gym/atoll/`. GDD §5.5 updated.
- Bug caught by the smoke test: the rules must run on the player's code, not the harness-wrapped source (regression test added).
- Verified: `npm run lint` (0 errors), `typecheck`, `npm test` (658 pass incl. native content verify), `build:pages`; new `scripts/smoke-gym-atoll.mjs` (blitz with a miss, core win, Dry tide rejection, signature win, badge, persistence) and the existing `smoke-gym.mjs` pass on the static export at desktop and iPhone 14: no console errors, no overflow; screenshots reviewed (Mira on the atoll backdrop, rejection message, badge screen).
- CI/deploy: see run summary.
- Known gaps: no Mira portrait; Tidecaller does not attack/hurt in the battle stage beyond the stock stage effects; the gym is not reachable from the map until D1f-4 (warp from Mainville).
- Next: D1f-4 (warp from Mainville to the atoll, seagrass encounters, NPC dialogue, story beat, region music).

## 2026-11-10: D1f-4 Array Atoll wired into the world (D1f and D1 complete)
- Route 1's south road now warps to Array Atoll (and back from the atoll's south shore). Seagrass is an encounter tile (new patches on the atoll, pool `atoll-seagrass`, rate 0.2; the encounter is still a toast until world battles land). Two NPCs (Diver Pell, Angler Ru; new `DIVER`/`ANGLER` looks) with original dialogue in `lib/dialogue/atoll.ts` that teaches indexing, previews the "dry tide" rule and nudges two pointers / prefix sums / `long long`; `lib/dialogue/world.ts` merges all overworld scripts. New original `atoll` theme in `lib/audio/songs.ts`, played by map via `MAP_SONG`. `WorldCanvas` draws the atoll tileset and remembers the door you left through (sessionStorage) so returning from a gym or the Forge no longer restarts in Mainville.
- Verified: `npm run lint` (0 errors), `typecheck`, `npm test` (665 pass incl. native content verify; new `tests/atoll-world.test.ts`), `build:pages`; Playwright on the static export at desktop and iPhone 14: walked Mainville to Route 1 to the atoll, no console errors, no horizontal overflow, screenshots reviewed (NPCs, seagrass, boardwalk, d-pad readable). The NPC dialogue box itself was only covered by unit tests this run (the scripted walk missed the NPC tile).
- CI/deploy: confirmation skipped: no `gh` in this session.
- Known gaps: encounters are still a toast (no wild battles on the map); no Mira portrait; `content:verify` ran as part of `npm test`.
- Next: D2 (Window Woods): split by the region recipe.

## 2026-11-10: D2a Window Woods problems batch 1
- ROADMAP D2 split into D2a..D2f. D2a done: four new R3 packages (reference, brute, 3-4 wrong solutions each incl. a TLE one for the mediums, seeded generator, hidden tests in four groups, hint ladder, editorial): Peak Stretch (E, fixed window), Tidy Tape (M, per-letter count limit), Tight Patch (M, shortest window with sum >= target, positives), Flip Budget (M, longest run with at most k flips). Calm Window (existing) completes the batch. Catalog regenerated (45 problems).
- Verified: `npm run lint` (0 errors), `typecheck`, `npm test` (669 pass, includes native g++ content verification of every problem), `build`, `build:pages`. No visual change, so no screenshots. One of my wrong solutions for Peak Stretch was accidentally correct and was caught by `content:verify`; replaced.
- CI/deploy: Actions quota period is over (date 2026-11-10); confirmation attempted via the GitHub MCP tools, see run summary.
- Known gaps: new problems are not yet used by a gym, lesson or map; no `prompt.json`.
- Next: D2b (problems batch 2: exact-K, anagram windows, Minimum Window, Sliding Window Maximum, Shortest Subarray with Sum at Least K).

## 2026-11-10: D2b-1 Window Woods problems batch 2a
- ROADMAP D2b split into D2b-1..D2b-3. D2b-1 done: Shuffle Spotter (M, fixed window with a 26-counter table compared by `array ==`) and Odd Picks (M, "exactly k = atMost(k) - atMost(k-1)", `long long` total). Each has reference, brute, 4 wrong solutions (incl. TLE), seeded generator, tests in four groups, hint ladder, house-style editorial. Catalog regenerated (47 problems).
- Verified: `npm run content:verify` (all 48 pass natively with g++, wrong solutions rejected); full lint/typecheck/test/build/build:pages results below. No visual change, so no screenshots. First pass caught an unknown pattern tag ("counting"), removed.
- CI/deploy: see run summary.
- Known gaps: new problems not yet used by a gym, lesson or map.
- Next: D2b-2 (Minimum Window, Subarrays with K Different Integers).

## 2026-11-10: D2b-2 Window Woods problems batch 2b
- D2b-2 done: Cover Strip (H; shortest stretch covering a multiset of letters, ties go leftmost, upper and lower case differ; `need[]` + `missing` counter) and Distinct Picks (H; count stretches with exactly k colours via atMost(k) - atMost(k-1), `long long`). Each has reference, brute, 4 wrong solutions (incl. a TLE one), seeded generator, four test groups, hint ladder, house-style editorial. Catalog regenerated (49 problems).
- Verified: `npm run content:gen` then `content:verify` (50 tests pass natively with g++, every wrong solution rejected), `npm run lint` (0 errors), `typecheck`, `npm test`, `build`, `build:pages` (see exit codes in the run summary). No visual change, so no screenshots.
- Known gaps: new problems not yet used by a gym, lesson or map. `distinct-picks/tests.json` is 2 MB (same order as odd-picks at 3.3 MB); trim perf cases if repo size matters.
- Next: D2b-3 (Sliding Window Maximum with a monotonic deque, Shortest Subarray with Sum at Least K).

## 2026-11-11: D2b-3 Window Woods problems batch 2c (D2b complete)
- Two new R3 packages (reference, brute, 4 wrong solutions each incl. a TLE one, seeded generator, four test groups, hint ladder, house-style editorial): Pane Peaks (H; window maximum with a monotonic deque of indices) and Quota Run (H; shortest run with sum >= quota with negatives allowed: prefix sums plus a deque of increasing-prefix starts; `long long` prefixes, quota up to 10^10 so int overflow is caught). Catalog regenerated (51 problems).
- Verified: `content:gen` natively with g++ (reference == brute on random cases, every wrong solution rejected; first run caught that my int-prefix wrong solution passed because quota <= 10^9, so I raised the quota bound and added big-quota perf cases), `npm run lint` (0 errors), `typecheck`, `npm test` (675 pass), `build`, `build:pages`. No visual change, so no screenshots.
- CI/deploy: no `gh` in this session, so not confirmed. Pushed to `main`.
- Known gaps: new problems not yet used by a gym, lesson or map.
- Next: D2c (Pane Warden 96x96 sprite, woods tileset, backdrop and overworld map).

## 2026-11-11: D2c-1 Pane Warden Sorrel 96x96 sprite
- ROADMAP D2c split into D2c-1..D2c-3. D2c-1 done: `game/sprites/paneWarden.ts` (rust-haired ranger in a forest cloak; staff topped by a four-pane window frame with a bright two-pane sliding window, hourglass belt buckle, impatient foot-tap and stern brows; leaf-gust attack). Idle (4 frames), attack (4), hurt (2), faint (4, sink + fade). Shown on `/dev/sprites`; `tests/pane-warden-sprite.test.ts`.
- Verified: `npm run lint`, `typecheck`, `npm test`, `build`, `build:pages` (see exit codes below); Playwright on `/dev/sprites` at desktop and iPhone 14: no console errors, no horizontal overflow; screenshots reviewed (silhouette distinct from Mira and Brace, window staff reads clearly, faint frame fades).
- CI/deploy: Actions quota period over; no `gh` here, so not confirmed. Pushed to `main`.
- Known gaps: leaf gust is faint at 3x; no portrait; not yet used in a gym scene (D2e).
- Next: D2c-2 (woods tileset).

## 2026-11-11: D2c-2 Window Woods tileset
- New `game/sprites/woodsTiles.ts`: 14 deterministic 16x16 tiles (grass x2, path, path edge, pine, standing four-pane glass window, stump, fern undergrowth (2 frames, encounter tile), stream and plank bridge (4 frames), mushroom, boulder, leaf pile, fence), 34-colour palette with 3-4 shade ramps, `WOODS_SOLID` set. Shown on `/dev/sprites` with a sample woods scene. `tests/woods-tiles.test.ts` (6 tests).
- Verified: `npm run lint`, `typecheck`, `npm test` (684 pass incl. native content verify), `build`, `build:pages` all exit 0. Playwright on `/dev/sprites` at desktop and iPhone 14: no console errors, no horizontal overflow; desktop screenshot reviewed (pines read as tiered trees, panes read as windows, stream animates, bridge/fence legible).
- CI/deploy: Actions quota period over; no `gh` here, so not confirmed (checked via GitHub MCP, see run summary).
- Known gaps: tiles not yet used by a map or the world canvas (D2c-3); fern is subtle at 1x.
- Next: D2c-3 (woods battle/gym backdrop and overworld map).
- Fix (same run): CI on `main` had been red since D2b-3 because `pane-peaks/wrong/tle-rescan.cpp` was not slow enough on the CI runner (g++ -O2 auto-vectorised the max-rescan, so the whole perf batch fit inside 1 s). The wrong solution now tracks the argmax index (a true dependency chain; 8.4 s vs 1.7 s locally per wide case at -O2) and is rejected robustly. Verified `content-problems` for pane-peaks locally; full local suite was green before this one-file change.

## 2026-11-11: D2c-3 Window Woods map and battle backdrop (D2c complete)
- New `lib/overworld/woods.ts` (22x15 map: pine border, glass-pane gate framing the Pane Warden clearing in the north, a stream with one plank bridge, fern patches as encounter tiles, pool `woods-fern`), `fern` added to `ENCOUNTER_TILES`, new `drawWoodsBackdrop` (light shafts, three pine ridges, standing panes with moving glints, stream, mossy clearing; gym ledges), `BattleStage` scene `woods-gym` (Pane Warden sprite as foe) and `GymScene` region `window-woods`. Both shown on `/dev/sprites`. `tests/woods-map.test.ts` (shape, solid sync, bridge is the only way to the clearing).
- Verified: `npm run lint` (0 errors), `typecheck`, `npm test` (687 pass incl. native content verify), `build`, `build:pages`; Playwright on the static export at desktop and iPhone 14: no console errors, no horizontal overflow; screenshots reviewed (map reads as forest with panes and bridge; backdrop with Warden idle/attack looks right).
- CI/deploy: Actions quota period is over; no `gh` here, checked via GitHub MCP, see run summary.
- Known gaps: map is not yet registered in `WorldCanvas` (no warp/doors until D2f/D2e); ridge base is a plain strip.
- Next: D2d (lessons: window template, monotonic deque; ~36 cards).

## 2026-11-11: D2d Window Woods lessons and 37 cards
- Two lessons in `content/lessons/R3/woods.ts`: `r3-sliding-window` (fixed window, variable window grow/shrink, where to record the answer, at-most/exactly-K counting, overflow) and `r3-monotonic-deque` (window maximum, prefix sums + deque for negatives). 7 runnable listings with real g++ output. 37 cards in `content/cards/R3/woods.ts` (mcq, multi, predict, trace, parsons, cloze, compilerError); computed fields in `generated.json`. Lessons link the 11 R3 problems.
- Verified: `npm run lint`, `typecheck`, `npm test` (cards + lessons native verification regenerated with CONTENT_WRITE=1), `build`, `build:pages` all exit 0. No visual change, so no screenshots.
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: lessons are not yet reachable from the map (D2f); no visualisers yet.
- Next: D2e (Forge scrolls, window/deque visualisers, Pane Warden gym).

## 2026-11-11: D2e-1 Window Woods Forge scrolls
- ROADMAP D2e split into D2e-1..D2e-3. D2e-1 done: `content/scrolls/windows.ts` with Scroll of the Elastic Frame (CUR §4 #4, template = tidy-tape reference) and Scroll of the Hot Front (CUR §4 #7, template = pane-peaks reference), annotations, common bugs, kits wired to the judged problems; 10 trace cards in `content/cards/R3/forge.ts` with g++-computed outputs in `generated.json`.
- Verified: `npm run lint` (0 errors), `typecheck`, full `npm test` (744 tests; the first run's 2 failures were only because forge tests ran before `CONTENT_WRITE=1` wrote the new outputs; cards/forge/party tests re-run green), `build`, `build:pages`. No visual change beyond data-driven scroll list, so no screenshots.
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: scrolls not visually checked in the Forge screen (data-driven, same component).
- Next: D2e-2 (window and deque visualisers).

## 2026-11-11: D2e-2 Window Woods visualisers
- New `lib/visualiser/deque.ts`: `traceShortestAtLeast` (variable window, grow/shrink, non-negative values) and `traceDequeMax` (monotonic deque of indices; push pops smaller-or-equal from the back, expired front pops, front is the window max). Both added to the Library under a "Window Woods" group; the player can type their own numbers and k/T. Tests compare each against brute force on 300 random cases.
- Verified: `npm run lint` (0 errors), `typecheck`, `npm test` (746 pass), `build`, `build:pages` all exit 0. Playwright on the static export at desktop and iPhone 14: no console errors, no horizontal overflow; screenshots reviewed (deque indices highlighted with the deque state and a plain-language note; window L/R pointers read clearly on mobile).
- CI/deploy: no `gh` in this session; not confirmed here.
- Known gaps: the visualisers are not yet linked from the lessons; the deque has no separate visual strip beyond the state line.
- Next: D2e-3 (Pane Warden gym, data + signature mechanic, wired to the woods map door).

## 2026-11-11: D2e-3 Pane Warden gym (D2e complete)
- Pane Warden Sorrel's gym: `content/gyms/r3.ts` (8-item blitz incl. 2 review; core Tidy Tape M, signature Pane Peaks H), `kitsR3.ts`, `/gym/woods/` route + `WoodsGymScreen`. Twist "Shrinking pane": `limitAfterVerdict` in `lib/gym/twist.ts` halves the per-test limit on the first TLE of the signature round (`halveOnTle` in `BattleArena`, banner `pane-limit` shows the current limit). Woods map gets a gym door at (10,1) between the two glass-pane banks. GDD §5.5 updated. `tests/gym-woods.test.ts`, `scripts/smoke-gym-woods.mjs`.
- Verified: `npm run lint` (0 errors), `typecheck`, `npm test` (754 pass), `build`, `build:pages` exit 0. Playwright smoke on the static export at desktop and iPhone 14: blitz, core win + debrief, TLE rescan halves 1000 -> 500 ms, reference wins, badge persists after reload; no console errors, no overflow; screenshots reviewed (intro, shrunk-limit banner with Time limit overlay).
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: map is not yet registered in `WorldCanvas`, so the door is unreachable in play until D2f; Run (visible tests) can also trigger the halving if it TLEs.
- Next: D2f (warp, encounters, NPC dialogue, story beat, music).

## 2026-11-11: D2f Window Woods wired into the world (D2f and D2 complete)
- Array Atoll's east shore now warps into Window Woods (and back through a gap in the woods' west pines). Fern is an encounter tile (pool `woods-fern`, toast until world battles land). Two NPCs (Ranger Juniper, Hiker Bram; new `RANGER`/`HIKER` looks) with original dialogue in `lib/dialogue/woods.ts` teaching grow/shrink windows, when to record the answer, the monotonic deque, `long long` prefixes, and previewing Sorrel's "shrinking pane" rule. New original E-minor `woods` theme in `lib/audio/songs.ts`, played by map. `WorldCanvas` draws the woods map with its own tileset (its tile names collide with Mainville's). `tests/woods-world.test.ts`; older warp tests now include the woods map.
- Verified: `npm run lint` (0 errors), `typecheck`, `npm test` (760 pass incl. native content verify), `build:pages`; Playwright on the static export at desktop and iPhone 14: walked the atoll east shore into the woods, fern encounter toast fired, no console errors, no horizontal overflow; screenshots reviewed (woods tiles, bridge, ranger and hiker sprites, d-pad readable).
- CI/deploy: no `gh` in this session; confirmation via GitHub MCP, see run summary.
- Known gaps: encounters are still a toast; no portraits for Juniper/Bram; the Pane Warden is not yet shown on the map itself.
- Next: D3 (Hashwood Harbor, R4), starting with its problem batch.

## 2026-11-11: D3a Hashwood Harbor problems batch 1
- ROADMAP D3 split into D3a..D3f. D3a done: three full R4 packages (`content/problems/R4/`): Twin Scripts (bijection via last-seen arrays), Brick Gap (prefix-sum edge counts, `long long`), Crate Variety (hash-map window, at most K kinds). Each has reference, brute, 3-4 wrong solutions (incl. a TLE one; Brick Gap also has an overflow wrong that needs an edge pair exactly 2^32 apart), seeded tests in four groups, hints, editorial.
- Verified: `npm run lint`, `typecheck`, `npm test` (incl. native content verify), `build`, `build:pages`. No visual change, no screenshots.
- CI/deploy: not confirmed in this session (no gh).
- Known gaps: problems are not yet linked from lessons (D3e); the first verify run showed the TLE wrong must do real extra work per candidate to exceed 1 s.
- Next: D3b.

## 2026-11-11: D3b-1 Hashwood Harbor problems batch 2a
- ROADMAP D3b split into D3b-1 and D3b-2. D3b-1 done: two full R4 packages. **Verse Match** (Word Pattern variant, M: longest prefix of `pattern`/`words` that is a two-way bijection; reference uses letter->word and word->letter maps; wrongs: forward-only, returns 0 instead of failing index, requires equal lengths, quadratic TLE). **Drum Bag** (Insert Delete GetRandom O(1) as a deterministic design, M: `insert`/`erase`/`slot(i)`/`size` with swap-with-last deletion; random pick replaced by `slot(i)` so hidden tests are checkable; wrongs: shifting erase, stale slot map, erase-then-move bug when removing the last ticket, linear-scan TLE). Catalog regenerated (56 problems).
- Verified: `npm run lint` (0 errors), `typecheck`, `npm test` (765 pass incl. native g++ verify of all problems), `build`, `build:pages` all exit 0. No visual change, so no screenshots.
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: not yet linked from lessons (D3e).
- Next: D3b-2 (Repeated DNA with rolling hash, Design HashMap).

## 2026-11-11: D3b-2 Hashwood Harbor problems batch 2b (D3b complete)
- Two full R4 packages. **Echo Strand** (Repeated DNA Sequences variant, M: all k-blocks, k up to 30, occurring at 2+ starts; reference slides a 2-bit-per-letter `long long` key; wrongs: no-overlap, duplicates, 32-bit key, quadratic TLE). **Locker Board** (Design HashMap, M: hand-built chained table with doubling; wrongs: no-overwrite, zero-as-empty, stale count, fixed-8-bucket TLE).
- Verified: native `content-problems` run (59 tests) passed for everything except locker-board's metadata check (complexity strings); fixed and re-ran locker-board green. lint, typecheck, other tests and builds: see run summary.
- CI/deploy: Actions quota note no longer applies after 2026-11-01, but no `gh` here; not confirmed.
- Known gaps: not yet linked from lessons (D3e).
- Next: D3c (hard problems: Longest Duplicate Substring, Substring with Concatenation of All Words).

## 2026-11-11: D3c-1 Longest Echo (hard)
- ROADMAP D3c split into D3c-1/D3c-2. D3c-1 done: full R4 package **Longest Echo** (Longest Duplicate Substring variant, H): binary search on length + double-mod rolling hash with verified matches; tie-break = repeat that completes earliest. Wrongs: off-by-one `hi`, unverified mod-2^64 hash (killed by Thue–Morse tests), wrong tie-break, quadratic TLE, non-overlap only. Catalog regenerated (59 problems).
- Verified: `npm run lint` (0 errors), `typecheck`, `npm test` (768 pass incl. native g++ verify), `build`, `build:pages` exit 0. No visual change, no screenshots.
- CI/deploy: no `gh` here; not confirmed.
- Known gaps: not yet linked from lessons (D3e).
- Next: D3c-2 (Word Chain Window, Substring with Concatenation of All Words variant).

## 2026-11-11: D3c-2 Word Chain Window (D3c complete)
- Full R4 package **Word Chain Window** (Substring with Concatenation of All Words variant, H): per-alignment word-level sliding window with a count map. Wrongs: set-ignores-duplicates, aligned-only, unsorted output, known-words-only (no counts), rebuild-window TLE (every-start-matches perf cases). Catalog regenerated (60 problems).
- Verified: native `content-problems` run for the new package (reference vs brute, all wrongs rejected), `npm run lint` (0 errors), `typecheck`; `npm test` (769 pass incl. native g++ verify), `build`, `build:pages` exit 0. No visual change.
- CI/deploy: no `gh` here; not confirmed.
- Known gaps: not yet linked from lessons (D3e).
- Next: D3d (Hydra of Hashwood art, harbor tileset, backdrop, map).

## 2026-11-11: D3d-1 Hydra of Hashwood sprite
- ROADMAP D3d split into D3d-1..3. D3d-1 done: `game/sprites/hydra.ts`, a 96x96 three-headed hydra gym boss (teal scale ramp, barnacled bulk, sand belly plates, brow gems where two heads share the red gem = a hash collision and one is blue). Idle (4 frames), attack (coil, strike, water-jet), hurt (white flash + recoil) and faint (sink + fade). Shown on `/dev/sprites`; `tests/hydra-sprite.test.ts`.
- Verified: `lint` (0 errors), `typecheck`; Playwright screenshot of `/dev/sprites` section reviewed (silhouette reads as a hydra, outlines and shading clean, no console errors); full `npm test`, `build`, `build:pages` see commit.
- CI/deploy: no `gh` here; not confirmed.
- Known gaps: attack frames' mouth/jet poses only checked in the still screenshot (first frame); no back sprite (bosses are front-only like Pane Warden).
- Next: D3d-2 (harbor tileset).

## 2026-11-11: D3d-2 Hashwood Harbor tileset
- `game/sprites/harborTiles.ts`: 16 original 16x16 tiles (sand x2, cobble, planks, dock edge, water, shore, crate, barrel, bollard, lamp, boat, warehouse, hash-bucket lockers wall, net rack, warehouse door), 39-colour palette with 3-4 step ramps, deterministic. Animated: water (4), dock edge (4), shore surf (3), bobbing sailboat (4), flickering lamp (2). `HARBOR_SOLID` lists blocking tiles. Shown on `/dev/sprites` with a sample scene; `tests/harbor-tiles.test.ts`.
- Verified: `npm run lint` (0 errors), `typecheck`, `npm test` (777 pass incl. native content verify), `build`, `build:pages` exit 0. Playwright on `/dev/sprites` at desktop and iPhone 14: no console errors, no horizontal overflow; screenshots reviewed (tiles read clearly, ramps and outlines clean).
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: the sample scene's dock rows are rough (just a tile check); not yet used by a map (D3d-3).
- Next: D3d-3 (harbor battle/gym backdrop and overworld map).

## 2026-11-11: D3d-3 Harbor backdrop and overworld map (D3d complete)
- `drawHarborBackdrop` in `game/battle/backdrop.ts` (dawn sky, gulls, warehouse skyline with crane, glittering bay, bobbing sailboats, plank quay, locker wall, crates; wild and gym ledges). `lib/overworld/harbor.ts`: `HASHWOOD_HARBOR` 22x15 map (warehouse wall with the gym door at 11,0, cobble lanes, two piers to the docks, no NPCs/warps/encounters yet). `GymScene` takes region `hashwood-harbor`; `/dev/sprites` shows the map and the Hydra on the new backdrop. `tests/harbor-map.test.ts`.
- Verified: `npm run lint` (0 errors), `typecheck`, `npm test` (781 pass incl. native content verify), `build`, `build:pages` exit 0. Playwright on the static export `/dev/sprites` at desktop and iPhone 14: no console errors, no horizontal overflow; screenshots reviewed (map reads as a quay with docks; backdrop and Hydra read clearly in idle and attack).
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: the map is not registered in `WorldCanvas`, and the door's `/gym/harbor/` route does not exist yet (D3f); no encounter tile in the harbor tileset yet.
- Next: D3e (lessons: hash internals, key design, rolling hash; ~36 cards).

## 2026-11-11: D3e Hashwood Harbor lessons and 37 cards
- Three lessons in `content/lessons/R4/harbor.ts`: `r4-hash-internals` (buckets/chains, load factor, rehash amortisation, open addressing, operator[] vs find, pair hash, iteration order), `r4-key-design` (canonical signatures, separators, cell packing, bijection with two maps, prefix-sum map, const-map pitfall) and `r4-rolling-hash` (Rabin-Karp with verification, 2-bit exact keys, binary search on length, word-level hashing, anti-hash). 11 runnable listings with real g++ output. 37 cards in `content/cards/R4/harbor.ts` (mcq, multi, predict, trace, parsons, cloze, compilerError) with computed fields in the generated JSONs. Lessons link all 9 R4 problems. `tests/r4-content.test.ts`.
- Verified: `npm run lint` (0 errors), `typecheck`, `npm test` (821 pass incl. native verification), `build`, `build:pages` exit 0. No visual change, no screenshots.
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: lessons are not reachable from the map yet (D3f); no visualisers or scrolls for R4.
- Next: D3f (Forge scrolls, visualisers, Hydra gym, warp, dialogue, music), likely to be split.

## 2026-11-11: D3f-1 Hashwood Harbor Forge scrolls
- ROADMAP D3f split into D3f-1..4. D3f-1 done: `content/scrolls/harbor.ts` with **Scroll of the Twin Ledgers** (two-way map, CUR #46 added to the curriculum; template = Verse Match reference) and **Scroll of the Sliding Key** (rolling key, CUR #32; template = Echo Strand reference). Annotations, common-bugs lists, kits (statement byte-equal to `problem.md`, starter, hidden tests) and 10 trace cards (`content/cards/R4/forge.ts`) whose outputs were produced by native g++ (`content:gen`).
- Verified: `npm run lint` (0 errors), `typecheck`, `npm test` (incl. forge scroll/kit tests and native card verification), `build`, `build:pages`. No visual change, no screenshots.
- CI/deploy: Actions quota period is over; no `gh` in this session, so not confirmed.
- Known gaps: scrolls are not yet reachable from the harbor map (D3f-4); no moves learned screens specific to R4.
- Next: D3f-2 (visualisers).

## 2026-11-11: D3f-2 Hashwood Harbor visualisers
- Two Library visualisers (group "Hashwood Harbor"): **Hash table** (`traceChainedTable`: separate chaining, bucket = key mod count, doubling rehash when load would exceed 1, duplicates ignored) and **Rolling key** (`traceRollingRepeats`: O(1) slide hash, tiny modulus 101 so collisions show, content verification on every hash match). `Frame` gained an optional `table`/`tableTitle`; `VisualiserPlayer` draws it as bucket rows (hot row highlighted).
- Verified: `lint` (0 errors), `typecheck`, `npm test` (844 pass incl. native verify; new tests compare both traces with independent brute force and check rehash timing and collision flagging), `build`, `build:pages` exit 0. Playwright on the static export `/library` at desktop and iPhone 14: both visualisers play, no console errors, no horizontal overflow; screenshots reviewed (bucket rows and chains legible, tap targets large).
- CI/deploy: no `gh` in this session, so not confirmed.
- Known gaps: the rolling-key final frame drops the seen-hash table; visualisers not yet linked from the harbor map (D3f-4).
- Next: D3f-3 (Hydra of Hashwood gym).

## 2026-11-12: D3f-3 Hydra of Hashwood gym
- `/gym/harbor/`: `content/gyms/r4.ts` (8-item blitz: 6 R4 + 2 review, Bucket Badge), core **Echo Strand** (M) then signature **Longest Echo** (H, its follow-up) via `content/gyms/kitsR4.ts`; `HarborGymScreen`; scene `harbor-gym` in `BattleArena`/`BattleStage`/`GymScreen` (harbor backdrop + 96x96 Hydra foe). The harbor map door already pointed at the route.
- Twist "Hash flood": `ForbiddenRule` gained `unless`; `hashFloodRules` rejects, before compiling, a number-keyed `unordered_map/set` when nothing compares the real letters (`.compare`, `equal`, `memcmp`, `substr(...) ==`). Rejection shows as a compile error, no heart lost. Anti-hash Thue-Morse tests were already in Longest Echo's hidden tests. GDD §5.5 updated.
- Verified: `npm run typecheck`, `tests/gym-harbor.test.ts` (reference and TLE-brute pass the rule, overflow-hash-no-verify is rejected, comments/strings ignored); `scripts/smoke-gym-harbor.mjs` on the static export at desktop and iPhone 14 (intro, blitz with one miss, core win with reference, debrief, signature rejected by the twist then won, badge, persistence): no console errors, no horizontal overflow; screenshots reviewed. Full lint/test/build results see commit.
- Known gaps: the twist is a source heuristic (an integer-keyed hash with an unrelated `==` on substrings would pass); the desktop battle stage clips the player's Arrayling under the dialogue box (same as other gyms).
- Next: D3f-4 (register the harbor map in `WorldCanvas`, warp, encounters, NPC dialogue, story beat, music).

## 2026-11-12: D3f-4 Hashwood Harbor in the overworld (D3 complete)
- Window Woods' east gap now warps to Hashwood Harbor (and back via the harbor's west lane); harbor map registered in `WorldCanvas` with its own tileset lookup, two NPCs (Dockhand Marlo: hash tables, collisions, O(n) worst case; Clerk Tansy: the "hash flood" rule, verify matches, long long, ordered-map fallback) with new `DOCKHAND`/`CLERK` looks, encounters on the `shore` tile (pool `harbor-tide`, rate 0.25; `shore` added to `ENCOUNTER_TILES`), and a new D-mixolydian `harbor` theme.
- Verified: `npm run lint` (0 errors), `typecheck`, `npm test` (859 pass; new `tests/harbor-world.test.ts`; older world tests now include the harbor map), `build:pages`; new `scripts/smoke-harbor-world.mjs` on the static export at desktop and iPhone 14: walk woods -> harbor -> woods ok, no console errors, no overflow; both screenshots reviewed (harbor renders, readable, d-pad targets large). `content:verify` unchanged (no new problems).
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: the harbor NPCs and the arrival view were not screenshotted in conversation; harbor encounters only fire on a single shore row; encounter battles still stubbed with a text note.
- Next: D4 (Stackspire, R6).

## 2026-11-12: D4a-1 Stackspire problems: Heat Wave, Tape Calculator
- ROADMAP D4 split into D4a-1..D4f. D4a-1 done: two full M packages in `content/problems/R6/`. **Heat Wave** (Daily Temperatures; monotonic stack, wrongs: equal-counts, next-day-only, pops-one, TLE scan) and **Tape Calculator** (RPN; stack, wrongs: swapped operands, floor division, minus-as-operator, TLE rewrite). Seeded generators (tape generator keeps every intermediate within +-1e9), hint ladders and house-style editorials. Catalog regenerated (62 problems).
- Verified: `content:gen`/native verify for both (reference vs brute, all wrongs rejected), `npm run lint` (0 errors), `typecheck`, `npm test` (861 incl. catalog after `catalog:gen`), `build`, `build:pages` exit 0. No visual change, no screenshots.
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: not yet linked from lessons or the gym (D4e/D4f). Branch note: the session's designated branch (`claude/eloquent-ritchie-051rbn`) was also pushed alongside `main`.
- Next: D4a-2 (Min Stack design problem, Queue from Two Stacks, Baseball Game variant).

## 2026-11-12: D4a-2 Stackspire problems: Gauge Stack, Twin Stack Line, Score Tape
- Three full packages in `content/problems/R6/`. **Gauge Stack** (Min Stack as a `design` problem, M; wrongs: min never repaired after pop, side stack that skips duplicate minimums, TLE rescan), **Twin Stack Line** (queue from two stacks, E, amortised O(1); wrongs: refill without the empty-outbox guard, `empty()` ignoring the outbox, TLE shuttle on every enqueue) and **Score Tape** (Baseball Game variant with an added halve command `H`, E; wrongs: `int` sum, floored halves, `+` that pops the top, TLE re-sum). Seeded generators, hint ladders, house-style editorials. Catalog regenerated (65 problems).
- Verified: native verify per package (`vitest -t <id>` with `CONTENT_WRITE=1`: reference matches brute force, every wrong rejected), `npm run lint` (0 errors), `typecheck`, `npm test`, `build`, `build:pages` (see commit). No visual change, no screenshots.
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: not yet linked from lessons or the gym (D4e/D4f); E problems have no `prompt.json` quick-check yet. Fresh-container full `content:verify` takes >20 min because every package compiles from a cold cache.
- Next: D4b (Stackspire problems batch 2: Car Fleet, Asteroid Collision, Decode String, Remove K Digits, Simplify Path, ...).

## 2026-11-12: D4b-1 Stackspire problems: Convoy Count, Drift Rocks
- ROADMAP D4b split into D4b-1..3. D4b-1 done: two full M packages in `content/problems/R6/`. **Convoy Count** (Car Fleet; sort by position, running max of arrival time, exact `long long` cross-multiplication; wrongs: no sort, tie counted as separate convoy, int overflow, speed-only comparison, TLE pair scan) and **Drift Rocks** (Asteroid Collision; stack of survivors; wrongs: `if` not `while`, tie keeps the right-mover, ignores direction, drops the left-mover after one kill, TLE rescan). Examples are original; the catalog was regenerated (`catalog:gen`, 67 problems).
- Verified: `CONTENT_WRITE=1 vitest -t "convoy-count|drift-rocks"` (reference matches brute on random cases, every wrong rejected), `npm run lint` (0 errors), `typecheck`, `npm test`, `build`, `build:pages`. No visual change, no screenshots.
- Known gaps: not yet linked from lessons or the gym (D4e/D4f); no `prompt.json` quick-checks for the new E/M problems yet.
- Branch note: committed to `main` per CLAUDE.md and also pushed to the session branch `claude/eloquent-ritchie-nk1ntb`.
- Next: D4b-2 (Decode String, Remove K Digits, Simplify Path).
- CI fix (same day): `main` was red on CI before D4b-1 (two failures, both green locally). (1) Gauge Stack's `tle-rescan` wrong passed on the faster CI runner: its `low()` rescan is now `min_element` (not auto-vectorised) and a new perf test pushes 50000 values then asks for the minimum 149999 times (7.5e9 element visits for a rescan). (2) `r4-hash-pair-error` was "stale" because g++ wording differs between patch releases: the staleness check for compiler-error cards now compares the failing line only (`lib/content/cardsNative.ts`). Not yet confirmed green on CI.

## 2026-11-12: D4b-2 Stackspire problems: Unroll Banner, Smallest Seal, Tidy Route
- Three full M packages in `content/problems/R6/`. **Unroll Banner** (Decode String; single output string plus a stack of body-start indexes, O(n + L); wrongs: single-digit count, drops text before the bracket, repeats the outer text, TLE rescan), **Smallest Seal** (Remove K Digits; monotonic stack with a removal budget, leftover removals from the tail, zero stripping; wrongs: keeps leading zeros, forgets the tail, scratches the k largest digits, TLE repeated scan) and **Tidy Route** (Simplify Path; wrongs: `..` kept at the top level, `...` treated as special, `""` for the top level, trailing slash, TLE erase-scan). Seeded generators, hint ladders, house-style editorials. Catalog regenerated (70 problems).
- Verified: `CONTENT_WRITE=1 vitest -t "unroll-banner|smallest-seal|tidy-route"` (reference matches brute on random cases, every wrong rejected, complexity claims checked), `npm run lint` (0 errors), `typecheck`, `npm test`, `build`, `build:pages`. No visual change, no screenshots.
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: not yet linked from lessons or the gym (D4e/D4f); no `prompt.json` quick-checks.
- Next: D4b-3 (Sum of Subarray Minimums, Design Circular Queue).

## 2026-11-12: D4b-3 Stackspire problems: Valley Tally, Ring Lane (D4b complete)
- Two full M packages in `content/problems/R6/`. **Valley Tally** (Sum of Subarray Minimums; single-pass monotonic stack, each step owns `left*right` stretches with strict-left / non-strict-right tie rule, mod 1e9+7; wrongs: strict on both sides double-counts ties, int overflow of the stretch count, no stack flush, TLE running-min O(n^2)). **Ring Lane** (Design Circular Queue; fixed array + head + size; wrongs: head==tail empty/full confusion, wrong `back` index after wrap, no full check overwrites the front, TLE linked chain walking to the tail).
- Verified: `CONTENT_WRITE=1 vitest -t "valley-tally|ring-lane"` (reference matches brute on random cases, every wrong rejected, complexity claims checked), `npm run lint` (0 errors), `typecheck`, `npm test` (871 pass), `build`, `build:pages`, `catalog:gen` (72 problems). No visual change, no screenshots.
- Finding: an `erase(begin())` vector queue is not rejected as TLE at 100000 elements (memmove is too fast), so the TLE wrong for Ring Lane walks a forward_list to its tail instead.
- CI/deploy: Actions quota period is over, but no `gh` in this session; not confirmed.
- Known gaps: not yet linked from lessons or the gym (D4e/D4f); no `prompt.json` quick-checks.
- Next: D4c (Basic Calculator, Maximal Rectangle, Trapping Rain Water).

## 2026-11-16: D4c-1 Stackspire problem: Ledger Fold (H)
- ROADMAP D4c split into D4c-1..3. D4c-1 done: full H package `content/problems/R6/ledger-fold/` (Basic Calculator III with an added unary-minus rule: `+ - * /`, brackets, spaces, truncating division, signs after `(` or an operator, length up to 200000 and bracket depth up to 100000). Reference: iterative two-stack shunting-yard with a right-binding `neg` operator, O(n). Brute: recursive descent. Wrongs (all rejected): flat precedence, `>` instead of `>=` (right-associative), floor division, the "insert 0 before `-`" trick (fails on `2 * -3`), TLE splice-innermost-bracket rescans. Generator builds expression trees and rejects any whose intermediate value leaves the int range; perf group includes 90000-deep brackets. Catalog regenerated (73 problems).
- Verified: `CONTENT_WRITE=1 vitest -t ledger-fold` (reference matches brute, every wrong rejected, complexity checked), `lint` (0 errors), `typecheck`, `npm test`, `build`, `build:pages`. Caught a wrong statement example (`10 - (4 - (1 - 2))` is 5, not 7) and perf inputs over the 200000-char limit while checking the generated tests. No visual change, no screenshots.
- Known gaps: not linked from lessons or the gym (D4e/D4f); no `prompt.json` quick-check.
- Branch note: the session is pinned to branch `claude/eloquent-ritchie-49fw3u`; pushed there and to `main` per CLAUDE.md.
- Next: D4c-2 (Maximal Rectangle).
- CI fix (2026-11-16): `main` was red before D4c-1 on the CI g++ (`r4-hash-pair-error` "generated.json is stale": CI's compiler reports the error on a different line than g++ 13.3 here). Compiler-error cards are no longer compared by line either; `computeCard` still throws if the code compiles. `tests/cards.test.ts` passes (247). Not yet confirmed green on CI.

## 2026-11-16: D4c-2 Stackspire problem: Lantern Wall (H)
- Full H package `content/problems/R6/lantern-wall/` (Maximal Rectangle: largest all-lit rectangle in a binary grid of `vector<string>` rows, up to 250000 panes). Reference: per-row column heights plus the Skyline Hall monotonic stack with a zero sentinel, O(rows * cols) time, O(cols) space. Brute: per-cell downward scan with run lengths, O(rows^2 * cols). Wrongs (all rejected): heights not reset on a dark pane, no end-of-row flush, largest-square DP, longest straight run only, TLE all-corner-pairs with prefix sums (O(rows^2 * cols^2)). Seeded generator (solid, staircase, checker, noisy-with-planted-block, near-full grids); 27 hidden tests in four groups. Catalog regenerated (74 problems).
- Verified: `CONTENT_WRITE=1 vitest -t lantern-wall` (reference matches brute, all wrongs rejected, complexity claims checked), `npm run lint` (0 errors), `typecheck`, `npm test` (873 pass, 62 files), `build`, `build:pages`. No visual change, no screenshots.
- Known gaps: not linked from lessons or the gym (D4e/D4f); no `prompt.json` quick-check. Full `npm test` takes ~14 min on a cold cache.
- Branch note: session branch `claude/eloquent-ritchie-u2cfrn`; pushed there and to `main` per CLAUDE.md.
- Next: D4c-3 (Trapping Rain Water, stack version).

## 2026-11-16: D4c-3 Stackspire problem: Cistern Rows (H) (D4c complete)
- Full H package `content/problems/R6/cistern-rows/` (Trapping Rain Water, stack version; the two-pointer version is Tide Pools in R2, and the editorial contrasts the layer-by-layer stack method with the column-by-column one). Reference: non-increasing index stack, each pop adds one horizontal layer `(i - left - 1) * (min(left, i) - floor)` in `long long`, O(n) time, O(n) space. Brute: per-pillar left/right maximum scan. Wrongs (all rejected): floor height not subtracted, `int` total overflow, width measured from the popped floor, left-maximum only (open right end ignored), TLE O(n^2) rescan. Seeded generator (wells, staircases, V/peak shapes, alternating, random) with n up to 200000 so a deep well overflows 32 bits; 29 hidden tests in four groups. Catalog regenerated (75 problems).
- Verified: `CONTENT_WRITE=1 vitest -t cistern-rows` (reference matches brute, all wrongs rejected, complexity checked), `lint` (0 errors), `typecheck`, `npm test`, `build`, `build:pages`. No visual change, no screenshots.
- Known gaps: not linked from lessons or the gym (D4e/D4f); no `prompt.json` quick-check.
- Branch note: committed to `main` per CLAUDE.md.
- Next: D4d (Stackspire art: Sentinel sprite, tileset, backdrop, map).

## 2026-11-16: D4d-1 Stackspire Sentinel sprite
- ROADMAP D4d split into D4d-1..3. D4d-1 done: `game/sprites/sentinel.ts`, a 96x96 gym boss built from four stacked slate slabs (narrowing upward, each with a rune socket and bronze corner caps), a visored helm with a red pennant marking the "top", and floating stone gauntlets. Idle (4 frames), attack (wind-up, the top slab pops off the stack, fists slam), hurt (white flash + recoil) and faint (slabs come off one by one from the top, then sink and fade, so the collapse reads as repeated pops). Shown on `/dev/sprites`; `tests/sentinel-sprite.test.ts`.
- Verified: `lint`, `typecheck`, full `npm test`, `build`, `build:pages` (see commit). Playwright on `/dev/sprites` at desktop and iPhone 14: no console errors, no horizontal overflow; screenshot reviewed (silhouette reads as a slab stack with a helm, ramps and outlines clean).
- Known gaps: front-only (bosses have no back sprite); not yet on a backdrop or in a gym (D4d-3, D4f).
- Branch note: committed to `main` per CLAUDE.md.
- Next: D4d-2 (Stackspire tileset).

## 2026-11-16: D4d-2 Stackspire tileset
- `game/sprites/spireTiles.ts`: 16 tiles at 16x16 on a 31-colour palette (warm flagstone, slate slabs matching the Sentinel, bronze trim, teal rune glow, brick, dusk sky): floor, floor2 (moss), rune pad (pulses), path (slate courses), wall, slabs (four-slab stack, the region motif), pillar, torch (flickers), banner (sways, slab-stack emblem), sky (drifting cloud), ledge, crates (LIFO pile), statue, stairs, tower, door. `SPIRE_SOLID` lists the blocking tiles (wall, slabs, pillar, torch, sky, ledge, crates, statue, tower). Shown on `/dev/sprites` with a sample scene; `tests/spire-tiles.test.ts` (opaque tiles, palette bounds, animated frames differ, deterministic).
- Verified: `lint` (0 errors), `typecheck`, full `npm test`, `build`, `build:pages`. Playwright on `/dev/sprites` at desktop and iPhone 14: no console errors, no horizontal overflow; screenshots reviewed (tiles read clearly, ramps and outlines consistent with the harbor set).
- Known gaps: not yet used by a map, backdrop or the warp (D4d-3, D4f).
- Branch note: session branch `claude/eloquent-ritchie-ok6m2n`; pushed there and to `main` per CLAUDE.md.
- Next: D4d-3 (Stackspire battle/gym backdrop and overworld map).

## 2026-11-17: D4d-3 Stackspire backdrop and overworld map (D4d complete)
- `drawSpireBackdrop` in `game/battle/backdrop.ts` (violet-to-amber dusk, twinkling stars, drifting cloud streaks, a far skyline of stacked slab towers, a great five-slab spire with pulsing rune sockets and a swaying red pennant, flagstone terrace, flickering torches, slate platforms; `gym` uses the lower gym ledges). Wired as `region="stackspire"` in `GymScene` and `scene="spire-gym"` in `BattleStage` (foe = Sentinel).
- `lib/overworld/spire.ts`: `STACKSPIRE` map (22x14): tower door at the top of a central avenue, rune pads, pillars, statues, crate stacks, a stair to the lower court, and a west lane tile (0,11) reserved for the Skyline Hall warp. Not yet registered in `WorldCanvas` (no NPCs, doors or warps until D4f).
- `/dev/sprites` shows the map and the Sentinel on the backdrop (idle and attack). `tests/spire-map.test.ts` (rectangle, tile names, solid list in sync, spawn reaches the door front and the west lane, backdrop stays on the canvas).
- Verified: `lint` (0 errors), `typecheck`, `build`, `build:pages`, full `npm test`. Playwright on `/dev/sprites` at desktop and iPhone 14: no console errors, no horizontal overflow; screenshots reviewed. First backdrop draft left a black gap behind the skyline and hid the spire behind the Sentinel; both fixed.
- Note: `next build` intermittently exits 1 with a Next.js security-upgrade advisory printed by the CLI (a retry passes). Not acted on; owner may want to review the Next.js version.
- Known gaps: map unregistered; no encounters, NPCs, dialogue or warp (D4f).
- Branch note: session branch `claude/eloquent-ritchie-8wtqo4`.
- Next: D4e (stack lessons and ~36 cards).

## 2026-11-17: D4e-1 Stackspire lesson: stack basics and 12 cards
- ROADMAP D4e split into D4e-1..3. D4e-1 done: lesson `r6-stack-basics` in `content/lessons/R6/spire.ts` (LIFO and std::stack pitfalls, bracket matching with a stack of owed closers, queues, ring-buffer index arithmetic, queue from two stacks) with 3 runnable listings (real g++ output) and 12 cards in `content/cards/R6/spire.ts` (mcq, multi, predict, trace, parsons, cloze, compilerError; outputs computed by native g++). Links crate-brackets, score-tape, gauge-stack, twin-stack-line, ring-lane. `tests/r6-content.test.ts`.
- Verified: `npm run lint` (0 errors), `typecheck`, full `npm test` (900 pass incl. native card/lesson verification), `build` (passes on retry), `build:pages`. No visual change, no screenshots.
- Note: `next build` still intermittently exits 1 with a Next.js security-advisory message printed by the CLI (a retry passes). The owner may want to review the Next.js version; no upgrade was run.
- CI/deploy: Actions quota period is over, but there is no `gh` in this session; not confirmed.
- Known gaps: the other 7 R6 problems are not linked from a lesson until D4e-2/3.
- Next: D4e-2 (monotonic stack lesson and 12 cards).

## 2026-11-17: D4e-2 Stackspire lesson: monotonic stack and 12 cards
- Lesson `r6-monotonic-stack` in `content/lessons/R6/spire.ts` (next-greater with a stack of indices and the non-increasing invariant, amortized O(n) argument, direction/comparison variants, the one-strict-side tie rule via a sum-of-subarray-minimums listing, histogram with a zero sentinel, rain-water layers) with 3 runnable listings and 12 cards in `content/cards/R6/spire.ts` (mcq, multi, predict, trace, parsons, cloze, compilerError). Links heat-wave, convoy-count, drift-rocks, valley-tally, skyline-hall, smallest-seal, cistern-rows, lantern-wall. `tests/r6-content.test.ts` extended.
- Verified: `npm run lint` (0 errors), `typecheck`, full `npm test` (913 pass, 66 files; outputs computed by native g++), `build` (passes on retry, the known advisory exit), `build:pages`. Native run caught a hand-computed listing output (45 waits 1 day, not 2); the test now asserts the real output. No visual change, no screenshots.
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: no `prompt.json` quick-checks; not yet in the gym (D4f).
- Next: D4e-3 (expressions lesson and 12 cards).

## 2026-11-17: D4e-3 Stackspire lesson: expressions and 12 cards (D4e complete)
- Lesson `r6-expressions` in `content/lessons/R6/spire.ts` (postfix evaluation and operand order, two-stack infix evaluator with precedence and brackets, why the "insert 0 before -" unary trick fails, decode-string with a stack of counts and parked text, path simplification, explicit stack vs recursion depth) with 3 runnable listings (real g++ output: 30, 12, accaccacc) and 12 cards in `content/cards/R6/spire.ts` (mcq, multi, predict, trace, parsons, cloze, compilerError; outputs computed by native g++). Links tape-calculator, ledger-fold, unroll-banner, tidy-route. `tests/r6-content.test.ts` extended; all R6 cards are now practised by exactly one lesson.
- Verified: `npm run lint` (0 errors), `typecheck`, full `npm test` (926 pass, 66 files), `build` (exit 0; prints the known npm advisory notice), `build:pages`. No visual change, no screenshots.
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: no `prompt.json` quick-checks; Stackspire not yet registered in the world or the gym (D4f).
- Next: D4f (forge scrolls, visualisers, Sentinel gym, warp, dialogue, music), likely to be split into sub-boxes.

## 2026-11-17: D4f-1 Stackspire Forge scrolls and trace cards
- ROADMAP D4f split into D4f-1..4. D4f-1 done: `content/scrolls/spire.ts` with the Scroll of the Waiting Stack (`next-greater`, template = Heat Wave reference) and the Scroll of the Zero Sentinel (`sentinel-sweep`, template = Skyline Hall reference), each with line annotations and common bugs; kits registered in `kits.ts`; 10 trace cards in `content/cards/R6/forge.ts` (outputs computed by native g++ into `generated.json`; the sentinel `basic` explanation was corrected to match the real walk). CURRICULUM scroll #47 added.
- Verified: `lint` (0 errors), `typecheck`, full `npm test` (946 pass, 66 files), `build:pages`. `npm run build` compiles and generates all pages but exits 1 with the known Next.js security-advisory message (owner may want to upgrade Next.js). No visual change, no screenshots.
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: scrolls are not yet reachable from the world (needs the Stackspire map registered, D4f-4).
- Next: D4f-2 (stack/queue and monotonic-stack visualisers).

## 2026-11-17: D4f-2 Stackspire visualisers
- `lib/visualiser/stack.ts`: `traceContainer` (stack and queue animator; each number is an operation, 0 pops, empty pops are reported as undefined behaviour) and `traceNextGreater` (monotonic-stack stepper, the Heat Wave pattern: stack of waiting indices, pops resolve answers). Three new entries in the Library under "Stackspire" (stack, queue, monotonic stack). Tests in `tests/visualiser.test.ts` compare against an array model and a brute force on random inputs.
- Verified: `lint` (0 errors), `typecheck`, full `npm test` (948 pass, 66 files), `build` (exit 0), `build:pages` (exit 0 on retry; first try hit the known Next.js advisory-fetch exit 1). Playwright on `/library` at desktop and iPhone 14: no console errors, no horizontal overflow; screenshots reviewed (stack/queue boxes, top/front pointers, monotonic stack state line all readable).
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: visualisers are not yet linked from the Stackspire lessons.
- Next: D4f-3 (Stackspire Sentinel gym).

## 2026-11-17: D4f-3 Stackspire Sentinel gym (Iron stack twist)
- `content/gyms/r6.ts` (blitz of 8: 6 R6 + 2 review; core Heat Wave M, signature Ledger Fold H), `kitsR6.ts`, `components/SpireGymScreen.tsx`, route `/gym/spire/`, spire map door at (10,2). Twist "Iron stack": `hasRecursion` in `lib/gym/twist.ts` (direct, mutual and `std::function` recursion; member calls like `st.top()` ignored) via a new `ForbiddenRule.check`; rejection shows as a compile error and costs no heart. GDD §5.5 updated. Scene/region types widened for `spire-gym`/`stackspire`.
- Verified: `lint` (0 errors), `typecheck`, full `npm test` (957 pass, 67 files, incl. `tests/gym-spire.test.ts`), `build` (passes; known advisory exit on some tries), `build:pages` (passes on retry). `scripts/smoke-gym-spire.mjs` at desktop and iPhone 14: intro, blitz, Heat Wave win, recursive evaluator rejected by Iron stack, Ledger Fold win, badge, persistence; no console errors, no overflow; screenshots reviewed (Sentinel on the spire backdrop, rejection message readable).
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: the spire map is not yet registered in `WorldCanvas` (D4f-4).
- Next: D4f-4 (register the spire map, warp, encounters, dialogue, story beat, music).

## 2026-11-17: D4f-4 Stackspire in the overworld (D4 complete)
- Array Atoll's west shore (0,8, now wet sand) warps to Stackspire and back via the spire's west lane (0,11); spire map registered in `WorldCanvas` with its own tileset, two NPCs (Sentry Ossian: LIFO, push/pop O(1), bracket matching, monotonic sweep O(n); Scribe Wren: the "Iron stack" no-recursion rule, explicit std::stack/vector, two-stack evaluator, long long) with new `SENTRY`/`SCRIBE` looks, encounters on `rune` pads (pool `spire-rune`, rate 0.25; `rune` added to `ENCOUNTER_TILES`), and a new C-minor `spire` march theme.
- Verified: `npm run lint` (0 errors), `typecheck`, full `npm test` (963 pass, 68 files; new `tests/spire-world.test.ts`, older world tests include the spire map), `build` and `build:pages` (compile and export succeed; the known Next.js advisory-fetch exit 1 is printed). `scripts/smoke-spire-world.mjs` on the static export at desktop and iPhone 14: atoll -> spire -> atoll ok, no console errors, no overflow; screenshots reviewed (spire flagstones, brick, slabs, NPCs and d-pad readable).
- CI/deploy: Actions quota note is over but there is no `gh` in this session; not confirmed.
- Known gaps: the spire NPC portraits are the shared walk sprites; encounter battles are still stubbed with a text note; rune pads are only 4 tiles.
- Next: D5 (Chainlink Caves, R5, with LRU Cache).

## 2026-11-17: D5a-1 Chainlink Caves problems batch 1 (E)
- ROADMAP D5 split into D5a-1..D5f. D5a-1 done: three new R5 problems, each a full package (reference, brute, 3 wrong solutions, seeded generator, 4-group hidden tests, hint ladder, house-style editorial): Flip Chain (reverse a list in place, similar LC 206), Zipper Merge (splice two sorted lists with a dummy head, LC 21), Mid Link (fast/slow runners, second middle, LC 876). Catalog regenerated (78 problems).
- Verified: `npm run lint` (0 errors), `typecheck`, `content:verify` (79 passed; native g++ stress against brute force, every wrong solution rejected), full `npm test` (966 pass), `build:pages` (exit 0). `npm run build` compiles but exits 1 with the known Next.js advisory-fetch error (network), same as earlier runs. No visual change, no screenshots.
- CI/deploy: there is no `gh` in this session, so CI and the Pages deploy were not confirmed.
- Known gaps: cycle problems need a harness extension (D5a-2); the R5 problems are not yet linked from lessons or the world; no `prompt.json` quick-checks.
- Next: D5a-2 (harness support for cyclic lists, then Chain Loop and Loop Gate).

## 2026-11-17: D5a-2 Cyclic-list harness extension, Chain Loop and Loop Gate
- **Harness:** list literals accept an `@pos` suffix (`[3,2,0,-4]@1`: the tail links back to index 1, `@-1` means no cycle). When `@` is present the harness remembers the nodes it built and prints a returned `ListNode*` as its **index** (`-1` for null; a node not from the list is an error), so duplicate values cannot hide a wrong node. Plain lists print as before. New harness test (g++ native) covers entry-finding, self-loop, `@-1` and the plain-list path.
- **Problems (full packages, `content/problems/R5/`):** **Chain Loop** (E, Floyd cycle detection, similar LC 141; wrongs: value-based seen set, no null checks, compare-before-move, fixed hop budget) and **Loop Gate** (M, cycle entry, similar LC 142, editorial includes the `a = (k-1)L + (L-b)` proof; wrongs: returns the meeting point, restarted walker moves two steps, value-based seen set, TLE per-node rescan). Seeded generators with equal-value, self-loop, long-tail and 100000-node perf cases. Catalog regenerated (80 problems).
- Verified: `CONTENT_WRITE=1 vitest -t "chain-loop|loop-gate"` (reference matches brute on random cases, every wrong rejected), `tests/judge-harness.test.ts` (16 pass), `npm run lint` (0 errors), `typecheck`, full `npm test`, `build:pages`. No visual change, no screenshots.
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: not yet linked from lessons or the world; the in-game statement shows the `@pos` form as plain text (no pointer diagram until D5f); no `prompt.json` quick-checks.
- Next: D5b (Reorder List, Remove Nth From End, Add Two Numbers, ...).

## 2026-11-17: CI fix after the stale-branch merge
- `34ee715` (merge of a stale session branch) brought six R0 problems whose `meta.ts` lacked the required `complexity` field, so CI typecheck and the Pages build failed. Added `complexity` to clear-the-deck, crate-order, csv-cutter, grid-spin, reverse-chain, tree-depth (matching their editorials), regenerated the catalog (86 problems). Verified: typecheck (0 errors), native verify of those six, non-content test suite (888 pass), lint 0 errors.

## 2026-11-17: D5b-1 Chainlink Caves problems batch 2a (M)
- ROADMAP D5b split into D5b-1..3. D5b-1 done: three medium R5 problems, each a full package (reference, brute, wrong solutions incl. a TLE one, seeded generator, 4-group hidden tests, hint ladder, house-style editorial): **Tail Snip** (remove n-th from end, lead/trail gap with a dummy head, similar LC 19), **Carry Chain** (add two digit lists with carry, 100000-digit and 64-bit-overflow cases, similar LC 2), **Weave Ends** (middle + reverse half + interleave, similar LC 143). Catalog regenerated (89 problems).
- Verified: `CONTENT_WRITE=1 vitest -t "tail-snip|carry-chain|weave-ends"` (native g++: reference matches brute on random cases; every wrong solution rejected; one first-draft Weave Ends wrong solution turned out to be correct and was replaced), `npm run lint` (0 errors), `typecheck`, `build:pages` (compiles and exports; the known npm advisory-fetch notice exits 1 on some tries), full `npm test`. No visual change, no screenshots.
- Known gaps: not yet linked from lessons or the world; no `prompt.json` quick-checks.
- Next: D5b-2 (Palindrome Linked List, Intersection, Odd Even, Rotate List).

## 2026-11-17: D5b-2 Chainlink Caves problems batch 2b (M)
- ROADMAP D5b-2 done for three of four: **Mirror Chain** (Palindrome Linked List, similar LC 234: runners, reverse second half, compare, restore), **Parity Rails** (Odd Even List, LC 328: two rails by position), **Spin Chain** (Rotate List, LC 61: k up to 2e9, k % n, ring re-cut). Each a full package (reference, brute, 3-4 wrong solutions incl. a TLE one, seeded generator, 4-group hidden tests, hint ladder, editorial). Catalog regenerated (92 problems). A first-draft wrong solution for Parity Rails turned out to be correct and was replaced.
- **Split:** Intersection of Two Lists needs a harness extension for two lists sharing a tail, now box D5b-2b.
- Verified: `CONTENT_WRITE=1 vitest -t "mirror-chain|parity-rails|spin-chain"` (native g++: reference matches brute, every wrong rejected), `npm run lint` (0 errors), `typecheck`, full `npm test` (981 pass, 68 files), `build:pages` (exit 0 on retry; first try hit the known npm advisory-fetch exit 1). No visual change, no screenshots.
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: not linked from lessons or the world; no `prompt.json` quick-checks.
- Next: D5b-2b (shared-tail harness + Intersection of Two Lists), then D5b-3.

## 2026-11-17: D5b-2b Shared-tail harness and Fork Point
- **Harness:** the second list of a pair may be written `[own values]^i`: its tail links to node `i` of the previous list read (`^-1`: disjoint; `[]^i`: the head is node `i`). In this mode a returned `ListNode*` prints as its index in the first list (`-1` for null), or `b<k>` for a node only the second list owns (so a wrong answer is a WA, not a crash). New harness test (native g++) covers shared, disjoint, empty and wrong-node cases.
- **Problem (full package, `content/problems/R5/fork-point/`):** **Fork Point** (M, two-pass pointer swap, similar LC 160; wrongs: value compare, switch-before-null (infinite loop on disjoint), return shared tail, shorten the wrong list, TLE nested loop). Seeded generator with equal-value, unequal-prefix, join-at-head/last and 100000-node perf cases. Catalog regenerated (102 problems).
- Verified: `CONTENT_WRITE=1 vitest -t fork-point` (reference matches brute, every wrong rejected), `tests/judge-harness.test.ts` (17 pass), lint (0 errors), typecheck; full test, content:verify and builds as listed in the final summary of the run. No visual change, no screenshots.
- Known gaps: not linked from lessons or the world; the statement shows `^i` as plain text (no pointer diagram until D5f); no `prompt.json` quick-checks.
- Next: D5b-3 (Sort List, Copy List with Random Pointer (needs a random-pointer harness extension), Find the Duplicate Number).

- Follow-up fix: CI on the lock commit failed because the R0 `overlap-count` TLE wrong solution (`suffix-copy-tle`) was too close to the 1 s limit on a fast runner and passed every test. It now makes three suffix copies per position, so it is rejected with a wide margin (native verify passes).

## 2026-11-18: D5b-3a Chain Sort and Twin Beacon
- ROADMAP D5b-3 split: D5b-3a done, D5b-3b (Copy List with Random Pointer, needs a random-pointer harness) remains.
- Two full packages in `content/problems/R5/`: **Chain Sort** (M, merge sort on a list, similar LC 148; wrongs: split that never shrinks, uncut first half, one bubble pass, TLE insertion sort) and **Twin Beacon** (M, find the duplicate by Floyd on `i -> a[i]`, similar LC 287; wrongs: sum formula (fails with 3+ copies), meeting point returned, double-speed phase 2, TLE pair scan). Catalog regenerated (104 problems). An initial "subtract-compare overflow" wrong was dropped: with values up to 1e9 the difference (2e9) still fits in int.
- Verified: `content:verify` for both (native g++, reference matches brute, every wrong rejected), `lint` (0 errors), `typecheck`, full `npm test` (994 pass), `build:pages` (exit 0). No visual change, no screenshots.
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: not linked from lessons or the world; no `prompt.json` quick-checks.
- Next: D5b-3b (random-pointer harness + Copy List with Random Pointer).

## 2026-11-18: D5b-3b Random-pointer harness and Mirror Twins
- **Harness:** new optional `Node` type (`val`, `next`, `random`) behind `LCH_RANDOM_NODE`, enabled by `randomNode: true` in a function spec. Literal `[[val,randomIndex|null],...]`. The printer shows the copy in the same format and prints a message (a wrong answer) if the copy reuses an original node, is cyclic, has a random pointer leaving the copy, or the original list was modified. New harness test covers a good copy and each rejection.
- **Problem (full package, `content/problems/R5/mirror-twins/`):** **Mirror Twins** (M, deep copy with random pointers; O(1)-space weave-and-unzip reference, similar LC 138; brute is the quadratic rescan; wrongs: shared random pointers, weave without unzip, value-keyed map, TLE rescan). Seeded generator with equal values, self/forward/backward shortcuts and 100000-node perf cases. Catalog regenerated (105 problems).
- Verified: `tests/judge-harness.test.ts` (18 pass), `CONTENT_WRITE=1 vitest -t mirror-twins` (reference matches brute, every wrong rejected), `lint` (0 errors), `typecheck`, `build:pages` (exports; known advisory-fetch exit 1), full `npm test` (1070 pass, 71 files, including content-problems = content:verify). No visual change.
- CI/deploy: no `gh` in this session; not confirmed.
- Known gaps: not linked from lessons or the world; no `prompt.json` quick-checks.
- Next: D5c (Merge k Sorted Lists, Reverse Nodes in k-Group, LRU Cache).

## 2026-11-19: D5c-1 Tunnel Council and Relay Flip (H)
- ROADMAP D5c split: D5c-1 done, D5c-2 (LRU Cache) remains and needs a class-design harness (operation sequence in, results out).
- Two hard full packages in `content/problems/R5/` (reference, brute, 4 wrong solutions each incl. a TLE one, seeded generator, 4-group hidden tests, hint ladder, house-style editorial):
  - **Tunnel Council** (Merge k Sorted Lists, similar LC 23): min-heap of fronts, O(N log k); the existing harness already reads `vector<ListNode*>`, no extension needed. Wrongs: null head pushed, max-heap order, tunnels cut short, odd list dropped in pairwise rounds, TLE sequential accumulator (50000 two-node tunnels).
  - **Relay Flip** (Reverse Nodes in k-Group, similar LC 25): block-by-block reversal with a dummy head, O(1) space. Wrongs: reverses the short tail, loses the next block, off-by-one block size, TLE re-walk from the head.
  - Catalog regenerated (107 problems). An early Relay Flip wrong (k-1 lookahead) turned out to be equivalent to the reference and was replaced.
- Verified: `CONTENT_WRITE=1 vitest -t "tunnel-council|relay-flip"` (native g++: reference matches brute, every wrong rejected), `npm run lint` (0 errors), `typecheck`, full `npm test` (998 pass, 68 files), `build:pages` (exports; first run hit the known npm advisory-fetch exit 1, retry exit 0). No visual change, no screenshots.
- CI/deploy: no `gh` CLI in this session; confirm via the Actions tab.
- Known gaps: not linked from lessons or the world; no `prompt.json` quick-checks.
- Next: D5c-2 (LRU Cache with a class-design harness).

## 2026-11-19: D5c-2 Burrow Cache (LRU Cache)
- The existing `design` driver (op-sequence in, results out) already handled this, so no harness change. New full package `content/problems/R5/burrow-cache/`: **Burrow Cache** (M, LRU with `std::list` + `splice` + hash map of iterators, O(1); similar LC 146). Brute is the vector scan; wrongs: get does not refresh, put-update does not refresh, evicts on update when full, evicts the freshest, TLE linear scan. Seeded generator includes update-while-full, hot-key churn and 50000-capacity scattered-key perf cases. Catalog regenerated (108 problems). The hand-written node (no `std::list`) variant is covered in the editorial walkthrough only.
- Note: the roadmap called LRU a hard; it is calibrated M here (matches LC 146 as listed medium).
- Verified: `CONTENT_WRITE=1 vitest -t burrow-cache` (native g++: reference matches brute, every wrong rejected), lint (0 errors), typecheck; full test/build results in the run summary. No visual change.
- Known gaps: not linked from lessons or the world; no `prompt.json` quick-checks.
- Next: D5d (Chainwyrm Matriarch art, Chainlink tileset, backdrop, map).

## 2026-11-20: D5d-1 Chainwyrm Matriarch sprite
- ROADMAP D5d split into D5d-1..3. D5d-1 done: `game/sprites/matriarch.ts`, a 96x96 gym boss serpent whose body is a chain of five shaded jade nodes joined by golden link rings (the `next` pointers), a hollow gold ring at the tail (null) and a golden arrow crest on the head (the `head` pointer). Idle (4 frames: body wave, tongue flick, blink), attack (coil back, jaws-open whip, strike, recover), hurt (white flash + recoil) and faint (link rings drop away tail-first as the nodes slump, then sink and fade, so the collapse reads as unlinking). Shown on `/dev/sprites`; `tests/matriarch-sprite.test.ts`.
- Verified: `lint` (0 errors), `typecheck`, sprite tests, full `npm test`, `build`, `build:pages` (see run summary). Playwright on `/dev/sprites` at desktop and iPhone 14: no console errors, no horizontal overflow; screenshot reviewed (first draft hid the link rings behind the nodes; they are now drawn over the seams).
- CI/deploy: confirmation outside the Actions-quota period is attempted via the GitHub MCP tools (no `gh` for runs).
- Known gaps: not wired into a gym yet (D5f); no walk cycle needed (boss).
- Next: D5d-2 (Chainlink Caves tileset).

## 2026-11-20: D5d-2 Chainlink Caves tileset
- New `game/sprites/chainTiles.ts`: 16 deterministic 16x16 tiles with a 31-colour palette (violet cave rock, earth floor, iron, jade glow matching the Matriarch, gold link rings, crystal, underground water): floor, floor2, linkpath (flat iron chain links as a walkway), nodepad (gold ring around a pulsing jade core with a "next" arrow), wall, void, stalag, crystal, chains, lantern, pool, bridge, ring (iron ring anchored in rock: the first link), boulder, stairs, door (iron gate with jade lintel glow). Animated: nodepad, crystal, chains, lantern, pool. `CHAIN_SOLID` lists blocking tiles.
- `/dev/sprites` shows the tile grid and a sample cave scene. `tests/chain-tiles.test.ts` (opaque, palette-bounded, animated frames differ, deterministic, solids valid).
- Verified: `lint` (0 errors), `typecheck`, the new tile test, Playwright on `/dev/sprites` at desktop and iPhone 14 (screenshots reviewed: tiles readable, no console errors, no horizontal overflow); full `npm test` (1005 pass, 70 files), `build` and `build:pages` (exit 0; first try may hit the known advisory-fetch exit 1).
- Known gaps: `chains` tile reads a little busy at 1x; not yet used by a map (D5d-3).
- Next: D5d-3 (Chainlink battle/gym backdrop and overworld map).

## 2026-11-21: D5d-3 Chainlink battle/gym backdrop and overworld map
- `drawChainBackdrop` (game/battle/backdrop.ts): violet cavern with stalactite ceiling, two sagging iron chains (alternating face-on and edge-on links), swaying hanging chains, pulsing jade crystals, flagged earth floor, lanterns, and iron platforms with a jade glow; `gym` uses the lower gym ledges. `GymScene` takes `region="chainlink-caves"`.
- `lib/overworld/chain.ts`: `CHAINLINK_CAVES` 24x14 map. The link path is a singly linked list on the floor (gate in the north wall = head, node pads on the path, an iron ring anchor, a bridge across the pool as a shortcut link). West lane (x=0,y=10) warps to Stackspire; gate door `/gym/chain/`. Both are declared but not wired until D5f (no NPCs, encounter pool or dialogue yet).
- Both shown on `/dev/sprites` with the Matriarch idle/attack on the new backdrop. `tests/chain-map.test.ts` (rectangle, tileset-only, solid list in sync, spawn reaches the gate and west lane, all node pads reachable, bridge, backdrop bounds).
- Verified: `lint` (0 errors), `typecheck`, chain-map tests, full `npm test`, `build:pages` (exit 0; first run hits the known advisory-fetch exit 1). Playwright on the static export `/dev/sprites` at desktop and iPhone 14: screenshots reviewed (path reads as a list, backdrop and boss sit well), no console errors, no horizontal overflow.
- Known gaps: not yet registered in `WorldCanvas`/`BattleStage`; no NPCs, encounters or dialogue (D5f).
- Next: D5e (lessons for pointer rewiring and dummy node, fast/slow, merge and sort, plus ~36 cards).

## 2026-11-21: D5e-1 Chainlink pointer-rewiring lesson and 12 cards
- ROADMAP D5e split into D5e-1..3. D5e-1 done: lesson `r5-pointer-rewiring` (3 pages: nodes and next pointers, iterative reversal, the dummy node; 3 runnable listings whose real g++ output is shown) in `content/lessons/R5/caves.ts`, and 12 cards in `content/cards/R5/caves.ts` (mcq, multi, predict, trace, compilerError, parsons, cloze). Links flip-chain, tail-snip, spin-chain, parity-rails, relay-flip. Computed outputs in both `generated.json` files came from native g++ and match the explanations.
- Verified: `CONTENT_WRITE=1` cards and lessons tests, `lint` (0 errors), `typecheck`, full `npm test` (1023 pass, 71 files; slow on a cold native cache), `build:pages` (export produced; exit 1 is the known npm advisory-fetch failure). No visual change, no screenshots.
- CI/deploy: no `gh` for runs in this session; to confirm via the Actions tab.
- Known gaps: lesson not yet reachable from the Chainlink map (D5f).
- Next: D5e-2 (fast/slow lesson and 12 cards).

## 2026-11-22: D5e-2 Fast and slow pointers lesson and 12 cards
- Lesson `r5-fast-slow` (3 pages: middle in one pass, Floyd cycle detection with the a + b = k*c proof of the entry phase, intersection / palindrome / reorder building blocks; 3 runnable listings with real g++ output) in `content/lessons/R5/caves.ts`, and 12 cards in `content/cards/R5/caves.ts` (mcq, multi, predict x2, trace, compilerError, parsons, cloze). Links mid-link, chain-loop, loop-gate, twin-beacon, fork-point, mirror-chain, weave-ends. Computed outputs in both `generated.json` files came from native g++ and match the explanations (middle 9 3; Floyd 5 50 / 20; intersection 7 7; the declaration trap `ListNode* slow = head, fast = head;` gives the real g++ diagnostic).
- Verified: `CONTENT_WRITE=1` cards + lessons tests (327 pass), `lint` (0 errors), `typecheck`; full `npm test` and `build:pages` results in the run summary. No visual change, no screenshots.
- Known gaps: lesson not yet reachable from the Chainlink map (D5f).
- Next: D5e-3 (merge/sort lesson and 12 cards).

## 2026-11-22: D5e-3 Merge, sort and cache lesson and 12 cards
- Start of run: landed the leftover `claude/eloquent-ritchie-zyfo7j` branch (D5d/D5e-1/D5e-2 work, a fast-forward of main) before taking the lock.
- Lesson `r5-merge-sort-lists` (3 pages: merge with a dummy node and digit-carry addition, merge sort on a list plus k-way merge with a heap, LRU cache with `std::list::splice` + map of iterators and the random-pointer copy) in `content/lessons/R5/caves.ts`, with 3 runnable listings whose real g++ output is stored. 12 cards in `content/cards/R5/caves.ts` (mcq x5, multi, predict x2, trace, compilerError, parsons, cloze); outputs computed by g++ and cross-checked by hand (merge `1 2 5 5 6 7 8 6`, carry `2 3 0 1`, LRU order `2 3`). Links zipper-merge, carry-chain, chain-sort, tunnel-council, mirror-twins, burrow-cache. D5e is now complete.
- Verified: `CONTENT_WRITE=1` cards + lessons tests, `lint` (0 errors), `typecheck`, full `npm test` (1047 pass, 71 files), `build:pages`. No visual change, no screenshots.
- CI/deploy: the Actions-quota note had lapsed by this date; see the run summary for what could be confirmed (no `gh` runs API in this session).
- Known gaps: lesson not yet reachable from the Chainlink map (D5f).
- Next: D5f (forge scrolls, pointer-diagram visualiser, Chainwyrm gym, warp, dialogue, music).

## 2026-11-24: D5f-1 Chainlink Forge scrolls (list reversal, LRU cache)
- ROADMAP D5f split into D5f-1..4 (scrolls, pointer-diagram visualiser, Matriarch gym, map registration/warp/dialogue/music), following the D4f pattern.
- `content/scrolls/caves.ts`: **Scroll of the Turned Chain** (`list-reversal`, CUR §4 #25, template = `R5/flip-chain/solution.cpp`) and **Scroll of the Fresh Front** (`lru-cache`, CUR §4 #27, template = `R5/burrow-cache/solution.cpp`), each with line annotations and a common-bugs list. Both are core scrolls for the readiness gate, and each also becomes a Structling move (moves derive from scrolls).
- The Fresh Front is the first scroll judged against a **design** spec. `ScrollKit.spec` is widened from `FunctionSpec` to `DriverSpec` (`judgeProblem` already took both), and the kit test now checks `className` and every method name for design kits.
- `content/cards/R5/forge.ts`: 10 trace cards (reversal: basic, single/empty, old-head pointer, reverse twice, cut-flip-reattach prefix; LRU: basic, get refreshes, update refreshes without evicting, capacity 1, a miss touches nothing). Outputs are computed by native g++ in `content/cards/generated.json`; all 10 matched the explanations on the first run.
- Verified: `CONTENT_WRITE=1 vitest -t "forge-list-reversal|forge-lru-cache"`, `lint` (0 errors, existing warnings), `typecheck`, full `npm test` (1067 pass, 71 files, including content-problems = content:verify), `build:pages` (exit 0 on retry; the first try hit the known npm advisory-fetch exit 1). Playwright on the static export `/forge/` at desktop and iPhone 14: both scrolls are listed, the trace tier opens with its annotations and cards, no console errors, no horizontal overflow. Screenshots reviewed.
- Known gaps: the Blank tier for the LRU scroll was not driven end to end in the browser (judging is the same `judgeProblem` + burrow-cache spec/tests that content:verify covers). Long template lines clip inside the desktop code panel, as on the existing scrolls.
- Next: D5f-2 (linked-list pointer-diagram visualiser).

## 2026-11-29: D5f-2 Linked-list pointer-diagram visualiser
- Start of run: no leftover `claude/*` branches; lock taken on main.
- `lib/visualiser/linked.ts`: three traces that really rewire `next` on a node table, so every frame is the algorithm's state: `traceReverse` (prev/curr/nxt, save-flip-advance, 3 frames per node), `traceFastSlow` (middle node, or with the tail linked back to an index, Floyd meeting point then phase 2 to the cycle entry) and `traceMerge` (dummy node + tail, ties taken from A so the merge is stable, the leftover list attached in one step). `Frame` gains an optional `chain` view (nodes with grid position and `next`, plus named pointers, null allowed) in `lib/visualiser/types.ts`.
- `components/VisualiserPlayer.tsx`: a `Chain` SVG renderer: two-part [value | next] boxes, arrowheads, a curve under the row for backward links (reversal and cycle back-edges), cubic curves between rows (merge), a red slash for a null next, pointer labels above boxes, and a "x = null" line for pointers holding null. It scales to the panel (0.7x to 1.5x) and scrolls sideways inside the panel only for very long lists.
- Library: new "Chainlink Caves" group with Reverse in place, Fast and slow (middle or cycle entry, param = tail target index) and Merge two sorted lists (param = size of list A).
- Tests (`tests/visualiser.test.ts`): reverse vs array reverse plus walking the final pointers; fast/slow vs floor(n/2) without a cycle and vs the cycle index with one (400 random cases, out-of-range index = no cycle); merge vs sort, and the final chain has exactly n nodes (no lost nodes, no loop).
- Verified: `lint` (0 errors, existing warnings), `typecheck`, visualiser tests (20 pass), full `npm test` (1070 pass, 71 files, including content-problems = content:verify), `build:pages` (exit 0 on retry; first try hit the known npm advisory-fetch exit 1). Playwright on the static export `/library/` at desktop and iPhone 14 for all three: no console errors, no horizontal page overflow. Screenshots reviewed: first phone pass clipped a 7-node list and its label, fixed by scaling the SVG to the panel; after the fix the cycle back-edge, null slashes and pointer labels are readable on both sizes.
- Known gaps: visualisers are not yet linked from the R5 lessons; the merge layout's cross-row curves get busy past ~10 nodes.
- Next: D5f-3 (Chainwyrm Matriarch gym).

## 2026-11-30: D5f-3 Chainwyrm Matriarch gym
- Start of run: the previous run's lock (2026-11-29T16:41Z) was 12 h old and never released; took it over. No unmerged `claude/*` branches.
- `content/gyms/r5.ts`: **Matriarch Gym** (`r5-gym`, Link Badge). 8-item blitz (loop detection, k-th from end, junction of two lists, LRU, k-way merge, palindrome list; review items: undo stack (R6), sorted pair sum (R2)), all original. Core battle **Weave Ends** (M), signature **Relay Flip** (H). Kits in `content/gyms/kitsR5.ts` (foe levels 32 and 36).
- Twist **Bound links** (`boundLinksRules`, three `ForbiddenRule`s): the signature round is rejected before compiling if the code uses any container, allocates with `new`/`malloc`, or writes or swaps a node's `val`. A stack dummy node is fine; reads and comparisons of `val` are fine. GDD §5.5 updated with the twist.
- Wiring: `components/ChainGymScreen.tsx`, route `app/gym/chain/` (the caves map door already pointed there), `chain-gym` scene in `GymScreen`/`BattleArena`/`BattleStage` (Matriarch sprite and the Chainlink gym backdrop).
- Tests: `tests/gym-chain.test.ts` (10): blitz shape, M/H packages, walk to badge (one shard only), sprite anims, door reachable on foot, and the rule accepts the reference, the starter and all 4 documented wrong solutions while rejecting vector/stack/deque copies, `new`, and 8 forms of value writes/swaps. It also checks that a comment mentioning `vector<int>` is ignored.
- Verified: `lint` (0 errors, 23 existing warnings), `typecheck`, full `npm test` (1080 pass, 72 files, including content-problems = content:verify; 24 min on a cold native cache). `build:pages`: the export and all 31 pages were written, then Next's agent-only upgrade nudge exited 1 (twice), so I ran the final `gen-sw.mjs` step by hand (358 files precached, `gym/chain` included). The nudge is not reached in CI. New `scripts/smoke-gym-chain.mjs` on the static export under `/algo-clash` at desktop and iPhone 14 passed with no failures: intro, blitz 7/8 with one deliberate miss, Weave Ends won with the reference, debrief with editorial and diff, a vector-copy Relay Flip rejected with the Bound links message, the reference wins, Link Badge earned and still there after a reload, no console errors and no horizontal overflow. Screenshots reviewed: the Matriarch and the cave backdrop read well in the intro, battle and badge (faint pose) screens. On the phone, the global sound button overlaps the right edge of the "Code" tab, as it does on the other gyms.
- Known gaps: the caves map is still not registered in `WorldCanvas` (D5f-4), so the gym is only reachable by URL for now. The sound-button overlap on the phone battle tabs is pre-existing.
- Next: D5f-4 (register the caves map, warp from Stackspire, encounters, NPC dialogue, story beat, music).

## 2026-11-30: D5f-4 Chainlink Caves in the overworld (closes D5)
- Start of run: no lock held and no unmerged `claude/*` branches; lock taken on main.
- `components/WorldCanvas.tsx`: registers `chainlink-caves` (map, chain tileset, `caves` music, `chain-node` encounter text) and two new villager looks, `DELVER` (amber hard hat, violet coat) and `KEEPER` (silver hair, teal coat, spectacles) in `game/sprites/character.ts`.
- Warp: Stackspire's lower court gets an east gate (`lib/overworld/spire.ts`, x=21 y=11 is now path) that leads to the caves' west lane (1,10); the caves' existing west warp returns to (20,11).
- Encounters: `nodepad` joins `ENCOUNTER_TILES`; the caves use pool `chain-node` at rate 0.25.
- NPCs and story beat (`lib/dialogue/caves.ts`, all original): Delver Pell by the entrance teaches O(1) splice vs O(k) access and the fast/slow walkers (middle node; Floyd meeting point, then restart from the head to reach the cycle entrance). Keeper Tamsin by the gate carries the story beat: the Team Undefined grunt Dangler deleted a link and kept a dangling pointer (sets `story.dangler`). She then teaches safe unlinking with a dummy node and sets up the Matriarch's Bound links rule.
- Music: `CAVES_THEME`, an original 92 bpm D-minor loop (64 steps, about 21 s) with dripping arpeggios.
- Tests: new `tests/caves-world.test.ts` (7 tests): warps land on walkable tiles across all 7 maps, a round trip from spire to caves and back, the east gate is reachable on foot from the spire spawn, node pads fire `chain-node`, NPCs stand off the link path with valid scripts, Tamsin's beat raises the flag and her `again` node works, and the song and looks build. The five other world/mover tests now include the caves map in their map sets.
- Verified: `lint` (0 errors, 23 existing warnings), `typecheck`, full `npm test` (1088 pass, 73 files, including content-problems = content:verify; 21 min). `build:pages`: the first try hit Next's agent-only security nudge (exit 1) and the retry exited 0 (358 files precached). New `scripts/smoke-caves-world.mjs` on the static export under `/algo-clash` at desktop and iPhone 14 passed: spire to caves, caves back to spire, and talking to Tamsin, with no console errors and no horizontal overflow. Screenshots reviewed: the caves map, Pell and Tamsin read clearly on both sizes, the dialogue box is legible on the phone, and the spire's new east gate reads as an opening in the tower wall.
- Known gaps: wild encounters still show the placeholder note until B3 battles land. Next.js reports a security advisory for the installed 16.2.x; the upgrade was not run (see summary).
- Next: D6 (Recursion Ruins, R7): split it by the region recipe first.

## 2026-12-01: D6a-1 Recursion Ruins problems batch 1 (Rune Surge, Relic Rank, Shard Order)
- Start of run: no lock held; no unmerged `claude/*` branches (only `gh-pages`, the deploy branch). Lock taken on main. ROADMAP D6 split into D6a-1, D6a-2, D6b, D6c, D6d, D6e by the region recipe. Coverage check: R7 had zero problems, so this box closes the largest gap ahead of the next region.
- `content/problems/R7/rune-surge` (M, Pow(x, n) variant): `base^n mod 1e9+7` with a signed 32-bit `n` down to `-2^31`, where an ebb (negative n) multiplies by the modular inverse `base^(P-2)`. The R0 warm-up Echo Chamber already covers non-negative exponents, so this one tests what LeetCode 50 actually tests: negative exponents, the `-INT_MIN` overflow and negative-base normalisation. The reference uses the one-call halving recursion. The brute takes the inverse by extended Euclid (independent of Fermat). Wrong: tle-linear, tle-two-calls (two recursive calls per level, O(n)), ignores-sign, negative-mod, negate-in-int.
- `content/problems/R7/relic-rank` (M, Kth Largest): quickselect with a random pivot and a three-way partition, written as a loop because the one-sided recursion is a tail call. Wrong: tle-max-scan (O(nk)), tle-lomuto-equal (a two-way partition is quadratic on all-equal input), kth-smallest, distinct-only.
- `content/problems/R7/shard-order` (M, Sort an Array): top-down merge sort on half-open ranges with one shared buffer; the editorial derives O(n log n) from the Master theorem and the recursion tree. Wrong: tle-insertion, tle-first-pivot (sorted input: O(n^2) and n-deep recursion), drops-leftover, base-too-big (base case `hi - lo <= 2`).
- `content/gyms/catalog.ts` regenerated (111 problems).
- Verified: `CONTENT_WRITE=1` content verification for all three (every reference matches its brute force on 200 random cases, every wrong solution is rejected). The generated expected outputs were also re-checked by an independent Python script (`pow`, `sorted`). The browser judge's `stdc++.h` shim includes `<random>`, which the quickselect reference uses. `lint` (0 errors, 23 existing warnings), `typecheck`, full `npm test` (1091 pass, 73 files, including content-problems = content:verify; 24 min), `build` and `build:pages`: both exit 0 on retry; the first try of each hit Next's security-upgrade nudge (exit 1 after the output was written). The upgrade was not run. `scripts/smoke-rift.mjs` on the static export under `/algo-clash` at desktop and iPhone 14: all checks ok, with no console errors and no horizontal overflow. Screenshots reviewed: the Rift map is readable on the phone. No new visuals.
- Known gaps: the three problems are not yet reachable from a region map or gym (D6e). The new references were not judged end to end through the WASM compiler in a browser; content:verify covers them with native g++ using the same harness.
- Next: D6a-2 (Different Ways to Add Parentheses variant and Count Inversions).

## 2026-12-01 (evening run): D6a-2 Recursion Ruins problems batch 2 (Glyph Brackets, Toppled Pillars)
- Start of run: no lock held; no unmerged `claude/*` branches (only `gh-pages`, the deploy branch). Lock taken on main. The Actions quota note has expired (today is 2026-12-01), so CI and the Pages deploy are checked again at the end.
- `content/problems/R7/glyph-brackets` (M, Different Ways to Add Parentheses variant): return `[smallest, largest]` over every bracketing of a `+ - *` expression with up to 18 numbers (0 to 99). The LeetCode 241 approach of listing every value is the TLE brute force here (Catalan(17) = 129,644,790 values). The intended solution is memoised divide and conquer on ranges of numbers that keeps only the extremes: `-` pairs the left minimum with the right maximum, and `*` takes the four corner products (a product is monotone in each factor), O(n^3) time and O(n^2) space. The constraint `prod(x + 1) <= 10^18` bounds every value of every sub-expression inside 64 bits; the editorial proves it. Brute: recursive listing of every value. Wrong: tle-enumerate-all (the memoised-list solution), tle-no-memo, max-times-max (largest product = largest times largest), int-overflow, single-digit (parses only the first digit).
- `content/problems/R7/toppled-pillars` (M, Count Inversions, original wording): count pairs `i < j` with `heights[i] > heights[j]` for `n` up to `2 * 10^5`, answer in `long long` (up to 19,999,900,000). The reference is merge sort that adds `mid - i` when a right element wins, with ties going left. Brute: all pairs. Wrong: tle-pairs, tle-insertion (shift count), int-count, counts-ties (`<` instead of `<=`), counts-one (adds 1, not `mid - i`).
- `content/gyms/catalog.ts` regenerated (113 problems).
- Verified: `CONTENT_WRITE=1` content verification for both (each reference matches its brute force on 200 random small cases, and every wrong solution is rejected), then a clean re-run to confirm `tests.json` is not stale. All expected outputs were re-checked by independent Python: an exhaustive value-set enumeration for up to 11 numbers plus a separate min/max interval DP for the 18-number tests, and a Fenwick-tree inversion count. Everything the references use is in the browser judge's `stdc++.h` shim (`<cctype>`, `<climits>`, `<unordered_map>`). `lint` (0 errors, 23 existing warnings), `typecheck` (a BigInt literal in the new generator failed the ES target; replaced by `BigInt(...)`, with the generated tests unchanged), full `npm test` (1093 pass, 73 files, including content-problems = content:verify; 22 min), `build` and `build:pages`: both exit 0 on retry; the first try of each hit Next's security-upgrade nudge again (the upgrade was not run). `scripts/smoke-rift.mjs` on the static export under `/algo-clash` at desktop and iPhone 14: all checks ok, no console errors and no horizontal overflow. Screenshots reviewed: the Rift is readable on the phone. No new visuals.
- Known gaps: the two problems are not yet reachable from a region map or gym (D6e). As with D6a-1, they were judged with native g++ through the same harness, not end to end through the WASM compiler in a browser.
- Next: D6b (Reverse Pairs variant and Count of Smaller Numbers After Self, merge-sort version).

## 2026-12-02: D6b Recursion Ruins problems batch 3 (Shattered Mirrors, Shadow Census)
- Start of run: no lock held; no unmerged `claude/*` branches. Lock taken on main. Coverage check: R7 had 5 mediums and no hards, so the two hards close the region's difficulty gap before art and lessons.
- `content/problems/R7/shattered-mirrors` (H, Reverse Pairs variant): count pairs `i < j` with `shards[i] > k * shards[j]` for `n` up to `10^5`, values over the full 32-bit range and `1 <= k <= 10^9` (LeetCode 493 is `k = 2`). The reference is merge sort with a **separate** two-pointer counting pass before an ordinary merge, `k` held in `long long`. Brute: all pairs. Wrong: tle-pairs, count-in-merge (the inversion-count merge driven by the counting condition, which leaves runs unsorted for `k > 1`), int-product (32-bit `k * a[j]`), floor-divide (`a[i] / k > a[j]`).
- `content/problems/R7/shadow-census` (H, Count of Smaller Numbers After Self): for every position, count strictly smaller heights to its right, `n` up to `10^5`, heights up to `±10^9`. The reference merge-sorts an array of original positions and credits `r - mid` to each left element as it leaves the merge (ties go left). Brute: all pairs. Wrong: tle-pairs, tle-plain-bst (an unbalanced counting BST, quadratic on the sorted perf inputs), counts-ties, drops-left-tail (forgets the left elements still waiting after the right half runs out), counts-by-slot (sorts the values and credits the slot, not the statue).
- `content/gyms/catalog.ts` regenerated (115 problems).
- Verified: `CONTENT_WRITE=1` content verification for both, then a clean re-run (tests.json not stale; each reference matches its brute force on 200 random small cases and every wrong solution is rejected). Every expected output was re-checked by an independent Python Fenwick-tree solver (0 mismatches over all groups), and the statement examples were computed rather than typed; this caught a wrong count in the first draft of the Shattered Mirrors example, fixed before commit. Everything the references use (`vector`, `copy`) is in the browser judge's `stdc++.h` shim. `lint` (0 errors, 23 existing warnings), `typecheck`, full `npm test` (1095 pass, 73 files, including content-problems = content:verify; 25 min), `build` and `build:pages` (both exit 0 on retry; the first try of each hit Next's security-upgrade nudge again, the upgrade was not run; 365 files precached). `scripts/smoke-rift.mjs` on the static export under `/algo-clash` at desktop and iPhone 14: all checks ok, no console errors, no horizontal overflow. Screenshots reviewed: the Rift is readable on the phone. No new visuals.
- Known gaps: the two problems are not yet reachable from a region map or gym (D6e). As with D6a, they were judged with native g++ through the same harness, not end to end through the WASM compiler in a browser.
- Next: D6c (Mirror Wraith 96x96 sprite, Ruins tileset, battle/gym backdrop and overworld map; one sub-box each).

## 2026-12-02 (evening run): D6c-1 Mirror Wraith 96x96 gym boss sprite
- Start of run: no lock held; no unmerged `claude/*` branches. Lock taken on main. ROADMAP D6c split into D6c-1 (sprite), D6c-2 (tileset) and D6c-3 (backdrop and map). Coverage check: R7 now has 7 problems (5 M, 2 H) and no art, lessons or gym, so the region recipe continues in order.
- `game/sprites/wraith.ts`: **Mirror Wraith**, a hooded spectre (violet 4-shade robe ramp, cyan eyes in a dark face, pale clawed hands) holding a bronze hand mirror, with stone shards from the ruins orbiting behind it. The design reads as recursion: the glass shows a smaller, flipped copy of the wraith that holds its own mirror, whose glass holds a single glint (the base case). It is drawn that way too: `sample` calls itself at 0.42 scale for pixels inside the glass, and stops at depth 1, where the glint is drawn. 16-colour palette, 1px outlines where a part meets one behind it, Bayer-dithered shading lit from the upper left.
- Animations: idle (4 frames: float bob, hem flutter, shard orbit, blink), attack (4: lift the mirror, lean in, the glass blazes white, recover), hurt (white flash, then recoil with a cracked glass), faint (5: the innermost glint goes out first, then the reflection, the glass cracks, and the robe dissolves from the hem while it fades; the call stack unwinding).
- `/dev/sprites`: new Mirror Wraith section. `tests/wraith-sprite.test.ts` (4 tests): size and animation set, palette bounds, the recursion (the reflection's eyes and the glint sit inside the mirror; the glint goes out before the reflection), faint fade and idle frames differ.
- Verified: `lint` (0 errors, 23 existing warnings), `typecheck`, full `npm test` (1099 pass, 74 files, including content-problems = content:verify; 23 min), `build` and `build:pages` (each exited 0 on the second try; the first try of each hit Next's security-upgrade nudge again, and the upgrade was not run; 365 files precached). I ran Playwright on the static export at `/algo-clash/dev/sprites/` at desktop and iPhone 14, with no console errors and no horizontal overflow. I also reviewed the screenshots and a 6x frame render: the reflected wraith (hood, eyes, glowing mirror) reads inside the glass on both sizes, the attack glare, the hurt crack and the faint (red X eyes, dark glass) are clear, and the pale hands show where it grips the frame.
- Known gaps: the sprite is only on `/dev/sprites` until the Ruins gym lands (D6e); like the other gym bosses it has no back sprite (a boss never appears on the player's side).
- Next: D6c-2 (Recursion Ruins tileset).

## 2026-12-03: D6c-2 Recursion Ruins tileset
- Start of run: no lock held; no unmerged `claude/*` branches. Lock taken on main. Coverage check: R7 has 7 problems and the boss sprite, but no tileset, map, lessons or gym, so the region recipe continues in order.
- New `game/sprites/ruinsTiles.ts`: 16 deterministic 16x16 tiles, 27-colour palette (sandstone floor ramp, weathered wall stone, moss, the Mirror Wraith's violet and bronze, rune cyan, flame, mirror-pool water, chasm void), lit from the upper left. Tiles: floor, floor2 (crack and moss), path (four bevelled slabs, so it reads the same laid either way), runepad (encounter tile: rings within rings, the glow walks inward), mosaic, wall (staggered masonry, moss on top), void, pillar (fluted, with shadow), toppled (fallen column showing its drum rings: a nod to Toppled Pillars), arch, brazier, pool, vines, shards (floating stones over a violet glow), stairs, door (sealed bronze gate with a round mirror emblem). Animated: runepad, brazier, pool, vines, shards. `RUINS_SOLID` lists blocking tiles.
- Recursion in the drawing code itself: `sierpinski` draws the mosaic inlay as three half-size copies of itself down to a 2x2 base case, and `nestedArch` draws an archway holding a smaller archway holding a violet light (the base case).
- `/dev/sprites`: Recursion Ruins tile grid and a sample ruins scene. `tests/ruins-tiles.test.ts` (4): opaque and palette-bounded tiles, animated frames differ, the mosaic is a true Sierpinski triangle (three equal 8x8 quadrants, an empty fourth, 27 tesserae) and the tile uses it, deterministic, solids valid.
- Verified: `lint` (0 errors, 23 existing warnings), `typecheck`, full `npm test` (1103 pass, 75 files, including content-problems = content:verify; 22 min), `build` (exit 0), `build:pages` (exit 0, 365 files precached). Playwright on the static export at `/algo-clash/dev/sprites/` at desktop and iPhone 14: no console errors, no horizontal overflow. Screenshots reviewed, including a 2x zoom of the tile grid: the first arch render had a dark outer face that hid the nesting, so the faces now step light, mid, then violet toward the base case; after that fix the nesting reads. The sample scene reads as sunlit ruins on both sizes (pale processional path, rune pads on it, pillars, braziers, the mirror pool and the sealed door).
- Known gaps: on a 2x2 block the mosaic repeats as four separate triangles rather than one larger one. Not yet used by a map (D6c-3).
- Next: D6c-3 (Recursion Ruins battle/gym backdrop and overworld map).

## 2026-12-03 (evening run): D6c-3 Recursion Ruins battle/gym backdrop and overworld map (closes D6c)
- Start of run: no lock held; no unmerged `claude/*` branches (only `gh-pages`). Lock taken on main. Coverage check: R7 has 7 problems, the boss sprite and the tileset, but no backdrop, map, lessons or gym, so the region recipe continues in order.
- `game/battle/backdrop.ts`: `drawRuinsBackdrop(c, time, gym)`, a violet dusk over a sunken sandstone temple. Its centre is a great archway that holds a smaller archway, three levels deep, with a pulsing violet light as the base case (`ruinsArch`, a real recursive function that returns how many arches it drew). Over it is a pediment inlaid with a recursive Sierpinski mosaic. Around them: orbiting stone shards, a fluted column on the left, a broken column on the right, flickering braziers, a far colonnade and a low sun, staggered flagstones with moss, and sandstone platforms with violet rune rings. The gym variant hangs the Mirror Wraith's violet banners, each with a bronze mirror. `GymScene` accepts `region="recursion-ruins"`.
- `lib/overworld/ruins.ts`: `RECURSION_RUINS` (24x14). The temple's heart is three nested courts, each a smaller copy of the one around it: a pillar ring, then a Sierpinski-mosaic ring with two mirror pools, then a small mosaic frame around one rune pad (the base case, at 12,6). The processional path is the call stack: it comes in from the west lane, climbs north through every court and reaches the Wraith's gate (`/gym/ruins/`). Stairs in the SE corner lead on toward Bisect Bay. The map is not registered in `WorldCanvas` yet (D6e).
- `/dev/sprites`: the map and two gym scenes with the Mirror Wraith (idle and attack).
- `tests/ruins-map.test.ts` (8 tests): the map uses only ruins tiles and its solid list is in sync. The gate, the west lane, the stairs and every rune pad can be reached from the spawn. The three courts nest symmetrically around the base case, and the path is the only way through the centre column. The backdrop is non-trivial, keeps both platforms on screen in battle and gym layouts, and animates. `ruinsArch` draws depth + 1 arches, each inside the last and on the same threshold.
- Verified: `lint` (0 errors, 23 existing warnings), `typecheck`, full `npm test` (1111 pass, 76 files, including content-problems = content:verify; 28 min), `build` (exit 0) and `build:pages` (exit 0, 365 files precached). Playwright on the static export at `/algo-clash/dev/sprites/` at desktop and iPhone 14: no console errors, no horizontal overflow. I also rendered both backdrop variants standalone at 4x and reviewed the screenshots. The first render's floor Sierpinski was hidden under the player platform, so I moved it to the pediment, where it always shows. After that fix the four nested arches and the base-case light read clearly at phone width, the Wraith stands in front of the temple with its mirror echoing the arch, and the map's nested courts, pools and processional path are legible.
- Known gaps: the map is not reachable yet: the warp, encounters on rune pads (`runepad` is not in `ENCOUNTER_TILES` yet), NPCs and music land in D6e. Like the other regions, the gym foe ledge's drop shadow touches the bottom pixel row.
- Next: D6d (Recursion Ruins lessons, one sub-box per lesson; split first).

## 2026-12-04 (morning run): D6d-1 Recursion lesson and 12 cards
- Start of run: no lock held; no unmerged `claude/*` branches (only `gh-pages`). Lock taken on main. D6d split into three lesson sub-boxes (D6d-1 recursion as induction, D6d-2 divide and conquer, D6d-3 fast power and the Master theorem). Coverage check: R7 has 7 problems and all its art, but no lessons, so the region recipe continues in order.
- `content/lessons/R7/ruins.ts`: lesson `r7-recursion-induction`, "Recursion: trust the smaller case", in 3 pages. (1) Recursion is induction: state the promise first, then the base case and the shrinking step (`sumFrom`, `digitCount`), plus work before vs after the call (down/up trace). Pitfall: a base case that the input can step over. (2) The recursion tree: node count is the time and height is the stack space. An instrumented naive Fibonacci prints its real call counts and depth (177 / 21891 / 2692537 calls at depth 10/20/30). Covers stack overflow from depth (not from work) and how interviewers expect the space to be stated. (3) Memoisation and tail calls: memoised Fibonacci (19 / 59 / 179 calls); Glyph Brackets as memo on a range (O(n^2) states, O(n^3) time); tail calls with gcd and the loop it becomes; C++ does not guarantee tail-call elimination. All 5 listings are compiled and run natively; their outputs are in `content/lessons/generated.json`. Links glyph-brackets.
- `content/cards/R7/ruins.ts`: 12 cards. MCQ: signal, missing base case, stack depth, Glyph Brackets memo state. Multi: tail calls. Predict: pre/post-order printing, the two-call "ruler". Trace: naive call count, memo call count. Plus a parsons card, a cloze card, and a compiler-error card (a recursive `auto` lambda, with the real g++ "use of 'fact' before deduction of 'auto'" diagnostic). Each output was computed by g++ into `content/cards/generated.json`.
- Fix (affects every lesson): on phones, the lesson panel was `mx-auto` inside a flex column, so it sized to fit its widest code listing (about 640 px). The page then rendered zoomed out on an iPhone, and a code block could cover the Next button. Added `w-full min-w-0` in `components/LessonScreen.tsx`, so the panel now matches the 390 px viewport and code scrolls inside its own box. I measured an R5 and an R7 lesson before and after.
- Verified: `lint` (0 errors, 23 existing warnings), `typecheck`, `npm test` excluding content-problems (1007 pass, 75 files), `content:verify` (116 pass, about 30 min), `build` and `build:pages` (both exit 0, 365 files precached). Note: `next build` 16.4.3 now prints a "known security vulnerability" upgrade notice and exits 1 on alternate runs when it detects an agent; an immediate retry builds normally. I did not run the upgrade it suggests (see owner item below). Playwright on the static export `/algo-clash/learn/` at desktop and iPhone 14, all 3 pages of the new lesson: no console errors, no horizontal overflow. In the screenshots the code blocks, outputs, idiom, pitfall and interview callouts are readable, and the Back/Next footer is reachable on the phone.
- Owner note: Next.js 16.4.3 reports a known security advisory at build time. Upgrading Next is a dependency change worth a dedicated box (read `node_modules/next/dist/docs/` first); not done this run.
- Next: D6d-2 (divide-and-conquer lesson: merge sort, inversion counting, quickselect).

## 2026-12-04 (evening run): D6d-2 Divide-and-conquer lesson and 12 cards
- Start of run: no lock held. No unmerged `claude/*` branches (only `gh-pages`, the deploy branch). Lock taken on main. Coverage check: R7 has 7 problems, all its art and one lesson, and the six merge/select problems have no lesson yet, so the region recipe continues in order.
- `content/lessons/R7/ruins.ts`: lesson `r7-divide-conquer`, "Divide and conquer: split, solve, combine", in 3 pages:
  1. Merge sort on half-open ranges with one shared buffer. An instrumented listing prints the elements merged at each depth (8, 8, 8 for n = 8), which shows that each level merges all n elements over log n levels, for O(n log n). Covers stability from `<=` and the leftovers pitfall.
  2. Counting crossing pairs during the merge: inversions via `mid - i`, checked against an all-pairs count (12 12). Explains why Shattered Mirrors needs a separate counting pass, how Shadow Census credits indices, and the pitfall of counting inside the merge.
  3. Quickselect with a random pivot and a three-way partition. A listing checks it against `std::nth_element`. Covers the expected-O(n) geometric-series argument, the O(n^2) worst case, duplicates and two-way partitions, and the interview trade-off (sort, heap of size k, quickselect).

  The lesson links shard-order, chain-sort, toppled-pillars, shattered-mirrors, shadow-census and relic-rank.
- `content/cards/R7/ruins.ts`: 12 `r7-dc-*` cards:
  - mcq: signal, merge-sort cost, ties bug, Reverse Pairs counting pass, Shadow Census index credit
  - multi: quickselect facts
  - predict: a stable merge with side tags
  - trace: inversion count (9) and a three-way partition (`1 2 4 4 4 7 6 9 | 2 4`)
  - parsons: the merge
  - cloze: `mid - i`; my first draft said the program prints 5, the native run printed 6, and I fixed the prompt and explanation to match
  - compilerError: `std::sort(v)` with the real g++ diagnostic

  All outputs were computed by g++ into `generated.json`.
- New `tests/r7-content.test.ts`: every R7 card is used by exactly one R7 lesson, the lesson links its 6 problems, MCQ choices are distinct, and the computed outputs are pinned.
- Verified:
  - `lint`: 0 errors, 23 existing warnings.
  - `typecheck` passed.
  - `npm test` without content-problems: 1023 pass, 76 files.
  - `content:verify`: 116 pass, about 25 min.
  - `build` and `build:pages`: both exit 0, 365 files precached.
  - Playwright on the static export `/algo-clash/learn/` at desktop and iPhone 14, all 3 pages plus the practice screen: no console errors and no horizontal overflow. Screenshots reviewed: code scrolls inside its box on the phone, and the output panels, callouts and Back/Next footer are readable. The practice screen shows the g++ diagnostic and the six linked exercises.
- Known gaps: the six linked problems are still not reachable from the Ruins map or gym (D6e).
- Next: D6d-3 (fast power, modular arithmetic and the Master theorem lesson; links rune-surge).
- CI follow-up (same run): CI for the merge (71e0b06) failed. On the CI runner, `tidy-route` (R6) `wrong/tle-erase-scan.cpp` finished every hidden test within the 1000 ms batch limit. The TLE margin was too thin: about 1.8 s total locally, with the worst single perf case taking 580 ms. I added two perf tests within the constraints, `"/.." x 33333` and `"/" + "../" x 33333`. Each leading `..` is erased from the front of the token vector, so the erase-scan is quadratic, and the first input alone takes 1.33 s locally. That gives an estimated 4.5x margin. The reference still runs the whole batch in about 10 ms. I regenerated `tests.json` with `CONTENT_WRITE=1` for the package, re-verified it without the write flag, and `lint` and `typecheck` pass. A full content:verify run was not repeated, because only this package changed.

## 2026-12-05 (morning run): D6d-3 Fast power and Master theorem lesson, 12 cards (closes D6d)
- Start of run: no lock held; no unmerged `claude/*` branches. CI and the Pages deploy for the previous main commit (ff83e8a) were green. Lock taken on main. Coverage check: R7 has 7 problems, all its art and two lessons; Rune Surge was the only R7 problem without a lesson, so the region recipe continues in order.
- `content/lessons/R7/ruins.ts`: lesson `r7-fast-power-master`, "Fast power and the Master theorem", in 3 pages:
  1. Fast power: halving the exponent as induction. An instrumented listing runs the one-call and two-call versions and prints their real call counts (5 vs 31, 11 vs 2047, 21 vs 2097151 for e = 10, 1000, 10^6), so the prose states the exact formulas floor(log2 e) + 2 and 2^(floor(log2 e) + 2) - 1. A second listing traces iterative binary exponentiation bit by bit for 3^13. Covers the recursive-vs-iterative trade-off and the two-calls pitfall.
  2. Modular arithmetic: the sign of `%`, products that only fit in `long long`, Fermat inverses, division by multiplying, negative exponents; pitfall on negating INT_MIN (Rune Surge's edge case); idiom on writing the modulus as an integer literal.
  3. The Master theorem derived from the recursion tree (a geometric series with ratio a/b^d, three cases), with a listing that evaluates five recurrences exactly at n = 2^10, 2^20, 2^30 and divides by the theorem's prediction (the ratios settle to 1.03, 2, 2, 1.03 and 3). Pitfall on when it does not apply (T(n - 1) recurrences, uneven splits).

  All listings compiled and run natively; outputs in `content/lessons/generated.json`. Links rune-surge.
- `content/cards/R7/ruins.ts`: 12 `r7-fp-*` cards: 6 mcq (signal, two calls, INT_MIN, overflow, a Master theorem case, its limits), 1 multi (modular inverses), a trace (call count), a predict (`%` signs), a parsons (iterative power), a cloze (recursive power) and a compiler-error card (brace-initialising `long long` from `1e9 + 7`, with the real g++ narrowing diagnostic). Outputs computed by g++ into `content/cards/generated.json`.
- `tests/r7-content.test.ts`: the new lesson has 12 cards and links rune-surge; its computed outputs are pinned, and each Master theorem ratio row is checked to converge.
- Verified: `lint` (0 errors, 23 existing warnings), `typecheck`, `npm test` without content-problems (1036 pass, 76 files), `content:verify` (116 pass, about 22 min), `build` and `build:pages` (both exit 0, 365 files precached). Playwright on the static export `/algo-clash/learn/` at desktop and iPhone 14, all 3 pages plus practice: no console errors, no horizontal overflow. In the screenshots the code scrolls inside its box on the phone, and the output tables (call counts, the bit trace, the ratio table), callouts and Back/Next/Practice footer are readable.
- Known gaps: Rune Surge and the other R7 problems are still not reachable from the Ruins map or gym (D6e).
- Next: D6e (split into sub-boxes first: Forge scrolls, recursion-tree visualiser, Mirror Wraith gym, map registration/warp/dialogue/music).

## 2026-12-05 (evening run): D6e-1 Recursion Ruins Forge scrolls (fast power, counted merge, quickselect)
- Start of run: no lock held; no unmerged `claude/*` branches (only `gh-pages`, the deploy branch). Lock taken on main. Coverage check: CUR §4 core scrolls #22–24 were the only R7 templates missing, so the region recipe continues in order. ROADMAP D6e split into D6e-1..4 (scrolls, recursion-tree visualiser, Mirror Wraith gym, map registration/warp/dialogue/music), following the D4f/D5f pattern.
- `content/scrolls/ruins.ts`: three core scrolls, each with line annotations and a common-bugs list:
  - **Scroll of the Halved Exponent** (`fast-power`, CUR §4 #24, template = `R7/rune-surge/solution.cpp`): sign normalisation, widening before negating INT_MIN, Fermat inverse, one recursive call, reduce after every multiply.
  - **Scroll of the Counted Merge** (`merge-count`, #23, template = `R7/toppled-pillars/solution.cpp`): shared buffer, half-open ranges, `<=` for ties, `mid - i` credit, drains add nothing, copy back.
  - **Scroll of the Single Side** (`quickselect`, #22, template = `R7/relic-rank/solution.cpp`): n - k target, seeded random pivot by value, three-way partition invariants (why `i` does not advance on a gt swap), the loop as a tail call.
- `content/scrolls/kits.ts`: Blank-tier kits for the three scrolls (statements byte-equal to each `problem.md`, judged against the problems' hidden tests).
- `content/cards/R7/forge.ts`: 15 trace cards (fast power: small powers, wrapping past MOD, negative bases, the inverse of 2 and 4, INT_MIN/INT_MAX exponents; merge count: basic, ties, reversed rows including 4999950000 for n = 10^5, sorted-after, a single top-level merge; quickselect: basic, every rank with duplicates, all-equal values, k-th smallest via n - k + 1, negatives). Outputs computed by native g++ into `content/cards/generated.json`; all 15 matched the written explanations on the first run.
- Verified: `CONTENT_WRITE=1 vitest run tests/cards.test.ts` (390 pass), `lint` (0 errors, 23 existing warnings), `typecheck`, `npm test` without content-problems (1066 pass), `content:verify` (116 pass, about 30 min), `build` (exit 0 on retry; the first two attempts were stopped by Next's upgrade-nudge `SecurityFatalError` after a successful compile, as seen in earlier runs), `build:pages` (exit 0, 365 files precached). Playwright on the static export `/algo-clash/forge/` at desktop and iPhone 14: all three new scrolls listed with their blurbs, each opens on the Trace tier with template, notes, first card and common bugs; no console errors, 0 px horizontal overflow. Screenshots reviewed: notes and card text are readable on the phone.
- Known gaps: long template comment lines clip inside the desktop code panel (as on the existing scrolls). The Blank tier was not driven end to end in the browser (same `judgeProblem` path and tests that content:verify covers).
- Next: D6e-2 (recursion-tree visualiser with memo hits, plus a merge-sort split/merge stepper).

## 2026-12-06 (morning run): D6e-2 Recursion-tree visualiser and merge-sort stepper
- Start of run: no lock held; no unmerged `claude/*` branches (only `gh-pages`, the deploy branch). Lock taken on main. Today is past the Actions-quota window, so CI confirmation resumes this run. Coverage check: CUR §6 #5 (recursion tree) was the only visualiser listed for R7 and still missing, so the region recipe continues in order.
- `lib/visualiser/recursion.ts`: `traceRecursionTree(kind, n)` really runs the recursion, records every call in DFS order, lays the finished tree out once (leaves in consecutive columns, parents midway over their children) and then reveals it frame by frame. A call on the stack is amber, a returned call is green with its value, and a memo hit is violet with a dashed edge and no subtree. Each frame also shows the call stack and, for the memo version, the memo table as it is at that moment. Three kinds:
  - plain Fibonacci (n ≤ 6): 2·F(n+1) − 1 calls;
  - memoised Fibonacci (n ≤ 12): 2n − 1 calls, n − 2 of them memo hits;
  - the two-call fast-power bug from the `r7-fast-power-master` lesson (e ≤ 15): 2^(floor(log2 e) + 2) − 1 calls, the same formula the lesson states.

  Out-of-range input is clamped, and the Library says so.
- `lib/visualiser/mergesort.ts`: `traceMergeSort(values)` follows the Shard Order / Toppled Pillars references: half-open ranges, one shared buffer, `<=` for stability, and `mid - i` inversions credited when the right run wins. The array only changes on copy-back, as in the real code. The active range is shaded, `i`/`j`/`mid` are labelled, and a table shows the left run, the right run and the buffer.
- `components/VisualiserPlayer.tsx`: new SVG `Tree` renderer with a stable layout and a legend. On a phone, wide trees scroll inside the panel instead of shrinking the text. `components/LibraryScreen.tsx`: new "Recursion Ruins" group with four entries, and a `paramOnly` flag that hides the list input for the tree visualisers. CUR §6 #5 updated to name what shipped.
- Tests (`tests/visualiser.test.ts`, +7): call-count formulas for all three trees, hits have no children, layout positions are stable across frames, a memo entry appears only after its call returns (this caught a real bug in my first draft, where the memo row showed f(5) and f(6) before they had returned), clamping, and merge sort on 400 random arrays against a sort and an all-pairs inversion brute force.
- Verified: `lint` (0 errors, 23 existing warnings), `typecheck`, `npm test` without content-problems (1073 pass, 76 files), `content:verify` (116 pass, about 27 min), `build` (exit 0 on retry after Next's upgrade-nudge `SecurityFatalError`, as in earlier runs), `build:pages` (exit 0 on retry, 365 files precached). Playwright on the static export `/algo-clash/library/` at desktop and iPhone 14, stepping each of the four new visualisers: no console errors, 0 px horizontal overflow. Screenshots reviewed: plain f(5) with 15 calls and repeated f(2) subtrees; memoised f(6) mid-run with the violet hits and a memo table that only holds returned values; the 31-call p(11) tree scrolling inside its panel on the phone with readable labels; the merge stepper with the shaded range, i/j labels, runs and buffer. Two issues fixed from the first screenshots: value labels were drawn over the edges, and the power tree's text was about 6 px on the phone.
- Known gaps: the visualisers are not yet embedded in the R7 lessons (Library only, like the earlier ones). A Glyph Brackets interval-memo tree would be a good later addition.
- Next: D6e-3 (Mirror Wraith gym, data and signature mechanic per GDD §5.5, wired to the ruins gate door).

## 2026-12-06 (evening run): D6e-3 Mirror Wraith gym with the No borrowed mirrors twist
- Start of run: no lock held; no unmerged `claude/*` branches (only `gh-pages`, the deploy branch). Lock taken on main. The Actions-quota window has ended, so CI confirmation is back on. Coverage check: R7 has its problems, art, lessons, scrolls and visualisers, but no gym yet, so the region recipe continues in order.
- `content/gyms/r7.ts`: **Wraith Sanctum** (`r7-gym`, Split Badge). 8-item blitz, all original: fast modular power, quickselect, inversion count, worst-case stable sort, bracketings with interval memo, count of smaller after self; review items: middle node of a list (R5) and the longest run without repeats (R3). The core battle is **Toppled Pillars** (M) and the signature is **Shattered Mirrors** (H, the k-scaled follow-up). Kits are in `content/gyms/kitsR7.ts` (foe levels 44 and 48).
- Twist **No borrowed mirrors** (`noBorrowedMirrorsRules`): the signature round is rejected before compiling if the code calls the library's ordering tools or uses a self-ordering container. The ordering tools are `sort`, `stable_sort`, `partial_sort(_copy)`, `nth_element`, `merge`, `inplace_merge`, `qsort` and the heap functions, with or without `std::`/`ranges::`. The containers are `set`, `multiset`, `map`, `multimap`, `priority_queue` and `__gnu_pbds` trees. `callsLibraryOrdering` ignores unqualified calls to a name the player defines themself, so a hand-written `merge(a, lo, mid, hi)` or a recursive `sort(...)` helper is fine. Hash maps are fine too. GDD §5.5 is updated with the twist. The interview point: count across the seam in your own merge with a separate counting pass, because `std::set` cannot give a rank in O(log n).
- Wiring: `components/RuinsGymScreen.tsx` and the route `app/gym/ruins/` (the ruins map door already pointed there). There is a new `ruins-gym` scene in `GymScreen`/`BattleArena`/`BattleStage` (the Wraith sprite and the ruins gym backdrop).
- Tests: `tests/gym-ruins.test.ts` (9 tests):
  - the blitz shape;
  - the M and H packages;
  - a walk through the gym to the badge, paying out one shard only;
  - the sprite animations;
  - the gym door is reachable on foot from the spawn;
  - the rule accepts the reference, the starter and all 4 documented wrong solutions;
  - it rejects 10 library-ordering calls (plain, `std::`, `ranges::`, `merge` with iterators, `qsort`, `make_heap`) and 5 container forms;
  - it allows the player's own `merge`/`sort` helpers, `unordered_map`, and the forbidden words inside comments and strings.
- Verified:
  - `lint` (0 errors, 23 existing warnings) and `typecheck` pass.
  - `npm test` without content-problems: 1082 pass, 77 files.
  - `content:verify`: 116 pass, about 22 min.
  - `build` and `build:pages` both exit 0 on the second attempt. The first attempt of each hit Next's agent-only upgrade nudge, as in earlier runs. 372 files precached, `gym/ruins` included.
  - New `scripts/smoke-gym-ruins.mjs`, run on the static export under `/algo-clash` at desktop and iPhone 14, passed with no failures. It covers:
    - the intro;
    - the blitz, scoring 7/8 with one deliberate miss;
    - Toppled Pillars won with the reference;
    - the debrief with the editorial and the diff;
    - a `multiset` Shattered Mirrors rejected with the No borrowed mirrors message;
    - a win with the reference;
    - the Split Badge, still there after a reload;
    - no console errors and no horizontal overflow.
  - Screenshots reviewed: the hooded Wraith with its mirror reads well on the ruins backdrop in the intro, the battle and the badge (faint pose) screens. The twist text and the rejection message are readable on the phone. The global sound button still overlaps the right edge of the "Code" tab on the phone, as on the other gyms (an existing issue).
- Known gaps: the ruins map is not yet registered in `WorldCanvas` (D6e-4), so the gym can only be reached by URL for now.
- Next: D6e-4 (register the ruins map, warp from Chainlink Caves, encounters, NPC dialogue, story beat, music).

## 2026-12-08 (morning run): D6e-4 Recursion Ruins in the overworld (D6 complete)
- Start of run: no lock held; no unmerged `claude/*` branches (only `gh-pages`, the deploy branch). Lock taken on main. CI and the Pages deploy for the previous run's commit (5ec9040) were green. Coverage check: R7's last missing piece was the world wiring, so the region recipe continues in order.
- `lib/overworld/chain.ts`: the east end of the caves' south run (x=23, y=10) is now a tunnel on to Recursion Ruins. `lib/overworld/ruins.ts`: west-lane warp back to the caves, encounter pool `ruins-rune` (25% on rune pads; `runepad` added to `ENCOUNTER_TILES`), and two NPCs:
  - **Archivist Odo** (by the entrance): recursion as induction (base case, trust the smaller call), stack depth (log n for halving vs n for shrink-by-one, deep recursion can crash where a loop would not), memoisation.
  - **Mason Yara** (by the gate): the region's story beat. The Team Undefined grunt **Overflow** (GDD §3) squared a seal's power in a plain `int` until it wrapped negative (raises `story.overflow`). Yara gives the safe recipe (square and halve in O(log e), `long long`, reduce after every multiply; (MOD−1)² ≈ 10^18 fits under ~9.2·10^18) and sets up the Wraith's No borrowed mirrors rule.
- `lib/audio/songs.ts`: original **Ruins theme** (E Phrygian processional, 84 bpm, 64 steps; bar 2 repeats the opening motif one step lower, a nod to the nested courts). `game/sprites/character.ts`: two new looks, `ARCHIVIST` (grey hair, ochre robe, spectacles) and `MASON` (chestnut tuft, olive tunic). `components/WorldCanvas.tsx` registers the map, tileset, music, NPC sprites and encounter text.
- Tests: new `tests/ruins-world.test.ts` (10): warp validity across all maps, caves ⇄ ruins round trip, the tunnel reachable from both caves arrival points, gate/stairs/every rune pad reachable with NPCs standing, rune pads trigger `ruins-rune`, NPC placement and valid scripts, both dialogues' branches and flags, a BigInt check of Yara's overflow numbers, music length and the new looks. The six existing world tests now include the ruins in their map set.
- Verified: `lint` (0 errors, 23 existing warnings), `typecheck`, `npm test` without content-problems (1093 pass, 78 files), `content:verify` (116 pass), `build` and `build:pages` (exit 0 on the second attempt each; the first hit Next's upgrade-nudge error, as in earlier runs; 372 files precached). New `scripts/smoke-ruins-world.mjs` plus the existing `smoke-caves-world.mjs` on the static export under `/algo-clash` at desktop and iPhone 14: walk caves → ruins → caves, talk to Yara, Tamsin still fine; no console errors, no horizontal overflow. Screenshots reviewed: the arrival tile with Odo beside the entrance and the first rune pad, the nested mosaic courts and pools; Yara's dialogue box readable on the phone. The first render's Mason (dark hair, red-brown tunic) read too close to the player sprite, so it was recoloured to an olive tunic and chestnut hair; the second render is clearly distinct.
- Known gaps: encounters still show the placeholder text (battles arrive in B3, as in every region). The ruins' south-east stairs toward Bisect Bay are not wired yet (D7).
- Next: D7 Bisect Bay (R8). Split it by the region recipe first.

## 2026-12-08 (evening run): D7a-1 Bisect Bay problems batch 1
- Start of run: no lock held; no unmerged `claude/*` branches (only `gh-pages`, the deploy branch). Lock taken on main. The GitHub Actions quota note in the routine prompt ends on 2026-11-01, so CI/deploy confirmation is back on. Coverage check: R8 (binary search) had zero problems beyond R0's two E warm-ups (Safe Midpoint, Shelf Rank), so the region recipe continues in order.
- ROADMAP: D7 split into D7a-1..3 (M batches), D7b (H), D7c (art), D7d (lessons), D7e (scrolls, visualiser, interactive-judge harness, Sage gym, world wiring). First Bad Version is kept for the Sage's interactive round rather than a plain package.
- Three full packages under `content/problems/R8/` (reference, brute, wrong solutions, seeded generator, generated tests in four groups, hint ladder, house-style editorial; original wording):
  - **Tide Span** (M, LC 34 with many queries): two half-open boundary searches per query. Wrong: `tle-expand-from-hit` (binary search to any hit, then walk outwards: O(n) per query on one long run, the trap this problem exists to catch), `last-past-the-run` (upper_bound without the −1), `no-presence-check`.
  - **Ferry Ledger** (M, LC 1011, weights up to 10^9 so totals reach ~10^14): binary search on the answer over `[max, sum]` with a greedy crossing count, all `long long`. Wrong: `tle-try-every-capacity`, `int-total` (overflow), `start-at-one` (an overweight crate sails alone, so a too-small capacity looks feasible).
  - **Turned Charts** (M, LC 33 + LC 153 with many queries): find the rotation point once by comparing with `marks[hi]`, then a lower-bound search in the right run. Wrong: `tle-linear-find`, `strict-sorted-half` (the classic `<` instead of `<=` in the one-pass search; fails on `[9,2]`), `ignores-rotation`, `front-run-off-by-one` (`h > marks[0]`).
- `content/gyms/catalog.ts` regenerated (`npm run catalog:gen`: 118 problems).
- Verified: `CONTENT_WRITE=1` verification for the three, then a clean re-run (tests.json not stale; references match the brute forces on 200 random small cases; every wrong solution rejected). Every expected output re-checked by an independent Python script (`bisect`, a dict index, a separate binary search plus a minimality check `need(ans−1) > days`), 0 mismatches; it also asserts every generated Turned Charts input is a rotation of distinct increasing values and every Ferry Ledger input has `1 <= days <= n`. The statement examples were taken from the reference's output: this caught a wrong hand-computed answer in the first Ferry Ledger example (15 → 14), fixed before commit. Everything the references use (`accumulate` from `<numeric>`, `max_element`) is in the browser judge's `stdc++.h` shim. `lint` (0 errors, 23 existing warnings), `typecheck`, `npm test` without content-problems (1093 pass, 78 files), `content:verify` (119 pass, about 24 min), `build` and `build:pages` (exit 0; 375 files precached). `scripts/smoke-rift.mjs` on the static export under `/algo-clash` at desktop and iPhone 14: all checks ok, no console errors, no horizontal overflow. Screenshot reviewed: the Rift is readable on the phone. No new visuals.
- Known gaps: the new problems are reachable only through the catalogue (Rift frontier/bonus picks) until the Bisect Bay gym and battles exist. The house editorial for Turned Charts teaches the rotation-point method; the one-pass method is a follow-up, so the D7d lesson should show both.
- Next: D7a-2 (Lantern Oil, Buoy Spacing, Crest Finder, Chart Grid).

## 2026-12-09 (morning run): D7a-2 Bisect Bay problems batch 2
- Start of run: no lock held; no unmerged `claude/*` branches (only `gh-pages`, the deploy branch; `claude/eloquent-ritchie-yuwhbc` is already merged). Lock taken on main. Coverage check: R8 still has only the batch 1 mediums, so the region recipe continues in order.
- Four full packages under `content/problems/R8/` (reference, brute, wrong solutions, seeded generator, generated tests in four groups, hint ladder, house-style editorial; original wording):
  - **Lantern Oil** (M, LC 875): binary search on the pour rate over `[1, max]`, integer ceiling division, `long long` total. Wrong: `tle-every-rate`, `floor-division`, `stop-on-exact-fit` (returns the first rate whose total equals `hours`; a slower rate can tie). An `int`-total wrong solution was considered and dropped: with `hours <= 10^9` a halving search never visits a rate whose total passes 2^31, so it would not be rejected; the editorial explains this and keeps `long long` anyway.
  - **Buoy Spacing** (M, LC 1552): sort, then binary search for the *last* gap that fits with a round-up `mid` and an earliest-mooring greedy. Wrong: `no-sort`, `tle-shrink-from-span`, `first-failing-gap` (missing −1), `round-down-mid` (stalls at `hi = lo + 1`, rejected by the time limit).
  - **Crest Finder** (M, LC 162/852/1095): a strictly rising-then-falling wave with many queries for the leftmost index of a height. Find Peak Element's "any peak" answer is not unique, and the judge compares outputs exactly, so the problem uses a mountain (one crest) and adds Find in Mountain Array's lookup; the editorial covers the general Find Peak Element follow-up. Wrong: `tle-linear-scan`, `rising-slope-only`, `falling-slope-first` (larger index on repeats), `ascending-search-on-fall`.
  - **Chart Grid** (M, LC 74 with many queries, returns `[row, col]` or `[-1,-1]`): one lower-bound search over the virtual row-major array. Wrong: `tle-staircase` (the LC 240 walk, O(m + n) per query, too slow on a `1 x 100000` chart), `divide-by-rows`, `row-by-first-only` (skips each row's last column).
- `content/gyms/catalog.ts` regenerated (`npm run catalog:gen`: 122 problems).
- Verified: `CONTENT_WRITE=1` verification for the four, then a clean re-run (not stale; references match brute forces on 200 random small cases; every wrong solution rejected). An independent Python check re-derives every expected output (its own binary searches plus minimality/maximality checks, a first-index dict, a row-major position map) with 0 mismatches, and asserts the inputs meet the constraints (distinct moorings, valid mountains, strictly increasing charts, `n <= hours`). All statement examples equal the generated basic outputs. Headers the references use (`<functional>` for `greater<int>`, `<algorithm>`, `<numeric>`) are in the browser judge's `stdc++.h` shim. `lint` (0 errors, 23 existing warnings), `typecheck`, `npm test` without content-problems (1093 pass, 78 files), `build` and `build:pages` (exit 0; 379 files precached), full `content:verify` (123 pass). `scripts/smoke-rift.mjs` on the static export under `/algo-clash` at desktop and iPhone 14: all checks ok, no console errors, no horizontal overflow; the Rift screenshot on the phone is readable. No new visuals.
- Known gaps: the new problems are reachable only through the catalogue (Rift frontier/bonus picks) until the Bisect Bay gym and battles exist.
- Next: D7a-3 (Harbour Log, Grid Rank).

## 2026-12-09 (evening run): D7a-3 Bisect Bay problems batch 3
- Start of run: no lock held; no unmerged `claude/*` branches. Lock taken on main. Coverage check: R8 still lacks its design driver and value-search medium, so the region recipe continues in order. The Actions quota note has expired, so CI/deploy confirmation is back on.
- Two full packages under `content/problems/R8/` (reference, brute, wrong solutions, seeded generator, generated tests in four groups, hint ladder, house-style editorial; original wording):
  - **Harbour Log** (M design, LC 981; `record(ship, port, time)` / `lookup(ship, time)` with string keys and values): a hash map of per-ship `(time, port)` vectors kept sorted by increasing record times, and an upper-bound-minus-one search. Wrong: `tle-scan-back` (walk back from the newest entry; O(n) on early-time questions about a long history), `exact-time-only`, `at-or-after` (lower bound, returns the future), `clamps-before-first`. Perf was trimmed to three cases (120k calls max) after the first draft produced a 36 MB `tests.json`; it is now 16 MB, in line with the other design packages.
  - **Grid Rank** (M, LC 378, n up to 1000): binary search on the value with an O(n) staircase count and `long long` bounds. Wrong: `tle-merge-scan` (O(k * n) row merge without a heap), `row-major-pick` (assumes Chart Grid's ordering), `count-strictly-less`, `truncating-mid` (`(lo + hi) / 2` rounds toward zero and stalls on negative ranges; adversarial tests have negative answers).
- `content/gyms/catalog.ts` regenerated (`npm run catalog:gen`: 124 problems).
- Verified: `CONTENT_WRITE=1` verification for both, then a clean re-run. An independent Python check re-derives every expected output (`bisect_right` per ship; full sort of the grid) with 0 mismatches and asserts the constraints (strictly increasing record times, lowercase names of length 1..10, rows and columns non-decreasing, `1 <= k <= n^2`). All statement examples equal the generated basic outputs. The references' headers (`<unordered_map>`, `<map>`, `<vector>`, `<string>`, `<algorithm>`) are in the browser judge's `stdc++.h` shim. `lint` (0 errors, 23 existing warnings), `typecheck`, `npm test` without content-problems (1093 pass), full `content:verify` (125 pass, about 25 min), `build:pages` (exit 0; 381 files precached). Plain `npm run build` is stopped outside CI by Next's agent upgrade nudge (see NEEDS OWNER APPROVAL); `CI=1 npm run build`, which matches the workflow, passes. `scripts/smoke-rift.mjs` on the static export under `/algo-clash` at desktop and iPhone 14: all checks ok, no console errors, no horizontal overflow; the phone Rift screenshot is readable. No new visuals. The smoke script writes its PNGs to the repo root, overwriting tracked files; they were restored with `git checkout`.
- Known gaps: Grid Rank's "O(1) extra memory" rule is stated but not enforced (the judge has no memory limit), so a copy-and-sort solution passes; the editorial says why the value search is the expected answer. The new problems are reachable only through the catalogue until the Bisect Bay gym exists.
- Next: D7b (Twin Tides, Convoy Split, Gap Rank).

## 2026-12-09 (owner request): dependency security update
- Owner approved the Next.js upgrade and asked for every known security issue to be fixed, so the NEEDS OWNER APPROVAL item is resolved and removed. Decision recorded in `docs/adr/0002-dependency-security.md`.
- Web search (December 2026): Next.js advisories fixed in 16.5.x, a further Next.js security release announced for 15 December 2026 (16.5.x only), recent React Server Components CVEs (they affect RSC servers; this static export has none), and reports of an early-December npm compromise wave naming chalk, debug, axios and TanStack. This repo's chalk 4.1.2, debug 3.2.7/4.4.3 and keyv 4.5.4 are long-established versions; no TanStack or axios.
- `next` and `eslint-config-next` 16.4.3 → 16.5.1, then `npm audit fix` (cross-spawn 7.1.2, minimatch 11.0.12, typescript-eslint 8.75.0, brace-expansion 5.1.4 and others). `npm audit`: 0 vulnerabilities (was 9: 1 critical, 8 moderate). Every changed version was checked: none has install scripts; all but cross-spawn, brace-expansion and ignore are published by GitHub Actions with SLSA provenance, and those three come from the same maintainers, with the same dependencies, as their previous versions.
- Hardening: `.npmrc` with `ignore-scripts=true` and `audit-level=moderate`.
- Build memory: 16.5.1's `build:pages` was OOM-killed (over 13.6 GB; 16.4.3 peaks at 6.8 GB, measured in a worktree). Fixed in `next.config.ts` by skipping Next's duplicate type-check (`npm run typecheck` gates CI, and now `pages.yml` too) and, for the static export, using one worker and no Turbopack build cache. Peak now about 11 GB. Plain `npm run build` no longer needs `CI=1`.
- Verified: clean `npm ci` with scripts disabled, `lint` (0 errors, 23 existing warnings), `typecheck`, `npm test` without content-problems (1093 pass), `build`, `build:pages` (357 files precached: Next 16.5 no longer writes per-route `__next._full.txt` files; all 180 chunks are precached). Smoke scripts rift, play, judge (in-browser C++ compile: AC, WA and CE cases), battle, gym-ruins and ruins-world all pass. A new offline check (service worker installed, then offline navigation to five routes at desktop and iPhone 14) passes with no console errors; the offline gym screenshot on the phone renders fully. `content:verify` was not re-run: no compiler, test-runner or content package changed (vitest is unchanged).
- Next: adopt the 15 December 2026 Next.js security release once published and vetted; then D7b.

## 2026-12-10 (morning run): D7b Bisect Bay problems batch 4 (H)
- Start of run: no lock held; no unmerged `claude/*` branches (only `gh-pages`, the deploy branch). Lock taken on main. CI and the Pages deploy for the previous main commit (52c10ae) were green. Coverage check: R8 still lacks its hards, so the region recipe continues in order.
- Three full packages under `content/problems/R8/` (reference, brute, wrong solutions, seeded generator, generated tests in four groups, hint ladder, house-style editorial; original wording):
  - **Twin Tides** (H, LC 4 with many prefix queries; returns `vector<double>`): for each `[i, j]`, binary search the cut in the shorter prefix so the left half holds `(i + j + 1) / 2` values, then read the median from the four values next to the cuts. Queries make the per-query merge the TLE trap (about 10^10 steps), which a single-query version could not test because reading the input is already linear. Readings are bounded by 10^6 so every median (an integer or a half) prints exactly with the harness's `%.10g`. Wrong: `tle-merge-each-query`, `integer-average`, `zero-sentinels` (0 as "no neighbour", fails on negative readings), `lower-middle-only`.
  - **Convoy Split** (H, LC 410 plus the split itself): exactly `k` non-empty groups, minimise the heaviest, and return the group sizes with the earliest groups as long as possible. Binary search on the limit with Ferry Ledger's check, then a greedy rebuild that reserves one wagon per later group. The return-the-split twist keeps it from duplicating Ferry Ledger and is a common interview follow-up. Wrong: `tle-raise-limit`, `fewer-groups` (plain greedy rebuild returns fewer than `k` groups), `int-sums`, `back-heavy-split` (a valid best split, wrong tie-break). The brute force enumerates every cut.
  - **Gap Rank** (H, LC 719 with n up to 10^5, so `k` and the pair count reach about 5 * 10^9 and are `long long`): sort, binary search on the gap, count pairs within `d` with a sliding window. Wrong: `tle-count-every-pair`, `int-pair-count` (perf includes `k` between 2.5 and 4.5 * 10^9 so the wrapped count misleads the search; with `k` at the maximum the wrap happens to give the right answer), `count-strictly-closer`, `unsorted-window`.
- `content/gyms/catalog.ts` regenerated (`npm run catalog:gen`: 127 problems; LF line endings).
- Verified: `CONTENT_WRITE=1` verification per package (references match brute forces on 200 random small cases; every wrong solution rejected). An independent Python check re-derives every expected output with 0 mismatches: Twin Tides by sorting small prefixes and by a value search with `bisect` on large ones; Convoy Split by checking the returned split has `k` non-empty groups, that its cost minus one is infeasible, that no group can be one wagon longer, and by exhaustive enumeration when `n <= 9`; Gap Rank by a `bisect` pair count at the answer and one below. It also asserts the constraints (sorted logs, |reading| <= 10^6, valid prefix queries, `1 <= k <= n`, `1 <= k <= n(n-1)/2`). All statement examples equal the generated basic outputs. Headers used (`<limits>`, `<numeric>`, `<algorithm>`, `<climits>`) are in the browser judge's `stdc++.h` shim. `lint` (0 errors, 23 existing warnings), `typecheck`, `npm test` without content-problems (1093 pass, 78 files), `build`, `build:pages` (exit 0; 360 files precached), full `content:verify` (128 pass, about 23 min). `scripts/smoke-rift.mjs` and `scripts/smoke-judge.mjs` (in-browser clang compile: AC, WA, CE) on the static export under `/algo-clash` at desktop and iPhone 14: all checks ok, no console errors, no horizontal overflow; the phone Rift screenshot is readable. No new visuals.
- Known gaps: the new problems are reachable only through the catalogue (Rift frontier/bonus picks) until the Bisect Bay gym and battles exist. Twin Tides' O(log) per query is enforced by the perf tests; the classic single-query O(log(m + n)) bound cannot be tested through a judge that reads the whole input in linear time.
- Next: D7c (Bisect Sage 96x96 sprite first; split into one sub-box each). Also adopt the 15 December 2026 Next.js security release once published and vetted.

## 2026-12-10 (evening run): D7c-1 Bisect Sage sprite
- Start of run: no lock held; the four remote `claude/*` branches are all already merged into main (no unmerged work). Lock taken on main. The Actions quota note has expired, so CI/deploy confirmation is on. Coverage check: R8 has all 12 problems; the region recipe continues with its art, so D7c was split into D7c-1 (sprite), D7c-2 (tileset) and D7c-3 (backdrop and map).
- `game/sprites/sage.ts`: the **Bisect Sage**, a 96x96 gym boss built in the same procedural style as the Mirror Wraith (sampled parts, dithered 4-shade plumage ramp, part-aware outlines; 15-colour palette). An old grey heron in a gold-trimmed teal stole stands on one leg on a wet stone and holds a sounding line in its beak. The lead weight hangs over a floating 16-cell tide ruler: gold cells are the live window `[lo, hi)`, the white cell is `lo + (hi - lo) / 2`, and the weight always marks it. Idle (4 frames) is a binary search: the window halves 16 → 8 → 4 → 2 while the crest and stole sway. Attack (4): rear back, stab with the beak open, the weight drops and the midpoint cell splits with a red seam, then the window halves. Hurt (2): white flash, recoil with the eyes shut. Faint (5): one cell left, then the window empties (`lo` passes `hi`), the line goes slack and the heron sinks into the shallows and fades.
- `/dev/sprites` shows the four animations (`data-testid="sage-section"`).
- `tests/sage-sprite.test.ts` (6 tests): size and animation set, palette bounds, the idle windows form a real halving search (each is the half of the previous that holds the target), the ruler lights exactly the window and marks the midpoint, the attack split and the empty faint window, faint fades out.
- Verified: `lint` (0 errors, 23 existing warnings), `typecheck`, full `npm test` including content-problems (1227 pass, 80 files; this covers `content:verify`), `build`, `build:pages` (exit 0; 360 files precached). Playwright on the static export under `/algo-clash/dev/sprites/` at 1280x900 and iPhone 14: no console errors, no horizontal overflow. Screenshots looked at: the heron reads clearly (pale breast, darker wing rows, black crest plumes, orange beak and legs), the gold window and white midpoint are legible at 3x on the phone, the hurt frame is a white silhouette, and the faint frame shows the empty ruler with the weight on the water.
- Known gaps: the sprite is only on `/dev/sprites` until the Bisect Bay gym (D7e) uses it; no back sprite (gym bosses are front-only, as for the earlier leaders).
- Next: D7c-2 (Bisect Bay tileset).

## 2026-12-11 (morning run): D7c-2 Bisect Bay tileset
- Start of run: no lock held; no unmerged `claude/*` branches (only `gh-pages`, the deploy branch). Lock taken on main. Coverage check: R8 has all 12 problems and the Sage sprite; the region recipe continues with its tileset. The Next.js security release announced for 15 December 2026 is not out yet.
- `game/sprites/bayTiles.ts`: the **Bisect Bay** tileset, 16 deterministic 16x16 tiles in the house procedural style (29-colour palette, light from the upper left, the Sage's teal and gold): `sand`, `sand2` (shell and dune grass), `boardwalk`, `chart`, `flats` (wet sand with puddles), `cliff` (layered sea bluff with a grassy lip), `deep`, `shallows`, `gauge`, `buoy`, `rocks`, `reeds`, `terrace`, `beacon`, `stairs` and `door` (the Sage's tidehouse gate). Animated (2 frames): both waters, flats glint, reeds sway, buoy bob and lamp, beacon beam, gauge water line and chart. Solid: cliff, both waters, gauge, buoy, rocks, reeds, terrace, beacon.
- Three tiles carry binary search in tested code: the `gauge` tide board's ticks come from `bisectTicks` (recursive halving of `[0, 16)`, so the middle mark is longest and gold, then 4 and 12, then 2, 6, 10, 14, like a ruler); the `terrace` sand bar's four steps are a sorted array (`terraceHeights`); the `chart` plaque shows eight sorted bars where frame 0 lights the whole window and frame 1 the half holding the target, with the midpoint bar white (`chartWindow`).
- `/dev/sprites` shows the tiles and a sample bay scene (`data-testid="bay-tiles-section"`).
- `tests/bay-tiles.test.ts` (5 tests): sizes and palette bounds, animated frames differ, gauge tick level equals 3 minus the trailing zeros of the row and the drawn board matches, terrace heights are non-decreasing with real steps, the chart window halves toward the target, determinism and solids.
- Verified: `lint` (0 errors, 23 existing warnings), `typecheck`, `npm test` without content-problems (1104 pass, 80 files), `content:verify`, `build`, `build:pages`. Playwright on the static export under `/algo-clash/dev/sprites/` at 1280x900 and iPhone 14: no console errors, no horizontal overflow. Screenshots looked at: the tiles read clearly at 4x on the phone (gauge ticks, red buoy, chart bars, teal gate with the gold midpoint notch); the first terrace draft read as a smooth ramp, so it was redrawn as four wide steps with risers, the cliff's black speckle was toned down to strata dashes and fissures, and the flats' puddles were reshaped (they looked like crosses).
- Known gaps: the tiles are only on `/dev/sprites` until D7c-3 builds the bay map and backdrop; repeated sand ripples show a visible 16px period over large open areas, so the map should mix `sand2`, flats and props.
- Next: D7c-3 (Bisect Bay battle/gym backdrop and overworld map).

## 2026-12-11 (evening run): D7c-3 Bisect Bay battle/gym backdrop and overworld map (closes D7c)
- Start of run: no lock held; no unmerged `claude/*` branches (only `gh-pages`, the deploy branch). Lock taken on main. The Actions quota note has expired, so CI/deploy confirmation is on. Coverage check: R8 has all 12 problems, the Sage sprite and the tileset; the region recipe continues with its backdrop and map, then the lessons (D7d).
- `game/battle/backdrop.ts`: `drawBayBackdrop(c, time, gym)`, a bright late-morning tidal bay lit from the upper left: a layered sea cliff with a grassy lip, a headland lighthouse that blinks, drifting clouds, gulls, bobbing buoys, a foam line that creeps in and out over wet sand flats with sky puddles, shells and kelp, and sandbar ledges with a teal ring and a gold midpoint mark. Its centrepiece is a tall tide gauge in the water: its tick marks come from `bisectTicks` (shared with the tileset), and its gold window runs a lower-bound binary search for cell 11 (`bayGaugeWindow`), 16 → 8 → 4 → 2 → 1 cells, with the probed cell framed in white with a red pointer and the Sage's sounding weight beside it, then starts over. The gym variant hangs two of the Sage's teal banners (a gold bar cut in half) on driftwood poles, left of the gauge so the 96px boss stays clear. `GymScene` accepts `region="bisect-bay"`.
- `lib/overworld/bay.ts`: `BISECT_BAY` (24x14). A boardwalk leaves the beach and runs north over the water as a bisection (`BAY_PIER`, `pierWindows`): walkways span the post windows [0,16], [8,16], [8,12], [10,12], [11,12] for a tide line at 11.4, each walkway's midpoint is a chart plaque (the probe) and the only connector up, and the halves not taken are dead-end piers. The Sage's tidehouse gate (`/gym/bay/`) is in the cliff above the last window. The tide gauge stands at the west end of the first walkway, a sorted sand terrace on the beach; stairs in the south cliff go back to the ruins and the beach runs off the east edge toward the Sorting Steppes. Not registered in `WorldCanvas` yet (D7e).
- `/dev/sprites`: the map and two gym scenes with the Bisect Sage (idle and attack).
- `tests/bay-map.test.ts` (9 tests): only bay tiles, solid list in sync; the gate, the stairs and the east beach are reachable; each walkway is exactly its post window with water at both ends, halves toward the target, has its probe as a chart plaque with the only connector up; blocking any one of the four probes makes the gate unreachable; the backdrop is non-trivial, keeps platforms on screen, animates; `bayGaugeWindow` halves and keeps the target, and the probed cell is drawn white.
- Verified: `lint` (0 errors, 23 existing warnings), `typecheck`, `npm test` without content-problems (1113 pass, 81 files), `content:verify`, `build` (exit 0), `build:pages` (exit 0, 360 files precached). Playwright on the static export at `/algo-clash/dev/sprites/` at 1280x900 and iPhone 14: no console errors, no horizontal overflow. I also rendered the battle and gym variants standalone at 4x. Screenshots looked at: the first gym draft hung the right banner behind the Sage, so both banners moved left of the gauge; the probed gauge cell was white on the white board and vanished, so it is now framed in black with a red pointer; the foreground got shells and kelp. After that the pier's halving walkways and chart probes read clearly on the phone, and the Sage stands on the sandbar with its own ruler echoing the gauge.
- Known gaps: the map is not reachable yet (warp from the ruins stairs, encounters, NPCs and music land in D7e; no bay tile is in `ENCOUNTER_TILES` yet, `flats` is the candidate). `BattleStage` has no `bay-gym` scene yet (wired with the gym in D7e).
- Next: D7d (Bisect Bay lessons; split into one sub-box per lesson first).

## 2026-12-12 (morning run): D7d-1 Binary-search invariant lesson and 12 cards
- Start of run: no lock held; no unmerged `claude/*` branches (only `gh-pages`). Lock taken on main. D7d split into three lesson sub-boxes (D7d-1 invariant search, D7d-2 search on the answer, D7d-3 rotated/peak/2D/two-array/real-valued search). Coverage check: R8 has all 12 problems and its art but no lessons, so the region recipe continues in order.
- `content/lessons/R8/bay.ts`: lesson `r8-invariant-search`, "Binary search: guard the invariant", 3 pages. (1) Search for a boundary: monotone yes/no questions, the sentinel template (`lo = -1` always a no, `hi = n` always a yes, loop while `hi - lo > 1`), the correctness argument from the invariant, the probe count, overflow-safe mid and `std::midpoint`. (2) The half-open template: lower and upper bound by hand, checked against `std::lower_bound`/`upper_bound` inside the listing, count = upper - lower, first/last copy (Tide Span); idiom on `equal_range`, `partition_point` and member `set::lower_bound`; pitfall on mixing templates (stuck loops). (3) Searching to the left: last entry at or before t as upper bound minus one (Harbour Log), comparator argument order for `upper_bound` vs `lower_bound`, five inputs that break binary searches, and the expand-from-a-hit O(n) trap. All 3 listings compiled and run natively (`content/lessons/generated.json`). Links safe-midpoint, shelf-rank, tide-span, harbour-log.
- `content/cards/R8/bay.ts`: 12 cards. MCQ: signal, overflow, stuck closed-range loop, Tide Span complexity. Multi: sentinel invariant facts. Predict: probe sequence, lower/upper bound on duplicates. Trace: probes on a million elements (20), last-at-most via upper bound. Plus a cloze (half-open lower bound, alternatives `!=`, `mid+1` all verified), a parsons (count with two boundary searches) and a compiler-error card (iterator assigned to `int`, real g++ diagnostic). Outputs computed by g++ into `content/cards/generated.json`.
- `tests/lessons.test.ts`: new test pinning the R8 listing outputs and checking every `r8-` card belongs to an R8 lesson.
- Verified: `lint` (0 errors, 23 existing warnings), `typecheck`, `npm test` without content-problems (1126 pass, 81 files), `content:verify`, `build` (exit 0), `build:pages` (exit 0, 360 files precached). Playwright on the static export `/algo-clash/learn/` at 1280x900 and iPhone 14, all 3 pages plus the practice deck: no console errors, no horizontal overflow. Screenshots looked at: text, inline code, the compiled OUTPUT boxes and the pitfall/idiom/interview callouts are readable on the phone; long listing lines scroll inside their code box; the practice deck opens on the cloze card with tappable blanks and the four linked exercises.
- Known gaps: card prompts with backticks render the backticks literally in the pixel-font heading (pre-existing across regions).
- Next: D7d-2 (binary search on the answer lesson and 12 cards).

## 2026-12-12 (evening run): D7d-2 Binary search on the answer lesson and 12 cards
- Start of run: no lock held; no unmerged `claude/*` branches. Lock taken on main. Coverage check: R8 has all 12 problems, its art and the invariant lesson; the answer-search lesson is next in the region recipe, so no gap box was inserted.
- `content/lessons/R8/bay.ts`: lesson `r8-answer-search`, "Binary search on the answer", 3 pages. (1) Search the answer, not the array: the four parts (check, monotonicity proof, a range that holds the answer, the boundary search), Ferry Ledger in full with a printed yes/no table showing the check flip once, O(n log S) vs the linear-scan trap; pitfall on `long long` totals (Ferry Ledger sums, Lantern Oil hours); idiom on integer ceiling division. (2) Minimise the maximum vs maximise the minimum: first yes vs last yes, the flipped sentinel invariant, Buoy Spacing in full with its yes/no table, why the greedy checks are correct, Convoy Split as min-max with exactly k groups; pitfall on searching the wrong end; interview callout stating the four parts aloud. (3) Counting below a value: the k-th smallest as the smallest v with count(v) >= k, why it is always a real item, Gap Rank in miniature (sliding-window count plus value search) checked against sorting every pair inside the listing, the Grid Rank staircase count; pitfall on value ranges crossing zero (`hi - lo` over INT_MAX, rounding with negatives). All 3 listings compiled and run natively (`content/lessons/generated.json`); their outputs match the Ferry Ledger and Buoy Spacing statement examples.
- `content/cards/R8/bay.ts`: 12 `r8-ans-*` cards. MCQ: signal, lo/hi for Lantern Oil (with why the hours are not an upper bound), int hours overflow, why the value search returns a grid level, Gap Rank cost. Multi: which checks are monotone. Predict: Ferry Ledger check table. Trace: ceiling-division hours, staircase counts plus the k-th search. Cloze: Buoy Spacing last-yes loop (alternatives verified). Parsons: Lantern Oil search. Compiler error: `std::max(int, long long)` (real g++ diagnostic). Outputs computed by g++ into `content/cards/generated.json`.
- `tests/lessons.test.ts`: pins the three R8 answer-search listing outputs (the existing test already checks every `r8-` card belongs to an R8 lesson).
- Verified: `lint` (0 errors, 23 existing warnings), `typecheck`, `npm test` without content-problems (1138 pass, 81 files), `content:verify` (128 pass), `build` (exit 0), `build:pages` (exit 0, 360 files precached). Playwright on the static export `/algo-clash/learn/` at 1280x900 and iPhone 14, all 3 pages plus the practice deck: no console errors, no horizontal overflow, the three OUTPUT boxes show the computed outputs. Screenshots looked at: prose, callouts and OUTPUT boxes are readable on the phone; long listing lines scroll inside their code box; the practice deck opens on the parsons card with full-width tappable lines and the six linked exercises.
- Known gaps: card prompts with backticks still render them literally in the pixel-font heading (pre-existing).
- Next: D7d-3 (rotated/peak/2D/two-array/real-valued search lesson and 12 cards).

## 2026-12-13 (morning run): D7d-3 Shaped search lesson and 12 cards
- Start of run: no lock held; no unmerged `claude/*` branches. Lock taken on main. Coverage check: R8 has all 12 problems, its art and two of three lessons; the shaped-search lesson closes the region's lesson set, so no gap box was inserted.
- `content/lessons/R8/bay.ts`: lesson `r8-shaped-search`, "Binary search on shaped data", 3 pages. (1) Rotated arrays: the rotation point as the first yes of `a[i] <= a[n - 1]`, compared against `a[hi]`, then one lower bound in the right run (Turned Charts), checked against a linear scan; pitfall on duplicates forcing `--hi` and O(n); interview callout on why `a[hi]` and not `a[lo]`. (2) Peaks and grids: the slope test for a crest and for any local peak (and why it is not the global maximum), the two-slope lookup with `std::greater<int>()` (Crest Finder), Chart Grid's row-major flattening vs a row-and-column-sorted grid (staircase or per-row search); pitfall on flat-index arithmetic. (3) The Twin Tides cut (two checks, monotone bad cuts, search the shorter list, sentinels) checked against merging, and a real-valued square root with 100 fixed halvings; pitfall on epsilon loops that never end (doubles near 10^9 are 2^-23 apart, confirmed natively: the epsilon loop was still running after 100000 steps with a gap of 1.19e-7). All 4 listings compiled and run natively; outputs match the Turned Charts, Crest Finder and Chart Grid statement examples.
- `content/cards/R8/bay.ts`: 12 `r8-shp-*` cards. MCQ: signal, compare with a[hi] vs a[lo], duplicates, row-and-column-sorted grids, the epsilon loop. Multi: slope-test facts. Predict: rotation points. Trace: crest probes, flattened-grid probes. Cloze: the Twin Tides cut (alternatives verified). Parsons: square root by halvings. Compiler error: `std::greater<int>` passed as a type (real g++ diagnostic). Distractor claims (the a[lo] variant on `[4,5,1,2,3]` and `[2,1]`, the unchanged loop on `[1,1,1,0,1]`, the slope test on `[1,9,2,3,4,5,0]`) were checked with g++.
- `tests/lessons.test.ts`: pins the four shaped-search listing outputs.
- Verified: `lint` (0 errors, 23 existing warnings), `typecheck`, `npm test` without content-problems (1150 pass, 81 files), `content:verify` (128 pass), `build` (exit 0), `build:pages` (exit 0, 360 files precached). Playwright on the static export `/algo-clash/learn/` at 1280x900 and iPhone 14, all 3 pages plus the practice deck: no console errors, no horizontal overflow (0 px on every page). Screenshots looked at: prose, callouts and the four OUTPUT boxes are readable on the phone; long listing lines scroll inside their code box; the practice deck opens on the staircase MCQ with full-width choices and the four linked exercises.
- Known gaps: backticks in card prompts and choices still render literally (pre-existing). CI and the Pages deploy for the merge (67f7b26) both passed.
- Next: D7e (forge scrolls, binary-search visualiser, interactive-judge harness, Bisect Sage gym, map registration), split into sub-boxes when started.

## 2026-12-15 (morning run): D7e-1 Bisect Bay forge scrolls and 10 trace cards
- Start of run: no lock held; no unmerged `claude/*` branches. Lock taken on main. D7e was split into five run-sized sub-boxes (scrolls, visualiser, interactive-judge harness plus the Sage's interactive problem, gym, map registration). Coverage check: CUR §4 scrolls #1 (half-open lower bound) and #2 (binary search on the answer) were the two Core templates still missing, and both are the region's own patterns, so no gap box was inserted.
- `content/scrolls/bay.ts`: `lower-bound` "Scroll of the Half-Open Bound" (CUR §4 #1, template = Tide Span's `solution.cpp`, 12 annotations on the sentinel hi, `lo < hi`, overflow-safe mid, `hi = mid` vs `lo = mid + 1`, the found-check and the `<=` upper-bound twin; 6 common bugs) and `answer-search` "Scroll of the Answer Probe" (CUR §4 #2, template = Ferry Ledger's `solution.cpp`, 12 annotations on choosing lo/hi, `0LL`, monotonicity, the greedy check and why it needs capacity >= max; 6 common bugs). Both registered in `content/scrolls/index.ts`; Forge kits (statement, starter, spec, par, hidden tests) added in `content/scrolls/kits.ts`.
- `content/cards/R8/forge.ts`: 10 trace cards, each embedding the exact template. Half-Open Bound: basic spans, edges (both ends and an empty log), counting a 5000-long run, a printed [lo, hi) window trace, constraint extremes. Answer Probe: 1/2/5 days, every day count (monotone answers), 3 x 10^9 overflow, the check's capacity:crossings table, a printed probe/verdict trace. Outputs computed by g++ into `content/cards/generated.json`; every explanation was checked against them.
- Verified: `lint` (0 errors, 23 existing warnings), `typecheck`, `npm test` without content-problems (1170 pass), `content:verify` (128 pass), `build` (exit 0), `build:pages` (exit 0, 360 files precached). Playwright on the static export `/algo-clash/forge/` at 1280x900 and iPhone 14, both new scrolls opened: no console errors, 0 px horizontal overflow. Screenshots looked at: the annotated template, line markers and notes are readable on both; the iPhone trace card shows the pixel-font prompt and the scrollable code box.
- Known gaps: the fixed audio button overlaps the top-right of long note boxes on the phone (pre-existing, cosmetic).
- Next: D7e-2 (binary-search stepper visualiser).

## 2026-12-15 (afternoon run): D7e-2 Binary-search invariant visualiser
- Start of run: no lock held; no unmerged `claude/*` branches. Lock taken on main. Coverage check: CUR §6 #6 (binary search invariant view) was the only Library visualiser missing for the regions built so far, and it is this box, so no gap box was inserted.
- `lib/visualiser/bisect.ts`: `traceBound("lower" | "upper", values, target)` mirrors Tide Span's `firstAtLeast` / `firstGreater` (half-open [lo, hi), overflow-safe mid, `hi = mid` vs `lo = mid + 1`); every frame shades indices left of lo as proved "no" and from hi on as proved "yes", with the probe in amber and a found mark on the first copy of a present target. `traceAnswerSearch(crates, days)` mirrors Ferry Ledger: lo = heaviest crate, hi = total, each probe runs the greedy fill, shows the crossings (crates coloured by crossing, late crossings in red) and a capacity:crossings probe log. New `MarkKind`s `no`/`yes` and an optional `Frame.range` (number line of the searched answers).
- `components/VisualiserPlayer.tsx`: `RangeBar` SVG (red = known to fail, grey = unknown, cyan = known to work, mid tick coloured by verdict) and an invariant legend for no/yes cells. `components/LibraryScreen.tsx`: a "Bisect Bay" group with three visualisers (first >= target, first > target, ship within D days) and a clamp notice for days outside 1..16.
- `tests/visualiser.test.ts`: 500 random arrays x both bounds vs a linear count, shading truth in every frame, probes <= ceil(log2(n + 1)), the unknown part shrinking every probe; 300 random answer searches vs an independent cut-every-way DP brute force, with the fail/work zones checked against the greedy in every frame; input rejection and clamping.
- `docs/CURRICULUM.md` §6 #6 describes the shipped view.
- Verified: `lint` (0 errors, 23 existing warnings), `typecheck`, `npm test` without content-problems (1175 pass, 81 files), `content:verify` (128 pass), `build` (exit 0), `build:pages` (exit 0, 360 files precached). Playwright on the static export `/algo-clash/library/` at 1280x900 and iPhone 14, all three new visualisers stepped mid-run and to the end, plus days = 40: no console errors, 0 px horizontal overflow, clamp notice shown. Screenshots looked at: red/cyan/amber cells and `lo`/`mid·hi`/`lo=hi` labels are readable on both; the capacity number line, crossing table and probe log read cleanly on the phone; the final frame shows lo=hi 11 for the sample.
- Known gaps: the fixed audio button can cover the right end of the capacity bar on the phone while scrolled (pre-existing button overlap, cosmetic). The answer search caps weights at 99 to keep the number line readable.
- Next: D7e-3 (interactive-judge harness with a probe budget, then the Sage's interactive problem package).

## 2026-12-16 (morning run): D7e-3 Interactive-judge harness and First Flood
- Start of run: no lock held; no unmerged `claude/*` branches (only `gh-pages`). Lock taken on main. Coverage check: the interactive round is the Bisect Sage's GDD §5.5 mechanic and the only missing piece of CUR R8, so no gap box was inserted.
- `lib/judge/harness/driver.ts`: new `kind: "interactive"` spec. The solution calls a judge-provided probe (signature, reply, legality and budget come from `meta.spec` as C++ expressions); hidden per-test values are read after the method params and only the probe sees them. One call over the budget, or an illegal argument, prints `judge: ...` and ends the run, so the verdict is WA with the judge's reason (not a TLE). Per test the driver writes `lch-probes used budget` to stderr; `judgeProblem` returns the tightest test as `JudgeResult.probes` and the AC verdict detail shows "Probes: X of Y on test k". `unlimitedProbes` lifts the budget for the brute force in native stress only. Starter code names the probe and budget.
- `content/problems/R8/first-flood` (E, the Sage's interactive round, similar LC 278/374): find the first flooded chart with at most `ceil(log2 n)` probes, n up to 2^31 - 1. Reference (half-open, never probes the known-flooded `hi`), linear brute, four wrong solutions: the closed-range template (one probe too many on powers of two and n = 1), overflowing `(lo + hi) / 2`, a linear walk, and a rounded-up mid that never shrinks. Seeded generator, 4 groups, hint ladder, house-style editorial. Catalog regenerated.
- Found and fixed a judge discrepancy: the browser's clang -O2 exploited signed-overflow UB and turned the overflowing midpoint into a correct unsigned one, accepting code g++ rejects. The browser judge now compiles with `-O2 -fwrapv` (`JUDGE_FLAGS`, also under the -Werror gym signature flags). ARCH §2.2/§2.3 and CUR R8 updated. `/dev/judge` gained a "Judge First Flood (interactive)" button; `scripts/smoke-interactive.mjs` drives it.
- Tests: `tests/judge-judge.test.ts` judges the reference (AC, 31/31 probes), the closed-range, overflow, linear and rounded-up solutions (each rejected with the judge's own message) and the unlimited option; `parseProbeUsage`; verdict view probe detail; catalog starter check for interactive specs.
- Verified: `lint` (0 errors, 23 existing warnings), `typecheck`, `npm test` without content-problems (1181 pass, 81 files), `content:verify` (129 pass; fresh native cache, about 35 min), `build` (exit 0), `build:pages` (exit 0, 361 files precached). Playwright on the static export `/algo-clash/dev/judge/` at 1280x900 and iPhone 14 with the real WASM toolchain: reference AC with "probes 31/31", closed-range WA at test 2 with the budget message, overflow WA at test 4 (after `-fwrapv`; before it, AC); the two-sum smoke still passes. No console errors, no horizontal overflow. Screenshots looked at: verdict log and the wrapped judge message are readable on the phone.
- Known gaps: native g++ verification does not use `-fwrapv` (it already rejects the overflow solution); switching it would rebuild the whole native cache. The probe report is shown in the AC detail only; the gym's signature round can surface it more prominently in D7e-4. CI and deploy confirmation skipped (GitHub Actions quota).
- Next: D7e-4 (Bisect Sage gym wired to the bay gate door, using First Flood as the interactive round).
