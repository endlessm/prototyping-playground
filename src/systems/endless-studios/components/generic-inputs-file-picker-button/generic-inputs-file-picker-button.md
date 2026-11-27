---
title: File picker button
description: An outlined button with a plus that opens the file picker, and the chosen file's name beside it.
source: The app's own components/Generic/inputs/FilePickerButton.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/inputs/FilePickerButton.vue
---

## When to use

Leader forms use it to attach a file: the resource file and cover image of a material (`Material/Leader/CreateEditMaterialRightSlide.vue`) and the images of a program's topic (`Leader/Program/Topics/TopicInfoTab.vue`). It reports the chosen file with `input` and keeps no `v-model`. New screens use Nuxt UI's `UFileUpload`.

## In Vue screens

```vue
<script setup lang="ts">
import FilePickerButton from '~/components/Generic/inputs/FilePickerButton.vue'
</script>

<template>
  <FilePickerButton id="file" title="Resource File" @input="addFile" />
</template>
```
