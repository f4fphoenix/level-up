# Roadmap
Founder-approved direction 2026-12-06. Implementation, evidence, security and release approvals remain separate; release gates override dates.
| Target | Scope | Status |
|---|---|---|
| Foundation | Documentation and review workflow | Merged (PR #1) |
| 2.7.6 | Personal Experience Update | Merged (PR #2); live deployment verification outstanding |
| 2.7.7 | Security, privacy, authentication and data reliability | Initial candidate and follow-up merged (PRs #13 and #14); remaining security and data ownership gates outstanding |
| 2.8.0 | Visual experience and design system | Internal release candidate; 127 synthetic and 168 palette contrast checks passed; owner accepts outstanding browser/device verification for internal testing only |
| 2.8.0.1 | Visual Fidelity Update (LY-UX-PLAN-001) | Initial stages 0–5 integrated via PR #31; internal preview and device validation pending; production unchanged |
| 2.8.1 | Evidence-based health, education and optional BMI | Scope approved; evidence review pending |
| 2.8.2 | Optional validated personal insights | Scope approved; rule validation pending |
| 2.8.3 | Quality, accessibility and refinement | Planned |
| 2.8.4 | Separate staging environment, full security verification and release validation | Deferred until after 2.8.0–2.8.3 development; mandatory before external beta |
| 2.8.5 | Closed beta | Staging, security, clinical and owner approval gated |
| 2.9 | Optional social experience and sharing (formerly 2.7.8/2.7.9) | Deferred, not cancelled |
| 3.0 | Native iOS exploration | Future |
See [2.8 specification](docs/SPEC-2.8.md) and [acceptance gates](docs/ACCEPTANCE-2.8.md).
Internal 2.8 development may proceed using synthetic data and separate branches. Do not enable unverified sensitive-data functionality or invite external users to enter sensitive information. Production database changes require separate owner approval. No security gate is waived.
Maintain three workstreams: product, security/commercial readiness, marketing/growth. Keep confidential details in restricted project records.

## UX baseline supplement — 2026-12-07
All 32 design concepts approved; [implementation specification](docs/UX-IMPLEMENTATION-001.md) defines proposed work packages and visual gates. Retain existing release sequence and scope; 2.8.0.1 sequence approved by owner; gated expansions retain their existing allocations. No change to external beta gates or 2.9 deferrals.

## Candidate integration checkpoint — 2026-12-08
- Stage 0 PR #19 merged to main; Stage 1 PR #20 and Stage 2 PR #21 integrated into release/2.8.0.1. Stage 2 merge c1e46dc8dd766bbb16fa8a3af9bbac6fa0d115b3.
- Stage 3A designs 013–018 implemented in draft PR #22; final expanded acceptance workflows pending at checkpoint. Stage 3B remains planned. No new production release or database migration authorised.
- Preserve all parked ideas, including optional BMI (2.8.1), configurable challenge tracking, wearable integrations and opt-in social sharing. Existing clinical, privacy, staging and security gates remain mandatory.

## Stage 3B reconciliation — 2026-12-08
Stage 3A (013–018) founder-approved and integrated by PR #22, merge 3d8ed235e5345834f2d04f084824bbcb7876d894, final workflow 47893582120 passed. Stage 3B draft PR #26 contains 019–021 initial implementations and the shared sliding date component (partial 026); refined candidate 101e834b3e1bb60eb9756941da9571af720537e2 passed isolated workflow 47896997614. Expanded emotion, backup representation, stale-session and calendar tests committed at 2f5e825653172ecfea2d514280c2171fd4770da9; results not yet verified. Full 026 History Studio, continuous date navigation fidelity, additional recovery authentication, exact artwork comparison, physical device, live cloud and external beta security gates remain outstanding. No production deployment or database changes authorised.

## Stage 4 acceptance checkpoint — 2026-12-08
- Stage 3B founder approved and merged via PR #26 at 71b56051bffff4b3075b11e6424cec8e7305602d; final exact-head workflow 47903861796 passed. Initial designs 019–021 and partial 026 accepted, not production deployed.
- Stage 4 original PR #27 superseded (do not merge). Reconciled draft PR #28 at 1b794af9f5f7b6dcd43bd7f215e8ae2d5d4a6637 passed workflow 47923933478; screenshot artifact 16106318735. Initial 023–028 implementations and synthetic regression checks passed; founder acceptance pending.
- Separate stacked PR #29 implements date-keyed reversible day wrap-up and habit skip/restore, independent of existing XP and credits, and foreground rollover checks. Candidate 2b9dbed810b6de39c281652459564825958823ef; workflow 47924476256 not yet verified complete.
- Outstanding: continuous date navigation parity, broader activity history, goal-linked rewards and safe redemption corrections, editorial art and reviewed content, universal undo, real screenshot import, true clock-transition and physical iOS tests, exact reference artwork, staging, live persistence, and external beta security. Retain all backlog items. No production or database changes approved. 022 remains deferred to 2.9.

## 2.8.0.1 internal integration — 2026-12-08
Founder approved exact candidate 3cb7d243d57aa4a825f990d029bb237420da0815 (PR #31, approval comment 7500925882); owner merge verified at eed7edfd3deedb927d37967742641a9d65dcc58b into release/2.8.0.1. Release application blob 36df52a4275d1f5f3b237e04b3f546f07674df0f matches approved candidate. Combined isolated workflow 47949606852 passed; targeted screenshot review artifact 16117911968. Initial implementations of 001–021 and 023–032 founder accepted for internal integration, not exhaustive design parity. PRs #27–30 superseded; do not merge separately. Next: isolated synthetic-data internal preview and physical iPhone/PWA validation; live cloud persistence, security, clinical review, backup/restore, exact artwork parity and unfinished advanced requirements remain outstanding. No production release or external beta approved. Retain health research within approved 2.8 programme and all parked ideas.
