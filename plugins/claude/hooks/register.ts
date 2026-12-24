import type { EngineInterface, Register } from 'claude-code'

import { LOOK_NAMES, lookNamed, SOUND, themeOf, type LookName, type Mood } from './looks'
import { CAT_ALT, catScene, PRESETS, type Preset } from './scenes/cat-notebook'
import { tidyJson } from './tidy-json'

let look: LookName = 'hamster'
let mood: Mood = 'idle'
let isRunning = false
let settle = 0
// Clicks on the bare backdrop: each one makes the scene's hero hop, or wakes the notebook's next cat.
let clicks = 0
let isPoked = false
let preset: Preset = 'normal'

// A tool often ends within a blink; its moment stays up this long so it can be seen.
const TOOL_MS = 7000
const DONE_MS = 5000

const setMood = ($: EngineInterface, next: Mood) => {
  settle++
  if (mood === next) return
  mood = next
  isPoked = false
  $.ui.invalidate('ui.render')
}
// Go back to work, or to rest between turns, unless something else happens first.
const settleAfter = ($: EngineInterface, ms: number) => {
  const mine = ++settle
  $.clock.after(ms, () => {
    if (mine === settle) setMood($, isRunning ? 'work' : 'idle')
  })
}

const wear = async ($: EngineInterface, name: LookName) => {
  const { args, problems } = themeOf(name)
  const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
  if (unpainted !== undefined) $.ui.toast(unpainted)
  try {
    await $.theme.set({ ...args, style: lookNamed(name).style, sound: SOUND })
  } catch (error) {
    // An older build refuses style or sound: keep the colors and the scene.
    $.ui.log(String(error))
    await $.theme.set(args)
  }
  look = name
}

// The notebook's cats sleep from 21:00 to 06:00 while Claude is idle.
const isNight = async ($: EngineInterface) => {
  const hour = new Date(await $.clock.now()).getHours()
  return preset === 'night' || (mood === 'idle' && (hour >= 21 || hour < 6))
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const saved = await $.store.get('look')
    await wear($, LOOK_NAMES.includes(saved as LookName) ? (saved as LookName) : look)
    const savedPreset = await $.store.get('preset')
    if (PRESETS.includes(savedPreset as Preset)) preset = savedPreset as Preset
    await $.command.register({ name: 'look', description: `Switch the theme: ${LOOK_NAMES.join(', ')}` })
    await $.command.register({ name: 'cat', description: 'Switch the Cat Notebook scene: normal, night, still, hidden' })
    // Redraw now and then so the notebook's cats notice nightfall.
    $.clock.every(10 * 60_000, () => $.ui.invalidate('ui.render'))
    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    if (e.props.plugin !== $.plugin.name || !LOOK_NAMES.includes(e.props.scene as LookName)) return next(e)
    if (e.surface !== 'desktop' && e.surface !== 'mobile') return next(e)
    const { draw, alt } = lookNamed(e.props.scene as LookName)
    const { Svg } = $.ui.resolve(e)
    // The click count is in the class so that a second click is a new drawing, and hops again.
    if (draw !== undefined) return Svg({ source: draw(`m-${mood}${isPoked ? ` poke p${clicks}` : ''}`), alt })

    const night = await isNight($)
    const cats = Svg({ source: catScene(isPoked ? (clicks - 1) % 4 : -1, mood, night, preset), alt: CAT_ALT })
    if (e.surface === 'mobile') return cats
    const { Shader } = $.ui.resolve(e)
    return Shader({ module: './stabilo.ts', values: { night: night ? 1 : 0 }, children: [cats] })
  })

  on('command.run', { command: 'look' }, async ($, e) => {
    const pick = e.args.trim().toLowerCase() as LookName
    if (!LOOK_NAMES.includes(pick)) return { text: `Current look: ${look}. Pick one: /look ${LOOK_NAMES.join(' | ')}` }
    await wear($, pick)
    await $.store.set('look', pick)
    return { text: `Look: ${pick}` }
  })

  on('command.run', { command: 'cat' }, async ($, e) => {
    const pick = e.args.trim().toLowerCase() as Preset
    if (!PRESETS.includes(pick)) return { text: `Current scene: ${preset}. Pick one: /cat ${PRESETS.join(' | ')}` }
    preset = pick
    $.ui.invalidate('ui.render')
    await $.store.set('preset', preset)
    return { text: `Cat scene: ${preset}${look === 'cat' ? '' : '. It shows with /look cat'}` }
  })

  on('turn.start', async ($, e, next) => {
    isRunning = true
    setMood($, 'work')
    return next(e)
  })

  on('tool.call', async ($, e, next) => {
    const isQuestion = e.tool === 'AskUserQuestion'
    setMood($, isQuestion ? 'ask' : 'tool')
    try {
      return await next(e)
    } finally {
      if (isQuestion) setMood($, isRunning ? 'work' : 'idle')
      else if (mood === 'tool') settleAfter($, TOOL_MS)
    }
  })

  on('turn.complete', async ($, e, next) => {
    isRunning = false
    setMood($, e.reason === 'error' ? 'error' : e.reason === 'answer' ? 'done' : 'idle')
    settleAfter($, DONE_MS)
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
    clicks++
    isPoked = true
    $.ui.invalidate('ui.render')
    return next(e)
  })
}
