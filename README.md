<p align="center">
  <img src="docs/preview.svg" width="880" alt="Cat Notebook light and dark palettes: sage paper with black ink and an orange stabilo accent, then warm charcoal with cream ink">
</p>
<h1 align="center">harness-theme</h1>
<p align="center">
  <em>One recipe per theme, compiled for every AI coding harness that can render it.</em>
</p>
<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-111111?style=flat-square" alt="MIT license"></a>
  <a href="https://github.com/raihan0x1/harness-theme/stargazers"><img src="https://img.shields.io/github/stars/raihan0x1/harness-theme?style=flat-square&color=111111&label=stars" alt="GitHub stars"></a>
  <a href="https://github.com/raihan0x1/harness-theme/commits/main"><img src="https://img.shields.io/github/last-commit/raihan0x1/harness-theme?style=flat-square&color=111111&label=last%20commit" alt="Last commit"></a>
</p>
<p align="center">
  <strong>5 Recipes &middot; 3 harnesses &middot; 28 DSH tokens &middot; 0 app files patched</strong><br>
  <sub>Liang Hamster, Atap Kampung, Kolam Koi, Satu Garis, and Cat Notebook.</sub>
</p>

---

## Why harness-theme?

Most themes are one app, one fork, one dead branch when the app updates. Here a theme is a **Recipe** — semantic colours, identity, motifs — and the compiler maps it onto each harness's own token vocabulary:

- **Write it once.** A theme is one file of semantic roles (`surface0`–`surface3`, `ink*`, `accent`, `danger`, `success`, `warning`, `border*`), validated before it compiles: every role, both Variants, six-digit hex or the build stops.
- **Native per harness, not a skin.** DeepSeek Harness gets `--dsw-alias-*` overrides through `ctx.theme.overrideTokens`, scoped to the plugin and disposed with it. Claude Desktop gets a plugin that calls `$.theme.set`. No patching, no CDP injection.
- **Honest about limits.** DSH cannot set fonts, so the Recipe does not pretend to; Antigravity's desktop app has no theming surface, so it is a quarantined experimental patcher, not a port ([ADR-0002](docs/adr/0002-antigravity-experimental-patcher.md)).
- **Notebook paper first.** Cat Notebook is sage paper, black ink, an orange stabilo accent, and four chibi cats — ported from the original Claude Desktop theme.

## Themes

| Theme | `/look` name in Claude | What it is |
| :--- | :--- | :--- |
| **Liang Hamster** | `hamster` | A hamster burrow under sunflowers. |
| **Atap Kampung** | `atap` | Village rooftops, laundry, a kite, two cats. |
| **Kolam Koi** | `koi` | A koi pond seen from above. |
| **Satu Garis** | `garis` | A cat and its yarn in one pen line. |
| **Cat Notebook** | `cat` | Sage notebook paper with four chibi cats. |

In Claude Desktop each scene acts out what Claude is doing: working, running a tool, finishing, asking, or failing. The other harnesses take the palette only.

## Ports

| Harness | Port | Installs as | From the Recipe |
| :--- | :--- | :--- | :--- |
| **DeepSeek Harness** | `dist/dsh/<theme>` | bundle — **Plugins → Add plugin** | yes |
| **Claude Desktop / Claude Code** | [`plugins/claude`](plugins/claude) | plugin — marketplace `raihan0x1/harness-theme` | palette only; artwork hand-written |
| **Antigravity** | — | planned: experimental patcher | — |
| **Codex** | `dist/codex/<theme>` | import string, Settings → Appearance | yes |

## Quick Start

### DeepSeek Harness

```bash
pnpm install
pnpm build
```

Open **Plugins → Add plugin**, pick a folder in `dist/dsh/`, then start a new session. The bundle overrides the alias tokens it knows — backgrounds, borders, brand, labels, states — plus `--dsw-specific-sidebar-fill`, for both Variants.

### Claude Desktop / Claude Code

```
/plugin install cat-notebook --marketplace raihan0x1/harness-theme
```

The plugin keeps its first name, `cat-notebook`, and carries every theme. It starts on Liang Hamster; `/look atap` switches. It paints the **Code** tab only. Colours come from the Recipes; the scenes are drawn by hand in `plugins/claude/hooks/scenes/`.

## CLI

```bash
npx harness-theme              # pick a theme and a harness
npx harness-theme list
npx harness-theme apply cat-notebook --harness dsh
```

`dsh` builds the bundle and prints the directory to pick in **Plugins → Add plugin**; `codex`
prints both import strings; `claude` prints the marketplace command.

## How it works

```
recipes/cat-notebook.ts  ──compile(recipe, 'dsh')──▶  dist/dsh/cat-notebook/
        Recipe                                            Package
```

| File | Job |
| :--- | :--- |
| [`src/recipe.ts`](src/recipe.ts) | The Recipe contract and its validator: every role, both Variants, hex only. |
| [`src/compile.ts`](src/compile.ts) | `compile(recipe, harness)` — one seam, returns the Package plus the tokens it applied. |
| [`src/harnesses/dsh.ts`](src/harnesses/dsh.ts) | Maps the palette onto 28 DSH tokens and emits `package.json`, `index.js`, `client.js`, `cordis.patch.yml`, `locale/en.json`, `docs/DETAIL.md`, `icon.svg`. |
| [`src/harnesses/codex.ts`](src/harnesses/codex.ts) | Emits two `codex-theme-v1:` import strings, one per Variant. |
| [`src/harnesses/claude.ts`](src/harnesses/claude.ts) | Emits the anchor module the hand-written Claude plugin imports (`pnpm sync:claude`). |
| [`recipes/`](recipes) | One file per Theme. Adding a theme is one recipe and one line in `recipes/index.ts`; its Claude scene is one file and one entry in `looks.ts`. |

---

## Reference

<details>
<summary><strong>DSH token map</strong> — 15 tokens, both Variants, from one palette</summary>

| DSH token | Recipe role |
| :--- | :--- |
| `--dsw-alias-bg-base` | `surface0` |
| `--dsw-alias-bg-layer-1` | `surface1` |
| `--dsw-alias-bg-layer-2` | `surface2` |
| `--dsw-alias-bg-layer-3` | `surface3` |
| `--dsw-alias-bg-overlay` | `surface3` |
| `--dsw-alias-border-l1` | `border` |
| `--dsw-alias-border-l2` | `borderStrong` |
| `--dsw-alias-border-l3` | `borderStrong` |
| `--dsw-alias-brand-primary` | `ink` |
| `--dsw-alias-brand-primary-new-colorprimary-new-color` | `accent` |
| `--dsw-alias-label-primary` | `ink` |
| `--dsw-alias-label-secondary` | `inkSecondary` |
| `--dsw-alias-label-tertiary` | `inkMuted` |
| `--dsw-alias-label-caption` | `inkMuted` |
| `--dsw-alias-state-error-primary` | `danger` |
| `--dsw-alias-state-idle-primary` | `inkMuted` |
| `--dsw-alias-state-success-primary` | `success` |
| `--dsw-alias-state-warn-primary` | `warning` |
| `--dsw-alias-state-business-primary` | `accent` |
| `--dsw-alias-button-info-fill` | `accent` |
| `--dsw-alias-button-info-hover` | `accent` |
| `--dsw-alias-link` | `accent` |
| `--dsw-alias-markdown-code-block` | `surface2` |
| `--dsw-alias-markdown-inline-code` | `surface2` |
| `--dsw-alias-card-fill` | `surface2` |
| `--dsw-specific-sidebar-fill` | `surface1` |
| `--dsw-specific-input-major` | `surface2` |
| `--dsw-specific-sidebar-tint` | `tint` (optional) |

A third optional role, `tint` (`#RRGGBBAA`), replaces the blue-leaning wash macOS lays over the sidebar so the column reads as paper instead of cool grey.

Two tokens surprise people. `--dsw-alias-brand-primary` is DSH's monochrome brand **ink** — near-black in light, near-white in dark — so it takes `ink`, never the accent. The accent the interface actually paints lives on `state-business-primary`, `button-info-*` and `link`; and `--dsw-alias-label-tertiary` is the token DSH reaches for muted text, so `inkMuted` goes there.

</details>

<details>
<summary><strong>Commands</strong> — build, test, typecheck</summary>

```bash
pnpm install      # node >= 22.18, TypeScript runs directly through node
pnpm test         # node --test tests/*.test.ts
pnpm typecheck    # tsc --noEmit
pnpm build        # writes dist/dsh/<theme>/
```

</details>

<details>
<summary><strong>Design decisions</strong> — the vocabulary and the two boundaries</summary>

- [`GLOSSARY.md`](GLOSSARY.md) — **Harness**, **Theme**, **Recipe**, **Series**, **Port**, **Package**, **Variant**.
- [`docs/adr/0001-one-recipe-per-theme.md`](docs/adr/0001-one-recipe-per-theme.md) — one recipe per theme, compiled per harness.
- [`docs/adr/0002-antigravity-experimental-patcher.md`](docs/adr/0002-antigravity-experimental-patcher.md) — Antigravity stays a quarantined patcher, never a normal port.

</details>

<details>
<summary><strong>Roadmap</strong> — what is deliberately not here yet</summary>

- `locale/en.json` and a detail document so the DSH plugin lists with a real title and description instead of the package name.
- The Antigravity patcher: compile CSS and motif, patch with a verified backup, refuse when the asar integrity fuse is on.
- Codex: a `codex-theme-v1` import string from the same palette.

</details>

---

## License

[MIT](LICENSE) — Built by [Raihan Hidayatullah Djunaedi](https://github.com/raihan0x1).

<a href="https://www.star-history.com/#raihan0x1/harness-theme&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=raihan0x1/harness-theme&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=raihan0x1/harness-theme&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=raihan0x1/harness-theme&type=Date" />
  </picture>
</a>
