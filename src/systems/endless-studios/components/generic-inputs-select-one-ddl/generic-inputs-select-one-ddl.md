---
title: Select one dropdown
description: The app's older native select, with a label above, a placeholder option and a red error line under it.
source: The app's own components/Generic/inputs/SelectOneDDL.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/inputs/SelectOneDDL.vue
---

## When to use

The leader and profile forms built before Nuxt UI use it to pick one item from a short list: the category in a material or topic form (`Leader/Program/Topics/TopicInfoTab.vue`, `Material/Leader/CreateEditMaterialRightSlide.vue`), the program in `Profile/leader/AddProgramToUserModal.vue`, the preferred language in `Profile/EditTabs/LanguagePreferenceUpdaterModal.vue`, the progress filter above the community feed (`CommunityFeed/index.vue`) and the enrollment code and batch user forms. New screens use Nuxt UI's `USelect` instead; reach for this one only to match a form that already uses it.

- Options are plain objects; `label` names the key shown and `track-by` the key stored.
- An option with `disabled: true` stays listed but can't be picked.
- `error-message` shows under the field after validation.

## In Vue screens

Import the copied file, bind `v-model` and pass the options, as the language form does:

```vue
<script setup lang="ts">
import SelectOneDDL from '~/components/Generic/inputs/SelectOneDDL.vue'

const selectedLanguage = ref('')
const languageOptions = [
  { id: 'en', value: 'English' },
  { id: 'es', value: 'Español' },
]
</script>

<template>
  <SelectOneDDL
    id="profile-preferred-language-drop-down"
    v-model="selectedLanguage"
    :placeholder="$t('choose_language')"
    placeholder-value=""
    :options="languageOptions"
    label="value"
    track-by="id"
    :error-message="errors.language"
  />
</template>
```
