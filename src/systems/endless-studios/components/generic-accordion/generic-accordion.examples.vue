<!--
  The accordion's examples: open with a short answer, closed, and an answer with a list and a link.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericAccordion from './generic-accordion.vue';
</script>

<template>
  <Example name="Default">
    <GenericAccordion
      header="Who can join Pixel Quest?"
      content="<p>Any learner in <strong>Game Design Basics</strong> can join. Ask your mentor for the team code, then enter it on the game page. A team has up to six members.</p>"
      open
    />
  </Example>

  <Example name="Closed">
    <GenericAccordion header="Can I change my team after joining?" :open="false" :index="1" />
  </Example>

  <Example name="Long answer">
    <GenericAccordion
      header="What do I need to publish my game?"
      content="<p>Before you publish, check that your game has:</p><ul><li>a title and a cover image</li><li>a short description</li><li>at least one playable level</li></ul><p>Read the <a href='https://endlessstudios.com'>publishing guide</a> for more.</p>"
      :index="2"
    />
  </Example>
</template>
