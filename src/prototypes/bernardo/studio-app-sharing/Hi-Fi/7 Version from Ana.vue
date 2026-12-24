<!-- @studio-id aph1hpmcsctyj4jd -->
<!-- Back in Bernardo's app: Ana's v03 arrives in Home's Versions strip after Get updates, In the running. Nothing conflicts, so nothing is asked. He compares it with his pick, Side by side (split by a line), Slide (drag the handle) or Diff (only what changed shows), and decides with Pick and Reject, as for any version. -->
<script setup lang="ts">
import { ref } from 'vue'
import AppWindow from '../_hifi/AppWindow.vue'
import CompareView from '../_hifi/CompareView.vue'
import HomeScreen from '../_hifi/HomeScreen.vue'
import VersionsStrip from '../_hifi/VersionsStrip.vue'

const comparing = ref(true)
</script>

<template>
  <AppWindow
    share="shared"
    version="v02"
    :compare="comparing ? 'v02 → v03' : undefined"
    :toast="{ title: 'Ana added v03 to Home', action: { label: 'OK', to: 'Hi-Fi/8 Colleague opens the link' } }"
  >
    <template #canvas>
      <CompareView
        v-if="comparing"
        :left="{ name: 'v02', who: 'Bernardo', status: 'Picked', when: 'Dec 9' }"
        :right="{ name: 'v03', who: 'Ana', status: 'In the running', when: '10 min ago', isNew: true }"
        @close="comparing = false"
      />
      <HomeScreen v-else version="v02" />
    </template>
    <template #strip>
      <VersionsStrip
        actions
        :next="{ name: 'v04', from: 'v02' }"
        :versions="[
          { name: 'v03', by: 'Ana', isNew: true, compared: comparing },
          { name: 'v02', status: 'picked', by: 'Bernardo', open: true },
          { name: 'v01', status: 'rejected', by: 'Bernardo' },
        ]"
      />
    </template>
  </AppWindow>
</template>
