---
title: Text area
description: The app's older multi-line field, with a label above and a red error line under it.
source: The app's own components/Generic/inputs/TextArea.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/inputs/TextArea.vue
---

## When to use

Forms built before Nuxt UI use it for a few lines of plain text: the "why me" answer in `Project/ApplyToJoinProject.vue`, descriptions in the program, project, task and news forms (`Program/Leader/CreateEditProgramRightSlide.vue`, `Project/Leader/CreateEditProjectRightSlide.vue`, `Task/Leader/CreateEditTaskModal.vue`, `NewsFeed/Leader/CreateEditNewsFeedModal.vue`), the game form in `Project/UserCreateGameModal.vue`, the about text in `Profile/EditTabs/UserDetails.vue`, and editing a post in `CommunityFeed/PostCard.vue`. New screens use Nuxt UI's `UTextarea`; text with links or mentions uses the rich text editor.

It has no disabled state. `rows` is a string, and `placeholder` is required.

## In Vue screens

Import the copied file and bind `v-model`, as the apply-to-join form does:

```vue
<script setup lang="ts">
import TextArea from '~/components/Generic/inputs/TextArea.vue'
</script>

<template>
  <TextArea
    id="short_description"
    v-model="form.why_me"
    class="input input__full mt-2"
    rows="5"
    :placeholder="$t('apply_to_join_project_why_me_placeholder')"
    :error-message="formValidationErrors.why_me"
    @input="validateWhyMe()"
  />
</template>
```
