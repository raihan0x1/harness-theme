# harness-theme

Themes for AI coding harnesses, compiled from one recipe per theme.

A theme is written once — a **Resep** of semantic colours, identity, and motifs — and compiled into a **Paket** for each harness that can render it. The first one is **Cat Notebook**: sage notebook paper, black ink, and an orange stabilo accent, ported from the Indonesian "Buku Kucing" Claude Desktop theme.

## Status

| Harness | Port | How it installs |
| --- | --- | --- |
| DeepSeek Harness | `dist/dsh/cat-notebook` | bundle, **Plugins → Add plugin** |
| Antigravity | — | planned: experimental patcher |
| Claude Code | — | planned |
| Codex | — | planned |

## Install on DeepSeek Harness

```bash
pnpm install
pnpm build
```

Then open **Plugins → Add plugin** and pick `dist/dsh/cat-notebook`. Start a new session to see it.

The generated bundle overrides 14 `--dsw-alias-*` tokens for both light and dark palettes through `ctx.theme.overrideTokens`, so it follows whichever scheme the app is in and restores the defaults when the plugin is removed.

## How it works

- `themes/<id>.ts` — the Resep: two palettes (light and dark) of the same semantic roles (`surface0`–`surface3`, `ink*`, `accent`, `danger`, `success`, `warning`, `border*`).
- `src/compile.ts` — `compile(recipe, harness)` returns the Paket: rendered files plus the token map it applied.
- `src/harnesses/dsh.ts` — maps the palette onto DSH's alias tokens and emits a bundle: `package.json`, `index.js`, `client.js`, `cordis.patch.yml`.

Adding a theme is one recipe file and one line in `themes/index.ts`. Adding a harness is one mapper.

## Commands

```bash
pnpm test        # node --test
pnpm typecheck   # tsc --noEmit
pnpm build       # writes dist/dsh/<theme>/
```

## Docs

- [GLOSSARY.md](GLOSSARY.md) — Harness, Tema, Resep, Port, Paket, Varian.
- [ADR-0001](docs/adr/0001-one-recipe-per-theme.md) — one recipe per theme, compiled per harness.
- [ADR-0002](docs/adr/0002-antigravity-experimental-patcher.md) — Antigravity stays a quarantined patcher.
