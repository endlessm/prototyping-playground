import type { VersionStatus } from '../../../../tooling/manifest/versions'

/**
 * Changes to a versioned view's `versions.json` through the Prototypes
 * module's handler on the local dev server (`../server/versions.ts`). The
 * page follows the file through the manifest, which the dev server pushes
 * once it changes. The deployed site has no handler, so nothing calls this
 * there.
 */
export function useVersionWrites(prototype: () => string) {
  const url = import.meta.dev
    ? `${useRuntimeConfig().app.baseURL}_studio/modules/prototypes/versions`
    : ''
  const saving = ref(false)

  async function write(action: string, body: Record<string, unknown>) {
    saving.value = true
    try {
      await requestJson(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, prototype: prototype(), ...body }),
      })
    } finally {
      saving.value = false
    }
  }

  return {
    saving: readonly(saving),
    setStatus: (version: string, status: VersionStatus) =>
      write('status', { version, status }),
  }
}
