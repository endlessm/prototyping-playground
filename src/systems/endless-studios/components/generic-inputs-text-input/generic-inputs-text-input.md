---
title: Text input
description: The app's older text field, with a label, an optional question-mark tooltip, a description, and a red error line.
source: The app's own components/Generic/inputs/TextInput.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/inputs/TextInput.vue
---

## When to use

Most leader forms built before Nuxt UI use it for one line of text: the question in `FAQ/Leader/CreateEditFAQModal.vue`, the name and code in `EnrollmentCode/Leader/CreateEditEnrollmentCodeRightSlide.vue`, institution, category, material and topic forms, and dates and times in the task and program forms. New screens use Nuxt UI's `UInput` inside a `UFormField`; reach for this one only to match a form that already uses it.

- `url` puts `https://` before the field and keeps it in the value.
- `restrict-characters` with `allow-special-chars` blocks every other key, for codes.
- `error-message` shows under the field after validation; `disabled` greys it out.

## In Vue screens

Import the copied file and bind `v-model`, as the FAQ form does:

```vue
<script setup lang="ts">
import TextInput from '~/components/Generic/inputs/TextInput.vue'
</script>

<template>
  <TextInput
    id="project-faqs-edit-question-input"
    v-model="form.question"
    class="input input__full"
    title="Question *"
    placeholder="Question"
    :error-message="formValidationErrors.question"
    @input="validateField('question')"
  />
</template>
```
