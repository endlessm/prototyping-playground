<!-- @studio-id 1qx8h4vep6x7ktjw -->
<!-- Ana, in Bernardo's prototype. His versions are view only to her; she never edits them. Her agent makes her own version of Home (v03, from the picked v02) and she shares it. Proposal beyond the view-versions branch: there only the owner and Admins make versions, and cards don't say who made them. -->
<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import AppWindow from '../_hifi/AppWindow.vue'
import Icon from '../_hifi/Icon.vue'
import s from '../_hifi/hifi.module.css'
import VersionsStrip from '../_hifi/VersionsStrip.vue'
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
      <div :class="s.popoverHead">
        <span :class="s.popoverTitle">Share your version</span>
        <span :class="s.hint">Bernardo gets it in his updates.</span>
      </div>
      <ul :class="s.list">
        <li><Icon name="view" /><span>Home · v03</span><span :class="[s.badge, s.badgeNew]">New version</span></li>
      </ul>
      <div :class="s.section">
        <span :class="s.label">What changed?</span>
        <span :class="[s.input, s.inputFocus]">Tried the code field first</span>
      </div>
      <span :class="s.callout"><Icon name="lock" :size="14" /> Bernardo's versions stay as they are.</span>
      <div :class="s.footer">
        <span :class="[s.button, s.ghost]">Cancel</span>
        <PrototypeLink to="Hi-Fi/7 Version from Ana" :class="[s.button, s.primary]"><Icon name="send" /> Share</PrototypeLink>
      </div>
    </div>
  </AppWindow>
</template>
