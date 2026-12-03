---
title: Post image modal
description: An image attached to a post or a task file, shown full size in a white rounded modal over a grey backdrop.
source: The app's own components/CommunityFeed/PostImageModal.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452. Built on the app's ModalTemplate.
app: components/CommunityFeed/PostImageModal.vue
---

## When to use

Open it when someone clicks an image thumbnail to see it bigger, the way `Task/FileUploadStates/FileCard.vue` does for an uploaded image. It shows only the image: no caption, no download. The close button sits outside the modal's top right on wide screens; a click on the backdrop closes it too.

## In Vue screens

Import the copied file and show it while its id is the open modal, the way `FileCard` does. Closing calls `closeModals`, a helper the app's global mixin (`plugins/mixin.js`) gives every component, so it needs no listener of its own.

```vue
<script>
import PostImageModal from '~/components/CommunityFeed/PostImageModal.vue'

export default {
  components: { PostImageModal },
  props: { file: { type: Object, required: true } },
}
</script>

<template>
  <PostImageModal
    v-if="isThisModalOpen(`attachment-image-view-${file.name}`)"
    :id="`attachment-image-view-${file.name}`"
    :image-url="file.file_url"
  />
</template>
```
