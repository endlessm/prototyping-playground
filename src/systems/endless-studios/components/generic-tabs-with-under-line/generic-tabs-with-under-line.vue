<!--
  The tabs with underline: the app's own components/Generic/TabsWithUnderLine.vue, copied unchanged. Screens import
  `~/components/Generic/TabsWithUnderLine.vue`, give it the tabs and the current one, and switch on
  `changeCurrentTab`. Bare it has no tabs, so this file gives it an institution's tabs, and follows the person's click
  until the dial sets another tab.
-->
<script setup lang="ts">
import { computed, ref } from 'vue';
import TabsWithUnderLine from '~/components/Generic/TabsWithUnderLine.vue';

const props = withDefaults(
  defineProps<{
    /** The tab shown as current. */
    currentTab?: 'Users' | 'Programs' | 'Codes' | 'Allowed programs';
  }>(),
  { currentTab: 'Users' },
);

const tabs = ['Users', 'Programs', 'Codes', 'Allowed programs'].map((name) => ({ id: name, name }));

// The person's click, until the dial sets another tab.
const clicked = ref<{ from: string; value: string }>();
const current = computed(() => (clicked.value?.from === props.currentTab ? clicked.value.value : props.currentTab));
</script>

<template>
  <TabsWithUnderLine
    :current-tab="current"
    :tabs="tabs"
    @change-current-tab="clicked = { from: currentTab, value: $event.id }"
  />
</template>
