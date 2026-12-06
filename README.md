# life by you.
As much or as little as you want. A modular personal wellbeing and activity web app.

## Architecture
- `index.html`: application UI and client logic.
- `manifest.json` and icon files: installable web app identity.
- `sw.js`: service worker lifecycle.
- GitHub Pages: hosting; Supabase: authentication and persistence.

## Development
Repository baseline: 2.7.6 merged (production deployment not yet verified). The 2.7.7 branch is a partial security/reliability candidate, not production clearance. Run targeted synthetic checks with `node tests/security-regression-277.cjs`; set `BASELINE_HTML` to a trusted 2.7.6 source copy for source parity checks. The founder-approved [2.8 specification](docs/SPEC-2.8.md) and [acceptance gates](docs/ACCEPTANCE-2.8.md) define planned work, not implemented features. See [roadmap](ROADMAP.md), [backlog](BACKLOG.md), [engineering instructions](AGENTS.md), [testing](TESTING.md) and [security](SECURITY.md). Use separate branches and synthetic test data. Do not publish changes until reviewed. External beta readiness has not been verified.
