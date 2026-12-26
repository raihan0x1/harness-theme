# Coding Standards

Review-time judgement calls for `harness-theme`. Mechanical checks live in `pnpm typecheck` (`tsc --noEmit`) and `pnpm test`.

- **Single source of truth in recipes:** keep palette hexes, tint values, and motif metadata inside `recipes/`; never hand-edit generated files under `dist/` or `plugins/claude/hooks/palette.{js,d.ts}`.
- **Validate compiler boundaries strictly:** reject malformed hex colors, missing variant keys, or unsupported harness IDs loudly with explicit errors instead of falling back silently.
- **Keep harness compilers pure and deterministic:** given one `Recipe`, a compiler should emit identical output bytes across runs so `git diff --exit-code` in CI stays deterministic.
- **Preserve visual contrast across both variants:** verify every new `Recipe` or token mapping in both `light` and `dark` variants (and follow [docs/agents/dsh-theming.md](docs/agents/dsh-theming.md) for DSH accent and sidebar tint rules).
- **Keep README token tables synchronized:** whenever a compiler adds or renames mapped tokens, update README documentation and let the token-table test verify parity.
