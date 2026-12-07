# Roadmap
Founder-approved direction 2026-12-06. Implementation, evidence, security and release approvals remain separate; release gates override dates.
| Target | Scope | Status |
|---|---|---|
| Foundation | Documentation and review workflow | Merged (PR #1) |
| 2.7.6 | Personal Experience Update | Merged (PR #2); live deployment verification outstanding |
| 2.7.7 | Security, privacy, authentication and data reliability | Initial candidate and follow-up merged (PRs #13 and #14); remaining security and data ownership gates outstanding |
| 2.8.0 | Visual experience and design system | Internal release candidate; 127 synthetic and 168 palette contrast checks passed; owner accepts outstanding browser/device verification for internal testing only |
| 2.8.0.1 | Visual Fidelity Update (LY-UX-PLAN-001) | Stages 0–3A integrated (Stage 0 harness on main); Stage 3B draft PR #26 in acceptance testing; production unchanged |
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
