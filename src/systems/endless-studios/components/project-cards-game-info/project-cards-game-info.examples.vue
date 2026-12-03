<!--
  The game info card's examples: a game on the Discover page, and the "Program info" card a program's feed shows.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import ProjectCardsGameInfo from './project-cards-game-info.vue';
</script>

<template>
  <Example name="Default">
    <ProjectCardsGameInfo
      title=""
      has-image
      name="Starlight Drifters"
      description="A cosy space game about towing lost satellites home before the solar storm hits."
      tag-label="Featured"
      tag-color="#7C5CFF"
      complexity-label="Beginner"
      tech-label="Endstar"
      status-label="Prototype"
      :members-count="4"
    />
  </Example>

  <Example name="ProgramInfo">
    <ProjectCardsGameInfo
      title="Program info"
      :has-image="false"
      name=""
      description="Twelve weeks of making games in teams, from a paper prototype to a playable build."
      tag-label="Program"
      tag-color=""
      complexity-label=""
      tech-label=""
      status-label="Active"
      :members-count="38"
    />
  </Example>
</template>
