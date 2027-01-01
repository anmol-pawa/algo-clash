# Algo Clash roadmap

The hourly routine works top to bottom: take the **first unchecked box**. When you start a big item, split it into sub-boxes (a1, a2…) sized for one run each. Design references: `docs/GAME_DESIGN.md` (GDD §), `docs/CURRICULUM.md` (CUR §), `docs/ARCHITECTURE.md` (ARCH §).

**Definition of done for every box:** it works in the deployed build, it's covered by tests, it's verified by screenshots when visual, and it's noted in PROGRESS.md. A content box is done only when `npm run content:verify` passes for it.

---

## Phase A: Foundation

- [x] A1. **Scaffold from Query Clash** (reference clone at `/home/user/query-clash`):
  - Next.js 16 + React 19 + Pixi 8 + Tailwind 4, the PWA/service worker (keep the worker-fragment fix), the `ci.yml` + `pages.yml` workflows (basePath `/algo-clash`), and lint/typecheck/test/build/build:pages scripts.
  - Remove every Query/SQL/PGlite reference. Add `.gitignore`, the `.routine/` lock convention and a README.
  - The title screen and an empty `/play` render.
- [x] A2. **C++ toolchain spike** (ARCH §2.1): a `/dev/judge` page compiles and runs a STL-heavy LeetCode-style program in a worker using `@yowasp/clang`.
  - Measure download size, cold/warm compile time, memory, exceptions and stack size on desktop Chromium and Playwright iPhone 14 emulation.
  - Write `docs/adr/0001-cpp-runtime.md` with the numbers and the decision (including the mobile policy).
  - If it fails, try the fallbacks listed in ARCH §2.1 before deciding.
- [x] A3. **Judge core** (ARCH §2.2–2.3), split into sub-boxes:
  - [x] A3a. Pure TS: LC literal parser/printer (`lib/judge/lc.ts`) and verdict mapping (`lib/judge/verdict.ts`), unit-tested.
  - [x] A3b. C++ harness header (`ListNode`, `TreeNode`, graph `Node`, LC literal parsers/printers) and a generated `main` per problem, including the design-problem ops format; tested natively with g++ and clang++.
  - [x] A3c. Friendly clang-error table (first 40 errors, generated natively in tests) in `lib/judge/clangErrors.ts`.
  - [x] A3d. `judgeProblem()` wiring compile worker + run worker + verdicts, and a Playwright smoke test that compiles and judges one problem in Chromium.
- [x] A4. **Content pipeline** (GDD §8, ARCH §2.4), split into sub-boxes:
  - [x] A4a. Pattern taxonomy (`content/patterns.ts`), package types (`lib/content/types.ts`) and pure validators for meta, editorial, hints, statement and tests (`lib/content/validate.ts`), unit-tested.
  - [x] A4b. Package loader plus native runner (`lib/content/native.ts`): compile solution/brute/wrong with g++ via the harness, run tests, hash-cached in `.cache/`; seeded RNG for `gen.ts`.
  - [x] A4c. `npm run content:verify` (regenerate `tests.json`, stale check, 200-case stress vs brute, wrong solutions rejected) wired into Vitest.
  - [x] A4d. Three sample problems (E/M/H) that pass the pipeline, full packages.
  - the problem package format
  - `npm run content:verify` (native g++ compile, test generation, stress test reference vs brute, wrong solutions must fail, metadata and editorial validation) wired into Vitest
  - the pattern taxonomy (`content/patterns.ts`, matching CUR §3–5)
  - three sample problems that pass the pipeline
- [x] A5. **Editor and battle-code UI:**
  - [x] A5a. CodeMirror 6 C++ editor component (themes, font size, autocomplete toggle, mobile symbol toolbar) with pure settings/insert helpers in `lib/editor/`, unit-tested, shown on `/dev/editor`. (Vim option deferred to a later box.)
  - [x] A5b. Statement panel (markdown, examples, constraints-as-stats) and Run/Submit verdict panels with diffs wired to `judgeProblem`.
  - [x] A5c. Drafts autosave (throttled 5 s, flush on tab hide/unmount, restore on load).
  - CodeMirror 6 C++ editor (themes, font size, vim option, autocomplete toggle per mode, a mobile symbol toolbar)
  - statement panel (markdown, examples, constraints-as-stats)
  - Run (visible + custom tests) and Submit (hidden groups) with verdict panels and diffs
  - drafts autosave to IndexedDB
- [x] A6. **Save system:** IndexedDB schema v1 (profile, party, mastery, attempts, drafts, settings, flags), migrations, JSON export/import, and tests.

## Phase B: Vertical slice (first playable, about 30 minutes of play)

Goal: a new player can start a game, walk Mainville, get the starter, take the first lesson, win concept and coding battles, inscribe a scroll and beat the first gym, on desktop and iPhone.

- [x] B1. **Art: starter and town.** (B1a, B1b, B1c done)
  - [x] B1a. ARRAYLING front/back sprites with idle/attack/hurt/faint/evolve (64×64, shaded, 3–4 ramps), grid toolkit `game/sprites/grid.ts`, `/dev/sprites`
  - [x] B1b. Trainer overworld sprite (4-direction walk cycle) and Professor Iota's overworld sprite and portrait (`game/sprites/character.ts`)
  - [x] B1c. Mainville tileset: grass, paths, houses, lab, water, trees on `/dev/sprites`
- [x] B2. **Overworld engine** (B2a, B2b, B2c done):
  - [x] B2a. Pure logic: map format and validation, grid movement with turn/bump/warp/encounter events, interaction, tap-to-move BFS (`lib/overworld/`), dialogue scripts and runner with typewriter (`lib/dialogue/`), sample Mainville map and dialogue, 22 tests
  - [x] B2b. Rendering: `/play` canvas scene (camera follows player, smooth tile-to-tile walk with the B1b walk cycles, NPC sprites, animated water/tall grass), keyboard + on-screen d-pad + tap-to-move, warps between maps, encounter hook
  - [x] B2c. Pixel dialogue box with portraits (typewriter, tap to advance, choices), flags saved via `SaveService`, `faceBack` NPC turning
- [x] B3. **Battle stage** (ported from Query Clash and restyled):
  - [x] B3a. Stage canvas: meadow backdrop, platforms, slide-ins, HP boxes, hit-stop, shake, damage numbers and verdict stingers (`lib/battle/stagefx.ts`, `components/BattleStage.tsx`, `/dev/battle`)
  - [x] B3b. The typing text box, sprite-based move effects (not only lunges), faint/evolve plays, a battle wipe intro
  - [x] B3c. The desktop layout (stage on top, statement + editor below) and the mobile tab layout
- [x] B4. **Battle logic** (`lib/battle/`, GDD §5.3):
  - the Scout → Strategise → Code → Judge → Debrief state machine
  - the type multiplier from patterns, hearts, damage formula, faint/retreat, rematch list
  - unit tests for every transition
- [x] B5. **Concept-card battles:** MCQ, trace, predict-output, compiler-error, Parsons and cloze card UIs. Cards are graded by tests, and predict-output and compiler-error cards are generated natively.
  - [x] B5a. Card model, grading, deck/XP logic (`lib/cards/`), native g++ generation + verification of predict/trace/compiler-error/Parsons/cloze cards, seed cards in `content/cards/R0/`
  - [x] B5b. Card UIs (`components/CardBattle.tsx`, `/dev/cards`), keyboard and touch, Playwright smoke
- [x] B6. **Syntax Shores content, part 1** (CUR §2 S1–S2): the lesson screens, 30 cards and 10 judged exercises. Split:
  - [x] B6a. Five S1 judged exercises under `content/problems/R0/` (ledger-digits, wrap-dial, cargo-total, vowel-census, safe-midpoint), full packages.
  - [x] B6b. Five S2 judged exercises (toll-booth, charge-meter, shelf-rank, echo-chamber, pocket-calendar: control flow, break/continue, pass by const reference, recursion basics, `static`), full packages.
  - [x] B6c. S1 lesson screens (model + UI) and 15 S1 cards (generated natively).
  - [x] B6d. S2 lesson screens and 15 S2 cards.
- [x] B7. **Syntax Shores content, part 2** (CUR §2 S3–S4): the lesson screens, 30 cards and 12 judged exercises. Split:
  - [x] B7a. Five S3 judged exercises (grid-turn, run-squash, field-split, letter-tally, overlap-count: 2D vector shape, erase cost, split/substr, `c - 'a'` counting, `find` with a start position), full packages.
  - [x] B7b. Seven S4 judged exercises (struct with constructor and `operator<`, `ListNode`, `TreeNode`, `nullptr`, `class Solution`), full packages.
  - [x] B7c. S3 lesson screens and 15 S3 cards.
  - [x] B7d. S4 lesson screens and 15 S4 cards.
- [x] B8. **The Forge, v1** (GDD §6.4): the four tiers and the first scroll ("loop over a vector and accumulate with `long long`"), plus the Scroll UI. Split:
  - [x] B8a. Pure logic `lib/forge/` (scroll type, seeded cloze masks at 30 %/70 %, tier unlocking, trace pass rule, Ingrained rule), the first scroll (`content/scrolls/accumulate.ts`, judged by the `pouch-sum` package) with 5 natively computed trace cards, tests.
  - [x] B8b. `/forge` UI: scroll list with status, annotated Trace tier + 5 trace cards, Cloze 30/70 editors and the timed Blank tier judged by `judgeProblem`, progress saved via `SaveService`, smoke test at desktop and iPhone 14.
- [x] B9. **Mainville Gym:** a gym leader sprite (96×96, idle/attack/hurt/faint), the three-phase gym flow (GDD §5.5) with Syntax Shores content, a badge, and the victory and evolution scenes. Split:
  - [x] B9a. Pure logic `lib/gym/` (blitz, shield, head start, phase flow, retry/abandon) and the Syntax Shores gym content `content/gyms/r0.ts`, with tests.
  - [x] B9b. Warden Brace leader sprite (96×96, idle/attack/hurt/faint) on `/dev/sprites`, plus the gym backdrop.
  - [x] B9c. Gym UI (`/gym`): intro, blitz screen with 20 s timer and shield, phases 2 and 3 via the coding battle (twist: -Werror), retry/retreat, badge persisted in the save, smoke test.
  - [x] B9d1. Warden Brace and the lighthouse backdrop on the battle stage itself (`BattleStage scene="gym"`), and links to `/gym` and `/forge` from the title.
  - [x] B9d2. The victory scene and the Arrayling evolution animation (white-silhouette morph) after the badge.
  - (original B9d text) Gym polish: Warden Brace and the lighthouse backdrop on the battle stage itself (replace the recoloured Arrayling foe), the victory scene and the Arrayling evolution animation, a link to `/gym` from the title/overworld.
- [x] B10. **Audio v1:** the WebAudio synth, a Mainville theme, a battle theme and SFX (menu, hit, AC, WA, TLE, CE, level-up), with volume settings.
- [x] B11. **Vertical-slice polish pass:**
  - [x] B11a. Screenshot tour of every player-facing screen (`scripts/tour.mjs`, desktop + iPhone 14), fix overlap of the sound button with page headers, save reference shots in `docs/slice/`.
  - [x] B11b1. Mainville doors lead to the Forge and the Gym (`doors` in map defs, FORGE/GYM tags, `scripts/smoke-doors.mjs`).
  - [x] B11b2. Academy (`/learn`) with a Mainville LEARN door, lesson progress saved in flags. (rest of B11b: lesson door/NPC and wiring lessons and cards into progression.) Original: play the slice end to end from a fresh save (title → Mainville → lesson → forge → gym → evolution) and fix flow gaps: link the overworld to the lesson, forge and gym; wire lessons and cards into progression.
  - [x] B11c. Slice review entry in PROGRESS.md after B11b.
  - play the whole slice from a fresh save via Playwright on desktop and iPhone 14, screenshot every screen, fix rough edges
  - record a playthrough GIF or screenshots in `docs/`
  - write a short "slice review" entry in PROGRESS.md (what feels good, what doesn't)

## Phase C: Core systems

- [x] C1. **SRS and mastery** (`lib/srs/`, GDD §6.2): states, intervals, assisted handling and rust (sprite rust overlay + multiplier cap). Property tests.
- [x] C2a. **Daily Rift planner** (GDD §6.3): pure `lib/rift/` seeded five-room plan, streak and rewards, with tests.
- [x] C2b. **Daily Rift screen:** `/rift` page (room list, play each item via the existing battle/card screens, streak counter, rewards written to the save), a door or title button, and applying `applyAttempt` to the SRS state.
- [x] C2c. **Rift problem catalog:** a bundled catalog of every R0/R3/R6 problem (statement, starter, spec, lazy tests) so Rift rooms 1, 3 and 5 can serve more than the two gym kits; Interview-style timing passed to `applyRiftProblem`.
- [x] C3. **Party and moves:** `/party` screen with a 4-slot move loadout per Structling, moves learned by inscribing Forge scrolls, and the Structdex. (Lesson-gated moves and multi-Structling parties land when more species and scrolls exist.)
- [x] C4. **Debrief and Solution Journal:** the editorial renderer (GDD §8.3), elaborative prompt, journal with diffs (yours vs past, yours vs reference).
  - [x] C4a. Pure `lib/journal/` (editorial parser, line diff, journal entry sanitiser), a `journal` store in the save backend (IndexedDB v2, export/import), with tests.
  - [x] C4b. Catalog embeds editorial + reference solution; Debrief screen after a win (editorial, elaborative prompt, journal save) in `BattleArena`.
  - [x] C4c. `/journal` screen: search by pattern, diff yours vs past attempt and vs reference.
- [x] C5. **Hints and items:** the 3-rung hint ladder, the Mart, Bits economy, Debug Lens, Complexity Compass and Rematch Ticket, all with the mastery rules from GDD §6.6.
  - [x] C5a. Pure `lib/items/` (hint parser, item catalog, buy/consume, starter kit, assisted rule, Compass penalty, Rematch), save `inventory`, tests.
  - [x] C5b. Hint ladder in the battle (Hint Tokens spent from the save, assisted wiring to the Rift SRS and the journal), `HintPanel`, `smoke-hints.mjs`.
  - [x] C5c. `/mart` screen (buy items with Bits, inventory) and a title button.
  - [x] C5d. Per-problem `complexity` in `meta.ts` (validated against the editorial's Optimal section) and the Complexity Compass in the battle (cuts the tier gained by one in the Rift's SRS write). The Gym has no mastery write yet, so nothing to wire there.
  - [x] C5e. Debug Lens: reveal one failing input (from the last failed test), marks the win assisted; Rematch Ticket use on the Rift screen.
- [x] C6. **Scaffolding modes** (GDD §6.5): Guided, Standard, Interview and Contest, including "write your own tests before submitting" in Interview mode and the edge-case-class coverage scoring.
  - [x] C6a. Pure `lib/modes/` (mode table, run limit, Contest timer, speed credit, Guided assists) with tests.
  - [x] C6b. Mode picker in the battle (autocomplete off, hints/items gated, Run limit, Contest clock, Guided free hints + approach card), Rift speed credit.
  - [x] C6c. Interview/Contest "write your own tests" gate before Submit, edge-case-class coverage scoring (per-problem `edgeClasses`), and hiding the WA diff in Interview.
- [x] C7. **Scout School** (CUR R1 + §5): lessons, the constraint table, recognition blitz cards (first 60 statements), and the complexity/recurrence solver with tests.
  - [x] C7a. Pure `lib/complexity/` (constraint table, op counts, master-theorem recurrence solver with numeric check), two R1 lessons and 21 R1 cards (loop counting predicts via g++; budget and recurrence cards generated from the solvers), with tests.
  - [x] C7b. Recognition blitz card format (statement + constraints, pick pattern(s) in 20 s) and the first 60 original statements with signal highlights; `lib/recognition/` pure grading with tests. (78 statements shipped.)
  - [x] C7c. Scout School screen (`/scout`, title button, Academy link): blitz rounds, latest outcomes saved, mastery (>= 50 seen, >= 90 % in time) gives the free Compass reading in battle. (A map-world door is left to the overworld work in D1.)
- [x] C8. **Trainer Card / Readiness Report** (GDD §9): gates, radar, WA-cause histogram and "next best action" (`/card`). Confidence calibration and debrief cause tags are left for later (needs a confidence prompt and a cause picker).
- [x] C9. **Visualiser framework** (CUR §6), plus the first two: the array/sort stepper and the two-pointer/window animator. (`/library`; trace-based `lib/visualiser/`; remaining CUR §6 visualisers land with their regions.)

## Phase D: Regions (repeat the region recipe for each)

**Region recipe.** Split each region into these boxes as you reach it:
1. Art: the region's Structling/evolution, 2 trainer sprites, the gym leader (96×96), tileset, battle backdrop, overworld map.
2. Lesson screens + C++ Corner.
3. Cards: about 40, including a recognition blitz set.
4. Problems, in batches of 4–6 (E → M → H ladder from CUR §3), each passing `content:verify`.
5. Forge scrolls for the region (CUR §4).
6. Visualiser(s).
7. Gym with its signature mechanic (GDD §5.5).
8. Dialogue, story beat and region music.

- [x] D1. Array Atoll (CUR R2), split by the region recipe:
  - [x] D1a. Problems batch 1: hashing basics (Matching Pairs, Echo Gate, Scramble Check, Badge Chain, Scramble Clans).
  - [x] D1b. Problems batch 2: two pointers (Mirror Check, Triple Tally, Widest Basin, Ferry Pairs, Tide Pools). Dutch flag is in-place only, so it goes to a Forge scroll/card in D1e/D1f.
  - [x] D1c. Problems batch 3: prefix sums and difference arrays, Kadane (Range Ledger, Hot Streak, Exact Stretches, Sprinkler Lanes, Ring Gain).
  - [x] D1d. Art, split:
    - [x] D1d-1. Tidecaller Mira 96x96 sprite (idle/attack/hurt/faint) on `/dev/sprites`.
    - [x] D1d-2. Atoll tileset (sand, shallows, palms, boardwalk, shells) on `/dev/sprites`.
    - [x] D1d-3. Atoll battle/gym backdrop and overworld map (Array Atoll).
  - [x] D1e. Lessons (3, with the C++ Corner unordered_map API), 36 cards; the R2 recognition statements already existed (9).
  - [x] D1f. Forge scrolls, visualisers, Mira gym with signature mechanic, dialogue and music, split:
    - [x] D1f-1. Forge scrolls: Earlier Prefix (prefix + hash map) and Closing Walls (opposite pointers), 10 native trace cards.
    - [x] D1f-2. Visualisers: hash-map insert/lookup stepper and prefix-sum/Kadane stepper.
    - [x] D1f-3. Mira gym (data + signature mechanic, per GDD §5.5) wired to the atoll map door.
    - [x] D1f-4. Warp from Mainville to the atoll, seagrass encounters, NPC dialogue, story beat, region music.
- [x] D2. Window Woods (R3), split by the region recipe:
  - [x] D2a. Problems batch 1: fixed and variable windows (Peak Stretch E, Tidy Tape, Tight Patch, Flip Budget; Calm Window already exists).
  - [x] D2b. Problems batch 2, split:
    - [x] D2b-1. Shuffle Spotter (anagram windows, M) and Odd Picks (exactly-K trick, M).
    - [x] D2b-2. Cover Strip (Minimum Window, H) and Distinct Picks (K Different Integers, H, original variant).
    - [x] D2b-3. Sliding Window Maximum (monotonic deque, H) and Shortest Subarray with Sum at Least K (H).
  - [x] D2c. Art, split:
    - [x] D2c-1. Pane Warden 96x96 sprite (idle/attack/hurt/faint) on `/dev/sprites`.
    - [x] D2c-2. Woods tileset (grass, pines, glass-pane windows, paths, stumps) on `/dev/sprites`.
    - [x] D2c-3. Woods battle/gym backdrop and overworld map (Window Woods).
  - [x] D2d. Lessons (window template, monotonic deque) and ~36 cards.
  - [x] D2e. Forge scrolls, visualisers (window, deque), Pane Warden gym, split:
    - [x] D2e-1. Forge scrolls: Elastic Frame (variable window) and Hot Front (monotonic deque), 10 native trace cards.
    - [x] D2e-2. Visualisers: variable window and monotonic deque steppers.
    - [x] D2e-3. Pane Warden gym (data + signature mechanic, per GDD §5.5) wired to the woods map door.
  - [x] D2f. Warp, encounters, NPC dialogue, story beat, music.
- [x] D3. Hashwood Harbor (R4), split by the region recipe:
  - [x] D3a. Problems batch 1: Twin Scripts (isomorphic, M), Brick Gap (Brick Wall, M), Crate Variety (at most K distinct, M).
  - [x] D3b. Problems batch 2, split:
    - [x] D3b-1. Verse Match (Word Pattern variant, M) and Drum Bag (Insert Delete GetRandom O(1) as a deterministic slot design, M).
    - [x] D3b-2. Echo Strand (Repeated DNA Sequences variant, rolling 2-bit key, M) and Locker Board (Design HashMap, M).
  - [x] D3c. Problems batch 3 (H), split:
    - [x] D3c-1. Longest Echo (Longest Duplicate Substring variant: binary search + verified double-mod rolling hash).
    - [x] D3c-2. Word Chain Window (Substring with Concatenation of All Words variant).
  - [x] D3d. Art, split:
    - [x] D3d-1. Hydra of Hashwood 96x96 sprite (idle/attack/hurt/faint) on `/dev/sprites`.
    - [x] D3d-2. Harbor tileset on `/dev/sprites`.
    - [x] D3d-3. Harbor battle/gym backdrop and overworld map.
  - [x] D3e. Lessons (hash internals, key design, rolling hash) and 37 cards.
  - [x] D3f. Forge scrolls, visualisers, Hydra gym, warp, dialogue, music, split:
    - [x] D3f-1. Forge scrolls: Twin Ledgers (two-way map, Verse Match) and Sliding Key (rolling key, Echo Strand), 10 native trace cards.
    - [x] D3f-2. Visualisers: hash table (buckets/chains/rehash) and rolling key steppers.
    - [x] D3f-3. Hydra of Hashwood gym (data + signature mechanic per GDD §5.5) wired to the harbor map door.
    - [x] D3f-4. Register the harbor map in `WorldCanvas`, warp from the previous region, encounters, NPC dialogue, story beat, music.
- [x] D4. Stackspire (R6), split by the region recipe (Crate Brackets E and Skyline Hall H already exist):
  - [x] D4a-1. Heat Wave (Daily Temperatures, M) and Tape Calculator (RPN, M).
  - [x] D4a-2. Min Stack as a design problem (Gauge Stack, M), Queue from Two Stacks (Twin Stack Line, E), Baseball Game variant (Score Tape, E).
  - [x] D4b. Problems batch 2 (M), split:
    - [x] D4b-1. Convoy Count (Car Fleet) and Drift Rocks (Asteroid Collision).
    - [x] D4b-2. Unroll Banner (Decode String), Smallest Seal (Remove K Digits), Tidy Route (Simplify Path).
    - [x] D4b-3. Valley Tally (Sum of Subarray Minimums), Ring Lane (Design Circular Queue).
  - [x] D4c. Problems batch 3 (H), split:
    - [x] D4c-1. Ledger Fold (Basic Calculator III with unary minus).
    - [x] D4c-2. Lantern Wall (Maximal Rectangle).
    - [x] D4c-3. Trapping Rain Water (stack version): Cistern Rows.
  - [x] D4d. Art: Stackspire Sentinel sprite, tileset, backdrop and map, split:
    - [x] D4d-1. Stackspire Sentinel 96x96 sprite (idle/attack/hurt/faint) on `/dev/sprites`.
    - [x] D4d-2. Stackspire tileset on `/dev/sprites`.
    - [x] D4d-3. Stackspire battle/gym backdrop and overworld map.
  - [x] D4e. Lessons (stack, monotonic stack, expression evaluation) and ~36 cards, split:
    - [x] D4e-1. Lesson `r6-stack-basics` (LIFO, std::stack, bracket matching, queues, circular buffer, two-stack queue) and 12 cards; links crate-brackets, score-tape, gauge-stack, twin-stack-line, ring-lane.
    - [x] D4e-2. Lesson `r6-monotonic-stack` and 12 cards; links heat-wave, convoy-count, drift-rocks, valley-tally, skyline-hall, smallest-seal, cistern-rows, lantern-wall.
    - [x] D4e-3. Lesson `r6-expressions` (RPN, two-stack evaluation, decode/path stacks) and 12 cards; links tape-calculator, ledger-fold, unroll-banner, tidy-route.
  - [x] D4f. Forge scrolls, visualisers, Sentinel gym, warp, dialogue, music, split:
    - [x] D4f-1. Forge scrolls: Waiting Stack (next greater, Heat Wave) and Zero Sentinel (histogram sweep, Skyline Hall), 10 native trace cards.
    - [x] D4f-2. Visualisers: stack/queue animator and monotonic-stack stepper.
    - [x] D4f-3. Stackspire Sentinel gym (data + signature mechanic per GDD §5.5) wired to the spire map door.
    - [x] D4f-4. Register the spire map in `WorldCanvas`, warp from Skyline Hall/previous region, encounters, NPC dialogue, story beat, music.
- [x] D5. Chainlink Caves (R5), with LRU Cache, split by the region recipe:
  - [x] D5a-1. Problems batch 1 (E): Flip Chain (reverse), Zipper Merge (merge two sorted), Mid Link (middle node).
  - [x] D5a-2. Cycle problems need a harness extension (a list with a tail-to-position link): Chain Loop (E, cycle detection) and Loop Gate (M, cycle entry, with the Floyd proof in the editorial).
  - [x] D5b. Problems batch 2 (M), split:
    - [x] D5b-1. Tail Snip (Remove Nth From End), Carry Chain (Add Two Numbers), Weave Ends (Reorder List).
    - [x] D5b-2. Palindrome Linked List (Mirror Chain), Odd Even List (Parity Rails), Rotate List (Spin Chain).
    - [x] D5b-2b. Intersection of Two Lists (Fork Point): harness `[own]^i` shared-tail literal, then the problem package.
    - [x] D5b-3a. Sort List (Chain Sort, merge sort on a list) and Find the Duplicate Number (Twin Beacon, Floyd on an array).
    - [x] D5b-3b. Copy List with Random Pointer: harness extension for random pointers (`[[val,randomIndex|null],...]`), then the problem package.
  - [x] D5c. Problems batch 3 (H), split:
    - [x] D5c-1. Merge k Sorted Lists (Tunnel Council, min-heap of fronts) and Reverse Nodes in k-Group (Relay Flip).
    - [x] D5c-2. LRU Cache design problem (Burrow Cache). The existing `design` driver already covers op-sequence input, so no harness change was needed.
  - [x] D5d. Art: Chainwyrm Matriarch sprite, Chainlink tileset, backdrop and map, split:
    - [x] D5d-1. Chainwyrm Matriarch 96x96 sprite (idle/attack/hurt/faint) on `/dev/sprites`.
    - [x] D5d-2. Chainlink Caves tileset on `/dev/sprites`.
    - [x] D5d-3. Chainlink battle/gym backdrop and overworld map.
  - [x] D5e. Lessons (pointer rewiring and dummy node, fast/slow, merge and sort) and ~36 cards, split:
    - [x] D5e-1. Lesson `r5-pointer-rewiring` (nodes, reversal, dummy node) and 12 cards; links flip-chain, tail-snip, spin-chain, parity-rails, relay-flip.
    - [x] D5e-2. Lesson `r5-fast-slow` (middle, Floyd cycle with proof, intersection, palindrome) and 12 cards; links mid-link, chain-loop, loop-gate, twin-beacon, fork-point, mirror-chain, weave-ends.
    - [x] D5e-3. Lesson `r5-merge-sort-lists` (merge, carry, merge sort, k-way heap, LRU list, random-pointer copy) and 12 cards; links zipper-merge, carry-chain, chain-sort, tunnel-council, mirror-twins, burrow-cache.
  - [x] D5f. Forge scrolls, visualisers (pointer diagram), Chainwyrm gym, warp, dialogue, music, split:
    - [x] D5f-1. Forge scrolls: Turned Chain (list reversal, Flip Chain, CUR §4 #25) and Fresh Front (LRU cache, Burrow Cache, CUR §4 #27; first design-spec scroll), 10 native trace cards.
    - [x] D5f-2. Visualiser: linked-list pointer diagram stepper (reversal, fast/slow, merge).
    - [x] D5f-3. Chainwyrm Matriarch gym (data + signature mechanic per GDD §5.5) wired to the caves gate door.
    - [x] D5f-4. Register the caves map in `WorldCanvas`, warp from Stackspire, encounters, NPC dialogue, story beat, music.
- [x] D6. Recursion Ruins (R7), split by the region recipe (Sort List already exists as Chain Sort, R5):
  - [x] D6a-1. Problems batch 1 (M): Rune Surge (fast modular power, Pow(x, n) variant), Relic Rank (Kth Largest, quickselect with 3-way partition), Shard Order (Sort an Array, merge sort; adversarial inputs kill naive quicksort).
  - [x] D6a-2. Problems batch 2 (M): Glyph Brackets (Different Ways to Add Parentheses variant: min and max over every bracketing, interval DP) and Toppled Pillars (Count Inversions, merge sort).
  - [x] D6b. Problems batch 3 (H): Shattered Mirrors (Reverse Pairs variant with a multiplier k) and Shadow Census (Count of Smaller Numbers After Self, merge-sort version).
  - [x] D6c. Art: Mirror Wraith sprite, Ruins tileset, backdrop and map, split:
    - [x] D6c-1. Mirror Wraith 96x96 sprite (idle/attack/hurt/faint) on `/dev/sprites`.
    - [x] D6c-2. Recursion Ruins tileset on `/dev/sprites`.
    - [x] D6c-3. Recursion Ruins battle/gym backdrop and overworld map.
  - [x] D6d. Lessons (recursion as induction and recursion trees, divide and conquer with merge sort/quickselect, fast power and the Master theorem) and ~36 cards (one sub-box per lesson), split:
    - [x] D6d-1. Lesson `r7-recursion-induction` (recursion as induction, base cases, recursion trees, call-stack depth, memoisation preview, tail calls) and 12 cards; links glyph-brackets.
    - [x] D6d-2. Lesson `r7-divide-conquer` (merge sort, counting inversions during the merge, quickselect with 3-way partition) and 12 cards; links shard-order, chain-sort, relic-rank, toppled-pillars, shattered-mirrors, shadow-census.
    - [x] D6d-3. Lesson `r7-fast-power-master` (fast exponentiation, modular arithmetic, the Master theorem) and 12 cards; links rune-surge.
  - [x] D6e. Forge scrolls, recursion-tree visualiser, Mirror Wraith gym, map registration/warp/dialogue/music, split:
    - [x] D6e-1. Forge scrolls: Halved Exponent (fast power mod, Rune Surge, CUR §4 #24), Counted Merge (merge sort with an inversion count, Toppled Pillars, #23) and Single Side (quickselect, Relic Rank, #22), 15 native trace cards.
    - [x] D6e-2. Visualiser: recursion tree with memo hits highlighted (CUR §6 #5), plus a merge-sort split/merge stepper.
    - [x] D6e-3. Mirror Wraith gym (data + signature mechanic per GDD §5.5) wired to the ruins gate door.
    - [x] D6e-4. Register the ruins map in `WorldCanvas`, warp from Chainlink Caves, encounters, NPC dialogue, story beat, music.
- [x] D7. Bisect Bay (R8), with the interactive-judge mode for the Bisect Sage, split by the region recipe (the E problems Binary Search and Search Insert Position already exist as Safe Midpoint and Shelf Rank, R0; First Bad Version becomes the Sage's interactive round):
  - [x] D7a-1. Problems batch 1 (M): Tide Span (first and last position, many queries; the expand-from-a-hit TLE trap), Ferry Ledger (Capacity To Ship Packages, binary search on the answer, `long long` totals) and Turned Charts (Search in Rotated Sorted Array with queries; find the rotation point once).
  - [x] D7a-2. Problems batch 2 (M): Lantern Oil (Koko Eating Bananas variant), Buoy Spacing (Magnetic Force Between Two Balls), Crest Finder (Find Peak Element's neighbour test on a mountain, then leftmost-index lookups on both slopes; a unique answer, so no special checker) and Chart Grid (Search a 2D Matrix with many queries; the staircase walk is the TLE trap).
  - [x] D7a-3. Problems batch 3 (M): Harbour Log (Time Based Key-Value Store, design driver) and Grid Rank (Kth Smallest Element in a Sorted Matrix, binary search on the value).
  - [x] D7b. Problems batch 4 (H): Twin Tides (Median of Two Sorted Arrays), Convoy Split (Split Array Largest Sum) and Gap Rank (K-th Smallest Pair Distance).
  - [x] D7c. Art: Bisect Sage sprite, Bisect Bay tileset, backdrop and map, split:
    - [x] D7c-1. Bisect Sage 96x96 sprite (idle/attack/hurt/faint) on `/dev/sprites`.
    - [x] D7c-2. Bisect Bay tileset on `/dev/sprites`.
    - [x] D7c-3. Bisect Bay battle/gym backdrop and overworld map.
  - [x] D7d. Lessons (invariant-based binary search and the half-open template, binary search on the answer, rotated/peak/2D/real-valued search) and ~36 cards, one sub-box per lesson.
    - [x] D7d-1. Lesson `r8-invariant-search` (the lo-no/hi-yes invariant with sentinels, overflow-safe mid, the half-open template, lower/upper bound, last-at-or-before via upper bound, verification inputs) and 12 cards; links safe-midpoint, shelf-rank, tide-span, harbour-log.
    - [x] D7d-2. Lesson `r8-answer-search` (binary search on the answer: monotone feasibility, choosing lo/hi, `long long` checks, min-max and max-min, counting below a value) and 12 cards; links ferry-ledger, lantern-oil, buoy-spacing, convoy-split, grid-rank, gap-rank.
    - [x] D7d-3. Lesson `r8-shaped-search` (rotated arrays, peaks, 2D matrices, partitioning two arrays, real-valued search with a fixed iteration count) and 12 cards; links turned-charts, crest-finder, chart-grid, twin-tides.
  - [x] D7e. Forge scrolls, binary-search visualiser, interactive-judge harness, Bisect Sage gym, map registration, split:
    - [x] D7e-1. Forge scrolls: Half-Open Bound (lower bound, Tide Span, CUR §4 #1) and Answer Probe (binary search on the answer, Ferry Ledger, #2), 10 native trace cards.
    - [x] D7e-2. Visualiser: binary-search stepper (lo/mid/hi with the invariant shading, CUR §6 #6) for an index search and an answer search.
    - [x] D7e-3. Interactive-judge harness: a driver mode where the solution calls a judge-provided probe (First Bad Version style), with a probe budget of at most ⌈log₂ n⌉ enforced and reported; then the Sage's interactive problem package.
    - [x] D7e-4. Bisect Sage gym (data + signature mechanic per GDD §5.5) wired to the bay gate door.
    - [x] D7e-5. Register the bay map in `WorldCanvas`, warp from the ruins stairs, encounters, NPC dialogue, story beat, music.
- [x] D8. Sorting Steppes (R9), split by the region recipe (merge sort, counting inversions and quickselect already have packages in R7; CUR §3 lists no H for this region):
  - [x] D8a-1. Problems batch 1: Three Herds (Sort Colors, M; in place, `void` signature), Banner Number (Largest Number, custom comparator, M) and Bridge Clash (Meeting Rooms variant that reports the first clash, E).
  - [x] D8a-2. Problems batch 2 (M): Trail Rank (H-Index, counting in O(n)), Parade Order (Custom Sort String; unlisted letters keep their arrival order, so an unstable sort fails) and Corral Call (Relative Sort Array made medium: the rest go by frequency, then by smaller value).
  - [x] D8a-3. Problems batch 3 (M): Dry Stretch (Maximum Gap, buckets, linear time) and Caravan Zigzag (Wiggle Sort II, any valid order, judged by the new `strict-wiggle` property checker, ARCH §2.3).
  - [x] D8b. Art: Cogsorter Automaton sprite, Steppes tileset, backdrop and map, split:
    - [x] D8b-1. Cogsorter Automaton 96x96 sprite (idle/attack/hurt/faint) on `/dev/sprites`.
    - [x] D8b-2. Sorting Steppes tileset on `/dev/sprites`.
    - [x] D8b-3. Sorting Steppes battle/gym backdrop and overworld map.
  - [x] D8c. Lessons and ~36 cards, one sub-box per lesson:
    - [x] D8c-1. Lesson `r9-elementary-sorts` (insertion/selection/bubble sort with invariants, stability, the Ω(n log n) comparison lower bound) and 12 cards; links crate-order, parade-order. Also: card choices are now shuffled on screen.
    - [x] D8c-2. Lesson `r9-fast-sorts` (Lomuto vs Hoare, random pivot and three-way partition, heap sort, counting/radix/bucket sorts) and 12 cards; links three-herds, trail-rank, dry-stretch.
    - [x] D8c-3. Lesson `r9-comparators` (strict weak ordering, multi-level orders, pairwise rules with the exchange argument, sorting as a preprocessing step) and 12 cards; links banner-number, bridge-clash, corral-call, caravan-zigzag.
  - [x] D8d. Forge scrolls, visualiser, gym and world wiring, split:
    - [x] D8d-1. Forge scrolls: Three Pens (one-pass three-way partition, Three Herds, CUR §4 #48) and Better Pair (pairwise comparator, Banner Number, #49), 10 native trace cards. Merge sort (#23) and quickselect (#22) already had scrolls in R7.
    - [x] D8d-2. Visualiser: step-through for every sort (CUR §6): quicksort (Lomuto, Hoare, three-way), heap, counting, radix and bucket sort join the elementary and merge sorts.
    - [x] D8d-3. Cogsorter Automaton gym (data + signature mechanic per GDD §5.5) wired to the steppes gate door.
    - [x] D8d-4. Register the steppes map in `WorldCanvas`, warp from Bisect Bay's east beach, encounters, NPC dialogue, story beat, music.
- [ ] D9. Treetop Grove (R10), split by the region recipe (Maximum Depth already exists as Tree Height and Tree Depth, R0). Trees stay at height 3,000 or less, because the browser allows about 5,000 stack frames (ADR 0001):
  - [x] D9a-1. Problems batch 1, answers returned bottom-up: Flipped Crown (Invert Binary Tree, E), Pond Reflection (Symmetric Tree, E), Squirrel Run (Diameter of Binary Tree, M) and Swaying Forks (Balanced Binary Tree made medium: count the forks beyond a given slack, so there is no early exit).
  - [ ] D9a-1b. Slow solutions must time out on fast machines too (aim: at least 3.4 times the limit on one test, `npm run content:margins`), split:
    - [x] D9a-1b-1. `content:margins` tool, and heavier perf tests for the seven thinnest: Glyph Brackets, Locker Board, Drum Bag, Shelf Rank, Unroll Banner, Squirrel Run and Swaying Forks.
    - [x] D9a-1b-2. The Drum Bag "tab crash" was a fault of the test browser only (Playwright's headless shell); players get a verdict. All browser scripts now use full Chromium. Submitting every `wrong/*.cpp` found a real judge bug instead: null dereferences were not caught and could be accepted. Fixed with a compiler null check.
    - [x] D9a-1b-3. Heavier perf tests for the rest below 3 times the limit: Crate Brackets, Crest Finder, Heat Wave, Quota Run, Score Tape, Smallest Seal, Tide Pair, Turned Charts, Twin Beacon, Warm Spell, Tight Patch, Tidy Route, Ledger Slip, Exact Stretches, Relic Rank (Lomuto) and Shattered Mirrors. Most are plain O(n^2) at n = 10^5, so raise n to 2 * 10^5, with one-digit values to keep the files small.
    - [ ] D9a-1b-3b. The sweep after D9a-1b-3 found 19 more slow solutions below 3.4 times the limit. First those at 2.9 or less: Ledger Fold (1.6), Shard Order insertion sort (1.6) and first pivot (2.2), Tide Span (1.8), Drift Rocks (2.2), Sprinkler Lanes (2.6), Odd Picks (2.6), Hot Streak (2.9), Burrow Cache (2.9). Then 3.0 to 3.3: Corral Call, Triple Tally, Widest Basin, Range Ledger, Twin Scripts, Unroll Banner, Skyline Hall, Trail Rank, Distinct Picks and Flip Budget.
    - [ ] D9a-1b-4. Then make `content:verify` apply the limit to each test, as the browser does, instead of to all tests together. Review the limit of Drum Bag, whose reference needs about 400 ms of its 1000 ms in the browser.
  - [ ] D9a-1c. Site size: the static export is 663 MB, mostly hidden tests, and GitHub Pages allows 1 GB per site. Shrink `tests.json` (for example compress it, or store big perf inputs as seeded generators run in the worker) before the remaining regions push it over.
  - [ ] D9a-2. Problems batch 2 (M), whole trees and levels: Subtree of Another Tree (with Same Tree as its helper), Level Order Traversal, Right Side View and Zigzag Level Order.
  - [ ] D9a-3. Problems batch 3 (M), paths and ancestors: Count Good Nodes, Path Sum III, LCA of a Binary Tree and All Nodes Distance K.
  - [ ] D9a-4. Problems batch 4 (M), BSTs: Validate BST, Kth Smallest in a BST, LCA of a BST and BST Iterator (design driver).
  - [ ] D9a-5. Problems batch 5 (M): Construct from Preorder and Inorder, Flatten Binary Tree to Linked List and House Robber III.
  - [ ] D9b. Problems batch 6 (H): Binary Tree Maximum Path Sum, Serialize and Deserialize Binary Tree, Vertical Order Traversal and Binary Tree Cameras (split in two if needed).
  - [ ] D9c. Art: Elder Sproutree sprite, Grove tileset, backdrop and map, split:
    - [ ] D9c-1. Elder Sproutree 96x96 sprite (idle/attack/hurt/faint) on `/dev/sprites`.
    - [ ] D9c-2. Treetop Grove tileset on `/dev/sprites`.
    - [ ] D9c-3. Treetop Grove battle/gym backdrop and overworld map.
  - [ ] D9d. Lessons and ~48 cards, one sub-box per lesson:
    - [ ] D9d-1. Lesson on traversals (recursive, stack-based, Morris, level order) and 12 cards.
    - [ ] D9d-2. Lesson on returning answers bottom-up against passing state down (height, diameter, balance, paths, LCA, tree DP) and 12 cards.
    - [ ] D9d-3. Lesson on BSTs (invariant, search/insert/delete, in-order rank, why balance matters: AVL and red-black, conceptual) and 12 cards.
    - [ ] D9d-4. Lesson on building and serialising trees and 12 cards.
  - [ ] D9e. Forge scrolls, visualiser, gym and world wiring, split:
    - [ ] D9e-1. Forge scrolls: tree traversals (iterative in/pre/post, CUR §4 #26) and the other tree templates of CUR §4 that belong here.
    - [ ] D9e-2. Visualiser: BST insert/delete/rotate (CUR §6 #7) and a traversal stepper.
    - [ ] D9e-3. Elder Sproutree gym (data + signature mechanic per GDD §5.5) wired to the grove gate door.
    - [ ] D9e-4. Register the grove map in `WorldCanvas`, warp from the steppes' east trail end, encounters, NPC dialogue, story beat, music.
- [ ] D10. Heap Highlands (R11)
- [ ] D11. Mid-game set piece: Team Undefined admin *Segfault* (a debugging gauntlet) and the Team Undefined debugging encounter type (GDD §5.1)
- [ ] D12. Trie Thicket (R12)
- [ ] D13. Web Wilds (R13), with the graph editor visualiser
- [ ] D14. Union Isles (R14)
- [ ] D15. Pathfinder Plains (R15)
- [ ] D16. Backtrack Labyrinth (R16)
- [ ] D17. Memo Mountains I–III (R17), with the DP table visualiser and the "state before code" mechanic
- [ ] D18. Memo Mountains IV–V (R17)
- [ ] D19. Greedy Gulch (R18), with counterexample-hunting battles
- [ ] D20. Interval Isthmus (R19)
- [ ] D21. Bitwise Barrens (R20)
- [ ] D22. Mid-game set piece: admin *Data Race*
- [ ] D23. Advanced Citadel (R21)
- [ ] D24. Design-flavoured DS side quests (R22)

## Phase E: Endgame and interview transfer

- [ ] E1. **Rival ghost runs** (GDD §5.4) and Vex's story beats.
- [ ] E2. **Arena:** contest generator (E/M/M/H from mastered regions), 90-minute timer, rating system with tests, seasons.
- [ ] E3. **Interview Tower floors 1–3** (GDD §5.6): clarify menu with constraint reveals, think-aloud checkpoints, blank editor, own-tests coverage, follow-ups, a four-dimension scorecard with hire decisions.
- [ ] E4. **Interview Tower floor 4, the AI-assisted onsite:** a multi-file C++ codebase viewer, the scripted deterministic assistant panel (labelled simulated), phases bug-fix → implement → optimise, scored on verification.
- [ ] E5. **Interview Tower floor 5 (bar raiser) and the ending:** The Panel boss, credits, "The Offer".
- [ ] E6. **New Game+ (Hard Mode):** Interview-mode only, hidden-only verdicts, tighter pars. The Endless Rift.
- [ ] E7. **Study plans:** 4/8/12-week tracks mapped to regions, with daily targets on the title screen.
- [ ] E8. **Cheat-sheet library:** printable pattern sheets and C++ STL reference, generated from the scroll references.

## Phase F: Polish and depth (ongoing once A–E are done)

- [ ] F1. Accessibility audit (keyboard paths, ARIA, colour contrast, reduced motion), with fixes.
- [ ] F2. Performance pass (bundle size, texture atlases, toolchain caching, compile speed-ups from ARCH §2.1).
- [ ] F3. README with screenshots of every region and boss, plus a content-authoring guide.
- [ ] F4. Content depth: top up every pattern to at least 12 problems and every region to 60 cards, using weak-pattern data from playtesting notes.
- [ ] F5. Revisit the art of early regions against the latest quality bar.
