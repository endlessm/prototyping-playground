<!-- @studio-id vbr00pdrdg8ahr5v -->
<!-- @studio-state harke4r11skar93m Edit task -->
<!-- @studio-state bq6mqkrtvy0h0hbg New task -->
<script setup lang="ts">
import TaskSettings from '../_parts/TaskSettings.vue'

withDefaults(defineProps<{ draft?: boolean }>(), { draft: false })
</script>

<script lang="ts">
export const system = { user: 'admin' }

export const states = [
  { title: 'Edit task', props: { draft: false } },
  { title: 'New task', props: { draft: true } },
]
</script>

<template>
  <TaskSettings :key="String(draft)" :draft="draft" />
</template>
