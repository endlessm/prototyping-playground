<!--
  The countdown: the app's own components/Event/Countdown.vue, copied unchanged.
  Screens don't use this file: they import `~/components/Event/Countdown.vue` and pass a `Date`. This file takes how
  far away the event is as a number, so the component page and the Lab's Playground always count down, and puts it on
  the dark backdrop of the live-event banner, since its light text can't be read on white.
-->
<script setup lang="ts">
import { computed } from 'vue';
import Countdown from '~/components/Event/Countdown.vue';

const props = withDefaults(
  defineProps<{
    /** How many days from now the event starts; decimals add hours. Zero or less shows all zeros, as once it starts. */
    daysAway?: number;
  }>(),
  { daysAway: 3.24 },
);

// Fixed when the frame mounts, so the countdown ticks instead of staying the same distance away.
const openedAt = Date.now();
const target = computed(() => new Date(openedAt + props.daysAway * 86_400_000));
</script>

<template>
  <div class="bg-midnight-950 rounded-2xl px-6 py-4 font-heading">
    <Countdown :target-date="target" />
  </div>
</template>
