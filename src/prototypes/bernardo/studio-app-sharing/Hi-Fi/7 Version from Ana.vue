<!-- @studio-id aph1hpmcsctyj4jd -->
<!-- Back in Bernardo's app: Ana's v03 arrives in Home's Versions strip after Get updates, In the running. Nothing conflicts, so nothing is asked. He compares it with his pick and decides with Pick and Reject, as for any version. -->
<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import AppWindow from '../_hifi/AppWindow.vue'
import Icon from '../_hifi/Icon.vue'
import s from '../_hifi/hifi.module.css'
import Avatar from '../_hifi/Avatar.vue'
import HomeScreen from '../_hifi/HomeScreen.vue'
import VersionsStrip from '../_hifi/VersionsStrip.vue'
</script>

<template>
  <AppWindow share="shared" version="v02">
    <template #canvas>
      <div :class="s.compare">
        <div :class="s.compareSide">
          <span :class="s.rowStart" style="height: 26px">
            <Icon name="circle-check" :size="15" style="color: var(--green)" /> <b>v02</b> <Avatar who="Bernardo" small />
            <span :class="[s.muted, s.small]">Picked</span>
          </span>
          <HomeScreen version="v02" compact />
        </div>
        <div :class="s.compareSide">
          <span :class="s.row" style="height: 26px">
            <span :class="s.rowStart">
              <Icon name="circle" :size="15" style="color: var(--dimmed)" /> <b>v03</b> <Avatar who="Ana" small />
              <span :class="[s.badge, s.badgeNew]">New</span>
            </span>
            <span :class="[s.button, s.ghost, s.iconButton]" style="height: 26px; width: 26px" title="Stop comparing"><Icon name="x" /></span>
          </span>
          <HomeScreen version="v03" compact />
        </div>
      </div>
    </template>
    <template #strip>
      <VersionsStrip
        actions
        :next="{ name: 'v04', from: 'v02' }"
        :versions="[
          { name: 'v03', by: 'Ana', isNew: true, compared: true },
          { name: 'v02', status: 'picked', by: 'Bernardo', open: true },
          { name: 'v01', status: 'rejected', by: 'Bernardo' },
        ]"
      />
    </template>
    <div :class="s.toast" style="bottom: 196px">
      <Avatar who="Ana" />
      <span>Ana added v03 to Home</span>
      <PrototypeLink to="Hi-Fi/8 Colleague opens the link" :class="[s.button, s.ghost]" style="height: 28px; margin-left: auto">OK</PrototypeLink>
    </div>
  </AppWindow>
</template>
