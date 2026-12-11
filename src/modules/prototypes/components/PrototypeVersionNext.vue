<script setup lang="ts">
import {
  refreshManifest,
  type ManifestPrototype,
} from '../../../../app/composables/useManifest'
import type { ManifestVersionedView } from '../../../../tooling/manifest/build'
import type { ViewVersion } from '../../../../tooling/manifest/versions'
import { useMayChange } from '../composables/usePrototypeActions'
import { versionAddress } from '../composables/useVersionSteps'
import { useVersionWrites } from '../composables/useVersionWrites'
import PrototypeVersionDirection from './PrototypeVersionDirection.vue'

// The Next card at the start of the Versions strip: the version not made
// yet, the version it will copy (the picked one, else the newest) and the
// direction that briefs it. Whoever may change the prototype writes that
// direction here and makes the version with New version, which opens the
// copy. Everyone else reads it.
const props = defineProps<{
  prototype: ManifestPrototype
  view: ManifestVersionedView
  /** The next version's name, such as `v05`. */
  name: string
  /** The version New version copies. */
  source?: ViewVersion
}>()
const { t } = useI18n()
const toast = useStudioToast()
const editable = useMayChange(() => props.prototype)
const { setNext, newVersion } = useVersionWrites(() => props.prototype.id)
const creating = ref(false)
// Any of the view's versions names it to the handler.
const anyVersion = computed(() => props.view.versions[0]!.id)

async function make() {
  creating.value = true
  try {
    const created = await newVersion(anyVersion.value)
    toast.success(t('versions.created', { name: created.name }))
    await refreshManifest()
    await navigateTo(versionAddress(props.prototype.id, created.id))
  } catch (error) {
    toast.error(t('versions.createFailed'), (error as Error).message)
  } finally {
    creating.value = false
  }
}
</script>

<template>
  <li
    data-version="next"
    class="flex w-48 shrink-0 flex-col gap-1 rounded-md border border-dashed border-default p-3 text-xs"
  >
    <p class="font-medium text-highlighted">
      {{ name }} <span class="text-muted">· {{ t('versions.next') }}</span>
    </p>
    <p v-if="source" class="text-muted">
      {{ t('versions.from', { name: source.name }) }}
    </p>
    <p
      v-if="view.next"
      class="line-clamp-5 whitespace-pre-line text-default"
      :title="view.next"
    >
      {{ view.next }}
    </p>
    <p v-else class="text-muted">{{ t('versions.noDirection') }}</p>
    <div v-if="editable" class="mt-auto flex items-center gap-1 pt-1">
      <PrototypeVersionDirection
        :label="
          view.next
            ? t('versions.editNext', { name })
            : t('versions.writeNext', { name })
        "
        :title="t('versions.directionFor', { name })"
        :text="view.next"
        :save="(text) => setNext(anyVersion, text)"
      />
      <span class="flex-1" />
      <UButton
        size="xs"
        color="neutral"
        variant="soft"
        icon="i-lucide-copy-plus"
        :label="creating ? t('versions.creating') : t('versions.newVersion')"
        :loading="creating"
        @click="make"
      />
    </div>
  </li>
</template>
