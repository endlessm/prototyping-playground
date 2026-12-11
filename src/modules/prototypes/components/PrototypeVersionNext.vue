<script setup lang="ts">
import type { ManifestVersionedView } from '../../../../tooling/manifest/build'
import type { ViewVersion } from '../../../../tooling/manifest/versions'

// The Next card at the start of the Versions strip: the version not made
// yet, the version it will copy (the picked one, else the newest) and the
// direction that briefs it. It only reads: agents write the direction and
// make the version with `yarn studio versions <view> next`.
defineProps<{
  view: ManifestVersionedView
  /** The next version's name, such as `v05`. */
  name: string
  /** The version the next one copies. */
  source?: ViewVersion
}>()
const { t } = useI18n()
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
  </li>
</template>
