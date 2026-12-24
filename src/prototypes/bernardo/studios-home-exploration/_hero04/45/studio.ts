import { links, quests, endstar } from '../../_revised/content'

export const references = [
  {
    id: 'coat',
    title: quests[1]?.name || 'El Abrigo',
    kind: 'StoryQuest in Threadbare',
    credit: quests[1]?.credit,
    art: quests[1]?.art,
    note: 'Three sacred threads become a coat that lets you cross an icy pass.',
    href: links.book,
  },
  {
    id: 'moth',
    title: quests[2]?.name || 'Renya: Beyond Sorrow',
    kind: 'StoryQuest in Threadbare',
    credit: quests[2]?.credit,
    art: quests[2]?.art,
    note: 'Listening is what lets you help lost souls find their way.',
    href: links.book,
  },
  {
    id: 'boss',
    title: 'Dungeon Unexplorer',
    kind: 'Game made with Endstar',
    credit: 'Two students at the ASU Game Maker Spark Challenge',
    art: endstar,
    note: 'You play the final boss. Solve puzzles to reach daylight.',
    href: links.challenge,
  },
] as const

export function downloadDraft(
  contents: BlobPart,
  filename: string,
  type: string,
) {
  const url = URL.createObjectURL(new Blob([contents], { type }))
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 3000)
}

export function mouseActivation(event: MouseEvent) {
  return (
    event.detail !== 0 &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function focusBelow(element?: HTMLElement) {
  element?.focus({ preventScroll: true })
  element?.scrollIntoView({ block: 'start' })
}
