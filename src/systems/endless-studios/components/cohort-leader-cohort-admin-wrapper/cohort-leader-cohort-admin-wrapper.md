---
title: Cohort leader page frame
description: The frame of every leader page under one cohort, with the breadcrumb back to its program, the cohort's name, status and dates, the page's actions and its content.
source: The app's own components/Cohort/Leader/CohortAdminWrapper.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452. Built on Leader/Generic/AdminPageHeader.vue and Nuxt UI's UBadge.
app: components/Cohort/Leader/CohortAdminWrapper.vue
---

## When to use

Wrap each page under `/leader/programs/<program>/cohorts/<cohort>/`: the cohort's hub, Users, Codes, Task progress, Quizzes and Prompt scores. Leave out `title` on the hub, which shows the cohort's name; every other page passes its own name. System and program admins get `canEditCohort: true` in both slots; the cohort's facilitator gets `false`; anyone else sees nothing.

## In Vue screens

Import the copied file; it reads the program and cohort from the address and loads the cohort with `GetCohortById`, so a view samples that query and a staff `system.user`:

```vue
<script setup lang="ts">
import CohortAdminWrapper from '~/components/Cohort/Leader/CohortAdminWrapper.vue'

export const system = {
  user: 'admin',
  sample: { queries: { GetCohortById: { getCohortById: { id: 12, name: 'Maple Ridge — Spring', cohort_status: 'in_progress', /* … */ program: { id: 3, name: 'Game Making 101', role_id: null } } } } },
}
</script>

<template>
  <CohortAdminWrapper :title="$t('codes')">
    <template #actions="{ canEditCohort }">
      <UButton v-if="canEditCohort" :label="$t('cohort.edit')" />
    </template>
    <template #default="{ cohort }">
      <CohortCodes :cohort="cohort" />
    </template>
  </CohortAdminWrapper>
</template>
```

This page's frame answers the query itself, chooses the cohort with `status` and the visitor with `viewer`, and draws a sample hub when no slot is passed.
