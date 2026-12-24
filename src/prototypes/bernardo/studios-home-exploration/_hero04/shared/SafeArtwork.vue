<script setup lang="ts">
import { ref, watch } from 'vue'
const props = withDefaults(
  defineProps<{
    src?: string | null
    alt?: string
    ratio?: string
    lazy?: boolean
  }>(),
  { alt: '', ratio: '12 / 7', lazy: false },
)
const failed = ref(false)
watch(
  () => props.src,
  () => {
    failed.value = false
  },
)
</script>
<template>
  <div class="art-safe" :style="{ aspectRatio: ratio }">
    <img
      v-if="src && !failed"
      :key="src"
      :src="src"
      :alt="alt"
      :loading="lazy ? 'lazy' : 'eager'"
      decoding="async"
      @error="failed = true"
    />
    <div v-else class="art-fallback" :aria-hidden="alt ? undefined : true">
      <UIcon name="i-lucide-image-off" aria-hidden="true" />
      <span v-if="alt">Artwork unavailable</span>
    </div>
  </div>
</template>
<style scoped>
.art-safe {
  position: relative;
  isolation: isolate;
  min-width: 0;
  width: 100%;
  overflow: hidden;
  background: var(--art-matte, #f4f1f8);
  border-radius: inherit;
}
.art-safe img,
.art-fallback {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.art-safe img {
  display: block;
  object-fit: var(--art-fit, cover);
  object-position: var(--art-position, center);
}
.art-fallback {
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 7px;
  color: #53495f;
  text-align: center;
  font-size: 12px;
  font-weight: 650;
  padding: 8px;
}
.art-fallback > span:first-child {
  font-size: 21px;
}
</style>
