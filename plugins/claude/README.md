# Living-scene themes for Claude Code

Five themes for the **Code** tab in the Claude Desktop app, each in light and dark. The plugin is called `cat-notebook` after the first of them.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/raihan0x1/harness-theme/main/docs/hero-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/raihan0x1/harness-theme/main/docs/hero-light.png">
    <img src="https://raw.githubusercontent.com/raihan0x1/harness-theme/main/docs/hero-light.png" width="880" alt="Liang Hamster in a Claude Code window">
  </picture>
</p>

| `/look` | Theme | When Claude finishes | When Claude asks | On an error |
| :--- | :--- | :--- | :--- | :--- |
| `hamster` (default) | Liang Hamster | The hamster jumps and tosses seeds | It raises a paw | The lamps go out |
| `atap` | Atap Kampung | Fireworks | The cat turns to you | Rain, and an umbrella |
| `koi` | Kolam Koi | The lotus blooms | The cat turns to you | The fish fade and leaves fall |
| `garis` | Satu Garis | The line draws a heart | It draws a question mark | It tangles |
| `cat` | Cat Notebook | Every cat hops | An arrow points at the question | Mochi shakes |

## What's inside

- **A scene that follows the work.** It also changes while Claude works and while a tool runs. Click the bare backdrop and the hero hops.
- **Chat bubbles** to match. In `hamster`, yours has a bite out of it.
- **Quiet sound**: a chime when Claude finishes and a chirp on click. Toggle it with the speaker button in the session title.
- **Tool output** that is JSON is tidied into a code block.
- **`/cat`** sets Cat Notebook's scene: `normal`, `night`, `still`, or `hidden`. Its cats sleep from 21:00 to 06:00.
- **Reduced motion** holds every scene still.

## Install

In a Claude Code session:

```
/plugin install cat-notebook --marketplace raihan0x1/harness-theme
```

Answer `y` to add the marketplace, then pick the scope (user).

From the shell:

```bash
claude plugin install cat-notebook --marketplace raihan0x1/harness-theme
```

In the Desktop app: click **+** beside the prompt box, choose **Plugins**, **Add marketplace** with `raihan0x1/harness-theme`, then **Add plugin**.

Once installed, start a new session in the Code tab.

## Notes

- The theme calls `$.theme.set`, so don't use it alongside another theme mod.
- It only paints in the Desktop app (and mobile). The terminal keeps its own colours.
