import { expect, mock, test } from 'claude-code/testing'

const backdrop = (scene: string) =>
  ({ plugin: 'cat-notebook', component: 'Backdrop', requestId: 'backdrop', surface: 'desktop', props: { plugin: 'cat-notebook', scene } }) as const

test('the scene acts out the turn', async ($, on) => {
  const clock = mock.clock(on)
  mock.store(on)
  on('command.register', (_, e) => ({ value: { command: e.name } }))
  on('theme.set', () => ({ value: { isDrawn: true } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('tool.call', () => ({ result: {} }))
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  on('turn.complete', (_, e) => ({ text: e.answer ?? '' }) as never)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  const drawn = async () => {
    const ui = await $.ui.mount(backdrop('hamster'))
    const source = String((await ui.find({ type: 'Svg' }))?.props.source)
    await ui.unmount()
    return source.match(/class="scene ([^"]*)"/)?.[1]
  }
  expect(await drawn()).toBe('m-idle')
  await $.tool.call({ tool: 'Bash', command: 'ls' })
  expect(await drawn()).toBe('m-tool')
  await clock.advance(7000)
  expect(await drawn()).toBe('m-idle')

  await $.turn.start({ turnId: 't1', prompt: 'hi' } as never)
  expect(await drawn()).toBe('m-work')
  await $.turn.complete({ turnId: 't1', reason: 'answer', answer: 'ok' } as never)
  expect(await drawn()).toBe('m-done')
  await clock.advance(5000)
  expect(await drawn()).toBe('m-idle')
})

test('/look switches the theme and remembers it', async ($, on) => {
  mock.store(on)
  mock.clock(on)
  on('command.register', (_, e) => ({ value: { command: e.name } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  const scenes: unknown[] = []
  on('theme.set', (_, e) => {
    scenes.push((e as { backdrop?: { scene?: string } }).backdrop?.scene)
    return { value: { isDrawn: true } }
  })
  await $.command.run({ command: 'look', args: 'koi' } as never)
  await $.command.run({ command: 'look', args: 'nope' } as never)
  expect(scenes).toEqual(['koi'])
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(scenes).toEqual(['koi', 'koi'])
})
