<!--
  The progress list: the app's own components/Leader/Generic/ProgressList.vue, copied unchanged. Screens import
  `~/components/Leader/Generic/ProgressList.vue` and give it the task updates of a program or a game. Bare it has
  none, so this file gives it five updates from learners and a team, made minutes to days ago.
-->
<script setup lang="ts">
import { ref } from 'vue';
import ProgressList from '~/components/Leader/Generic/ProgressList.vue';

const props = withDefaults(
  defineProps<{
    /** Shows the table's loading bar. */
    loading?: boolean;
    /** Shows each learner's enrollment code: programs have one, games don't. */
    showEnrollmentCode?: boolean;
    /** Lets the Task, Code and Submitted headers sort the list. */
    sortable?: boolean;
    /** Shows the list with no updates. */
    empty?: boolean;
  }>(),
  { loading: false, showEnrollmentCode: true, sortable: true, empty: false },
);

const ago = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();
const learner = (username: string, fullName: string) => ({ username, full_name: fullName, metadata: { image_url: null } });

const updates = [
  {
    id: 1,
    created_at: ago(12),
    user_task_status_id: 'inreview',
    signup_code: 'SPRING-26',
    task_instance: { user_task_status_id: 'inreview', task: { name: 'Build your first level' }, user: learner('ana.learner', 'Ana Souza') },
  },
  {
    id: 2,
    created_at: ago(95),
    user_task_status_id: 'needhelp',
    signup_code: 'SPRING-26',
    task_instance: { user_task_status_id: 'inprogress', task: { name: 'Add a jump mechanic' }, user: learner('leo.costa', 'Leo Costa') },
  },
  {
    id: 3,
    created_at: ago(60 * 26),
    user_task_status_id: 'assigned',
    signup_code: 'SPRING-26',
    task_instance: { user_task_status_id: 'inprogress', task: { name: 'Sketch your game idea' }, user: learner('maya.r', 'Maya Ribeiro') },
  },
  {
    id: 4,
    created_at: ago(60 * 50),
    feedback_user_task_status_id: 'inprogress',
    signup_code: 'CLUB-NOVA',
    showing_user_or_group_name: 'Team Comet',
    group_task_instance: {
      group_task_id_status_id: 'testing',
      task: { name: 'Playtest with a friend' },
      group: { name: 'Team Comet', members: [{ user: learner('sam.okafor', 'Sam Okafor') }, { user: learner('ines.p', 'Inês Prado') }] },
    },
  },
  {
    id: 5,
    created_at: ago(60 * 24 * 6),
    user_task_status_id: 'inreview',
    signup_code: 'CLUB-NOVA',
    task_instance: { user_task_status_id: 'complete', task: { name: 'Publish your game' }, user: learner('noah.k', 'Noah Kim') },
  },
];

const sorting = ref([]);
</script>

<template>
  <ProgressList
    v-model:sorting="sorting"
    :user-progress-list="props.empty ? [] : updates"
    :loading="loading"
    :show-enrollment-code="showEnrollmentCode"
    :sortable="sortable"
  />
</template>
