<!-- @studio-id f9p8b55pjv44hs89 -->
<!-- While it goes out: three plain steps, a time estimate, and the person keeps working. Sharing opens a review request on GitHub, and Railway builds a preview of it. -->
<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import AppWindow from '../_hifi/AppWindow.vue'
import Icon from '../_hifi/Icon.vue'
import s from '../_hifi/hifi.module.css'
</script>

<template>
  <AppWindow share="busy">
    <div :class="s.popover">
      <div :class="s.popoverHead">
        <span :class="s.popoverTitle">Sharing Program discovery</span>
        <span :class="s.hint">About 3 minutes. You can keep working.</span>
      </div>
      <div :class="s.progress"><span style="width: 72%" /></div>
      <div :class="s.steps">
        <span :class="s.step"><Icon name="circle-check" :size="18" :class="s.stepDone" /> Saved your changes</span>
        <span :class="s.step"><Icon name="circle-check" :size="18" :class="s.stepDone" /> Sent for review</span>
        <span :class="s.step"><Icon name="loader" :size="18" :class="s.spin" /> Making a preview link</span>
      </div>
      <div :class="s.footer">
        <PrototypeLink to="Hi-Fi/4 Shared" :class="[s.button, s.ghost]">Next <Icon name="arrow-right" /></PrototypeLink>
      </div>
    </div>
  </AppWindow>
</template>
