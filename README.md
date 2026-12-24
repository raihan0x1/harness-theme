<p align="center">
  <img src="https://raw.githubusercontent.com/raihan0x1/harness-theme/main/docs/logo.png" width="72" alt="A hamster holding a sunflower seed">
</p>
<h1 align="center">harness-theme</h1>
<p align="center">
  <em>Living themes for Claude Code, with the same colors in Codex and DeepSeek Harness.</em>
</p>
<p align="center">
  <a href="https://github.com/raihan0x1/harness-theme/actions/workflows/ci.yml"><img src="https://github.com/raihan0x1/harness-theme/actions/workflows/ci.yml/badge.svg?style=flat-square" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-111111?style=flat-square" alt="MIT license"></a>
  <a href="https://github.com/raihan0x1/harness-theme/commits/main"><img src="https://img.shields.io/github/last-commit/raihan0x1/harness-theme?style=flat-square&color=111111&label=last%20commit" alt="Last commit"></a>
</p>
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/raihan0x1/harness-theme/main/docs/hero-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/raihan0x1/harness-theme/main/docs/hero-light.png">
    <img src="https://raw.githubusercontent.com/raihan0x1/harness-theme/main/docs/hero-light.png" width="880" alt="Liang Hamster in a Claude Code window: a hamster eating a seed under sunflowers on the left of the chat, and a burrow with a sleeping hamster and one in a wheel on the right">
  </picture>
</p>
<p align="center">
  <strong>5 themes &middot; light and dark &middot; 3 harnesses &middot; 0 app files patched</strong><br>
  <sub>Each theme is one Recipe. The compiler turns it into what each app accepts.</sub>
</p>

---

## Quick Start

In a Claude Code session:

```
/plugin install cat-notebook --marketplace raihan0x1/harness-theme
```

Start a new session in the **Code** tab of Claude Desktop. It opens on Liang Hamster. Switch any time, and your choice is remembered:

```
/look atap
```

The plugin keeps its first name, `cat-notebook`, and carries all five themes. The terminal keeps its own colors. For Codex and DeepSeek Harness, see [Other harnesses](#other-harnesses).

## The scene follows the work

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/raihan0x1/harness-theme/main/docs/moments-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/raihan0x1/harness-theme/main/docs/moments-light.png">
    <img src="https://raw.githubusercontent.com/raihan0x1/harness-theme/main/docs/moments-light.png" width="880" alt="Four themes across five moments: waiting, running a tool, asking you, finished, and something failed. The hamster opens a laptop, raises a paw, throws seeds, or holds its head">
  </picture>
</p>

A glance at the corner tells you whether Claude is still working, needs an answer, or hit an error. Clicking the bare backdrop makes the hero hop. A chime marks the end of a turn; the speaker button in the session title turns it off. Reduced motion in your system settings holds every scene still.

## Themes

| `/look` | Theme | Scene |
| :--- | :--- | :--- |
| `hamster` | **Liang Hamster** | A hamster under sunflowers, and its burrow. Shown at the top. |
| `atap` | **Atap Kampung** | Village rooftops, laundry, a kite, two cats. |
| `koi` | **Kolam Koi** | A koi pond with lotus pads and a bamboo fountain. |
| `garis` | **Satu Garis** | A cat, a kitten and a ball of yarn in one pen line. |
| `cat` | **Cat Notebook** | Sage notebook paper with four chibi cats. |

### Atap Kampung

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/raihan0x1/harness-theme/main/docs/atap-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/raihan0x1/harness-theme/main/docs/atap-light.png">
    <img src="https://raw.githubusercontent.com/raihan0x1/harness-theme/main/docs/atap-light.png" width="880" alt="Atap Kampung: a cat flying a kite from a tiled roof, and a village with a water tank, laundry and sparrows">
  </picture>
</p>

### Kolam Koi

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/raihan0x1/harness-theme/main/docs/koi-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/raihan0x1/harness-theme/main/docs/koi-light.png">
    <img src="https://raw.githubusercontent.com/raihan0x1/harness-theme/main/docs/koi-light.png" width="880" alt="Kolam Koi: a cat on stones beside a pond with koi, lotus pads and a bamboo fountain">
  </picture>
</p>

### Satu Garis

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/raihan0x1/harness-theme/main/docs/garis-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/raihan0x1/harness-theme/main/docs/garis-light.png">
    <img src="https://raw.githubusercontent.com/raihan0x1/harness-theme/main/docs/garis-light.png" width="880" alt="Satu Garis: a cat, a kitten and a ball of yarn drawn on one continuous line">
  </picture>
</p>

<p align="center"><sub>Images are rendered from the plugin's own drawings and palettes in a mock window. They follow your GitHub light or dark mode.</sub></p>

## Why harness-theme?

- **One file of colors per theme.** A Recipe names roles such as `surface0`, `ink` and `accent` for light and dark. A missing role or a malformed hex value stops the build.
- **Only official theming surfaces.** Claude gets a plugin that calls `$.theme.set`. DeepSeek Harness gets token overrides scoped to its plugin. Codex gets import strings. No app file is modified.
- **Text you can read.** Tests check text contrast in both modes of every theme.
- **Built around the chat.** The hero stays whole beside the sidebar. The rest of the scene shrinks with the window and hides when there is no room.

## Other harnesses

These take the colors only; the scenes belong to Claude Code.

| Harness | What you get | Where it goes |
| :--- | :--- | :--- |
| **Claude Code** (Desktop) | [`plugins/claude`](plugins/claude) | `/plugin install`, as above |
| **DeepSeek Harness** | `dist/dsh/<theme>/` | **Plugins → Add plugin**, then a new session |
| **Codex** | `dist/codex/<theme>/` | **Settings → Appearance → Import**, one string per mode |

Build them from a clone, with Node 22.18 or newer:

```bash
git clone https://github.com/raihan0x1/harness-theme.git
cd harness-theme && pnpm install
node bin/harness-theme.ts                                # pick from a list
node bin/harness-theme.ts apply kolam-koi --harness dsh  # or codex, claude
```

---

## Reference

<details>
<summary><strong>How it works</strong>: one Recipe in, one Package per harness out</summary>

```
                     ┌─▶ dist/dsh/kolam-koi/      plugin bundle
recipes/kolam-koi.ts ┼─▶ dist/codex/kolam-koi/    import strings
                     └─▶ plugins/claude/          palette, plus a scene drawn by hand
```

| File | Job |
| :--- | :--- |
| [`recipes/`](recipes) | One file per theme. |
| [`src/recipe.ts`](src/recipe.ts) | The Recipe contract and its validator. |
| [`src/compile.ts`](src/compile.ts) | `compile(recipe, harness)` returns the Package. |
| [`src/harnesses/`](src/harnesses) | One file per harness. |
| [`plugins/claude/hooks/scenes/`](plugins/claude/hooks/scenes) | The drawings. |

</details>

<details>
<summary><strong>Adding a theme</strong>: one Recipe, one optional scene</summary>

1. Add `recipes/<theme>.ts` and list it in `recipes/index.ts`. That covers Codex and DeepSeek Harness.
2. For Claude, draw a scene in `plugins/claude/hooks/scenes/` and add an entry to `plugins/claude/hooks/looks.ts`.
3. Run `pnpm sync:claude` and commit the generated palette. CI fails when it is stale.

</details>

<details>
<summary><strong>DeepSeek Harness token map</strong>: 28 DSH tokens from one palette</summary>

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

The optional role `tint` (`#RRGGBBAA`), replaces the blue-leaning wash macOS lays over the sidebar so the column reads as paper instead of cool grey.

Two tokens surprise people. `--dsw-alias-brand-primary` is DSH's monochrome brand **ink**, near-black in light and near-white in dark, so it takes `ink`, never the accent. The accent the interface actually paints lives on `state-business-primary`, `button-info-*` and `link`; and `--dsw-alias-label-tertiary` is the token DSH reaches for muted text, so `inkMuted` goes there.

</details>

<details>
<summary><strong>Development</strong>: test, typecheck, build</summary>

```bash
pnpm test         # node --test tests/*.test.ts
pnpm typecheck    # tsc --noEmit
pnpm build        # writes dist/
pnpm sync:claude  # writes the Claude plugin's palette
claude plugin test plugins/claude
```

- [`GLOSSARY.md`](GLOSSARY.md): Harness, Theme, Recipe, Series, Port, Package, Variant.
- [ADR-0001](docs/adr/0001-one-recipe-per-theme.md): one Recipe per theme, compiled per harness.
- [ADR-0002](docs/adr/0002-antigravity-experimental-patcher.md): Antigravity has no theming surface, so it would need a separate experimental patcher. It is not built yet.

</details>

---

## License

[MIT](LICENSE). Built by [Raihan Hidayatullah Djunaedi](https://github.com/raihan0x1).

<a href="https://www.star-history.com/#raihan0x1/harness-theme&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=raihan0x1/harness-theme&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=raihan0x1/harness-theme&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=raihan0x1/harness-theme&type=Date" />
  </picture>
</a>
