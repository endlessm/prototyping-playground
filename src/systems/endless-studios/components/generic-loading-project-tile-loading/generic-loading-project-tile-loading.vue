<!--
  The project tile loading: the app's own components/Generic/Loading/ProjectTileLoading.vue, copied unchanged. Screens import
  `~/components/Generic/Loading/ProjectTileLoading.vue` and show it while their data loads. It has no props. Its own style sets `width: auto`, which collapses to nothing outside a grid, so this file gives it the width of a tile in the leader's grids, marked important to win over that style.
-->
<script setup lang="ts">
import ProjectTileLoading from '~/components/Generic/Loading/ProjectTileLoading.vue';
</script>

<template>
  <ProjectTileLoading class="w-80!" />
</template>
