# Product backlog
Scope approval is not implementation, testing or deployment. Retain parked ideas when priorities change.
| ID | Item | Priority | Target/status |
|---|---|---|---|
| P01 | Adaptive dashboards, navigation and primary focus | High | 2.7.6 merged; 2.8 refinements planned |
| P02 | Menstrual-only experience and contextual education | High | 2.7.6 merged; 2.8 refinements planned |
| P03 | Private recovery, urges, reasons, reflections, milestones, non-punitive setbacks | High | 2.7.6 merged; 2.8 refinements planned |
| P04 | Optional quotes, tone, favourites, referenced facts | High | 2.7.6 merged; 2.8 refinements planned |
| P05 | Optional gamification and progress display | High | 2.7.6 partial; 2.8 completion planned |
| S01 | Security review, account isolation, authentication, sync, backup and recovery | Critical | 2.7.7 initial fixes and follow-up merged; live isolated-account and restore testing outstanding |
| S02 | Data export and deletion | High | Combined progress/profile/activity export merged; remaining server records, deletion and restore validation outstanding before beta sign-off |
| S03 | Biometric/privacy lock | Medium | Parked |
| S04 | Separate staging environment, synthetic accounts and full security/release verification | Critical | 2.8.4 after internal 2.8 development; mandatory before external beta |
| P06 | Friend profiles, individual/shared challenges, encouragement and shared goals | Medium | 2.9 (deferred from 2.7.8) |
| M01 | Opt-in Instagram Story templates for runs, activities and selected achievements | High | 2.9 (deferred from 2.7.9) |
| M02 | Transparent overlays, theme matching, route privacy, brand assets, PBs, weekly summaries and event countdowns | Medium | 2.9 |
| M03 | Marketing content and launch preparation | Medium | Planned |
| P07 | Fitness overhaul, Strava integration subject to terms | Medium | Parked |
| P08 | Native iOS, Apple Health, Garmin, Health Connect | Medium | Parked |
| P09 | Nutrition, food diary and deeper wellbeing | Medium | Parked |
| P10 | Secure private progress photos | Medium | Parked |
| P11 | Notifications, widgets, theme-specific icons and automatic light/dark | Medium | Parked |
| C01 | Brand clearance and commercial readiness | High | Outstanding |
| C02 | Closed beta, feedback and launch readiness | High | 2.8.5; staging and security gated |
| P12 | App-wide design overhaul | High | 2.8.0 app-wide source review and refinements implemented; actual browser/device verification pending |
| P13 | Dedicated Appearance settings | High | 2.8.0 candidate implemented; browser/device verification pending |
| P14 | Optional BMI calculator and historical trends | High | 2.8.1 |
| P15 | Referenced health educational library | High | 2.8.1; evidence gated |
| P16 | Physical recovery and subjective check-ins | High | 2.8.1 |
| P17 | Rules-based personal insights | High | 2.8.2; validation gated |
| P18 | Continuous personal recovery timer | Medium | Future refinement |
| P19 | Numerical physical readiness score | Medium | Parked pending validation |
| P20 | Barcode scanning and comprehensive food database | Medium | Future |
| P21 | Automated training plans | Medium | Parked pending validation |
| P22 | Custom challenges including 75 Hard-style routines | Medium | Parked; safety and scope review |
| P23 | Hydration correction and removal | High | 2.8.0 implemented and synthetic-tested; touch verification pending |
| P24 | Optional manual day completion and midnight rollover behaviour | Medium | Initial implementation in stacked PR #29; final verification and real-device rollover outstanding |
| P25 | Improve quote placement and easy switching between features | High | 2.8.0 first styling/navigation candidate; usability verification pending |
| P26 | Smart Import: optional file/text import, source mapping, preview, duplicate and conflict review, explicit save and provenance | High | 2.8.0 fictional CSV preview only; real imports gated on validation, privacy and security; screenshots and integrations remain proposed |
| M04 | Ethical sponsorships and partnerships | Medium | Future; restricted commercial planning |
| C03 | Subscription and pricing model | Medium | Commercial workstream |
No automatic sensitive-data sharing. Detailed security and commercial work belongs in restricted records.

## Design baseline follow-up — 2026-12-07
| ID | Item | Priority | Target/status |
|---|---|---|---|
| P27 | Implement and verify all 32 approved concepts against master register, including ly. assets, capsule navigation, floating switcher and independent settings | High | Proposed 2.8 visual follow-up/quality; exact version pending |
| P28 | Shared sliding date strip and calendar/timeline/year views | High | Design approved; implementation pending |
| P29 | Feature-specific empty states, guided onboarding and quiet motion | High | Design approved; implementation pending |
| P30 | Squad group photo, membership permissions and moderation | Medium | 2.9; design approved, security gated |
| P31 | Personal milestones, essential rewards and monthly/yearly reviews | Medium | Design approved; scope allocation pending |
| P32 | Optional rotating schedules, multiple routines and linked habits | Medium | Future scope/compatibility review |
| P33 | Optional calendar integration, additional auth, digital collectibles and partner benefits | Medium | Parked; security/commercial gates |
Existing P22/P24/P26 retain challenge, day completion and smart import scope; no implementation implied. See [register](docs/DESIGN-APPROVAL-REGISTER.md).

## Stage 4 acceptance checkpoint — 2026-12-08
- Stage 3B founder approved and merged via PR #26 at 71b56051bffff4b3075b11e6424cec8e7305602d; final exact-head workflow 47903861796 passed. Initial designs 019–021 and partial 026 accepted, not production deployed.
- Stage 4 original PR #27 superseded (do not merge). Reconciled draft PR #28 at 1b794af9f5f7b6dcd43bd7f215e8ae2d5d4a6637 passed workflow 47923933478; screenshot artifact 16106318735. Initial 023–028 implementations and synthetic regression checks passed; founder acceptance pending.
- Separate stacked PR #29 implements date-keyed reversible day wrap-up and habit skip/restore, independent of existing XP and credits, and foreground rollover checks. Candidate 2b9dbed810b6de39c281652459564825958823ef; workflow 47924476256 not yet verified complete.
- Outstanding: continuous date navigation parity, broader activity history, goal-linked rewards and safe redemption corrections, editorial art and reviewed content, universal undo, real screenshot import, true clock-transition and physical iOS tests, exact reference artwork, staging, live persistence, and external beta security. Retain all backlog items. No production or database changes approved. 022 remains deferred to 2.9.

## 2.8.0.1 internal integration — 2026-12-08
Founder approved exact candidate 3cb7d243d57aa4a825f990d029bb237420da0815 (PR #31, approval comment 7500925882); owner merge verified at eed7edfd3deedb927d37967742641a9d65dcc58b into release/2.8.0.1. Release application blob 36df52a4275d1f5f3b237e04b3f546f07674df0f matches approved candidate. Combined isolated workflow 47949606852 passed; targeted screenshot review artifact 16117911968. Initial implementations of 001–021 and 023–032 founder accepted for internal integration, not exhaustive design parity. PRs #27–30 superseded; do not merge separately. Next: isolated synthetic-data internal preview and physical iPhone/PWA validation; live cloud persistence, security, clinical review, backup/restore, exact artwork parity and unfinished advanced requirements remain outstanding. No production release or external beta approved. Retain health research within approved 2.8 programme and all parked ideas.
