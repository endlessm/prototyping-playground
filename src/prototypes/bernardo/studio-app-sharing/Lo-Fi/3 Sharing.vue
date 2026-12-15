<!-- @studio-id tevyngqxhp890e0w -->
<!-- @lofi -->
<!-- While it goes out: three plain steps, a time estimate, and the person keeps working. -->
<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import AppWindow from '../_wire/AppWindow.vue'
import s from '../_wire/wire.module.css'
</script>

<template>
  <AppWindow share="busy">
    <div :class="s.popover">
      <span :class="s.popoverTitle">Sharing Program discovery</span>
      <div :class="s.section">
        <span :class="s.step"><span :class="[s.stepIcon, s.stepDone]">✓</span> Saved your changes</span>
        <span :class="s.step"><span :class="[s.stepIcon, s.stepDone]">✓</span> Sent to the team</span>
        <span :class="s.step"><span :class="[s.stepIcon, s.stepNow]" /> Making the link</span>
      </div>
      <span :class="[s.muted, s.small]">About 1 minute. You can keep working.</span>
      <div :class="s.footer">
        <PrototypeLink to="Lo-Fi/4 Shared" :class="s.button">Next</PrototypeLink>
      </div>
    </div>
  </AppWindow>
</template>
