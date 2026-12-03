<!--
  The program dropdown's examples: Home Page chosen, as the post modal opens it, and a program chosen.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import DropdownProgramDropdown from './dropdown-program-dropdown.vue';
</script>

<template>
  <Example name="Default">
    <DropdownProgramDropdown default-option="Home Page" />
  </Example>

  <Example name="ProgramChosen">
    <DropdownProgramDropdown default-option="Game Making 101" />
  </Example>
</template>
