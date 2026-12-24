<script setup lang="ts">
import KitAction from './KitAction.vue'
import { createAccount, type KitActionSpec } from './actions'

// The row of actions that ends a section: by default Create free account, then whatever else the section offers.
// On a phone-width section the actions stack and fill the width.
withDefaults(
  defineProps<{
    actions?: KitActionSpec[]
    align?: 'start' | 'center'
    size?: 'md' | 'lg' | 'xl'
  }>(),
  { actions: () => [createAccount], align: 'start', size: 'lg' },
)
</script>

<template>
  <div class="kit-actions" :class="`kit-actions-${align}`">
    <KitAction v-for="action in actions" :key="action.label" v-bind="action" :size="size" />
  </div>
</template>

<style scoped>
.kit-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 16px;
}

.kit-actions-center {
  justify-content: center;
}

@container kit-section (max-width: 639px) {
  .kit-actions > * {
    flex: 1 1 100%;
    justify-content: center;
  }
}
</style>
