<script setup lang="ts">
import s from './hifi.module.css'

const props = defineProps<{ mark: 'new' | 'edited' }>()
const label = props.mark === 'new' ? 'New' : 'Edited'
</script>

<template>
  <span :class="[s.changeMark, mark === 'new' ? s.changeMarkNew : s.changeMarkEdited]" :title="label" role="img" :aria-label="label" />
</template>
