---
title: Date and time input
description: The app's date field: a label, the VueDatePicker calendar, and a red error line.
source: The app's own components/Generic/inputs/DateTimeInput.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/inputs/DateTimeInput.vue
---

## When to use

Leader and profile forms pick dates with it: a cohort's start and end dates (`Cohort/Leader/CreateEditCohortRightSlide.vue`), a quiz's release deadline with its time (`Quiz/Leader/CohortQuizDeadlineModal.vue`), and the learner's birthday (`Profile/EditTabs/UserDetails.vue`), which only an admin can change once set. New screens use Nuxt UI's `UInputDate` or a `UCalendar` in a `UPopover`.

- `only-date` picks a day, year first, and closes on the pick; without it the picker adds a time.
- `model-type="yyyy-MM-dd"` keeps a calendar date free of time zones; the default `iso` suits date and time fields.
- Its month and day names follow the app's language.

## In Vue screens

```vue
<script setup lang="ts">
import DateTimeInput from '~/components/Generic/inputs/DateTimeInput.vue'
</script>

<template>
  <DateTimeInput
    id="cohort-start-date"
    v-model="startDate"
    :title="t('start_date')"
    :placeholder="t('start_date')"
    only-date
  />
</template>
```
