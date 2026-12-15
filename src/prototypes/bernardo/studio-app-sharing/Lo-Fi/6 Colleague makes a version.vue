<!-- @studio-id j3yw158614ecbndd -->
<!-- @lofi -->
<!-- Ana, in Bernardo's prototype. His versions are view only to her; she never edits them. She asks her agent for a version of Home (yarn studio versions … next), which copies the picked v02 into v03, hers alone, and shares it. Proposal beyond the view-versions branch: there only the owner and Admins make versions, and cards don't say who made them. -->
<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import AppWindow from '../_wire/AppWindow.vue'
import VersionsStrip from '../_wire/VersionsStrip.vue'
import s from '../_wire/wire.module.css'
</script>

<template>
  <AppWindow share="changes" :changes="1" version="v03">
    <template #strip>
      <VersionsStrip
        :next="{ name: 'v04', from: 'v02' }"
        :versions="[
          { name: 'v03', by: 'Ana', open: true, isNew: true },
          { name: 'v02', status: 'picked', by: 'Bernardo' },
          { name: 'v01', status: 'rejected', by: 'Bernardo' },
        ]"
      />
    </template>
    <div :class="s.popover">
      <span :class="s.popoverTitle">Share your version</span>
      <div :class="s.section">
        <span :class="s.label">What goes out</span>
        <ul :class="s.list">
          <li :class="s.row"><span>Home · v03</span><span :class="s.muted">new version</span></li>
        </ul>
      </div>
      <div :class="s.section">
        <span :class="s.label">What changed?</span>
        <span :class="s.input">Tried the code field first</span>
      </div>
      <span :class="[s.muted, s.small]">Bernardo's versions stay as they are.</span>
      <div :class="s.footer">
        <span :class="[s.button, s.ghost]">Cancel</span>
        <PrototypeLink to="Lo-Fi/7 Version from Ana" :class="[s.button, s.primary]">Share</PrototypeLink>
      </div>
    </div>
  </AppWindow>
</template>
