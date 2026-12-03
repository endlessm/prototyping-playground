<!--
  The countdown's examples: days away, starting in minutes, and once the event has started.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import EventCountdown from './event-countdown.vue';
</script>

<template>
  <Example name="Default">
    <EventCountdown :days-away="3.24" />
  </Example>

  <Example name="StartingSoon">
    <EventCountdown :days-away="0.004" />
  </Example>

  <Example name="Started">
    <EventCountdown :days-away="0" />
  </Example>
</template>
