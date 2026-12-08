# Master design approval register — life by you.

LY-UX-REGISTER-001 | Revision 1.0 | 2026-12-07 | 32/32 concept approvals recorded in founder design conversation. Implementation, testing, merge and deployment are separate and unverified by this register. No rejected option supersedes an approved one. Shared requirements remain unless conflicting with selected layout or later amendment. Proposed engineering additions require scope/gate review.

| ID | Package | Option | Approved direction | Implementation acceptance summary |
|---|---|---|---|---|
| 001 | Monogram & app icon | B | Soft & rounded | Lowercase white ly. on charcoal; replace brand lightning everywhere, including manifest, favicon, install icons; verify final artwork. |
| 002 | Typography & brand identity | B | Bold & modern | Rounded bold headings; retain lowercase wordmark; tagline Made for you. Shaped by you.; supporting line As much or as little as you want. |
| 003 | Shared components & buttons | B | Premium & refined | 22px soft cards, 16px buttons, 44px targets, consistent rounded line icons, correctable logging. |
| 004 | Colour themes & appearance | B | Live preview studio | All 21 existing palettes, live previews, safe custom accent, card shape, density, large text, reduced motion; reset appearance only. |
| 005 | Bottom navigation | C | Modern capsule | Adaptive floating capsule, active icon and label, accessible inactive labels, safe areas, no obstruction. |
| 006 | Feature switcher | C | Floating feature switcher | Separate circular control, enabled features only, hide for single feature, discreet private visibility; switching does not disable or reset. |
| 007 | Today dashboard | B | Personal dashboard | Prioritise due actions, configurable cards, routine/health quick logs, optional quotes below essential controls, reversible day completion. |
| 008 | Health dashboard | B | Personal health dashboard | Selectable featured metric, real trends, daily essentials and movement, optional education; no composite health score. |
| 009 | You & profile | A | Clean personal profile | Compact avatar/name, optional progress, grouped settings, separate private and social profile. |
| 010 | Settings | B | Premium grouped settings | Dedicated subpages, search proposed, back to You, no bottom nav on detail settings; separate My features and Appearance. |
| 011 | My features | B | Personal feature library | Two-column grouped feature cards; independent toggles; disable hides without deleting; no minimum. |
| 012 | My experience | B | Personal experience studio | Primary experience, dashboard preview/reorder/hide, navigation and quick actions, discreet mode, layout-only reset. |
| 013 | Running & training | A | Essential runner | Compact distance, period selector, runs/pace/duration, recent runs, log/import; details only when recorded; optional goals. |
| 014 | Weight & BMI | A | Essential body tracker | Weight trend and quick log, optional goal and BMI, history, neutral direction, historical height and units; evidence gated. |
| 015 | Hydration | B | Hydration studio | Vessel illustration, draggable bar both directions, add/remove/undo, weekly trend/history, optional target and drink sizes; commit drag once. |
| 016 | Sleep | B | Sleep & recovery studio | Duration ring, bed/wake, time in bed vs sleep, optional actual stages, patterns, history, manual/import review; no invented score. |
| 017 | Steps | B | Movement studio | Count ring, optional target, estimated distance labelled, actual hourly data only, weekly history, total vs increment, duplicate prevention. |
| 018 | Heart health | A | Essential heart tracker | Resting HR trend, optional BP/HRV/SpO2, context and source, measurement-specific forms; no diagnosis/monitoring. |
| 019 | Menstrual cycle | C | My cycle journal (amended) | Continuous horizontal sliding date circles, no added calendar container or week arrows; today centred; recorded vs estimated; private check-ins, optional predictions/fertility, secondary month/year history. |
| 020 | Wellbeing | B | Wellbeing studio | Mood selection, optional energy/stress/rest/emotions, private check-ins/journal, history and support; no wellbeing score. |
| 021 | Private recovery | B | Personal journey studio | Optional elapsed counter, personal goals/reasons, check-ins, coping plan and history; no punitive resets or public sharing; additional auth gated. |
| 022 | Friends & squads | B | Community studio | Visual squad cards with custom group photos, feed, friends, opt-in collective challenges and individual sharing permissions; 2.9. |
| 023 | Progress & achievements | C | My journey timeline | Chronological personal milestones, optional XP/achievements, summaries; no compulsory gamification, sharing opt-in. |
| 024 | Rewards | A | Essential rewards | Simple personal rewards linked to goals, optional XP, editable history; digital extras and commercial benefits future, no money value for XP. |
| 025 | Habit routines | C | My daily rhythm | Timeline grouped by day, flexible scheduling, quantity/duration/completion, connected records, pause/skip/archive, manual complete/reopen and midnight rollover; challenge expansion deferred. |
| 026 | History & calendars | B + C | Personal history studio + life timeline (amended) | Switch monthly calendar/timeline/year; retain selected date and filters; configurable default or last used; sliding strip, original record editing; sensitive hidden. |
| 027 | Educational content | B | Personal knowledge studio | Illustrated editorial library, contextual cards below tracking, quick/deep reading, bookmarks, verified references and review metadata; commercial separate. |
| 028 | Logging forms | B | Adaptive logging studio | Quick logs, compact measurement-specific sheets, expandable detailed forms, add/remove/undo, screenshot extraction review before save; prevent accidental double-tap zoom without disabling accessibility zoom. |
| 029 | Welcome & login | B | Made for you | Brand-led welcome with feature illustration; neutral light/dark, existing auth preserved, verify/reset flows; new providers future. |
| 030 | Initial setup | B | Make it yours | Four skippable stages: optional name, features/focus, 21 themes, extras; adaptive first dashboard; preserve returning accounts, no mandatory sensitive questions. |
| 031 | Empty & loading states | B | Thoughtfully illustrated | Feature-specific illustrations; distinct loading/empty/error/offline/pending; no fake data or false save confirmation; offline queue gated. |
| 032 | Animations & transitions | A | Quiet & responsive | Minimal fades, immediate feedback, nearly no movement, reduced motion; no forced animation or delay. Typical 140ms demo is guidance, not a performance claim. |

## Amendments and precedence
019: sliding date strip only in primary journal, no added calendar container or arrows; secondary history retained. 026: B and C both available; year overview and configurable default proposed in revised design. 032: A overrides earlier more elaborate motion recommendations. Retire brand bolt, remove expanded feature header, independent Appearance/My features, group photos, reversible daily completion, hydration add/remove/drag, no accidental double-tap zoom, explicit smart-import review. Original concept examples are not production assets or data. No commercial agreements, medical review or security clearance implied.

## Status tracking
All rows: concept approved; exact implementation parity not verified; actual screenshot approval pending. Maintain per-ID implementation PR/commit, test evidence, device screenshots, founder visual sign-off, merge/deployment verification and amendment history. See [implementation specification](UX-IMPLEMENTATION-001.md) and existing [2.8 scope](SPEC-2.8.md), [acceptance gates](ACCEPTANCE-2.8.md), [roadmap](../ROADMAP.md), [backlog](../BACKLOG.md). Do not infer release approval from concept approval.

## Implementation checkpoint — 2026-12-08
| IDs | Candidate status | Evidence |
|---|---|---|
| 001–006 | Founder accepted; integrated into release branch | PR #20; workflow 47794894496 |
| 007–012 | Founder accepted; integrated into release branch | PR #21; workflow 47800872845; merge c1e46dc8dd766bbb16fa8a3af9bbac6fa0d115b3 |
| 013–018 | Founder accepted; integrated into release branch | PR #22; workflow 47893582120 |
| 019–021 | Initial implementations refined; acceptance pending | PR #26; workflow 47896997614 passed |
| 026 | Shared strip partially implemented; full History Studio remains open | PR #26; workflow 47896997614 passed |
| 022–025, 027–032 | Concept approved; implementation pending | No acceptance asserted |

Founder candidate acceptance is not exact artwork parity, clinical/security clearance, physical device verification or production approval. Earlier status text describes original baseline. Keep all unfulfilled package requirements open, including day completion, actual artwork, wearable integration and shared date navigation.

## Stage 3B reconciliation — 2026-12-08
Stage 3A (013–018) founder-approved and integrated by PR #22, merge 3d8ed235e5345834f2d04f084824bbcb7876d894, final workflow 47893582120 passed. Stage 3B draft PR #26 contains 019–021 initial implementations and the shared sliding date component (partial 026); refined candidate 101e834b3e1bb60eb9756941da9571af720537e2 passed isolated workflow 47896997614. Expanded emotion, backup representation, stale-session and calendar tests committed at 2f5e825653172ecfea2d514280c2171fd4770da9; results not yet verified. Full 026 History Studio, continuous date navigation fidelity, additional recovery authentication, exact artwork comparison, physical device, live cloud and external beta security gates remain outstanding. No production deployment or database changes authorised.

## Stage 4 acceptance checkpoint — 2026-12-08
- Stage 3B founder approved and merged via PR #26 at 71b56051bffff4b3075b11e6424cec8e7305602d; final exact-head workflow 47903861796 passed. Initial designs 019–021 and partial 026 accepted, not production deployed.
- Stage 4 original PR #27 superseded (do not merge). Reconciled draft PR #28 at 1b794af9f5f7b6dcd43bd7f215e8ae2d5d4a6637 passed workflow 47923933478; screenshot artifact 16106318735. Initial 023–028 implementations and synthetic regression checks passed; founder acceptance pending.
- Separate stacked PR #29 implements date-keyed reversible day wrap-up and habit skip/restore, independent of existing XP and credits, and foreground rollover checks. Candidate 2b9dbed810b6de39c281652459564825958823ef; workflow 47924476256 not yet verified complete.
- Outstanding: continuous date navigation parity, broader activity history, goal-linked rewards and safe redemption corrections, editorial art and reviewed content, universal undo, real screenshot import, true clock-transition and physical iOS tests, exact reference artwork, staging, live persistence, and external beta security. Retain all backlog items. No production or database changes approved. 022 remains deferred to 2.9.

## 2.8.0.1 internal integration — 2026-12-08
Founder approved exact candidate 3cb7d243d57aa4a825f990d029bb237420da0815 (PR #31, approval comment 7500925882); owner merge verified at eed7edfd3deedb927d37967742641a9d65dcc58b into release/2.8.0.1. Release application blob 36df52a4275d1f5f3b237e04b3f546f07674df0f matches approved candidate. Combined isolated workflow 47949606852 passed; targeted screenshot review artifact 16117911968. Initial implementations of 001–021 and 023–032 founder accepted for internal integration, not exhaustive design parity. PRs #27–30 superseded; do not merge separately. Next: isolated synthetic-data internal preview and physical iPhone/PWA validation; live cloud persistence, security, clinical review, backup/restore, exact artwork parity and unfinished advanced requirements remain outstanding. No production release or external beta approved. Retain health research within approved 2.8 programme and all parked ideas.
