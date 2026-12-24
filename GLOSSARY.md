# Harness Theme

A family of original visual themes for AI coding harnesses, plus the tooling that compiles each theme into a package for every harness that can render it.

## Language

**Harness**:
An AI coding application that can display a theme: Claude Code, Codex, DeepSeek Harness (DSH), or Antigravity.
_Avoid_: app, editor, IDE, target, platform. "DeepSeek Harness" is the name of one **Harness**, never the category.

**Theme**:
One visual character — palette, typography, motif, and behaviour — independent of any **Harness**.
_Avoid_: skin, mod, preset.

**Recipe**:
The source definition of one **Theme** — semantic tokens, typography, and motif — from which a compiler derives each **Package**.
_Avoid_: config, theme file, spec.

**Series**:
The skeleton its **Themes** share, so a theme is recognisable before its name is read. *Notebook* is paper, ink, one accent, one animal; *living-scene* is a place whose animals act out what the **Harness** is doing.
_Avoid_: collection, family, set.

**Port**:
The expression of one **Theme** inside one **Harness**, under that harness's limits. A **Port** is not a new **Theme**.
_Avoid_: adapter, version, build.

**Package**:
The artifact installed into one **Harness** for one **Port**: a plugin, a VSIX, an import string, or a bundle.
_Avoid_: artifact, mod. "Bundle" is the DSH form of a **Package**.

**Variant**:
The light or dark rendering of one **Theme**.
_Avoid_: mode, scheme.
