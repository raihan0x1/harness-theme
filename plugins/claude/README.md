# Cat Notebook 🐾

A notebook-paper theme for the **Code** tab in the Claude Desktop app: sage paper, black ink, an orange highlighter accent, and four original chibi cats living at the edge of the screen.

## What's inside

- **Colours**: sage paper in light mode, warm charcoal in dark, crisp cards and borders.
- **Chat bubbles**: your messages are ink cards, Claude's replies are paper cards, both with an orange paw print.
- **Four cats** on the right: Abu asleep, Belang peeking over a pencil, Oren pacing, Mochi blinking. There's a ball of yarn on the left.
- **The cats react** while Claude works, runs a tool, finishes, asks a question, or errors.
- **Night mode** (21:00 to 06:00): the moon appears and the cats sleep.
- **Highlighter glow** that follows the cursor. Click the paper to make a cat hop.
- **Quiet sound**: a chime when Claude finishes, and a "mrrp" on click. Toggle it with the speaker button in the session title.
- **Tool output** that is JSON is tidied into a code block.
- **`/cat` command**: `normal`, `night`, `still`, or `hidden`.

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
