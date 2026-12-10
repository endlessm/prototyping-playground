<script setup lang="ts">
import type { ManifestPrototype } from '../../../../app/composables/useManifest'
import type {
  VersionStatus,
  ViewVersion,
} from '../../../../tooling/manifest/versions'
import { useMayChange } from '../composables/usePrototypeActions'
import { useVersionWrites } from '../composables/useVersionWrites'

// Pick and Reject on the open version's card, for whoever may change the
// prototype while the studio runs locally. Each is a toggle: pressing it
// again puts the version back in the running. Picking another version puts
// the previous pick back in the running (the handler does it).
const props = defineProps<{
  prototype: ManifestPrototype
  version: ViewVersion
}>()
const { t } = useI18n()
const toast = useStudioToast()
const editable = useMayChange(() => props.prototype)
const { saving, setStatus } = useVersionWrites(() => props.prototype.id)

const CONTROLS = [
  { status: 'picked', label: 'versions.pick', icon: 'i-lucide-circle-check' },
  {
    status: 'rejected',
    label: 'versions.reject',
    icon: 'i-lucide-circle-slash',
  },
] as const

async function toggle(status: VersionStatus) {
  try {
    await setStatus(
      props.version.id,
      props.version.status === status ? 'running' : status,
    )
  } catch (error) {
    toast.error(t('versions.saveFailed'), (error as Error).message)
  }
}
</script>

<template>
  <div v-if="editable" class="flex shrink-0 items-center gap-0.5">
    <UTooltip
      v-for="control in CONTROLS"
      :key="control.status"
      :text="
        version.status === control.status
          ? t('versions.backToRunning')
          : t(control.label)
      "
    >
      <UButton
        size="xs"
        color="neutral"
        :variant="version.status === control.status ? 'soft' : 'ghost'"
        :icon="control.icon"
        :aria-label="t(control.label)"
        :aria-pressed="version.status === control.status"
        :disabled="saving"
        @click="toggle(control.status)"
      />
    </UTooltip>
  </div>
</template>
