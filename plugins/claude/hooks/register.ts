import type { EngineInterface, Register, ThemeMessageRule, ThemeSetArgs, ThemeSound, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'

// Ardia-like notebook paper by day, lamp-lit charcoal by night.
const { theme, problems } = makeColors({
  label: 'Cat Notebook',
  // Stronger borders and focus rings, so cards such as notices stand off the paper.
  contrast: 'more',
  roles: { accent: '#e0892a', danger: '#c0392b', success: '#4f8a3c', warning: '#c98a14', pro: '#5b6fb3' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#e6e9d6',
        'surface-1': '#f2f3e8',
        'surface-2': '#f8f9f1',
        'surface-3': '#f8f9f1',
        'text-primary': '#1c1c1a',
        'text-secondary': '#45443e',
        'text-muted': '#5f5f56',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#171a1f',
        'surface-1': '#1e2228',
        'surface-2': '#252a31',
        'surface-3': '#2b3038',
        'text-primary': '#f1efe6',
        'text-secondary': '#c9c6ba',
        'text-muted': '#9c998e',
      },
    },
  },
})

// Your bubble: an ink card by day, a cream card by night. Claude's: a paper card.
// These match the bubble drawings below, which take palette names that follow the mode.
// makeColors fills both modes, since both are given above.
Object.assign(theme.inputs.light!, { 'bg-user-message': '#1c1c1a', 'text-user-message': '#f3efe2' })
Object.assign(theme.inputs.dark!, { 'bg-user-message': '#f1efe6', 'text-user-message': '#1c1c1a' })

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

const STYLE: ThemeStyle = {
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

// A collar bell when Claude finishes, a soft "mrrp" when you click the paper.
const SOUND: ThemeSound = {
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

const LOOK: ThemeSetArgs = { colors: theme, backdrop: { scene: 'cat-notebook' } }

// ---- The scene: paper grain and four original chibi cats in the right margin ----

const head = (fill: string) =>
  `<path class="${fill} ink" d="M42 72L46 20L84 46Q100 40 116 46L154 20L158 72Q172 96 160 120Q140 152 100 152Q60 152 40 120Q28 96 42 72Z"/>` +
  `<path class="inner" d="M52 58L54 32L74 47Z"/><path class="inner" d="M148 58L146 32L126 47Z"/>`
const outline =
  '<path class="ink line" d="M42 72L46 20L84 46Q100 40 116 46L154 20L158 72Q172 96 160 120Q140 152 100 152Q60 152 40 120Q28 96 42 72Z"/>'
const eyesOpen =
  '<g class="blink"><ellipse class="eye" cx="76" cy="98" rx="7" ry="9"/><ellipse class="eye" cx="124" cy="98" rx="7" ry="9"/></g>' +
  '<circle class="shine" cx="78" cy="94" r="2.5"/><circle class="shine" cx="126" cy="94" r="2.5"/>'
const eyesShut = '<path class="ink line" d="M66 100Q76 107 86 100M114 100Q124 107 134 100"/>'
const face = (eyes: string) =>
  '<ellipse class="blush" cx="60" cy="116" rx="10" ry="5"/><ellipse class="blush" cx="140" cy="116" rx="10" ry="5"/>' +
  eyes +
  '<path class="nose" d="M96 106H104L100 111Z"/>' +
  '<path class="ink line thin" d="M92 114Q96 119 100 114Q104 119 108 114"/>' +
  '<path class="ink line thin" d="M38 104L16 100M38 112L16 116M162 104L184 100M162 112L184 116"/>'
const heart = (n: number, x: number, y: number) =>
  `<g transform="translate(${x} ${y})"><path class="heart h${n}" d="M0 6C0 -2 10 -2 10 4C10 -2 20 -2 20 6C20 12 10 18 10 18C10 18 0 12 0 6Z"/></g>`

// Oren: sits and wags its tail.
const OREN =
  '<g class="c0">' +
  '<path class="tail oren ink" d="M150 190Q196 186 192 140Q190 122 178 128Q182 170 146 172Z"/>' +
  '<ellipse class="oren ink" cx="100" cy="182" rx="54" ry="40"/>' +
  '<ellipse class="oren ink pawl" cx="78" cy="218" rx="14" ry="9"/><ellipse class="oren ink pawr" cx="122" cy="218" rx="14" ry="9"/>' +
  head('oren') +
  '<path class="ink line thin" d="M88 52L92 64M100 48V62M112 52L108 64"/>' +
  face(eyesOpen) +
  '</g>' +
  heart(0, 92, -10)

// Abu: a sleepy loaf with drifting Zzz.
const ABU =
  '<g class="c1"><g class="breathe">' +
  '<ellipse class="abu ink" cx="104" cy="160" rx="88" ry="46"/>' +
  '<path class="abu ink" d="M186 170Q214 168 210 196Q170 206 150 196Z"/>' +
  '<g transform="translate(-14 26) scale(0.85)">' + head('abu') + face('') +
  `<g class="asleep">${eyesShut}</g><g class="awake">${eyesOpen}</g></g>` +
  '</g></g>' +
  '<g class="zzg" transform="translate(150 20)"><path class="zz z1" d="M0 0H14L0 16H14"/><path class="zz z2" d="M22 -22H32L22 -10H32"/></g>' +
  heart(1, 70, 0)

// Belang: peeks over a pencil line from the top edge.
const BELANG =
  '<g class="c2"><g class="peek">' +
  head('belang-w') +
  '<path class="belang-b" d="M46 22L84 46Q92 44 100 44V88Q78 72 40 80Q36 74 42 72Z"/>' +
  outline +
  face(eyesOpen) +
  '<ellipse class="belang-w ink" cx="70" cy="156" rx="16" ry="11"/><ellipse class="belang-w ink" cx="130" cy="156" rx="16" ry="11"/>' +
  '</g></g>' +
  '<g class="scribble"><rect class="pencil ink" x="-20" y="150" width="260" height="16" rx="4"/>' +
  '<path class="ink" d="M240 150L268 158L240 166Z" fill="#e9d7b5"/></g>' +
  heart(2, 160, 20)

// Mochi: a round white blob that blinks slowly.
const MOCHI =
  '<g class="c3">' +
  '<ellipse class="mochi ink" cx="100" cy="168" rx="92" ry="64"/>' +
  '<g transform="translate(0 40)"><path class="mochi ink" d="M44 92L48 40L86 64ZM156 92L152 40L114 64Z"/>' +
  '<path class="inner" d="M54 78L56 52L74 66Z"/><path class="inner" d="M146 78L144 52L126 66Z"/>' +
  face(eyesOpen) +
  '</g></g>' +
  '<g class="alert" transform="translate(196 60)"><path class="ink line" d="M0 0V30"/><circle class="eye" cx="0" cy="44" r="5"/></g>' +
  heart(3, 92, 40)

const GRAIN = [80, 190, 300, 410, 520, 630, 740, 850, 960]
  .map((y, i) => `<path class="grain" d="M-60 ${y}C260 ${y - 40 + i * 6} 560 ${y + 50} 860 ${y}S1420 ${y - 50 - i * 4} 1680 ${y + 10}"/>`)
  .join('')

const CSS = [
  '.paper{fill:#e6e9d6}.grain{fill:none;stroke:#dde1cd;stroke-width:2}',
  '.ink{stroke:#1c1c1a;stroke-width:4;stroke-linejoin:round;stroke-linecap:round}.line{fill:none}.thin{stroke-width:3}',
  '.oren{fill:#f2a93b}.abu{fill:#b8bcb2}.belang-w,.mochi{fill:#fbfaf4}.belang-b{fill:#2a2a28}.pencil{fill:#f2a93b}',
  '.inner{fill:#f6b8b0}.blush{fill:#f19a8f;opacity:0.55}.eye,.nose{fill:#1c1c1a}.shine{fill:#ffffff}',
  '.zz{fill:none;stroke:#6f6f66;stroke-width:3;stroke-linecap:round;opacity:0.6}.heart{fill:#e0563f;opacity:0}',
  '@media (prefers-color-scheme: dark){.paper{fill:#171a1f}.grain{stroke:#1f232a}.ink{stroke:#e9e6da}.eye{fill:#f2d16b}.nose{fill:#e9e6da}',
  '.oren,.pencil{fill:#d98f2a}.abu{fill:#7d8178}.belang-w,.mochi{fill:#e3e0d3}.belang-b{fill:#101214}.zz{stroke:#9c998e}.blush{opacity:0.35}}',
  '.tail{transform-box:fill-box;transform-origin:0% 100%;animation:wag 2.8s ease-in-out infinite}',
  '@keyframes wag{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(9deg)}}',
  '.breathe{transform-box:fill-box;transform-origin:50% 100%;animation:breathe 4.5s ease-in-out infinite}',
  '@keyframes breathe{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.04)}}',
  '.z1{animation:drift 5s ease-in-out infinite}.z2{animation:drift 5s ease-in-out 2.5s infinite}',
  '@keyframes drift{0%{transform:translate(0px,6px);opacity:0}30%{opacity:0.7}100%{transform:translate(10px,-22px);opacity:0}}',
  '.peek{animation:peek 7s ease-in-out infinite}@keyframes peek{0%,100%{transform:translateY(0px)}50%{transform:translateY(8px)}}',
  '.blink{transform-box:fill-box;transform-origin:50% 50%;animation:blink 6s infinite}',
  '@keyframes blink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(0.1)}}',
  '.heart{transform-box:fill-box;transform-origin:50% 50%}',
  '@keyframes hop{0%,100%{transform:translateY(0px)}50%{transform:translateY(-14px)}}',
  '.ground{fill:none;stroke:#b9bca9;stroke-width:3;stroke-dasharray:10 12;stroke-linecap:round}',
  '@media (prefers-color-scheme: dark){.ground{stroke:#3a3f47}}',
  '.walk{animation:walk 18s ease-in-out infinite}',
  '@keyframes walk{0%,4%{transform:translateX(0px)}46%,54%{transform:translateX(260px)}96%,100%{transform:translateX(0px)}}',
  '.flip{transform-box:fill-box;transform-origin:50% 50%;animation:flip 18s steps(1) infinite}',
  '@keyframes flip{0%{transform:scaleX(1)}50%{transform:scaleX(-1)}100%{transform:scaleX(-1)}}',
  '.c0{animation:bob 0.45s ease-in-out infinite alternate}@keyframes bob{from{transform:translateY(0px)}to{transform:translateY(-4px)}}',
  '.pawl,.pawr{animation:step 0.45s ease-in-out infinite alternate}.pawr{animation-delay:-0.45s}',
  '@keyframes step{from{transform:translateY(0px)}to{transform:translateY(-6px)}}',
  '@keyframes pop{0%{opacity:0;transform:translateY(10px) scale(0.6)}20%{opacity:1;transform:translateY(0px) scale(1)}100%{opacity:0;transform:translateY(-40px) scale(1)}}',
  '.awake{opacity:0}.mood-work .awake,.mood-tool .awake,.mood-done .awake{opacity:1}',
  '.mood-work .asleep,.mood-tool .asleep,.mood-done .asleep,.mood-work .zzg,.mood-tool .zzg,.mood-done .zzg{opacity:0}',
  '.mood-work .walk,.mood-tool .walk,.mood-work .flip,.mood-tool .flip{animation-duration:8s}',
  '.scribble{transform-box:fill-box;transform-origin:10% 50%}',
  '.mood-tool .scribble{animation:scribble 0.35s ease-in-out infinite alternate}@keyframes scribble{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}',
  '.alert{opacity:0}.mood-error .alert{opacity:1}.mood-error .c3{animation:shake 0.4s ease-in-out 4}',
  '@keyframes shake{0%,100%{transform:translateX(0px)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}',
  '.yarn{fill:#e0563f}.yarn-line{fill:none;stroke:#e0563f;stroke-width:3;stroke-linecap:round}.yarn-wind{fill:none;stroke:#b8402c;stroke-width:2.5}',
  '.roll{transform-box:fill-box;transform-origin:50% 50%;animation:roll 6s ease-in-out infinite}@keyframes roll{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}',
  '.moon{opacity:0}.moonf{fill:#f2d16b}.dim{fill:#1c2a4a;opacity:0}',
  '@media (prefers-color-scheme: dark){.yarn{fill:#c9503a}.yarn-line{stroke:#c9503a}.c2 .ink,.c3 .ink{stroke:#2a2a28}.c2 .eye,.c3 .eye,.c2 .nose,.c3 .nose{fill:#2a2a28}}',
  '.night .moon{opacity:1}.night .dim{opacity:0.07}.night .shine{opacity:0}',
  '.night .walk,.night .flip,.night .c0,.night .pawl,.night .pawr,.night .peek{animation:none}',
  '.night .blink{animation:none;transform:scaleY(0.12)}',
  '.mood-done .c0,.mood-done .c1,.mood-done .c2,.mood-done .c3{animation:hop 0.6s ease-in-out 2}.mood-done .heart{animation:pop 2.4s ease-out 1}',
  '.arrow{opacity:0}.mood-ask .arrow{opacity:1;animation:nudge 0.8s ease-in-out infinite alternate}',
  '@keyframes nudge{from{transform:translate(540px,610px)}to{transform:translate(526px,610px)}}',
  '.mood-ask .walk,.mood-ask .flip{animation:none}.mood-ask .awake{opacity:1}.mood-ask .asleep,.mood-ask .zzg{opacity:0}',
  '.hide .cats{display:none}',
  ...[0, 1, 2, 3].map(n => `.wave-${n} .c${n}{animation:hop 0.6s ease-in-out 3}.wave-${n} .h${n}{animation:pop 2.4s ease-out 1}`),
  '.still *{animation:none}',
].join('')

// A yarn ball and, at night, a moon in the gap between the sidebar and the chat.
const LEFT =
  '<svg class="cats" x="22%" y="74%" width="150" height="150" viewBox="0 0 150 150"><g class="roll">' +
  '<path class="yarn-line" d="M96 92Q130 100 140 130"/>' +
  '<circle class="yarn ink" cx="70" cy="80" r="42"/>' +
  '<path class="yarn-wind" d="M36 62Q70 50 104 70M30 84Q70 70 110 92M42 108Q72 96 98 116M60 40Q50 80 64 120"/>' +
  '</g></svg>' +
  '<svg class="moon cats" x="24%" y="6%" width="90" height="90" viewBox="0 0 90 90">' +
  '<path class="moonf ink" d="M56 10A36 36 0 1 0 80 62A28 28 0 1 1 56 10Z"/></svg>'

type Mood = 'idle' | 'work' | 'tool' | 'done' | 'error' | 'ask'
// Set with /cat: normal, night (always night), still (no motion), hidden (no cats).
type Preset = 'normal' | 'night' | 'still' | 'hidden'
const PRESETS: readonly Preset[] = ['normal', 'night', 'still', 'hidden']

const scene = (wave: number, mood: Mood, night: boolean, preset: Preset) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" class="wave-${wave} mood-${mood}${night ? ' night' : ''}${preset === 'still' ? ' still' : ''}${preset === 'hidden' ? ' hide' : ''}"><style>${CSS}</style>` +
  `<svg width="100%" height="100%" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><rect class="paper" x="-100" y="-100" width="1800" height="1200"/>${GRAIN}<rect class="dim" x="-100" y="-100" width="1800" height="1200"/></svg>` +
  LEFT +
  // The left edge sits under the sidebar, so every cat lives in the right margin.
  '<svg class="cats" width="100%" height="100%" viewBox="0 0 1000 1000" preserveAspectRatio="xMaxYMid meet">' +
  '<g class="arrow" transform="translate(540 610)"><path class="pencil ink" d="M70 0H24V-16L-14 12L24 40V24H70Z"/></g>' +
  `<g transform="translate(760 80) scale(0.8)">${ABU}</g>` +
  `<g transform="translate(700 340) scale(0.75)">${BELANG}</g>` +
  `<g transform="translate(640 540) scale(0.65)"><path class="ground" d="M-30 232H500"/><g class="walk"><g class="flip">${OREN}</g></g></g>` +
  `<g transform="translate(780 800) scale(0.8)">${MOCHI}</g>` +
  '</svg>' +
  '</svg>'

const ALT = 'Notebook paper with four chibi cats in the corner: Oren sitting, Abu asleep, Belang peeking, Mochi blinking'

// Which cat hops and shows a heart; -1 is none. Each click on the bare paper wakes the next one.
let wave = -1

// What Claude is doing, which the cats act out; 'done' and 'error' settle back to 'idle'.
let mood: Mood = 'idle'
let settle = 0
let preset: Preset = 'normal'
const setMood = ($: EngineInterface, next: Mood) => {
  if (mood === next) return
  mood = next
  $.ui.invalidate('ui.render')
}
// Cats sleep from 21:00 to 06:00 while Claude is idle.
const isNight = async ($: EngineInterface) => {
  const hour = new Date(await $.clock.now()).getHours()
  return preset === 'night' || (mood === 'idle' && (hour >= 21 || hour < 6))
}

// ---- Tidy tool output: JSON becomes an indented, highlighted code block ----

const MAX_LINES = 60

// The text a tool handed back: a plain string, or MCP-style [{ type: 'text', text }] content.
const textOf = (output: unknown): string | undefined => {
  if (typeof output === 'string') return output
  const content = Array.isArray(output) ? output : (output as { content?: unknown } | null)?.content
  if (!Array.isArray(content)) return undefined
  const parts = content.map(part => (part as { type?: string; text?: unknown })?.type === 'text' ? (part as { text: unknown }).text : undefined)
  return parts.every(part => typeof part === 'string') ? parts.join('\n') : undefined
}

// Markdown for output that is JSON, or undefined to leave the app's own drawing.
export const tidyJson = (output: unknown): string | undefined => {
  const text = textOf(output)?.trim()
  if (text === undefined || !/^[[{]/.test(text)) return undefined
  let value: unknown
  try {
    value = JSON.parse(text)
  } catch {
    return undefined
  }
  const lines = JSON.stringify(value, null, 2).split('\n')
  const shown = lines.slice(0, MAX_LINES).join('\n')
  const more = lines.length > MAX_LINES ? `\n\n_… ${lines.length - MAX_LINES} more lines_` : ''
  return '```json\n' + shown + '\n```' + more
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) $.ui.toast(unpainted)

    try {
      await $.theme.set({ ...LOOK, style: STYLE, sound: SOUND })
    } catch (error) {
      // An older build refuses style or sound: keep the colors and the cats.
      $.ui.log(String(error))
      await $.theme.set(LOOK)
    }
    const saved = await $.store.get('preset')
    if (PRESETS.includes(saved as Preset)) preset = saved as Preset
    await $.command.register({ name: 'cat', description: 'Switch the cat scene: normal, night, still, hidden' })
    // Redraw now and then so the cats notice nightfall.
    $.clock.every(10 * 60_000, () => $.ui.invalidate('ui.render'))
    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    if (e.props.plugin !== $.plugin.name || e.props.scene !== 'cat-notebook') return next(e)
    if (e.surface === 'desktop') {
      const { Shader, Svg } = $.ui.resolve(e)
      const night = await isNight($)
      return Shader({ module: './stabilo.ts', values: { night: night ? 1 : 0 }, children: [Svg({ source: scene(wave, mood, night, preset), alt: ALT })] })
    }
    if (e.surface === 'mobile') {
      const { Svg } = $.ui.resolve(e)
      return Svg({ source: scene(wave, mood, await isNight($), preset), alt: ALT })
    }
    return next(e)
  })

  on('command.run', { command: 'cat' }, async ($, e) => {
    const pick = e.args.trim().toLowerCase() as Preset
    if (!PRESETS.includes(pick)) return { text: `Current scene: ${preset}. Pick one: /cat ${PRESETS.join(' | ')}` }
    preset = pick
    $.ui.invalidate('ui.render')
    await $.store.set('preset', preset)
    return { text: `Cat scene: ${preset}` }
  })

  // A question from Claude is waiting: Oren stops and an arrow points at it.
  on('ui.render', { component: 'AskUserQuestion' }, async ($, e, next) => {
    if (mood !== 'ask') $.clock.after(0, () => setMood($, 'ask'))
    return next(e)
  })

  on('turn.start', async ($, e, next) => {
    setMood($, 'work')
    return next(e)
  })

  on('tool.call', async ($, e, next) => {
    setMood($, 'tool')
    try {
      return await next(e)
    } finally {
      if (mood === 'tool') setMood($, 'work')
    }
  })

  on('turn.complete', async ($, e, next) => {
    setMood($, e.reason === 'error' ? 'error' : e.reason === 'answer' ? 'done' : 'idle')
    const mine = ++settle
    $.clock.after(5000, () => {
      if (mine === settle) setMood($, 'idle')
    })
    return next(e)
  })

  on('ui.render', { component: 'ToolResult' }, async ($, e, next) => {
    if (e.surface !== 'desktop' || e.props.isErrored) return next(e)
    const markdown = tidyJson(e.props.output)
    if (markdown === undefined) return next(e)
    const { Markdown } = $.ui.resolve(e)
    return Markdown({ text: markdown })
  })

  on('ui.pointer', async ($, e, next) => {
    wave = (wave + 1) % 4
    $.ui.invalidate('ui.render')
    return next(e)
  })
}
