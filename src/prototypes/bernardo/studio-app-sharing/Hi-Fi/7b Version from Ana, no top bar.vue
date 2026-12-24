<!-- @studio-id rpcx7xtch040pa1c -->
<!-- The same moment as 7 Version from Ana, without the top bar. Share sits under the prototype's name, the open version beside Home in the file tree, the comparison names itself above the screens, and Claude, Comment and Preview float at the bottom of the stage. -->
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
    bare
    share="shared"
    version="v02"
    :toast="{ title: 'Ana added v03 to Home', action: { label: 'OK', to: 'Hi-Fi/8 Colleague opens the link' } }"
  >
    <template #canvas>
      <CompareView
        v-if="comparing"
        label="Home · v02 → v03"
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
