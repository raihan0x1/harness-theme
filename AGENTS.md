# harness-theme

Themes for AI coding harnesses, compiled from one recipe per theme. Code, docs, and identifiers are English.

## Agent skills

### Issue tracker

Issues live in GitHub Issues for `raihan0x1/harness-theme`. See `docs/agents/issue-tracker.md`.

### Triage labels

Five canonical roles with default strings. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

### DeepSeek Harness theming

Token authority, gotchas, and how to verify a theme: `docs/agents/dsh-theming.md`.

### Generated files

`plugins/claude/hooks/palette.js` and `.d.ts` come from `recipes/` via `pnpm sync:claude`; `dist/` comes from `pnpm build`. CI fails when either is stale.
