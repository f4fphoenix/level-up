# LY-UX-PLAN-001 — approved design reconciliation and implementation sequence
Revision 1.1 | 2026-12-07 | Owner approved 2.8.0.1 and implementation sequence; not merge or release approval

## Reviewed baseline
- PR #17 (merged by owner; merge b8c556e8831e8d3f26d73641e26938b63a4541fb): head ef98cd2b4edf75c5f21b7ca70b2234b12c8d6314; base e8651772bf216f9adcabec6a91c5b0202b6ad726. Six documentation files only. Read DESIGN-APPROVAL-REGISTER.md and UX-IMPLEMENTATION-001.md in full, including amendments.
- PR #15 merged by owner; head 8ab55baa0259ec4bee7c14c38cf85d0a20512f6e. Main index.html blob e31a682624fa4b6f84a443fa0db29b19a3a02935 is identical to PR #15 candidate. Live deployment not verified. Earlier synthetic results (127 checks; 168 calculated contrast pairs) do not establish approved visual fidelity.
- Existing main ROADMAP/BACKLOG reviewed; PR #17 adds P27–P33 and retains existing release sequence. No approved concept is considered implemented in full or visually accepted.
- Actual approved concept image files, final monogram vector and font/license evidence are not in the six changed PR files. Text specifications are authoritative but not sufficient for exact image matching. Recover and index approved original images and amendments before claiming fidelity; no recreated mockup substituted. Inspect original icon pixels before asset replacement.

## Package-by-package source reconciliation
All 32 concept approvals retained. Status below is source assessment, not browser verification or implementation acceptance. V = approved visual follow-up 2.8.0.1, E = evidence-gated 2.8.1, Q = 2.8.3 quality, S = 2.9 social, F = separately gated future scope. Owner approved sequence and release numbering; separate gated expansions remain subject to their existing gates.
| ID / option | Current source / gap | Work / release |
|---|---|---|
| 001 B | Existing wordmark SVG; manifest icon.png/icon-512.png and apple-touch-icon; verify actual artwork; no approved ly. asset verified | W1 brand assets V |
| 002 B | Rounded system stack, wordmark, supporting line; exact typography/tagline/license unverified | W1 V |
| 003 B | Existing panels, CSS overrides, variable radius, touch styles; approved 22/16px defaults and consistent icon/interaction tokens not established | W1 V |
| 004 B | applyTheme, appearance275, themeHTML, 21 palettes and preview; exact studio fidelity/reset verification pending | W1 V |
| 005 C | nav262/parent262/render build adaptive conventional bottom navigation; capsule and safe-area acceptance absent | W1 V |
| 006 C | featureSwitcher280 renders expanded header chips; conflicts with approved floating control/sheet | W1 V |
| 007 B | today274, todayActions274, dash270, dailyContent276; partial due actions and quick logs; reversible completion absent | W2 V; day completion Q after compatibility |
| 008 B | health26 grouped links, not personal metric-led dashboard | W2 V |
| 009 A | you280/profileCard grouped links; compact layout and profile separation not verified | W2 V |
| 010 B | settings280, Appearance/Account280 routes; features/setup and dashboard modal reused, bottom nav rendered on details | W2 V |
| 011 B | featureSetup262 checkbox list, requires >=1 feature; zero-feature state and independent grouped toggles not implemented | W2 V, compatibility gate |
| 012 B | dash270/dashboard270 order/hide and priority; may reset primary/visibility on invalid selection; no independent experience studio/layout-only reset verified | W2 V |
| 013 A | activityHTML running week stats, manual log/history; period selector and compact essential layout missing; import preview not running import | W3 V; import separately gated |
| 014 A | metricScreen273/bodyForm274/bodyGoalCard274 existing weights and history; approved essential layout; BMI/historical height not implemented | W3 V; BMI E |
| 015 B | waterSlider280/commitWater280/hydrationControls280 correction path; vessel and undo missing; touch/commit once not device verified | W3 V; undo compatibility |
| 016 B | metricScreen273/recordForm273 sleep duration, times/quality; duration ring, distinct actual sleep/time in bed and stages not implemented | W3 V; new fields E/gated |
| 017 B | existing steps total/history and optional target; movement ring, total/increment distinction, labelled estimated distance and import dedupe missing | W3 V; new data semantics gated |
| 018 A | resting HR trend/manual bpm only; compact layout; extra metrics/method/context not implemented | W3 V; extra measures E/gated |
| 019 C amended | cycle26/calendarMonth266 primary month/year/timeline, prediction marks; approved continuous sliding circles centred today with no calendar container/arrows missing | W3 DateStrip V; retain original record editor and secondary history |
| 020 B | wellbeing262 mood/energy and history; studio, optional stress/emotions/journal/support not established | W3 V; new fields E/gated |
| 021 B | privateHTML/recoveryToday276/goalPrefs276 reasons, plan, urge/reflection, archive; elapsed timer and exact studio pending; additional auth separate | W3 V; timer compatibility, additional auth F |
| 022 B | socialHTML squads/feed and explicit activity shares; group photos, roles/friends/moderation and per-field permissions not established | W4 S; existing UI must not regress in V |
| 023 C | render Progress branch habit/XP stats and achievements; chronological personal timeline missing | W4 V/Q; sharing S |
| 024 A | render Rewards branch credit store, redemption history; essential layout/optional goal-linked reward model pending; preserve redeemed balances | W4 V/Q; commercial F |
| 025 C | routine26, todayActions274, linkedLog273 existing schedule and links; rhythm timeline, pause/skip/archive semantics and reversible day completion pending | W4 V/Q; expanded schedules/challenges F |
| 026 B+C amended | cycle calendar/month/year/timeline and separate habit/metric histories; shared strip, common views, retained filters/defaults pending | W3 shared date strip + W4 V/Q; original editing |
| 027 B | dailyContent276 optional quotes/facts; full knowledge library, search/bookmarks/verified articles absent | W4 V shell only, E evidence-gated content |
| 028 B | existing modal forms, linked logs, hydration controls; compact sheets, undo/provenance and targeted zoom fix need work; smartPreview280 fictional CSV only | W4 V; real extraction/import gated |
| 029 B | authScreen email/password/login/signup/reset; brand-led welcome and actual error state verification pending | W5 V; new providers F |
| 030 B | featureSetup262 and assessmentScreen; four skippable stages, optional name and no-feature state missing | W5 V after W2 compatibility |
| 031 B | generic loading/empty notices, conflict screen and pending safeguards; illustrations and consistent state components missing | W5 V; offline queue gated |
| 032 A | existing reduced motion CSS/app setting; quiet transitions and immediate feedback across real devices unverified | W1/W5 V/Q |

## Implementation sequence and branch boundaries
1. P0 evidence harness: feature/ux-00-evidence. Pin source and approved reference IDs/options; inventory asset paths and CSS; run exact branch in isolated local browser with synthetic fixture data and blocked production network, no production login. Capture BEFORE screenshots, viewport/theme/fixture/commit metadata; validate harness cannot write to production. Browser availability and asset retrieval are blockers, not reasons to waive evidence. No persistent schema changes. Separate draft PR.
2. W1 feature/ux-01-foundations (001–006, 032 motion foundation): final asset files, tokens, capsule, floating feature sheet, shared components. Preserve current routes and settings. Screenshot shell in single/mixed/zero where supported; modal focus, safe areas, no clipping. Exact approved image comparison required.
3. W2 feature/ux-02-personal-experience (007–012): dashboards, You, independent settings and experience. First design compatible zero-feature landing without deleting records, separate enabled/focus/order/visibility and preserve explicit false; migration fixtures and rollback before enabling. Day completion semantics isolated later. Screenshots per view and preferences.
4. W3 feature/ux-03a-trackers (013–018), feature/ux-03b-date-journal (019–021, 026 strip): reuse data adapters, preserve edit/history; implement visual portions on existing data; no fake readings. DateStrip before journal, no arrows or added calendar container; secondary calendar/year retained. Optional new medical measurements/BMI/content require E review and separate PRs. No screenshot upload to production.
5. W4 feature/ux-04-history-logging (023–028, 007 completion): timeline/history, essential rewards, routines, reversible day completion, sheets/undo and import preview. Separate logic-changing PR for completion/reopen and rollover; preserve recorded values and redeemed balances. 022 remains 2.9, not pulled into V. Knowledge studio layout only until E evidence reviewed.
6. W5 feature/ux-05-onboarding-states (029–032): welcome, skippable setup, empty/loading/error/offline/pending, quiet motion. Existing users bypass and retain settings; no new provider or offline persistent queue.
7. Q feature/ux-06-parity-quality: rerun all approved visual comparisons, actual iOS/Safari/PWA and desktop/Android representative checks; no unresolved material departures. Keep 2.8.1 evidence, physical recovery and nutrition, 2.8.2 consent/validated insights, 2.8.3 quality, 2.8.4 staging/security, 2.8.5 gated beta, 2.9 social and 3.0 native roadmap. Owner-approved visual follow-up version 2.8.0.1; never relabel merged 2.8.0. Sequence not authorisation to merge.
Each branch from latest approved base; when dependency unmerged, stack draft against dependency branch, not main; rebase/recheck after owner merge, no concurrent changes to same monolithic file. No merge/deploy without owner approval of exact head. Small incremental extraction; no framework migration.

## Compatibility and security contracts
Keep persisted feature IDs habits/cycle/fitness/wellbeing/private/social/xp/body/hydration/sleep/steps/heart. Preserve s.features262, s.dashboard270, s.appearance275, s.theme, s.health273.records/prefs/links, s.today274, s.cycle26.logs, s.wellbeing262, s.privateGoals/support276, s.content276, s.days, habits/rewards/redeemed/assessment, profile and activities. Preserve unknown fields, explicit false and historical IDs; absent-only defaults; versioned reversible migrations tested with old backups and synthetic state snapshots. Preserve setRecord273/linkedLog273 correctness, correction rollback, auth/sync guards, privacy/export, existing sharing consent. Do not bypass credit balance rules; resolve incompatible undo semantics with owner. No production DB or network writes; no new sensitive functionality enabled before clearance. Keep detailed security findings restricted. Security review and clinical evidence gates remain unchanged.

## Mandatory visual acceptance
Per ID store approved option/amendment, reference image path/checksum (or explicit missing reference), baseline and candidate commit, screenshot path, screen/viewport/theme/device/browser/fixture, expected vs actual differences, test results, founder decision and exact approved head. Capture actual running app, not HTML mockups, DIL diagrams or generated images. Use synthetic records only; no personal data or secrets in repo/screenshot. Compare same viewport and theme, screenshot first before declaring done. 320/375/390/430px and desktop, 21 themes, compact/spacious/minimal/rounded/large text/reduced motion, single/mixed/zero states, safe areas and keyboard. Real iOS Safari/installed PWA, representative Android/desktop; document actual device evidence separately. Capture loading/empty/error/offline/pending, settings/modal/log and key interactions; video or sequential captures for transitions/drag. No screenshots have been produced by this planning review. No package is visually accepted. Any material divergence requires founder approval, not silent substitution.
Status ladder: approved concept -> planned -> implemented -> synthetic tested -> actual browser/device tested -> screenshot approved -> applicable security/clinical gate -> exact head merge approval -> merged -> published build verified.
Rollback: revert approved client commit, preserve existing data; if new state keys introduced, test old client readability before approval, no destructive migration.

## Decisions requiring review
- Resolved: owner approved 2.8.0.1 and LY-UX-PLAN-001, including Stage 0 and subsequent implementation; no merge or deployment authority.
- Reference artwork archive and font/license verification; no guessing approved designs.
- Isolated screenshot harness must be demonstrated before visual implementation acceptance.
- Real import provider/storage/consent/retention, extra health data, auth, social photo/moderation and commercial scope require separate gates; not implicitly approved by design.
- PR #17 merged; PR #18 retargeted to main and remains a documentation-only draft. No application, database, production or deployment modifications.

## Execution checkpoint — 2026-12-08
Historical baseline above retained. PR #19 merged; PR #20 and #21 integrated into release/2.8.0.1, with Stage 2 merge c1e46dc8dd766bbb16fa8a3af9bbac6fa0d115b3. Stage 3A proceeds in draft PR #22, feature/ux-03a-trackers. Final expanded acceptance and screenshot review pending. Original artwork, actual iPhone testing, preview environment and security clearance remain open. No production merge authorised.

## Stage 3B reconciliation — 2026-12-08
Stage 3A (013–018) founder-approved and integrated by PR #22, merge 3d8ed235e5345834f2d04f084824bbcb7876d894, final workflow 47893582120 passed. Stage 3B draft PR #26 contains 019–021 initial implementations and the shared sliding date component (partial 026); refined candidate 101e834b3e1bb60eb9756941da9571af720537e2 passed isolated workflow 47896997614. Expanded emotion, backup representation, stale-session and calendar tests committed at 2f5e825653172ecfea2d514280c2171fd4770da9; results not yet verified. Full 026 History Studio, continuous date navigation fidelity, additional recovery authentication, exact artwork comparison, physical device, live cloud and external beta security gates remain outstanding. No production deployment or database changes authorised.

## Stage 4 acceptance checkpoint — 2026-12-08
- Stage 3B founder approved and merged via PR #26 at 71b56051bffff4b3075b11e6424cec8e7305602d; final exact-head workflow 47903861796 passed. Initial designs 019–021 and partial 026 accepted, not production deployed.
- Stage 4 original PR #27 superseded (do not merge). Reconciled draft PR #28 at 1b794af9f5f7b6dcd43bd7f215e8ae2d5d4a6637 passed workflow 47923933478; screenshot artifact 16106318735. Initial 023–028 implementations and synthetic regression checks passed; founder acceptance pending.
- Separate stacked PR #29 implements date-keyed reversible day wrap-up and habit skip/restore, independent of existing XP and credits, and foreground rollover checks. Candidate 2b9dbed810b6de39c281652459564825958823ef; workflow 47924476256 not yet verified complete.
- Outstanding: continuous date navigation parity, broader activity history, goal-linked rewards and safe redemption corrections, editorial art and reviewed content, universal undo, real screenshot import, true clock-transition and physical iOS tests, exact reference artwork, staging, live persistence, and external beta security. Retain all backlog items. No production or database changes approved. 022 remains deferred to 2.9.

## 2.8.0.1 internal integration — 2026-12-08
Founder approved exact candidate 3cb7d243d57aa4a825f990d029bb237420da0815 (PR #31, approval comment 7500925882); owner merge verified at eed7edfd3deedb927d37967742641a9d65dcc58b into release/2.8.0.1. Release application blob 36df52a4275d1f5f3b237e04b3f546f07674df0f matches approved candidate. Combined isolated workflow 47949606852 passed; targeted screenshot review artifact 16117911968. Initial implementations of 001–021 and 023–032 founder accepted for internal integration, not exhaustive design parity. PRs #27–30 superseded; do not merge separately. Next: isolated synthetic-data internal preview and physical iPhone/PWA validation; live cloud persistence, security, clinical review, backup/restore, exact artwork parity and unfinished advanced requirements remain outstanding. No production release or external beta approved. Retain health research within approved 2.8 programme and all parked ideas.
