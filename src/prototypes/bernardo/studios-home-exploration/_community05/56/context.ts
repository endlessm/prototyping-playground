import { links, quests, endstar, loom, scenery } from '../../_revised/content'
export { links }

export const starterKits = [
  {
    id: 'story',
    category: 'Story',
    title: 'A trail of clues',
    art: quests[0]?.art,
    piece: 'Scene starter',
    project: quests[0]?.name || 'El Hilo Que No Tejí',
    credit: quests[0]?.credit,
    source: links.book,
    line: 'Give your player a reason to search, and leave something worth following.',
    start: 'An empty lighthouse',
    alternates: ['A paper map', 'A faraway whistle'],
    skill: 4,
  },
  {
    id: 'world',
    category: 'World',
    title: 'The other side',
    art: loom,
    piece: 'Level sketch',
    project: quests[1]?.name || 'El Abrigo',
    credit: quests[1]?.credit,
    source: links.book,
    line: 'Put the goal in sight. Then decide what makes it hard to reach.',
    start: 'An icy crossing',
    alternates: ['Make a tool', 'Find a new route'],
    skill: 3,
  },
  {
    id: 'playtest',
    category: 'Test',
    title: 'Two ways to notice',
    art: scenery,
    piece: 'Playtest card',
    project: quests[2]?.name || 'Renya: Beyond Sorrow',
    credit: quests[2]?.credit,
    source: links.book,
    line: 'Test whether the player notices the thing you want them to notice.',
    start: 'A room with a hidden door',
    alternates: ['A short sound', 'A change in light'],
    skill: 9,
  },
] as const
export const makerProof = [
  {
    id: 'loom',
    name: quests[1]?.name || 'El Abrigo',
    source: links.book,
    art: quests[1]?.art,
    credit: quests[1]?.credit,
    label: 'StoryQuest in Threadbare',
    note: 'The player weaves a coat to cross an icy pass.',
  },
  {
    id: 'boss',
    name: 'Dungeon Unexplorer',
    source: links.challenge,
    art: endstar,
    credit: 'Two ASU Game Maker Spark Challenge students',
    label: 'Game made with Endstar',
    note: 'The final boss has to solve puzzles to reach daylight.',
  },
] as const

export function saveLocal(file: string, type: string, contents: string) {
  const blob = URL.createObjectURL(new Blob([contents], { type }))
  const el = document.createElement('a')
  el.href = blob
  el.download = file
  el.click()
  setTimeout(() => URL.revokeObjectURL(blob), 3000)
}

export function focusSection(el?: HTMLElement) {
  el?.focus({ preventScroll: true })
  el?.scrollIntoView({ block: 'start' })
}

export function animatePointer(event: MouseEvent) {
  return (
    event.detail > 0 && !matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function escapeHtml(s?: string) {
  return (s ?? '').replace(
    /[&<>"']/g,
    (c) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        c
      ]!,
  )
}

export async function imageData(url?: string) {
  if (!url) return ''
  try {
    const response = await fetch(url)
    if (!response.ok) return ''
    const blob = await response.blob()
    if (!blob.type.startsWith('image/') || blob.size > 2_500_000) return ''
    return await new Promise<string>((resolve) => {
      const reader = new FileReader()
      reader.onload = () =>
        resolve(typeof reader.result === 'string' ? reader.result : '')
      reader.onerror = () => resolve('')
      reader.readAsDataURL(blob)
    })
  } catch {
    return ''
  }
}
