<!-- @studio-id mp99swphnxfspexf -->
<!-- @lofi -->
<!-- After a check that found something: the button offers Get 5 updates, and resting the pointer on it lists each shared change as a card, one above another, newest first. The cards are the summaries their pull requests carry. -->
<script setup lang="ts">
import GalleryPage from '../../_wire/GalleryPage.vue'
</script>

<template>
  <GalleryPage :pulled="false" updates="found" hover />
</template>
