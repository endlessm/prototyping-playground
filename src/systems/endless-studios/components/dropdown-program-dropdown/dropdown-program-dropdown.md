---
title: Program dropdown
description: A button that opens a list of where a post can go, the Home Page, the programs the person started and the games they're in, and reports the one chosen.
source: The app's own components/dropdown/ProgramDropdown.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/dropdown/ProgramDropdown.vue
---

## When to use

The post modal shows it beside Upload Post, so people choose which feed a post goes to. Use it wherever someone picks one of their own destinations: a page, a program they started or a game they're in.

## Options

It reads the `PROGRAM_DROPDOWN_GET_PAGES_AND_PROGRAMS_AND_PROJECTS_QUERY` query and lists the pages first, then the programs the person started alone and with a team, then their games. `default-option` chooses one by its label when the list loads; without it the button reads "Select a program". Choosing an option emits `programChange` with its id.

## In Vue screens

Import the copied file and answer its query with sample data:

```vue
<script lang="ts">
const destinations = {
  getPages: [{ id: 1, name: 'home', description: 'Home Page' }],
  me: {
    started_programs: {
      individual: [{ program: { id: 9101, name: 'Game Making 101' } }],
      team: [{ program: { id: 9102, name: 'Endless Game Makers Club' } }],
    },
    memberOfProjects: [{ id: 9301, name: 'Starlight Drifters' }],
  },
}
export const system = { sample: { queries: { PROGRAM_DROPDOWN_GET_PAGES_AND_PROGRAMS_AND_PROJECTS_QUERY: destinations } } }
</script>

<script setup lang="ts">
import ProgramDropdown from '~/components/dropdown/ProgramDropdown.vue'

const destination = ref<number | null>(null)
</script>

<template>
  <ProgramDropdown default-option="Home Page" @program-change="destination = $event" />
</template>
```
