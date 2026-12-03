<!--
  The leader list: the app's own components/Leader/Generic/List.vue, copied unchanged. It needs its rows and columns,
  so rendered bare it can't start. This file gives it a program's tasks, laid out the way the Tasks tab
  (`Leader/Program/Tabs/Tasks.vue`) does, and turns its switches into dials.
-->
<script setup lang="ts">
import List from '~/components/Leader/Generic/List.vue';

withDefaults(
  defineProps<{
    /** Which columns are dark: `zebra`, `all-light`, `all-dark` or `emphasized-first`. */
    columnStylePattern?: 'zebra' | 'all-light' | 'all-dark' | 'emphasized-first';
    /** Rows highlight on hover and emit `edit` on click. */
    editable?: boolean;
    /** Adds a Delete column with a trash button that emits `delete`. */
    deletable?: boolean;
    /** Adds an Options column with a ⋯ menu that emits `optionSelected`. */
    hasOptions?: boolean;
  }>(),
  {
    columnStylePattern: 'zebra',
    editable: true,
    deletable: true,
    hasOptions: false,
  },
);

const columnNames = ['Name', 'Status', 'Disciplines', '#users'];
const dataColumns = [['name'], ['status'], ['disciplinesString'], ['instances_count']];
const columnsWidth = ['w-4/12', 'w-5/12', 'w-1/12', 'w-2/12'];
const options = [
  { id: 'duplicate', label: 'Duplicate' },
  { id: 'archive', label: 'Archive' },
];
const tasks = [
  {
    id: 101,
    name: 'Make a paper prototype',
    status: 'Published',
    disciplinesString: 'Design',
    instances_count: 38,
  },
  {
    id: 102,
    name: 'Build your first level in Endstar',
    status: 'Published',
    disciplinesString: 'Design, Programming',
    instances_count: 31,
  },
  {
    id: 103,
    name: 'Compose a title theme',
    status: 'Draft',
    disciplinesString: 'Audio',
    instances_count: 0,
  },
  {
    id: 104,
    name: 'Playtest with another team',
    status: 'Published',
    disciplinesString: 'Design, Art',
    instances_count: 12,
  },
];
</script>

<template>
  <List
    :items="tasks"
    :column-names="columnNames"
    :data-columns="dataColumns"
    :columns-width="columnsWidth"
    :column-style-pattern="columnStylePattern"
    :editable="editable"
    :deletable="deletable"
    :options="hasOptions ? options : []"
    test-id-name="name"
  />
</template>
