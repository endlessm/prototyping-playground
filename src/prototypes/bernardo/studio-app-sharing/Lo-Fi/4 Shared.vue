<!-- @studio-id 68zm433zee76kq1q -->
<!-- @lofi -->
<!-- Done: one link that stays the same on every later share. -->
<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import AppWindow from '../_wire/AppWindow.vue'
import s from '../_wire/wire.module.css'
</script>

<template>
  <AppWindow share="shared">
    <div :class="s.popover">
      <span :class="s.popoverTitle">Program discovery is shared</span>
      <div :class="s.linkBox">
        <span :class="s.linkText">playground.endless.org/p/program-discovery</span>
        <span :class="[s.button, s.primary]">Copy link</span>
      </div>
      <span :class="[s.muted, s.small]">Version 1 · shared just now. This link always shows the latest version.</span>
      <div :class="s.footer">
        <span :class="[s.button, s.ghost]">Open in browser</span>
        <PrototypeLink to="Lo-Fi/5 New changes" :class="s.button">Done</PrototypeLink>
      </div>
    </div>
    <div :class="s.toast">Link copied</div>
  </AppWindow>
</template>
