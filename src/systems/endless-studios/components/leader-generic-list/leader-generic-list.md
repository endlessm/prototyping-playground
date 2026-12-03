---
title: Leader list
description: The leader console's table — a white rounded box with a bold header row and one row per item, with optional Delete and Options columns.
source: The app's own components/Leader/Generic/List.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Leader/Generic/List.vue
---

## When to use

Leader screens list what they manage with it: a program's tasks and enrollment codes (`Leader/Program/Tabs/Tasks.vue`, `EnrollmentCodes.vue`), a game's tasks, users, uploads, news, FAQ and codes (`Leader/Project/Tabs/*`), channels and game categories in their modals, the feed console (`pages/leader/feed-console/index.vue`) and analytics (`pages/leader/analytics/index.vue`).

For a new table, use Nuxt UI's `UTable` instead.

## How it behaves

- `data-columns` lists, per column, the item fields it shows: the first on its own line, the others smaller underneath. An array value is joined with commas, `true` shows a check mark, a `{ username, image_url }` object shows an avatar and name, and an empty value shows `-`.
- `column-style-pattern` picks which columns are dark: `zebra` alternates, `emphasized-first` darkens the first.
- `editable` makes rows clickable (`edit` with the item); `deletable` adds a trash button (`delete` with its id); `options` adds a ⋯ menu (`optionSelected` with the option and the item). `row-options` picks the options per row.
- `columns-width` takes a width class per column; without it the columns share the width equally.

## In Vue screens

```vue
<script>
import List from '~/components/Leader/Generic/List.vue'

export default {
  components: { List },
  data() {
    return {
      columnsNames: ['Name', 'Status', 'Disciplines', '#users'],
      dataColumns: [['name'], ['status'], ['disciplinesString'], ['instances_count']],
      columnsWidth: ['w-4/12', 'w-5/12', 'w-1/12', 'w-2/12'],
    }
  },
}
</script>

<template>
  <List
    :items="tasks"
    :column-names="columnsNames"
    :data-columns="dataColumns"
    :columns-width="columnsWidth"
    column-style-pattern="zebra"
    :editable="adminsProgram"
    :deletable="adminsProgram"
    test-id-name="name"
    @edit="routeToEdit"
    @delete="askToDeleteTask"
  />
</template>
```
