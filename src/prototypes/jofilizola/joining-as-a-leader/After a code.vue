<!-- @studio-id 2gwzsemwxv5vw4ah -->
<!-- @studio-state btby59c33yvs5v5y Facilitator -->
<!-- @studio-state 0jwpsyk1ktbaj6f4 Facilitator · Spanish -->
<!-- @studio-state kkst0edkjfr1d858 Program manager -->
<!-- @studio-state y10xsng4879tnxz4 Program manager · Spanish -->
<!-- @studio-state t4mj2h28n9rnwt0f Program admin -->
<!-- @studio-state k5na9dd1fnbw54xm Program admin · Spanish -->
<!-- @studio-state 9h5fbpctnh8rqpw7 Institution admin -->
<!-- @studio-state tr6s6x8f7j75z9dq Institution admin · Spanish -->
<!-- @studio-state tdx3kq6zmhjqvp8e Game leader -->
<!-- @studio-state 138q0xcbgasqmjg0 Game leader · Spanish -->
<!-- @studio-state a2q59fwv4p7q0w4z Game mentor -->
<!-- @studio-state qhhsq3xctzqgbn7r Game mentor · Spanish -->
<!-- @studio-state 9g4xvv7gbvqpghge Learner -->
<!-- @studio-state b54kmzas5em8v84h Learner · Spanish -->
<!-- @studio-state d3neztjjs6j72sy6 Institution member -->
<!-- @studio-state 3dv46mrh6bwf29b3 Institution member · Spanish -->
<!-- @studio-state h515zxnt60p7k3ax Game member -->
<!-- @studio-state b6abxjhzkpy425ey Game member · Spanish -->
<script setup lang="ts">
import Dashboard from './_parts/Dashboard.vue'
import type { RoleKey } from './_parts/copy'

// The card after someone uses an access code, written for the role the code gives (doc: Joining, "What each role
// sees after using a code"). Leaders get a title that names their role and place, and one button to that place;
// learners keep Start learning. Close the card to see the dashboard it leaves behind.
withDefaults(defineProps<{ role?: RoleKey }>(), { role: 'facilitator' })
</script>

<script lang="ts">
import { SAMPLE, USER } from './_parts/people'

export const system = { shell: true, user: USER.facilitator, sample: SAMPLE }

export const states = [
  { title: 'Facilitator', props: { role: 'facilitator' }, system: { user: USER.facilitator } },
  { title: 'Facilitator · Spanish', props: { role: 'facilitator' }, system: { locale: 'es', user: USER.facilitator } },
  { title: 'Program manager', props: { role: 'programManager' }, system: { user: USER.programManager } },
  { title: 'Program manager · Spanish', props: { role: 'programManager' }, system: { locale: 'es', user: USER.programManager } },
  { title: 'Program admin', props: { role: 'programAdmin' }, system: { user: USER.programAdmin } },
  { title: 'Program admin · Spanish', props: { role: 'programAdmin' }, system: { locale: 'es', user: USER.programAdmin } },
  { title: 'Institution admin', props: { role: 'institutionAdmin' }, system: { user: USER.institutionAdmin } },
  { title: 'Institution admin · Spanish', props: { role: 'institutionAdmin' }, system: { locale: 'es', user: USER.institutionAdmin } },
  { title: 'Game leader', props: { role: 'gameLeader' }, system: { user: USER.gameLeader } },
  { title: 'Game leader · Spanish', props: { role: 'gameLeader' }, system: { locale: 'es', user: USER.gameLeader } },
  { title: 'Game mentor', props: { role: 'gameMentor' }, system: { user: USER.gameMentor } },
  { title: 'Game mentor · Spanish', props: { role: 'gameMentor' }, system: { locale: 'es', user: USER.gameMentor } },
  { title: 'Learner', props: { role: 'learner' }, system: { user: USER.learner } },
  { title: 'Learner · Spanish', props: { role: 'learner' }, system: { locale: 'es', user: USER.learner } },
  { title: 'Institution member', props: { role: 'member' }, system: { user: USER.member } },
  { title: 'Institution member · Spanish', props: { role: 'member' }, system: { locale: 'es', user: USER.member } },
  { title: 'Game member', props: { role: 'gameMember' }, system: { user: USER.gameMember } },
  { title: 'Game member · Spanish', props: { role: 'gameMember' }, system: { locale: 'es', user: USER.gameMember } },
]
</script>

<template>
  <Dashboard :role="role" stage="code" />
</template>
