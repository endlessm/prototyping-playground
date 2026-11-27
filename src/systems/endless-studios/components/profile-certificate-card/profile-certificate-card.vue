<!--
  The certificate card: the app's own components/Profile/CertificateCard.vue, copied unchanged. Screens import
  `~/components/Profile/CertificateCard.vue` and give it a certificate. Bare it has none, so this file spreads one
  into a program name, a picture and the date it was earned.
-->
<script setup lang="ts">
import { computed } from 'vue';
import CertificateCard from '~/components/Profile/CertificateCard.vue';
import gameBuilt from '~/assets/images/games/game-built.png';

const props = withDefaults(
  defineProps<{
    /** The program's name. */
    programName?: string;
    /** Shows the program's picture; off shows the fallback background. */
    withImage?: boolean;
    /** How many days ago it was earned. */
    daysAgo?: number;
  }>(),
  { programName: 'Game Design Basics', withImage: true, daysAgo: 12 },
);

const marco = { first_name: 'Marco', last_name: 'Lima', username: 'marco.mentor' };
const ana = { first_name: 'Ana', last_name: 'Souza', username: 'ana.learner' };

const certificate = computed(() => ({
  id: 1,
  created_at: new Date(Date.now() - props.daysAgo * 86_400_000).toISOString(),
  program: { name: props.programName, image_url: props.withImage ? gameBuilt : '', certificate_template: null },
  created_by: marco,
  student: ana,
}));
</script>

<template>
  <!-- The Certificates page lays them out in a grid of this width. -->
  <CertificateCard class="w-80" :certificate="certificate" />
</template>
