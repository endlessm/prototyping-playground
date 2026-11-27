---
title: Progress list
description: A leader's table of task updates: who, which task, the enrollment code, what changed, when, and the task's status.
source: The app's own components/Leader/Generic/ProgressList.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Leader/Generic/ProgressList.vue
---

## When to use

The User progress tabs of a program and of a game (`Leader/Program/Tabs/UserProgress.vue`, `Leader/Project/Tabs/UserProgress.vue`) list their learners' updates with it, newest first; a click on a row opens the task to review. An update from the last day gets a **New** badge. A team's update shows the team's name unless the team has one member. Only programs show the Code column.

## In Vue screens

```vue
<script setup lang="ts">
import ProgressList from '~/components/Leader/Generic/ProgressList.vue'
</script>

<template>
  <ProgressList
    v-model:sorting="sorting"
    :user-progress-list="taskProgressList"
    :loading="pending"
    show-enrollment-code
    sortable
    @edit="routeToEdit"
  >
    <template #toolbar>…</template>
  </ProgressList>
</template>
```

Each item is a `TaskProgressItem` (`~/types/taskProgress`): a user's `task_instance` or a team's `group_task_instance`.
