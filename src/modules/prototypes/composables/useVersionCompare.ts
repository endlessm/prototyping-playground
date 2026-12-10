import type { InjectionKey, Ref } from 'vue'
import type { ViewVersion } from '../../../../tooling/manifest/versions'
import { comparedVersion } from '../utils/compare'
import type { OpenArtifact } from './usePrototype'
import { useVersionSteps } from './useVersionSteps'

export interface VersionCompare {
  /** Whether the stage shows a second version beside the open one. */
  on: Readonly<Ref<boolean>>
  /** The open version. */
  open: Readonly<Ref<ViewVersion | undefined>>
  /** The version beside the open one, while comparing. */
  other: Readonly<Ref<ViewVersion | undefined>>
  /** Whether the open view has another version to compare with. */
  available: Readonly<Ref<boolean>>
  toggle: (on?: boolean) => void
  choose: (versionId: string) => void
}

const COMPARE: InjectionKey<VersionCompare> = Symbol('version-compare')

/**
 * Compare for the artifact page: whether the open versioned view shows a
 * second version beside the open one, and which. It belongs to the view
 * being compared, so another view opens without it; stepping between the
 * view's versions keeps it. Offered to the page's parts, such as the strip.
 */
export function provideVersionCompare(
  artifact: () => OpenArtifact | undefined,
) {
  const { view, current } = useVersionSteps(artifact)
  // The folder of the view being compared and the version chosen for it.
  const comparing = ref<string>()
  const chosen = ref<string>()

  const candidate = computed(() =>
    view.value && current.value
      ? comparedVersion(view.value.versions, current.value, chosen.value)
      : undefined,
  )
  const available = computed(() => candidate.value !== undefined)
  const on = computed(
    () => available.value && comparing.value === view.value?.path,
  )
  const other = computed(() => (on.value ? candidate.value : undefined))
  const open = computed(() =>
    view.value?.versions.find(({ id }) => id === current.value),
  )

  function toggle(next = !on.value) {
    chosen.value = undefined
    comparing.value = next ? view.value?.path : undefined
  }
  function choose(versionId: string) {
    chosen.value = versionId
  }

  const compare: VersionCompare = {
    on,
    open,
    other,
    available,
    toggle,
    choose,
  }
  provide(COMPARE, compare)
  return compare
}

/** The artifact page's Compare, when there is one. */
export const useVersionCompare = () => inject(COMPARE, undefined)
