<!--
  The media frame: the app's own components/Generic/MediaFrame.vue, copied unchanged. Screens import
  `~/components/Generic/MediaFrame.vue` and pass a game's or material's video link or image. Bare it has neither and
  shows the app's default background, so this file passes a game's screenshot unless a dial sets another.
-->
<script setup lang="ts">
import { computed } from 'vue';
import MediaFrame from '~/components/Generic/MediaFrame.vue';
import gameShot from '~/assets/images/games/game-built.png';

const props = withDefaults(
  defineProps<{
    /** An embeddable video link (`www.youtube.com/embed/…`); when set it shows instead of the image. */
    video?: string;
    /** The image's address. Empty shows a game's screenshot here; in the app, the default background. */
    image?: string;
    /** The height in pixels, as a string. */
    height?: string;
  }>(),
  { video: '', image: '', height: '320' },
);

const imageUrl = computed(() => props.image || gameShot);
</script>

<template>
  <MediaFrame id="project_overview_image" :video="video || null" :image="imageUrl" :height="height" />
</template>
