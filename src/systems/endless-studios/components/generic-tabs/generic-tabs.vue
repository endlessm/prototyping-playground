<!--
  The tabs: the app's own components/Generic/Tabs.vue, copied unchanged. Screens import `~/components/Generic/Tabs.vue`,
  give it the tabs and the current one, and switch on `changeCurrentTab`. Bare it has no tabs, so this file gives it
  the game overview's Overview and Members, and follows the person's click until the dial sets another tab.
-->
<script setup lang="ts">
import { computed, ref } from 'vue';
import Tabs from '~/components/Generic/Tabs.vue';

const props = withDefaults(
  defineProps<{
    /** The tab shown as current. */
    currentTab?: 'overview' | 'members';
  }>(),
  { currentTab: 'overview' },
);

// Tabs translates each label, so these are the locale keys the game overview passes.
const tabs = [
  { id: 'overview', name: 'overview' },
  { id: 'members', name: 'members' },
];

// The person's click, until the dial sets another tab.
const clicked = ref<{ from: string; value: string }>();
const current = computed(() => (clicked.value?.from === props.currentTab ? clicked.value.value : props.currentTab));
</script>

<template>
  <Tabs
    :current-tab="current"
    :tabs="tabs"
    value-key="id"
    label-key="name"
    @change-current-tab="clicked = { from: currentTab, value: $event.id }"
  />
</template>
