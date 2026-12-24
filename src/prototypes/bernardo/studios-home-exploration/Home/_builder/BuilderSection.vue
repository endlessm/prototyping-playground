<script setup lang="ts">
import { onErrorCaptured, ref, watch, type Component } from 'vue'

// One section of the builder's page. It keeps its place and height while it waits to mount, and when its
// version breaks (a view another session is half way through) it shows as unavailable instead of taking the
// page down.
const props = defineProps<{
  name: string
  // Such as 'Hero v02', for the unavailable note.
  label: string
  component: Component
  mounted: boolean
  slotId: string
}>()

const failed = ref(false)
// Another version of the same section gets its own chance.
watch(
  () => props.component,
  () => (failed.value = false),
)

onErrorCaptured((error) => {
  failed.value = true
  console.warn('[Site builder] A section could not load:', error)
  return false
})

function reload() {
  location.reload()
}
</script>

<template>
  <div
    :id="slotId"
    class="sb-slot"
    :data-section="name"
    :data-version="label"
    :data-state="failed ? 'unavailable' : mounted ? 'mounted' : 'waiting'"
  >
    <div v-if="failed" class="sb-unavailable" role="status">
      <UIcon name="i-lucide-circle-alert" class="sb-unavailable-icon" />
      <p class="sb-unavailable-title">{{ label }} is unavailable</p>
      <p class="sb-unavailable-text">It couldn’t load. The rest of the page still works.</p>
      <UButton color="neutral" variant="outline" size="sm" icon="i-lucide-rotate-cw" @click="reload">
        Reload
      </UButton>
    </div>
    <component :is="component" v-else-if="mounted" />
    <div v-else class="sb-waiting" aria-hidden="true" />
  </div>
</template>

<style scoped>
.sb-slot {
  scroll-margin-top: 64px;
}

/* One rhythm for the whole page, whichever look a section comes from: each brings its own generous margins for
   when it stands alone, and two of them together left holes between sections. The hero and the footer keep theirs. */
.sb-slot :deep(.kit-section.kit-space-normal > .kit-body) {
  --kit-space: 48px;
}

@container kit-section (min-width: 640px) {
  .sb-slot :deep(.kit-section.kit-space-normal > .kit-body) {
    --kit-space: 64px;
  }
}

@container kit-section (min-width: 1024px) {
  .sb-slot :deep(.kit-section.kit-space-normal > .kit-body) {
    --kit-space: 80px;
  }
}

/* The globe sinks into the page with no margin of its own, so what follows it brings all the air. */
.sb-slot:has(> .sq7) + .sb-slot :deep(.kit-section.kit-space-normal > .kit-body) {
  padding-top: calc(var(--kit-space) * 1.6);
}

.sb-waiting {
  min-height: 560px;
}

.sb-unavailable {
  display: grid;
  justify-items: center;
  gap: 8px;
  margin: 24px;
  padding: 48px 24px;
  border: 1px dashed var(--ui-border-accented);
  border-radius: 12px;
  color: var(--ui-text-muted);
  text-align: center;
}

.sb-unavailable-icon {
  width: 24px;
  height: 24px;
}

.sb-unavailable-title {
  color: var(--ui-text-highlighted);
  font-weight: 600;
}

.sb-unavailable-text {
  margin-bottom: 8px;
  font-size: 14px;
}
</style>
