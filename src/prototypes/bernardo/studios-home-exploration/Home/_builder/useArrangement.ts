import { computed, ref, watch, type Ref } from 'vue'
import { usePrototypeArtifactHref } from '#studio/prototype'
import {
  keepMissing,
  mergeArrangement,
  readSavedPage,
  startingArrangement,
  writeSavedPage,
  type Arrangement,
} from './arrangement'
import { savedText } from './saved'

// The rule: what is chosen in the Site builder (each section's version, the order, what is hidden, the fonts) is
// kept in the prototype, so the page opens the same way for everyone, on every computer and on the published site.
// Only someone who may change the prototype, its owner or an Admin, changes it: what they choose is saved as they
// choose it, in the document `Saved page.md`, through the studio's file service, which checks who is asking.
// Anyone else can still try versions and move sections, and that stays on their screen until the page opens again.
// A browser driven by a script (an agent's check, the gallery's camera) never saves.

// Kept in this browser: only how the builder itself is shown.
const listKey = 'home-site-builder:list-open'
// Where the page was kept before the prototype kept it. Still shown while the prototype has no saved page, and
// saved into it the first time someone who may change the prototype opens the builder.
const oldKeys = { arrangement: 'home-site-builder:arrangement', fonts: 'home-site-builder:fonts' }

export type FontSet = 'figtree-inter' | 'allo'

// Everything chosen in the builder. `arrangement` is as it was read: mergeArrangement cleans it.
interface Page {
  arrangement: unknown
  fonts: FontSet
}

const fontSet = (value: unknown): FontSet => (value === 'allo' ? 'allo' : 'figtree-inter')

function read(key: string) {
  try {
    const text = localStorage.getItem(key)
    return text === null ? null : JSON.parse(text)
  } catch {
    return null
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Private windows can refuse storage: the list then opens as it does the first time.
  }
}

// The page the prototype holds, or null while it holds none.
function pageOf(text: string): Page | null {
  const data = readSavedPage(text)
  if (!data || typeof data !== 'object') return null
  return { arrangement: data, fonts: fontSet((data as Record<string, unknown>).fonts) }
}

// The page this browser kept, from before the prototype did.
function pageBefore(): Page | null {
  const arrangement = read(oldKeys.arrangement)
  const fonts = read(oldKeys.fonts)
  return arrangement === null && fonts === null ? null : { arrangement, fonts: fontSet(fonts) }
}

interface SavedFile {
  content: string
  version: string
  editable: boolean
}

// The studio's file service for `Saved page.md`, where there is one: on the published site nothing can be saved,
// and a browser a script drives is never let to.
function useSavedFile() {
  if (!import.meta.env.DEV || navigator.webdriver) return null
  // The studio's address and the prototype's ID come from this view's own address; the document's ID from the
  // document, which carries it in its first lines.
  let href: string
  try {
    href = usePrototypeArtifactHref()('Home/Site builder')
  } catch {
    return null
  }
  const at = href.match(/^(.*)prototypes\/([^/]+)\/artifacts\//)
  const artifact = savedText.value.match(/^---\r?\n(?:.*\r?\n)*?studioId:\s*([0-9a-z]{16})\s*\r?\n/)?.[1]
  if (!at || !artifact) return null
  const [, base, prototype] = at
  const url = `${base}_studio/files/source`
  return {
    async read(): Promise<SavedFile> {
      const answer = await fetch(`${url}?prototype=${prototype}&artifact=${artifact}`)
      if (!answer.ok) throw new Error('The saved page could not be read.')
      return answer.json()
    },
    // Saved over the version just read: the service refuses if the document changed in between, or if the person
    // may not change the prototype.
    async write(content: string, version: string) {
      const answer = await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prototype, artifact, content, base: version }),
      })
      if (!answer.ok) throw new Error('The page could not be saved.')
    },
  }
}

// The page shown for the sections that exist now, and its changes.
export function useArrangement(available: Ref<string[]>) {
  const file = useSavedFile()
  const kept = pageOf(savedText.value)
  const carried = kept ? null : pageBefore()
  const page = ref<Page>(kept ?? carried ?? { arrangement: null, fonts: fontSet(null) })
  // Whether the person may save: not known (null) until the studio has answered, and never where nothing can be
  // saved.
  const canSave = ref<boolean | null>(file ? null : false)
  // Whether this screen shows something the prototype doesn't hold: a change by someone who can't save, or one on
  // its way there.
  let ahead = Boolean(carried)
  let saving = false
  let again = false
  let failed = 0
  let timer: ReturnType<typeof setTimeout> | undefined

  const arrangement = computed(() => mergeArrangement(page.value.arrangement, available.value))

  async function save() {
    if (!file) return
    if (saving) {
      again = true
      return
    }
    saving = true
    try {
      const now = await file.read()
      canSave.value = now.editable
      if (now.editable && ahead) {
        const text = writeSavedPage(now.content, keepMissing(arrangement.value, page.value.arrangement), {
          fonts: page.value.fonts,
        })
        if (text !== now.content) await file.write(text, now.version)
        ahead = again
        failed = 0
        // The prototype holds the page now: this browser's old copy has done its part.
        for (const key of Object.values(oldKeys)) localStorage.removeItem(key)
      }
    } catch {
      // The document changed in between, or the studio didn't answer: twice more, then the next change tries.
      if (failed++ < 2) again = true
    } finally {
      saving = false
      if (again) {
        again = false
        save()
      }
    }
  }

  // Several changes in a row (a section dragged past others) are saved once.
  function keep() {
    ahead = true
    clearTimeout(timer)
    timer = setTimeout(save, 200)
  }

  function change(next: Arrangement) {
    page.value = { ...page.value, arrangement: keepMissing(next, page.value.arrangement) }
    keep()
  }

  // Someone who can't save goes back to the saved page; the others to the starting page, which is then saved.
  function reset() {
    const saved = pageOf(savedText.value)
    if (canSave.value !== true && saved) {
      page.value = saved
      ahead = false
      return
    }
    page.value = { ...page.value, arrangement: startingArrangement(available.value) }
    keep()
  }

  const fonts = computed<FontSet>({
    get: () => page.value.fonts,
    set(set) {
      page.value = { ...page.value, fonts: set }
      keep()
    },
  })

  // The saved page changed while this one is open (someone else saved): show it, unless this screen is ahead.
  watch(savedText, (text) => {
    const saved = pageOf(text)
    if (saved && !ahead && !saving) page.value = saved
  })

  // Asks the studio who is looking, and saves a page carried over from this browser.
  save()

  const listOpen = ref(read(listKey) !== false)
  watch(listOpen, (open) => write(listKey, open))

  return { arrangement, change, reset, listOpen, fonts, canSave }
}
