import { useLocalStorage } from '@vueuse/core'
import type { OpenArtifact } from './usePrototype'

/** Whether versioned views show their Versions strip, in this browser. */
export const useVersionsShown = () =>
  useLocalStorage('design-studio:versions-strip', true)

/** A version's own address in its prototype. */
export const versionAddress = (prototypeId: string, versionId: string) =>
  `/prototypes/${prototypeId}/artifacts/${versionId}`

/**
 * The open version's view and which of its versions is open. A named
 * state's address counts as its version's.
 */
export function useVersionSteps(artifact: () => OpenArtifact | undefined) {
  const view = computed(() => artifact()?.versionOf)
  const current = computed(() => {
    const open = artifact()
    return open ? (open.state?.view ?? open.id) : undefined
  })
  return { view, current }
}
