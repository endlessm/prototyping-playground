import { computed, ref } from 'vue'
import { domains, type DomainId } from '../_kit/tokens'
import { pieceById, type Piece } from './pieces'

// The path being built, with no layout. Call createPath() once per section version; each version keeps its own.

// The one rule for time. Every piece carries its length in minutes, as its source gives it: a workshop is 60, a
// lesson Joana's sample length, a program its hours of sessions (Explore: Godot 10 h, Core: Threadbare 18 h,
// More: Threadbare about 12 h). The path's time is their plain sum. Work a program asks on top of its sessions
// (Core's 6 hours on your own) isn't counted; the program says so. No source gives a program in weeks, so nothing
// here is in weeks: a week depends on how often a cohort meets.
export function totalMinutes(list: Piece[]) {
  return list.reduce((sum, piece) => sum + piece.minutes, 0)
}

// 0 → "0 h", 45 → "45 min", 60 → "1 h", 197 → "3 h 17 min".
export function formatTime(minutes: number) {
  if (minutes === 0) return '0 h'
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest ? `${hours} h ${rest} min` : `${hours} h`
}

// The same, for screen readers.
export function speakTime(minutes: number) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  const parts = []
  if (hours) parts.push(`${hours} ${hours === 1 ? 'hour' : 'hours'}`)
  if (rest || !hours) parts.push(`${rest} ${rest === 1 ? 'minute' : 'minutes'}`)
  return parts.join(' ')
}

export interface DomainShare {
  id: DomainId | 'program'
  label: string
  color: string
  minutes: number
}

export function createPath(start: string[] = []) {
  const ids = ref<string[]>([...start])

  const list = computed(() =>
    ids.value.map((id) => pieceById(id)).filter((piece): piece is Piece => Boolean(piece)),
  )
  const minutes = computed(() => totalMinutes(list.value))
  const time = computed(() => formatTime(minutes.value))
  const makes = computed(() => list.value.map((piece) => piece.makes))
  // How the time splits over the domains, in the order they were first picked. Programs share one grey share.
  const shares = computed<DomainShare[]>(() => {
    const out = new Map<string, DomainShare>()
    for (const piece of list.value) {
      const key = piece.domain ?? 'program'
      const known = out.get(key)
      if (known) known.minutes += piece.minutes
      else
        out.set(key, {
          id: key,
          label: piece.domain ? domains[piece.domain].label : 'Programs',
          color: piece.domain ? domains[piece.domain].color : '#94a3b8',
          minutes: piece.minutes,
        })
    }
    return [...out.values()]
  })
  const domainCount = computed(() => shares.value.filter((share) => share.id !== 'program').length)

  const has = (id: string) => ids.value.includes(id)
  const add = (id: string) => {
    if (!has(id) && pieceById(id)) ids.value = [...ids.value, id]
  }
  const remove = (id: string) => {
    ids.value = ids.value.filter((known) => known !== id)
  }
  const toggle = (id: string) => (has(id) ? remove(id) : add(id))
  const clear = () => {
    ids.value = []
  }

  return { ids, list, minutes, time, makes, shares, domainCount, has, add, remove, toggle, clear }
}

export type Path = ReturnType<typeof createPath>
