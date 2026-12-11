import type { ManifestVersionedView } from '../../../../tooling/manifest/build'
import type { VersionStatus } from '../../../../tooling/manifest/versions'
import { showsStatuses, withStatus } from '../utils/versionStatuses'

/**
 * Changes to a versioned view's `versions.json` through the Prototypes
 * module's handler on the local dev server (`../server/versions.ts`). The
 * page follows the file through the manifest, which the dev server pushes
 * once it changes. The deployed site has no handler, so nothing calls this
 * there. Directions, Next and new versions are written by agents and
 * `yarn studio versions`, not from the page.
 */
export function useVersionWrites(prototype: () => string) {
  const url = import.meta.dev
    ? `${useRuntimeConfig().app.baseURL}_studio/modules/prototypes/versions`
    : ''

  return {
    setStatus: (version: string, status: VersionStatus) =>
      requestJson(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'status',
          prototype: prototype(),
          version,
          status,
        }),
      }),
  }
}

/**
 * A versioned view's versions with the person's own status changes shown at
 * once, before the file is written: `change` updates them on the spot, then
 * saves. Saves run one after another, so the last press wins. Once every
 * save has answered, the manifest takes over again as soon as it shows the
 * same statuses, or with its next push (the file is the truth, whoever wrote
 * it). A failed save drops what was shown and rejects, for the caller to say
 * why.
 */
export function useVersionStatuses(
  prototype: () => string,
  view: () => ManifestVersionedView | undefined,
) {
  const { setStatus } = useVersionWrites(prototype)
  const shown = ref<{ path: string; statuses: Record<string, VersionStatus> }>()
  const pending = ref(0)
  let queue: Promise<unknown> = Promise.resolve()

  const versions = computed(() => {
    const current = view()
    if (!current) return []
    const own = shown.value?.path === current.path ? shown.value : undefined
    if (!own) return current.versions
    return current.versions.map((version) => {
      const status = own.statuses[version.id]
      return status && status !== version.status
        ? { ...version, status }
        : version
    })
  })

  function settle(pushed: boolean) {
    const current = view()
    if (!shown.value) return
    if (
      !current ||
      shown.value.path !== current.path ||
      showsStatuses(current.versions, shown.value.statuses) ||
      (pushed && pending.value === 0)
    )
      shown.value = undefined
  }
  // Following the file needs its pushes, which arrive on their own.
  watch(
    () => view()?.versions,
    () => settle(true),
  )

  function change(id: string, status: VersionStatus): Promise<void> {
    const path = view()?.path
    if (!path) return Promise.resolve()
    shown.value = {
      path,
      statuses: Object.fromEntries(
        withStatus(versions.value, id, status).map((version) => [
          version.id,
          version.status,
        ]),
      ),
    }
    pending.value++
    const write = queue.then(() => setStatus(id, status))
    queue = write.catch(() => undefined)
    return write.then(
      () => {
        pending.value--
        settle(false)
      },
      (error: unknown) => {
        pending.value--
        shown.value = undefined
        throw error
      },
    )
  }

  return { versions, saving: computed(() => pending.value > 0), change }
}
