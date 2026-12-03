---
title: Custom checkbox
description: The app's older checkbox, a small rounded box that fills purple, or Endless orange, with a white tick.
source: The app's own components/Generic/inputs/CustomCheckBox.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/inputs/CustomCheckBox.vue
---

## When to use

Forms built before Nuxt UI use it to switch one option on or off: the email notification settings in `Profile/EditTabs/NotificationsList.vue` (with the orange fill), and options in the program, task, institution and category forms (`Program/Leader/CreateEditProgramRightSlide.vue`, `Task/Leader/CreateEditTaskModal.vue`, `Leader/Institutions/modals/CreateEditInstitution.vue`, `Project/Leader/EditProjectCategoriesModal.vue`, `Leader/Project/ImportSkillAchievementsModal.vue`). New screens use Nuxt UI's `UCheckbox` or `USwitch`.

It draws only the box: the screen writes the setting's text beside it and links them with a `<label for>` matching the box's `id`. `additional-class="orange-background"` fills it orange.

## In Vue screens

Import the copied file and bind `v-model`, as the notification settings do:

```vue
<script setup lang="ts">
import CustomCheckBox from '~/components/Generic/inputs/CustomCheckBox.vue'
</script>

<template>
  <CustomCheckBox
    :id="`email-${item.id}`"
    v-model="inputsData[index].values.email"
    additional-class="orange-background"
    @input="toggleNotificationSubscription({ item, target: 'email' })"
  />
</template>
```
