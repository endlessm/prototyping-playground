<!--
  The filter: the app's own components/Generic/Filter.vue, copied unchanged. Screens import
  `~/components/Generic/Filter.vue` and give it a list of filters and the one selected. Bare it has neither, so this
  file gives it the game page's task filters. It reads the selected filter only when it mounts, so a change to it
  mounts it again.
-->
<script setup lang="ts">
import FilterList from '~/components/Generic/Filter.vue';

withDefaults(
  defineProps<{
    /** The filter selected when it opens. */
    defaultFilter?: 'All' | 'My tasks' | 'Done';
  }>(),
  { defaultFilter: 'All' },
);

const filters = [
  { id: 'tasks-filter-all', name: 'All' },
  { id: 'tasks-filter-my-tasks', name: 'My tasks' },
  { id: 'tasks-filter-done', name: 'Done' },
];
</script>

<template>
  <FilterList :key="defaultFilter" :default-filter="defaultFilter" :filters="filters" />
</template>
