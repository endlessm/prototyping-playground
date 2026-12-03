<!--
  The program dropdown: the app's own components/dropdown/ProgramDropdown.vue, copied unchanged.
  Screens don't use this file: they import `~/components/dropdown/ProgramDropdown.vue` and answer its
  `PROGRAM_DROPDOWN_GET_PAGES_AND_PROGRAMS_AND_PROJECTS_QUERY` with `system.sample.queries`. This file answers it with
  the destinations a learner such as Maya has, so the component page and the Lab show it filled.
-->
<script setup lang="ts">
import { getCurrentInstance, provide } from 'vue';
import ProgramDropdown from '~/components/dropdown/ProgramDropdown.vue';
import { createGraphQL } from '../../runtime/graphql';
import { NUXT_APP_KEY, useNuxtApp } from '../../runtime/nuxt-app';

withDefaults(
  defineProps<{
    /** The option chosen when it loads, by its label, such as `Home Page` or a program's name. */
    defaultOption?: string;
  }>(),
  { defaultOption: 'Home Page' },
);

// The pages, started programs and games a learner can post to, as the post modal's program menu shows them.
const queries = {
  PROGRAM_DROPDOWN_GET_PAGES_AND_PROGRAMS_AND_PROJECTS_QUERY: {
    getPages: [{ id: 1, name: 'home', description: 'Home Page' }],
    me: {
      started_programs: {
        individual: [{ program: { id: 9101, name: 'Game Making 101' } }],
        team: [{ program: { id: 9102, name: 'Endless Game Makers Club' } }],
      },
      memberOfProjects: [
        { id: 9301, name: 'Starlight Drifters' },
        { id: 9302, name: 'Pixel Quest' },
      ],
    },
  },
};

// The copied dropdown is written in the Options API, so it reads `this.$graphqlRequest` from the app's global
// properties. Each example is a document of its own, so changing it here changes only this example.
const app = useNuxtApp();
const graphql = createGraphQL({ ...app.graphql.samples, ...queries });
provide(NUXT_APP_KEY, { ...app, graphql, $graphqlRequest: graphql.request });
Object.assign(getCurrentInstance()!.appContext.config.globalProperties, { $graphqlRequest: graphql.request });
</script>

<template>
  <ProgramDropdown :key="defaultOption" :default-option="defaultOption" />
</template>
