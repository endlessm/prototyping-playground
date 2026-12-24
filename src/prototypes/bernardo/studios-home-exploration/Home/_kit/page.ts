import {
  computed,
  inject,
  onBeforeUnmount,
  onMounted,
  provide,
  readonly,
  ref,
  shallowRef,
  type InjectionKey,
  type Ref,
} from 'vue'
import { heroChoices, type HeroChoiceId } from './tokens'

// The hero's choice, shared by everything on one page: the top bar's four words, the hero's own switch, and any
// section that reacts to it (FAQ v02). It lives in this module, so every view on the page shares one value.
// The site always opens on Play.
const firstChoice: HeroChoiceId = 'play'
const choice = ref<HeroChoiceId>(firstChoice)
const heroes = shallowRef<HTMLElement[]>([])

function scrollToHero() {
  const hero = heroes.value[0]
  if (!hero) return false
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  hero.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' })
  hero.focus({ preventScroll: true })
  return true
}

export function useHeroChoice() {
  return {
    // The current choice. Read it anywhere; change it with setChoice or goTo.
    choice: readonly(choice),
    current: computed(
      () => heroChoices.find((entry) => entry.id === choice.value)!,
    ),
    // Whether a hero is on this page.
    heroOnPage: computed(() => heroes.value.length > 0),
    // The hero's own switch: changes the choice and stays where it is.
    setChoice(id: HeroChoiceId) {
      choice.value = id
    },
    // The top bar: changes the choice, then scrolls to the hero and moves focus to it. With no hero on the page,
    // the choice still changes (sections that follow it react) and nothing scrolls. Returns whether it scrolled.
    goTo(id: HeroChoiceId) {
      choice.value = id
      return scrollToHero()
    },
  }
}

// A hero calls this with its root element: the top bar then scrolls to it. The element gets tabindex -1 so focus
// can land on it.
export function useHeroAnchor(target: Ref<HTMLElement | undefined>) {
  onMounted(() => {
    if (!target.value) return
    if (!target.value.hasAttribute('tabindex'))
      target.value.setAttribute('tabindex', '-1')
    // The top bar sticks to the top: land the hero just below it.
    target.value.style.scrollMarginTop = '64px'
    heroes.value = [...heroes.value, target.value]
  })
  onBeforeUnmount(() => {
    heroes.value = heroes.value.filter((hero) => hero !== target.value)
  })
}

// The Site builder says it holds the page. A hero version then leaves out its own top bar, since the builder draws
// one first; alone in its view, the hero draws the top bar itself.
const pageKey: InjectionKey<true> = Symbol('kit-page')

// The choice outlives a view (it belongs to this module), so the page puts it back on Play each time it opens.
export function providePage() {
  choice.value = firstChoice
  provide(pageKey, true)
}

export function useInsidePage() {
  return inject(pageKey, false)
}

// Which sections the page shows, and a way to go to one: the builder provides both, so a section can point down to
// another (Next build's cells to Learning path and Workshop tools) only while that one is on the page.
interface SectionsOnPage {
  names: Readonly<Ref<string[]>>
  go: (name: string) => void
}
const sectionsKey: InjectionKey<SectionsOnPage> = Symbol('kit-sections')

export function provideSectionsOnPage(sections: SectionsOnPage) {
  provide(sectionsKey, sections)
}

// `present` is false outside the builder or while the section is hidden; `go` scrolls to it.
export function useSectionOnPage(name: string) {
  const sections = inject(sectionsKey, null)
  return {
    present: computed(() => Boolean(sections?.names.value.includes(name))),
    go: () => sections?.go(name),
  }
}
