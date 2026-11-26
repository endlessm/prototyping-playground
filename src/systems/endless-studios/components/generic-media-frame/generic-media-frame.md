---
title: Media frame
description: A full-width rounded image, or an embedded video when there's a link, at a fixed height.
source: The app's own components/Generic/MediaFrame.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/MediaFrame.vue
---

## When to use

It shows the main picture or trailer at the top of a game or a lesson: the game's Overview tab (`Project/Tabs/Overview.vue`) and its overview modal (`Project/OverViewModalTabs/Overview.vue`), a topic in `Program/Topics/Modal.vue`, and a material in `Material/MaterialRightSlide.vue`.

- `video` wins over `image`; a link without `https://` gets it added. Pass an embeddable link, not a watch page.
- Without either it shows the app's default background (`resolveImage`).
- `height` applies to the image only when the frame has an `id`.

## In Vue screens

Import the copied file and pass the project's media, as the Overview tab does:

```vue
<script setup lang="ts">
import MediaFrame from '~/components/Generic/MediaFrame.vue'
</script>

<template>
  <MediaFrame
    id="project_overview_image"
    class="mt-7"
    :height="overViewIFrameHeight"
    :video="videoValidation(project.video) ? project.video : null"
    :image="project.thumbnail_image_url"
  />
</template>
```
