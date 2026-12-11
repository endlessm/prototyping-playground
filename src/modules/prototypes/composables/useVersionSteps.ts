import { useLocalStorage } from '@vueuse/core'
import type { OpenArtifact } from './usePrototype'

/** Whether versioned views show their Versions strip, in this browser. */
export const useVersionsShown = () =>
  useLocalStorage('design-studio:versions-strip', true)

/** A version's own address in its prototype. */
export const versionAddress = (prototypeId: string, versionId: string) =>
  `/prototypes/${prototypeId}/artifacts/${versionId}`

/**
 * The open version of a versioned view and the ones either side of it. A
 * named state's address counts as its version's.
 */
export function useVersionSteps(artifact: () => OpenArtifact | undefined) {
  const view = computed(() => artifact()?.versionOf)
  const current = computed(() => {
    const open = artifact()
    return open ? (open.state?.view ?? open.id) : undefined
  })
  const index = computed(
    () =>
      view.value?.versions.findIndex(({ id }) => id === current.value) ?? -1,
  )
  // Versions are listed oldest first.
  const newer = computed(() =>
    index.value < 0 ? undefined : view.value?.versions[index.value + 1],
  )
  const older = computed(() =>
    index.value < 1 ? undefined : view.value?.versions[index.value - 1],
  )
  return { view, current, newer, older }
}
