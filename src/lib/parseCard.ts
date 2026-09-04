export type CardBlock =
  | { type: 'heading'; text: string }
  | { type: 'photo' }
  | { type: 'paragraph'; text: string }

export function parseCard(markdown: string): CardBlock[] {
  const chunks = markdown.replace(/\r\n/g, '\n').trim().split(/\n{2,}/)

  return chunks.flatMap((chunk): CardBlock[] => {
    const trimmed = chunk.trim()
    if (!trimmed) return []
    if (trimmed === '[photo]') return [{ type: 'photo' }]
    if (trimmed.startsWith('# ')) {
      return [{ type: 'heading', text: trimmed.replace(/^#\s+/, '') }]
    }
    return [{ type: 'paragraph', text: trimmed.replace(/\n/g, ' ') }]
  })
}
