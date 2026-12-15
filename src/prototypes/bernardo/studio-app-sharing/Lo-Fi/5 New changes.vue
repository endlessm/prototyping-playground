<!-- @studio-id 0d469cy7z2yhamqm -->
<!-- @lofi -->
<!-- Later edits: the button counts what isn't shared yet; updating keeps the same link. -->
<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import AppWindow from '../_wire/AppWindow.vue'
import s from '../_wire/wire.module.css'
</script>

<template>
  <AppWindow share="changes" :changes="2" :marks="{ Home: 'edited', 'Join a cohort': 'edited' }">
    <div :class="s.popover">
      <span :class="s.popoverTitle">2 changes not shared</span>
      <div :class="s.section">
        <ul :class="s.list">
          <li :class="s.row"><span>Home</span><span :class="s.muted">edited</span></li>
          <li :class="s.row"><span>Join a cohort</span><span :class="s.muted">edited</span></li>
        </ul>
      </div>
      <div :class="s.section">
        <span :class="s.label">What changed?</span>
        <span :class="s.input">Shorter join step</span>
      </div>
      <span :class="[s.muted, s.small]">Same link. Colleagues see version 2.</span>
      <div :class="s.footer">
        <span :class="[s.button, s.ghost]">Copy link</span>
        <PrototypeLink to="Lo-Fi/6 Colleague makes a version" :class="[s.button, s.primary]">Update link</PrototypeLink>
      </div>
    </div>
  </AppWindow>
</template>
