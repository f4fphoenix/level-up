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
