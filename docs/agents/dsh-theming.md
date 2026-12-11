# DSH theming

Where the DeepSeek Harness theme contract lives, and the traps.

## Paths

Inside the installed app: `/Applications/DeepSeek Harness.app/Contents/Resources/app.asar/dsh/node_modules/`.

| Path | What it is |
| :--- | :--- |
| `@deepseek-ai/dsh-client-ui-theme/src/styles/design-platform.css` | The token authority: every `--dsw-alias-*` and `--dsw-specific-*`, per variant. |
| `@deepseek-ai/dsh-client-ui-theme/src/client/index.ts` | `ThemeDefinition`, `register`, `overrideTokens`, `setTheme`, `ctx.theme`. |
| `@deepseek-ai/dsh-agent-preset/skills/dsh-doc/references/` | `ui-plugin.md`, `host-plugin.md`, `practices.md`. |

The file-read tool opens explicit paths inside `app.asar`; shell tools cannot traverse it.

## Gotchas

- `--dsw-alias-brand-primary` is monochrome ink (near-black in light, near-white in dark), not an accent. The accent the UI paints lives on `state-business-primary`, `button-info-*`, and `link`.
- `--dsw-alias-label-tertiary` is the muted-text token. `state-idle-primary` is a status colour and barely used.
- macOS lays a blue `color-mix` over the sidebar through `--dsw-specific-sidebar-tint`; override it or the column reads cool grey.
- `ctx.theme.overrideTokens(source, { [token]: { light, dark } })` stacks a layer over the active theme. Return its disposer from `ctx.effect`.
- No completeness validation exists: an unpainted surface silently keeps the built-in palette.

## Verifying a theme

`orca computer get-app-state --app com.deepseek.dsh --json` returns `result.screenshot.path`; sample it with `convert image.png -format '%[pixel:p{x,y}]' info:`. The app ignores synthetic clicks on its own web UI, so navigation needs the user while screenshots do not.

`install_bundle`'s result (`application`, `warnings`) answers whether a change is live. `list_plugins` returns the whole profile (200+ entries); use `list_bundles` when the bundle is the question.
