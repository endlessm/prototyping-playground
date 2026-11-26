<!--
  The frame of a cohort's leader pages, as the hub and the Codes page use it, for each status and visitor. In a view,
  the cohort comes from `system.sample.queries.GetCohortById` and the visitor from `system.user`.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import CohortLeaderCohortAdminWrapper from './cohort-leader-cohort-admin-wrapper.vue';

const codeColumns = [
  { accessorKey: 'code', header: 'Code' },
  { accessorKey: 'uses', header: 'Uses' },
  { accessorKey: 'expires', header: 'Expires' },
];
const codes = [
  { code: 'MAPLE-SPRING-7Q4', uses: '4 of 30', expires: '29 Jan 2027' },
  { code: 'MAPLE-LATE-2K9', uses: '0 of 5', expires: '14 Dec 2026' },
];
</script>

<template>
  <Example name="Default">
    <CohortLeaderCohortAdminWrapper title="" status="in_progress" viewer="admin" />
  </Example>

  <Example name="CodesPage">
    <CohortLeaderCohortAdminWrapper :title="$t('codes')">
      <div class="p-6 bg-default border border-default rounded-3xl">
        <div class="flex justify-end mb-4">
          <UButton :label="$t('create_enrollment_code')" />
        </div>
        <UTable :data="codes" :columns="codeColumns" :empty="$t('no_codes_yet')" />
      </div>
    </CohortLeaderCohortAdminWrapper>
  </Example>

  <Example name="Facilitator">
    <CohortLeaderCohortAdminWrapper viewer="facilitator" />
  </Example>

  <Example name="Upcoming">
    <CohortLeaderCohortAdminWrapper status="not_started" />
  </Example>

  <Example name="Completed">
    <CohortLeaderCohortAdminWrapper status="completed" />
  </Example>
</template>
