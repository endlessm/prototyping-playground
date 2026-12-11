<script setup lang="ts">
import type {
  ManifestArtifact,
  ManifestPrototype,
} from '../../../../app/composables/useManifest'
import type { ViewVersion } from '../../../../tooling/manifest/versions'
import ViewEmbed from '../types/view/ViewEmbed.vue'
import { versionAddress } from '../composables/useVersionSteps'
import PrototypeVersionMark from './PrototypeVersionMark.vue'
import PrototypeVersionNote from './PrototypeVersionNote.vue'

// One version in the Versions strip: a live picture of it that opens it, its
// number, its status as a mark and its direction as a note that opens. A
// rejected version that isn't open is folded to a narrow tab, with its mark,
// that unfolds; once unfolded it can fold again. The open card is marked
// current and holds
// the open version's actions (`#actions`); the version in Compare's second
// frame has a dashed outline. While choosing one for Compare, the picture
// chooses its version (`choose`) instead of opening it; with a modifier key
// it still opens, in a new tab or window.
const props = defineProps<{
  prototype: ManifestPrototype
  version: ViewVersion
  /** Its view in the manifest, for the picture. */
  artifact?: ManifestArtifact
  open: boolean
  folded: boolean
  compared?: boolean
  choosing?: boolean
}>()
const emit = defineEmits<{ fold: [folded: boolean]; choose: [] }>()
defineSlots<{ actions?: () => unknown }>()
const { t } = useI18n()

const PICTURE_WIDTH = 192
const PICTURE_HEIGHT = 120

const status = computed(() => t(`versions.${props.version.status}`))
const to = computed(() => versionAddress(props.prototype.id, props.version.id))
const descriptionId = useId()
// What a screen reader hears after the link's name: the status, whether
// Compare shows it, and the direction.
const description = computed(() =>
  [
    status.value,
    props.compared ? t('versions.inCompare') : undefined,
    props.version.direction
      ? t('versions.directionNote', {
          name: props.version.name,
          direction: props.version.direction,
        })
      : undefined,
  ]
    .filter(Boolean)
    .join('. '),
)

function pictureClick(event: MouseEvent) {
  if (!props.choosing || event.button !== 0) return
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  if (!(event.target as Element | null)?.closest('a')) return
  event.preventDefault()
  event.stopPropagation()
  emit('choose')
}
</script>

<template>
  <li :data-version="version.name" class="shrink-0">
    <UButton
      v-if="folded"
      color="neutral"
      variant="soft"
      :aria-label="t('versions.unfold', { name: version.name, status })"
      aria-expanded="false"
      class="h-full w-8 flex-col items-center justify-center gap-1.5 px-0 text-xs"
      :class="{
        'outline-2 outline-offset-2 outline-primary outline-dashed': compared,
      }"
      @click="emit('fold', false)"
    >
      <PrototypeVersionMark :status="version.status" decorative />
      <span class="[writing-mode:vertical-rl]">{{ version.name }}</span>
    </UButton>
    <div
      v-else
      class="flex flex-col gap-1.5"
      :style="{ width: `${PICTURE_WIDTH}px` }"
      @click.capture="pictureClick"
    >
      <ULink
        :to="to"
        :aria-label="version.name"
        :aria-describedby="descriptionId"
        :aria-current="open ? 'page' : undefined"
        class="block overflow-hidden rounded-md ring-1 ring-default hover:ring-accented focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        :class="{
          'ring-2 ring-primary hover:ring-primary': open,
          'outline-2 outline-offset-2 outline-primary outline-dashed': compared,
        }"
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
      <span :id="descriptionId" hidden>{{ description }}</span>
      <div class="flex h-6 min-w-0 items-center gap-1.5 text-xs">
        <PrototypeVersionMark :status="version.status" />
        <span
          class="font-medium"
          :class="open ? 'text-highlighted' : 'text-muted'"
        >
          {{ version.name }}
        </span>
        <PrototypeVersionNote v-if="version.direction" :version="version" />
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
