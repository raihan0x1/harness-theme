# harness-theme

Themes for AI coding harnesses (Claude Code, Codex, DeepSeek Harness), compiled from one recipe per theme. Code, docs, and identifiers are English.

## Commands
- Typecheck: `pnpm typecheck` (`tsc --noEmit`)
- Test: `pnpm test` (`node --test tests/*.test.ts`)
- Build: `pnpm build` (`node scripts/build.ts`)
- Sync Claude plugin outputs: `pnpm sync:claude` (`node scripts/sync-claude.ts`)

## Map
- `recipes/` — source theme recipes (single source of truth for palette, typography, motif)
- `src/` & `src/harnesses/` — theme types and per-harness compilers (Claude, Codex, DSH)
- `plugins/claude/` — generated Claude Code plugin hooks & scenes
- [GLOSSARY.md](GLOSSARY.md) — domain vocabulary (Harness, Theme, Recipe, Series, Port, Package, Variant)
- [CODING_STANDARDS.md](CODING_STANDARDS.md) — review-time judgement standards
- [docs/agents/dsh-theming.md](docs/agents/dsh-theming.md) — DeepSeek Harness token authority, gotchas, and visual verification
- [docs/agents/tracker.md](docs/agents/tracker.md) — GitHub Issues workflow (`raihan0x1/harness-theme`)

## Repo Rules
- **Generated files must stay fresh:** `plugins/claude/hooks/palette.js` and `.d.ts` come from `recipes/` via `pnpm sync:claude`; `dist/` comes from `pnpm build`. CI fails when either is stale (`pnpm sync:claude && git diff --exit-code`).
- **Use canonical vocabulary:** follow [GLOSSARY.md](GLOSSARY.md) in code, docs, and PRs (`Harness`, `Theme`, `Recipe`, `Port`, `Package`, `Variant`).
