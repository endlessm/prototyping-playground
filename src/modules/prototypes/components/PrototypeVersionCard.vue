<script setup lang="ts">
import type {
  ManifestArtifact,
  ManifestPrototype,
} from '../../../../app/composables/useManifest'
import type {
  VersionStatus,
  ViewVersion,
} from '../../../../tooling/manifest/versions'
import ViewEmbed from '../types/view/ViewEmbed.vue'
import { versionAddress } from '../composables/useVersionSteps'

// One version in the Versions strip: a live picture of it that opens it, its
// number, its status as an icon and its direction as a note, both with
// tooltips. A rejected version that isn't open is folded to a narrow tab
// that unfolds; once unfolded it can fold again. The open card is marked
// current and holds the open version's actions (`#actions`).
const props = defineProps<{
  prototype: ManifestPrototype
  version: ViewVersion
  /** Its view in the manifest, for the picture. */
  artifact?: ManifestArtifact
  open: boolean
  folded: boolean
}>()
const emit = defineEmits<{ fold: [folded: boolean] }>()
defineSlots<{ actions?: () => unknown }>()
const { t } = useI18n()

const PICTURE_WIDTH = 192
const PICTURE_HEIGHT = 120

const MARKS: Record<VersionStatus, { icon: string; class: string }> = {
  running: { icon: 'i-lucide-circle', class: 'text-muted' },
  picked: { icon: 'i-lucide-circle-check', class: 'text-primary' },
  rejected: { icon: 'i-lucide-circle-slash', class: 'text-muted' },
}
const mark = computed(() => MARKS[props.version.status])
const status = computed(() => t(`versions.${props.version.status}`))
const to = computed(() => versionAddress(props.prototype.id, props.version.id))
const note = computed(() =>
  props.version.direction
    ? t('versions.directionNote', {
        name: props.version.name,
        direction: props.version.direction,
      })
    : undefined,
)
</script>

<template>
  <li :data-version="version.name" class="shrink-0">
    <UButton
      v-if="folded"
      color="neutral"
      variant="soft"
      :aria-label="t('versions.unfold', { name: version.name })"
      aria-expanded="false"
      class="h-full w-8 justify-center px-0 text-xs"
      @click="emit('fold', false)"
    >
      <span class="[writing-mode:vertical-rl]">{{ version.name }}</span>
    </UButton>
    <div
      v-else
      class="flex flex-col gap-1.5"
      :style="{ width: `${PICTURE_WIDTH}px` }"
    >
      <ULink
        :to="to"
        :aria-label="version.name"
        :aria-current="open ? 'page' : undefined"
        class="block overflow-hidden rounded-md ring-1 ring-default hover:ring-accented focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        :class="{ 'ring-2 ring-primary hover:ring-primary': open }"
      >
        <ViewEmbed
          v-if="artifact"
          :prototype="prototype"
          :artifact="artifact"
          :width="PICTURE_WIDTH"
          :height="PICTURE_HEIGHT"
        />
        <div
          v-else
          class="bg-elevated"
          :style="{
            width: `${PICTURE_WIDTH}px`,
            height: `${PICTURE_HEIGHT}px`,
          }"
        />
      </ULink>
      <div class="flex h-6 min-w-0 items-center gap-1.5 text-xs">
        <UTooltip :text="status">
          <span role="img" :aria-label="status" class="flex shrink-0">
            <UIcon :name="mark.icon" class="size-3.5" :class="mark.class" />
          </span>
        </UTooltip>
        <span
          class="font-medium"
          :class="open ? 'text-highlighted' : 'text-muted'"
        >
          {{ version.name }}
        </span>
        <UTooltip v-if="note" :text="note" :content="{ side: 'top' }">
          <span role="img" :aria-label="note" class="flex shrink-0">
            <UIcon name="i-lucide-sticky-note" class="size-3.5 text-muted" />
          </span>
        </UTooltip>
        <span class="flex-1" />
        <slot v-if="open" name="actions" />
        <UButton
          v-if="version.status === 'rejected' && !open"
          size="xs"
          color="neutral"
          variant="ghost"
          icon="i-lucide-fold-horizontal"
          :aria-label="t('versions.fold', { name: version.name })"
          aria-expanded="true"
          @click="emit('fold', true)"
        />
      </div>
    </div>
  </li>
</template>
