<!--
  The default card: with an image, header and footer; a plain text card; and the bare body.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import SharedDefaultCard from './shared-default-card.vue';
</script>

<template>
  <Example name="Default">
    <SharedDefaultCard
      title="Starlight Drifters"
      text="A cosy space game about towing lost satellites home. Built by four learners in Game Making 101."
      has-image
      has-footer
      has-multi-button
    />
  </Example>

  <Example name="TextOnly">
    <SharedDefaultCard
      title="Channels"
      text="Pick a channel to see its posts."
      :has-image="false"
      :has-footer="false"
      :has-multi-button="false"
    />
  </Example>

  <Example name="BodyOnly">
    <SharedDefaultCard
      text="Just the body, with no top bar, image or footer."
      :has-header="false"
      :has-image="false"
      :has-footer="false"
    />
  </Example>
</template>
