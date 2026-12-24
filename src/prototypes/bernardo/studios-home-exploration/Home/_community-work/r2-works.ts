import { computed, ref, type Ref } from 'vue'
import type { PaperId } from '../_kit2/tokens'
import { games, threadbareUrl, type CommunityGame } from './games'
import abrigoCut from './r2-art/abrigo.webp'
import eldruneCut from './r2-art/eldrune.webp'
import linoCut from './r2-art/lino.webp'
import noraCut from './r2-art/nora.webp'
import renyaCut from './r2-art/renya.webp'
import suenosCut from './r2-art/suenos.webp'
import threadbareCut from './r2-art/threadbare.webp'
import tremorCut from './r2-art/tremor.webp'

// Round 2: the same eight works and credits as `games.ts`, in the order the new versions show them. A learner's
// story opens the section and Threadbare comes last, as one work among eight.
export interface Work extends CommunityGame {
  // The paper the work's moment takes on the page (v06's ground).
  paper: PaperId
  // The main character cut out of the cover (`r2-art/`, made by proof/community-work-cut.py), at the art's own size.
  cut: { src: string; width: number; height: number }
}

const extra: Record<string, Pick<Work, 'paper' | 'cut'>> = {
  lino: { paper: 'tangerine', cut: { src: linoCut, width: 131, height: 194 } },
  renya: { paper: 'cobalt', cut: { src: renyaCut, width: 270, height: 224 } },
  abrigo: { paper: 'berry', cut: { src: abrigoCut, width: 62, height: 65 } },
  tremor: { paper: 'leaf', cut: { src: tremorCut, width: 228, height: 264 } },
  nora: { paper: 'butter', cut: { src: noraCut, width: 32, height: 59 } },
  suenos: { paper: 'plum', cut: { src: suenosCut, width: 131, height: 268 } },
  eldrune: { paper: 'berry', cut: { src: eldruneCut, width: 174, height: 251 } },
  threadbare: { paper: 'lagoon', cut: { src: threadbareCut, width: 148, height: 184 } },
}

const order = ['lino', 'renya', 'abrigo', 'tremor', 'nora', 'suenos', 'eldrune', 'threadbare']

export const works: Work[] = order.map((id) => ({ ...games.find((g) => g.id === id)!, ...extra[id]! }))

export { threadbareUrl }

export const playNote = 'Free in your browser. No account needed.'

// The button opens Threadbare, so beside a learner's story the note says where that story is played.
export const playNoteFor = (work: Work) =>
  work.id === 'threadbare'
    ? 'Our own game, free in your browser. No account needed.'
    : 'This story plays inside Threadbare, free in your browser. No account needed.'

// One work shown at a time, wrapping from the last to the first. Arrow keys, Home and End move it.
export function useWorks() {
  const count = works.length
  const index = ref(0)
  const current = computed(() => works[index.value]!)
  // The last move's direction: 1 forward, -1 back. Lets a version slide the right way.
  const direction = ref(1)

  function go(target: number) {
    const next = (target + count) % count
    if (next === index.value) return
    direction.value = target > index.value ? 1 : -1
    index.value = next
  }
  const next = () => go(index.value + 1)
  const prev = () => go(index.value - 1)

  function onKey(event: KeyboardEvent) {
    const moves: Record<string, () => void> = {
      ArrowRight: next,
      ArrowLeft: prev,
      Home: () => go(0),
      End: () => go(count - 1),
    }
    const move = moves[event.key]
    if (!move) return false
    event.preventDefault()
    move()
    return true
  }

  // "3 of 8"
  const place = computed(() => `${index.value + 1} of ${count}`)

  return { index, current, count, direction, place, go, next, prev, onKey }
}

// Drag sideways to move one work. A cancelled pointer (the browser took the gesture) never moves; a click that
// ends a drag is swallowed so dragging over a work doesn't also choose it.
export function useDrag(target: Ref<HTMLElement | undefined>, handlers: { next: () => void; prev: () => void }) {
  const offset = ref(0)
  const dragging = ref(false)
  let start = 0
  let pointer: number | null = null
  let swallow = false

  function reset() {
    pointer = null
    dragging.value = false
    offset.value = 0
  }

  function down(event: PointerEvent) {
    if (event.button !== 0 || pointer !== null) return
    pointer = event.pointerId
    start = event.clientX
    swallow = false
  }

  function move(event: PointerEvent) {
    if (event.pointerId !== pointer) return
    const dx = event.clientX - start
    if (!dragging.value) {
      if (Math.abs(dx) < 8) return
      dragging.value = true
      target.value?.setPointerCapture(event.pointerId)
    }
    offset.value = dx
  }

  function up(event: PointerEvent) {
    if (event.pointerId !== pointer) return
    const moved = dragging.value
    const dx = offset.value
    reset()
    if (!moved) return
    const threshold = Math.min(80, (target.value?.clientWidth ?? 600) * 0.12)
    if (dx <= -threshold) handlers.next()
    else if (dx >= threshold) handlers.prev()
    swallow = true
    setTimeout(() => (swallow = false), 0)
  }

  function cancel(event: PointerEvent) {
    if (event.pointerId === pointer) reset()
  }

  function click(event: MouseEvent) {
    if (!swallow) return
    event.preventDefault()
    event.stopPropagation()
    swallow = false
  }

  const listeners = {
    pointerdown: down,
    pointermove: move,
    pointerup: up,
    pointercancel: cancel,
    lostpointercapture: cancel,
  }

  return { offset, dragging, listeners, swallowClick: click }
}
