<!-- @studio-id bd7zajsmyz43n1vt -->
<!-- @lofi -->
<!-- Several authors at once: Ana and Jo are on, so their sections show and All turns off. Clicking All, or turning the last person off, shows everyone again. The choice lives in the address, like ?system=. -->
<script setup lang="ts">
import GalleryPage from '../../_wire/GalleryPage.vue'
</script>

<template>
  <GalleryPage :only="['Ana', 'Jo']" />
</template>
