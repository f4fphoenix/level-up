# Changelog
## 2.8.0.1 — release integration candidate (not production released)
- Stage 0 isolated screenshot harness integrated via PR #19; Stage 1 designs 001–006 accepted and integrated via PR #20; Stage 2 designs 007–012 accepted and integrated via PR #21 (merge c1e46dc8dd766bbb16fa8a3af9bbac6fa0d115b3; passing candidate workflow 47800872845).
- Stage 3A integrated PR #22: optional running goals and period selection; body tracker refinement; hydration vessel, custom drink sizes, guarded undo and adjacent sync feedback; sleep duration/details; weekly movement overview; resting heart rate trends. Existing records and feature IDs retained by design; final expanded tests passed (workflow 47893582120).
- No production deployment, new database migration, real wearable import, clinical interpretation or external beta clearance. Actual device testing and exact original artwork comparison outstanding.

## 2.8.0 — internal release candidate (not merged)
- Dedicated Appearance and Privacy & account destinations, grouped You/settings, live theme preview, enabled-feature shortcuts and quieter quote styling.
- Existing 21 palettes, appearance preferences, security logic, health feature logic and backup/export actions retained; no new persisted state or database migration.
- Added Today refinements, hydration slider and corrections, chart summaries and feature/form styling. Smart Import supports local fictional CSV preview only; no import writes, OCR or external processing.
- Synthetic checks: 33 existing, 37 navigation, 39 hydration/chart and 18 Smart Import assertions. App-wide source review and styling pass completed. All 127 synthetic checks rerun after contrast adjustments; 168/168 calculated palette pairs across 21 themes meet 4.5:1. Actual browser rendering and device accessibility verification remain outstanding.
- Owner accepts outstanding browser and iPhone testing for internal testing only. No new sensitive-data functionality enabled. Staging and security clearance remain mandatory before external beta.
## 2.7.7 follow-up 1 — merged (PR #14; deployment unverified)
- Combined personal export of progress, profile and activities, with explicit exclusions; existing backup format retained.
- Additional defensive progress validation, save acknowledgement checks and account lifecycle refinements.
- Final review reran 33/33 targeted synthetic JS checks against the candidate with original 2.7.6 source baseline; service worker syntax passed. No live database or browser clearance asserted.
- PR #13 was merged by the owner; live deployment and final security clearance remain unverified. No database migration in this follow-up.
## 2.7.7 — initial candidate merged (PR #13; deployment unverified)
- Session lifecycle and account-change safeguards, verified sign-out result handling, explicit all-device sign-out label, guarded async account operations.
- Save retry on reconnection, conflict review with separate in-tab drafts and explicit cloud-copy selection; pending data is not written to persistent browser storage. Closing the tab may lose unsaved work; export a private backup first.
- Separate profile/activity export; existing progress backup format retained. Complete export, account deletion and verified server backup/restore remain outstanding.
- Validation: 29/29 targeted synthetic JavaScript regression checks, including source parity checks against 2.7.6 for selected health/theme definitions. This is not a full browser, real-device, live authentication or database isolation test.
- No database migration; security clearance and external sensitive-data beta remain blocked. Detailed findings are maintained privately.
## 2.8 planning — scope approved 2026-12-06
- Owner approved deferral of separate staging until after internal 2.8.0–2.8.3 development. Staging and final security verification in 2.8.4 remain prerequisites to 2.8.5 closed beta. Unverified sensitive-data features remain disabled.
- Document approved staged visual, health, BMI, insight and quality programme; retain social and sharing in 2.9.
- Documentation merged (PR #10). No 2.8 implementation, clinical validation, security clearance or deployment claimed.
## 2.7.6 — merged (PR #2; live deployment not verified)
- Adaptive navigation and dedicated single-feature experiences, including cycle and private recovery.
- Optional encouragement, tone and favourites; contextual educational content with source links.
- Recovery check-ins, reasons, urge logging, setback reflections and recorded-day progress controls.
- Preserves existing 21 themes and appearance options.
- Verification: 108/108 synthetic Chromium checks passed, zero uncaught page errors; application and service worker JavaScript syntax passed. Live authentication, actual iOS and security clearance outstanding.
- No database migration; external sensitive-data beta remains blocked pending security review.
## Project foundation
- Permanent documentation and review workflow merged in PR #1.
## 2.7.5
- Repository baseline identifies the life by you. rebrand in manifest and service worker.
- Reported release scope: 21 themes and appearance controls. Full regression and live deployment not independently verified in this documentation task.
## Earlier reported releases
- 2.7.4: simplified Today and health logging usability.
- 2.7.3: manual health metrics and body tracking.
- 2.7.1: cycle preferences and private goals.
- 2.7.0: personalised Today.
Historical summaries are not a new test or deployment claim.

## Design baseline 1.0 — 2026-12-07 (documentation only)
- Founder approved 32/32 concept packages, including amended cycle/history date navigation and quiet motion A.
- Master register and implementation specification prepared; existing roadmap and security/clinical gates retained. No application code, data, tests or deployment changed by this documentation update.

## Stage 3B reconciliation — 2026-12-08
Stage 3A (013–018) founder-approved and integrated by PR #22, merge 3d8ed235e5345834f2d04f084824bbcb7876d894, final workflow 47893582120 passed. Stage 3B draft PR #26 contains 019–021 initial implementations and the shared sliding date component (partial 026); refined candidate 101e834b3e1bb60eb9756941da9571af720537e2 passed isolated workflow 47896997614. Expanded emotion, backup representation, stale-session and calendar tests committed at 2f5e825653172ecfea2d514280c2171fd4770da9; results not yet verified. Full 026 History Studio, continuous date navigation fidelity, additional recovery authentication, exact artwork comparison, physical device, live cloud and external beta security gates remain outstanding. No production deployment or database changes authorised.

## Stage 4 acceptance checkpoint — 2026-12-08
- Stage 3B founder approved and merged via PR #26 at 71b56051bffff4b3075b11e6424cec8e7305602d; final exact-head workflow 47903861796 passed. Initial designs 019–021 and partial 026 accepted, not production deployed.
- Stage 4 original PR #27 superseded (do not merge). Reconciled draft PR #28 at 1b794af9f5f7b6dcd43bd7f215e8ae2d5d4a6637 passed workflow 47923933478; screenshot artifact 16106318735. Initial 023–028 implementations and synthetic regression checks passed; founder acceptance pending.
- Separate stacked PR #29 implements date-keyed reversible day wrap-up and habit skip/restore, independent of existing XP and credits, and foreground rollover checks. Candidate 2b9dbed810b6de39c281652459564825958823ef; workflow 47924476256 not yet verified complete.
- Outstanding: continuous date navigation parity, broader activity history, goal-linked rewards and safe redemption corrections, editorial art and reviewed content, universal undo, real screenshot import, true clock-transition and physical iOS tests, exact reference artwork, staging, live persistence, and external beta security. Retain all backlog items. No production or database changes approved. 022 remains deferred to 2.9.

## 2.8.0.1 internal integration — 2026-12-08
Founder approved exact candidate 3cb7d243d57aa4a825f990d029bb237420da0815 (PR #31, approval comment 7500925882); owner merge verified at eed7edfd3deedb927d37967742641a9d65dcc58b into release/2.8.0.1. Release application blob 36df52a4275d1f5f3b237e04b3f546f07674df0f matches approved candidate. Combined isolated workflow 47949606852 passed; targeted screenshot review artifact 16117911968. Initial implementations of 001–021 and 023–032 founder accepted for internal integration, not exhaustive design parity. PRs #27–30 superseded; do not merge separately. Next: isolated synthetic-data internal preview and physical iPhone/PWA validation; live cloud persistence, security, clinical review, backup/restore, exact artwork parity and unfinished advanced requirements remain outstanding. No production release or external beta approved. Retain health research within approved 2.8 programme and all parked ideas.
