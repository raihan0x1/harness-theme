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
