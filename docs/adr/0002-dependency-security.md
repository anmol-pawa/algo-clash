# ADR 0002: Dependency security policy

Status: accepted (2026-12-09, owner-approved request to fix all known advisories and keep dependencies secure).

## Context
`npm audit` reported 9 advisories: `next` 16.4.3 (moderate, 7 GHSAs, fixed in 16.5.x), `cross-spawn` 7.0.6 (critical, Windows-only command injection, reached through `eslint`), and `minimatch` / `typescript-eslint` (moderate). As of December 2026 Next.js has a further security release announced for 15 December 2026 on the 16.5.x line only. npm worm campaigns in 2025–2026 spread through `preinstall` / `postinstall` scripts of hijacked maintainer accounts.

## Decision
1. **Patch every audit finding** and keep `next`, `eslint-config-next` and `react` on the newest patched minor. `npm audit` (with `audit-level=moderate` in `.npmrc`) must report 0 before landing a dependency change.
2. **Vet new versions before adopting them.** For each changed package: publish date, publisher identity (same account as earlier versions, or npm trusted publishing with SLSA provenance), dependency changes and install scripts. Prefer versions with provenance; treat a fresh version from a new publisher as suspect.
3. **`ignore-scripts=true` in `.npmrc`.** No dependency needs install scripts (`fsevents` is macOS-only and optional; `unrs-resolver` ships prebuilt bindings), so a hijacked package cannot run code at `npm ci` time.
4. **Build memory under Next 16.5.** 16.5 runs its type-check as a separate `tsc` process and its Turbopack build holds much more memory with ~1 GB of `tests.json` modules. `build:pages` peaked above the 13.6 GB sandbox limit (16.4.3 peaked at 6.8 GB). `next.config.ts` therefore sets `typescript.ignoreBuildErrors` (types stay gated by `npm run typecheck` in CI and in the Pages workflow before the build) and, for the static export only, one static-generation worker and no Turbopack build cache (CI never restores it).

## Consequences
- The Pages deploy now runs `npm run typecheck` itself, so a type error still blocks deployment.
- Adding a dependency that genuinely needs an install script requires changing `.npmrc` and amending this ADR.
- Next 16.5's export no longer writes per-route `__next._full.txt` files, so the service worker precaches 357 files instead of 381; an offline Playwright check (routes `/`, `/play/`, `/rift/`, `/learn/`, `/gym/ruins/` at desktop and iPhone 14) passes.
- Follow-up: adopt the 15 December 2026 Next.js security release when it lands, after the same vetting.
- Longer term, the build would be lighter if the type-checker and bundler did not parse every `tests.json`; that is a separate refactor.
