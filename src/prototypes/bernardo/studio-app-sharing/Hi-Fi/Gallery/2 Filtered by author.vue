<!-- @studio-id zghf3a0b6hd29k27 -->
<!-- Several authors at once: Ana and Jo are on, so their sections show and All turns off. Clicking All, or turning the last person off, shows everyone again. -->
<script setup lang="ts">
import GalleryPage from '../../_hifi/GalleryPage.vue'
</script>

<template>
  <GalleryPage :only="['Ana', 'Jo']" />
</template>
