<script setup lang="ts">
import type { ManifestPrototype } from '../../../../app/composables/useManifest'
import type {
  VersionStatus,
  ViewVersion,
} from '../../../../tooling/manifest/versions'
import { useMayChange } from '../composables/usePrototypeActions'

// Pick and Reject on the open version's card, for whoever may change the
// prototype while the studio runs locally. Each is a toggle: pressing it
// again puts the version back in the running. It asks the strip for the new
// status (`change`), which shows it at once and saves it.
const props = defineProps<{
  prototype: ManifestPrototype
  version: ViewVersion
  /** Whether a status is still being saved. */
  saving?: boolean
}>()
const emit = defineEmits<{ change: [status: VersionStatus] }>()
const { t } = useI18n()
const editable = useMayChange(() => props.prototype)

const CONTROLS = [
  { status: 'picked', label: 'versions.pick', icon: 'i-lucide-circle-check' },
  {
    status: 'rejected',
    label: 'versions.reject',
    icon: 'i-lucide-circle-slash',
  },
] as const

// Never disabled while saving: a disabled button drops the keyboard focus to
// the page's start. A second press is saved after the first.
function toggle(status: VersionStatus) {
  emit('change', props.version.status === status ? 'running' : status)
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
        :aria-busy="saving || undefined"
        @click="toggle(control.status)"
      />
    </UTooltip>
  </div>
</template>
