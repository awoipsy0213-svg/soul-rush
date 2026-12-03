# SOUL RUSH — agent instructions

## Scope and sources of truth
- Production is SOUL RUSH CLASSIC at `classic/index.html`, reached via the root router `index.html`. Legacy 30-second game is `legacy.html`; do not change it without an explicit legacy task.
- Read `classic/README.md` for current CLASSIC behavior, `classic/reference.json` and BALANCE_MASTER for data, `classic/FIDELITY.md` for evidence, and `classic/VISUAL_AUDIT.md` for art/UI gaps. `docs/SPEC.md` describes the legacy edition, not CLASSIC.
- `docs/CODEX_WORKFLOW.md` defines handoff, testing and release. `docs/CODEX_TASKS.md` is the task queue; `CHANGELOG.md` is release history. Recheck main, open PRs and CI before beginning.
- Objective: improve Rune Rider-inspired independent recreation, with accurate gameplay, readable mobile UI, original licensed assets, and verifiable animation. Distinguish source-confirmed rules, provisional values, and original reconstruction. Never claim an exact original match without evidence. Do not copy proprietary source, art, logos or audio; record sources and asset licenses.

## Non-negotiable compatibility
- Preserve the 24-second CLASSIC loop, 6-second special encounter, 7 weapons, 33 runes, five builds, existing IDs, unlocks, actual hit/goal mechanics, economy and saves unless an explicitly approved task changes them.
- Preserve CLASSIC `soul_rush_classic_v9`, legacy `soul_rush_prototype_v9`, migration keys, edition-checked backups, PWA manifest ID/scope/start URL, both service workers, root route, offline and demo isolation. No destructive resets, reward duplication, fake display-only wins or charges. A visual-only task must preserve the engine script and balance data byte-for-byte where feasible.
- Keep deterministic seeded tests. Visual motion follows real combat events/time and respects pause, low FX and reduced motion. No game outcomes or extra damage from presentation code.
- Do not add dependencies, paid services, external runtime requests, credentials or a new build tool without justification and approval.

## Development and testing
- Work from the latest accepted main (or the explicitly designated integration base) in a separate branch, one scoped task per PR. Never force-push, publish, or merge to main yourself. Until file boundaries are separated, only one implementation task may edit `classic/index.html` at once; other agents may research, test or review read-only.
- Read existing tests first; preserve strict assertions and useful fixtures. For Node VM cross-realm comparisons normalize records into the test realm, not weaken equality. Reproduce failures and fix actual causes. Do not skip failing tests.
- Node 22, Chrome/Chromium (set CHROME_BIN if needed), no npm install required. From repository root:
  - `node scripts/sync-balance.cjs --check`
  - `node scripts/check-classic.cjs`
  - `node scripts/sync-classic-css.cjs --check`
  - `node --test tests/*.test.cjs`
  - `node tests/browser-smoke.cjs`
  - `node tests/classic-browser-smoke.cjs`
- UI changes: capture before/after screenshots at 320x568, 390x844 and a larger viewport; test navigation, overflow, pause, low FX, save/reward idempotency and offline routing as applicable. Browser checks require real Chrome; mock results are not browser results.
- For a game release, coordinate the version, reference.json, both service-worker caches, test expectations, README, audit and changelog. Do not bump versions separately in parallel tasks or for documentation-only setup.

## Handoff
- In the PR list task ID, base SHA, files changed, why, compatibility impact, sources/assumptions, exact commands and observed outcomes, screenshots/artifacts, known blockers and next work. Do not mark unrun tests as passed.
- Request review. Only the integration owner (ChatGPT project / human) promotes a reviewed candidate after successful full CI for its exact SHA. Verify Pages deployment and main CI separately. Never disable CI or deploy credentials. For rollback follow DEPLOYMENT.md and preserve save keys.
