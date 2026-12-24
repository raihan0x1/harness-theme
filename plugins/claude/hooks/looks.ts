import type { ThemeMessageRule, ThemeSetArgs, ThemeSound, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'
import { palettes, type ThemeId } from './palette.js'
import { hamster } from './scenes/hamster.js'
import { koiPond } from './scenes/koi-pond.js'
import { oneLine } from './scenes/one-line.js'
import { rooftops } from './scenes/rooftops.js'

// What Claude is doing, which every scene acts out.
export type Mood = 'idle' | 'work' | 'tool' | 'done' | 'error' | 'ask'

// ---- Cat Notebook's bubbles ----

// A paw print: one pad and four toes, about 15 points across, at (x, y).
const toe = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const paw = (x: number, y: number) =>
  `M${x + 3} ${y + 12}Q${x + 7.5} ${y + 6} ${x + 12} ${y + 12}Q${x + 13} ${y + 16} ${x + 7.5} ${y + 15}Q${x + 2} ${y + 16} ${x + 3} ${y + 12}Z` +
  toe(x + 1.5, y + 6.5, 1.8) + toe(x + 5, y + 3, 1.9) + toe(x + 10, y + 3, 1.9) + toe(x + 13.5, y + 6.5, 1.8)

// The drawing replaces radius and border, so each bubble draws its own rounded card,
// with the small corner toward the speaker and a paw in the opposite top corner.
const ASSISTANT_CARD = 'M16 0H80Q96 0 96 16V80Q96 96 80 96H4Q0 96 0 92V16Q0 0 16 0Z'
const USER_CARD = 'M16 0H80Q96 0 96 16V92Q96 96 92 96H16Q0 96 0 80V16Q0 0 16 0Z'
const PAW_COLOR = '#f2a93bb3'

const bubble: ThemeMessageRule = { padding: 12, shadow: { y: 2, blur: 6, color: '#0000001f' } }
const userBubble = (rotate: number): ThemeMessageRule => ({
  ...bubble,
  paddingLeft: 24,
  rotate,
  backgroundColor: 'bg-user-message',
  fill: { vector: { viewBox: 96, slice: 32, paths: [{ d: USER_CARD, color: 'text-primary' }, { d: paw(5, 4), color: PAW_COLOR }] } },
})

const CAT_STYLE: ThemeStyle = {
  Text: { fontFamily: ['sans'], fontSize: 15, lineHeight: 23 },
  Heading: { fontWeight: 'bold' },
  UserMessage: [userBubble(-0.6), userBubble(0.5)],
  AssistantMessage: {
    ...bubble,
    paddingRight: 24,
    backgroundColor: 'surface-2',
    fill: { vector: { viewBox: 96, slice: 32, paths: [{ d: ASSISTANT_CARD, color: 'surface-2' }, { d: paw(76, 4), color: PAW_COLOR }] } },
  },
  // Tool rows: a pencil-ruled box on the page's card color.
  ToolUse: { fontFamily: ['mono'], radius: 8, paddingX: 10, paddingY: 4, backgroundColor: 'surface-1', borderColor: '#8a8a7f66', borderWidth: 1 },
}

// ---- The living scenes' bubbles: plain cards, with the small corner toward the speaker ----

const CARD: ThemeStyle = {
  Text: { fontFamily: ['sans'], fontSize: 15, lineHeight: 23 },
  UserMessage: { backgroundColor: 'bg-user-message', color: 'text-user-message', radius: [14, 14, 4, 14], paddingX: 16, paddingY: 10 },
  AssistantMessage: { backgroundColor: 'surface-2', borderColor: 'border', borderWidth: 1, radius: [4, 14, 14, 14], paddingX: 18, paddingY: 14 },
  ToolUse: { backgroundColor: 'surface-1', borderColor: 'border', borderWidth: 1, radius: 8, paddingX: 12, paddingY: 6 },
}

// Your bubble with a bite out of its top left corner.
const BITTEN = 'M19.7 0H82Q96 0 96 14V92Q96 96 92 96H14Q0 96 0 82V18.3A7 7 0 0 0 9.33 15A7 7 0 0 0 16 8.33A7 7 0 0 0 19.7 0Z'
const HAMSTER_STYLE: ThemeStyle = {
  ...CARD,
  UserMessage: {
    backgroundColor: 'bg-user-message',
    color: 'text-user-message',
    paddingX: 16,
    paddingY: 10,
    paddingLeft: 22,
    fill: { vector: { viewBox: 96, slice: 20, paths: [{ d: BITTEN, color: 'bg-user-message' }] } },
  },
}

// A collar bell when Claude finishes, a soft "mrrp" when you click the backdrop.
export const SOUND: ThemeSound = {
  ambience: {
    layers: [{ wave: 'brown', drone: true, gain: 0.03, filter: { type: 'lowpass', hz: 320 }, tremolo: { hz: 0.4, depth: 0.5 } }],
  },
  cues: {
    send: { layers: [{ wave: 'bell', notes: ['A5'], gain: 0.05 }] },
    done: { layers: [{ wave: 'bell', notes: ['E6', 'B6'], step: 0.12, gain: 0.11 }], reverb: 0.2 },
    click: {
      layers: [{ wave: 'triangle', notes: ['G4', 'A4', 'B4', 'C5', 'D5'], glide: 5, gain: 0.09, filter: { type: 'lowpass', hz: 1800 } }],
    },
  },
}

// ---- The looks, by the name `/look` takes ----

type Hex = `#${string}`

interface Look {
  theme: ThemeId
  style: ThemeStyle
  /** Your bubble in each mode: the card, then the words on it. */
  bubble: { light: [Hex, Hex]; dark: [Hex, Hex] }
  /** Absent for Cat Notebook, whose scene also takes a preset and the hour. */
  draw?: (state: string) => string
  alt: string
}

export const LOOKS = {
  hamster: {
    theme: 'liang-hamster',
    style: HAMSTER_STYLE,
    bubble: { light: ['#4a2c17', '#fdf3e0'], dark: ['#f4e0bd', '#2a1c10'] },
    draw: hamster,
    alt: 'A hamster eating a seed under sunflowers, and a burrow with one in a wheel and one asleep on straw',
  },
  atap: {
    theme: 'atap-kampung',
    style: CARD,
    bubble: { light: ['#17404f', '#f2f8f9'], dark: ['#f0dcc4', '#241a16'] },
    draw: rooftops,
    alt: 'Village rooftops with two cats, laundry, a kite and sparrows on the wires',
  },
  koi: {
    theme: 'kolam-koi',
    style: CARD,
    bubble: { light: ['#14493b', '#f1f9f5'], dark: ['#dcebe2', '#10201b'] },
    draw: koiPond,
    alt: 'A cat on the stones of a koi pond, with lotus pads and a bamboo fountain',
  },
  garis: {
    theme: 'satu-garis',
    style: CARD,
    bubble: { light: ['#1b1e25', '#f7f8fa'], dark: ['#e6e9ee', '#16181d'] },
    draw: oneLine,
    alt: 'A cat, a kitten and a ball of yarn drawn in one pen line',
  },
  cat: {
    theme: 'cat-notebook',
    style: CAT_STYLE,
    bubble: { light: ['#1b1b18', '#f3efe2'], dark: ['#f2efe4', '#1b1b18'] },
    alt: '',
  },
} satisfies Record<string, Look>

export type LookName = keyof typeof LOOKS
export const LOOK_NAMES = Object.keys(LOOKS) as LookName[]
export const lookNamed = (name: LookName): Look => LOOKS[name]

/** What `$.theme.set` takes for one look, and what makeColors says of its contrast. */
export const themeOf = (name: LookName): { args: ThemeSetArgs; problems: string[] } => {
  const { theme: id, bubble: words } = lookNamed(name)
  const { label, light, dark } = palettes[id]
  const { theme, problems } = makeColors({
    label,
    // Stronger borders and focus rings, so cards such as notices stand off the scene.
    contrast: 'more',
    light: { gray: { anchors: light.anchors }, roles: light.roles },
    dark: { gray: { anchors: dark.anchors }, roles: dark.roles },
  })
  // makeColors fills both modes, since both are given above, but takes no message colors.
  for (const mode of ['light', 'dark'] as const) {
    Object.assign(theme.inputs[mode]!, { 'bg-user-message': words[mode][0], 'text-user-message': words[mode][1] })
  }
  // The default glass is 0.6 opaque, which lets a dark burrow or roof show through behind muted words.
  return { args: { colors: theme, backdrop: { scene: name, glass: { blur: 12, opacity: 0.9 } } }, problems }
}
