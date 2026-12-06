# Testing and release checklist
- Review current baseline and branch diff; use synthetic data.
- Verify syntax and automated regression checks; record exact counts and failures.
- Check existing records/settings, migration compatibility, all themes and mobile widths.
- Test single-feature and mixed-feature navigation, cycle predictions and private goals; ensure private information is not shared.
- Verify actual authentication, cross-account access, sync and recovery in an isolated environment before external beta.
- Test on actual iOS/Safari and installed web app, not just Chromium.
- Document known limitations, rollback plan and any database migration.
- Open a PR; owner approves before merge and production deployment. Verify deployed version separately.
Documentation-only changes require diff review; they do not constitute application regression or security testing.

## 2.7.7 targeted checks
Run `node tests/security-regression-277.cjs` on the candidate. Set `BASELINE_HTML` to a trusted 2.7.6 `index.html` for source parity checks; without it those checks are self-comparisons, not evidence of baseline parity. The initial run used the actual main branch as baseline and passed 29/29 in a synthetic JS environment. These tests do not establish browser, live account isolation, backup/restore, complete export/deletion, or security clearance. All original regression and beta gates remain mandatory. Reverting this client-only branch requires no database rollback.

## 2.7.7 follow-up 1
33/33 targeted synthetic checks passed, including combined export, malformed progress, invalid save acknowledgement and account-switch export cancellation. Actual browser/iOS, staging auth and isolation, server restore and deletion tests remain required. No production database changes. Detailed findings remain private.

Final PR #14 review: 33/33 targeted checks rerun against the committed candidate and actual 2.7.6 source baseline; service worker syntax passed. This supports internal release review only, not full security clearance. Staging and full verification are scheduled in 2.8.4 after internal development and before 2.8.5 external beta. Existing test requirements remain in force.

## 2.8.0 first visual candidate
33/33 existing synthetic security/feature regression tests and 37 synthetic visual navigation assertions passed. Run `node tests/visual-280.cjs` and the existing security regression harness against the 2.7.7 baseline. No browser rendering or real-device test claimed. Full visual page audit, contrast/touch target checks and all other gates remain required.

## 2.8.0 additional passes
Run `node tests/hydration-280.cjs` and `node tests/smart-import-280.cjs` alongside visual and security regression harnesses. Smart Import is a fictional CSV preview only; no persistent writes or external processing. Actual touch, browser accessibility and eventual real-import validation remain gates.

Final candidate review: 127/127 synthetic checks (33 core, 37 navigation, 39 hydration/chart, 18 import preview) rerun against latest application source and main baseline. All 168 selected CSS palette pairs across 21 themes meet 4.5:1 after minor muted-text adjustments. Browser runtime verification blocked by source transfer/network access; no rendered visual or actual iOS clearance asserted. PR remains draft pending verification or explicit owner acceptance of internal testing limitations. All external beta security gates retained.

## 2.8.0 internal release review
Final application revision e31a682624fa4b6f84a443fa0db29b19a3a02935: 127/127 synthetic checks passed, and 168/168 calculated palette contrast pairs passed across 21 themes after five muted-text corrections. Application and service worker syntax passed. App-wide source styling review is not rendered browser verification. Owner explicitly accepts outstanding browser and iPhone tests for internal testing only. Full security, privacy, staging, clinical and external beta gates remain unchanged. Smart Import remains a fictional preview without writes. Owner must merge separately; deployment must be verified after merge.
