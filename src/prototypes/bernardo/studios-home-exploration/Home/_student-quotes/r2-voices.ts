// The three published quotes for the second look, in the order the section tells them: Faris leads (he speaks of
// making a game with support), then Deborah, then Bassam. Each quote is cut, never rewritten, into the words that
// carry it (`strong`) and the rest, so a version can set them in two weights of ink.
import { highlight, quotes, title, type StudentQuote } from './content'

export interface Part {
  text: string
  strong: boolean
  // Which part of the quote a word belongs to: each part starts on a new line where a version wants it.
  part?: number
}

export interface Voice extends StudentQuote {
  parts: Part[]
  // The quote's words, each with whether it belongs to the strong part: for versions that move word by word.
  words: Part[]
}

const carries: Record<StudentQuote['id'], string> = {
  faris: 'The level of support we got from Endless Studios while making our game was exactly what we needed.',
  deborah: 'that would have taken me much longer to learn elsewhere.',
  bassam: 'helps you learn many of the basics of game making.',
}

const order: StudentQuote['id'][] = ['faris', 'deborah', 'bassam']

function split(quote: string, strong: string): Part[] {
  const at = quote.indexOf(strong)
  if (at < 0) throw new Error(`Quote changed: "${strong}" is no longer in it`)
  return [
    { text: quote.slice(0, at), strong: false },
    { text: strong, strong: true },
    { text: quote.slice(at + strong.length), strong: false },
  ].filter((part) => part.text.trim().length > 0)
}

function words(parts: Part[]): Part[] {
  return parts.flatMap((part, index) =>
    part.text
      .split(/\s+/)
      .filter(Boolean)
      .map((text) => ({ text, strong: part.strong, part: index })),
  )
}

export const voices: Voice[] = order.map((id) => {
  const item = quotes.find((q) => q.id === id)!
  const parts = split(item.quote, carries[id])
  return { ...item, parts, words: words(parts) }
})

export { portraitMax, lede } from './content'
// The heading as one plain string, in one ink.
export const heading = `${title} ${highlight}`
