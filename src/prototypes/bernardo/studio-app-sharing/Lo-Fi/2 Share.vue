<!-- @studio-id f0c4kvp4ckvw4svn -->
<!-- @lofi -->
<!-- First share: what goes out, an optional note, who can see it. No branch, commit or push words. -->
<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import AppWindow from '../_wire/AppWindow.vue'
import s from '../_wire/wire.module.css'
</script>

<template>
  <AppWindow share="never" :marks="{ Home: 'new', 'Program details': 'new', 'Join a cohort': 'new', 'Flow.excalidraw': 'new' }">
    <div :class="s.popover">
      <span :class="s.popoverTitle">Share Program discovery</span>
      <div :class="s.section">
        <span :class="s.label">What goes out</span>
        <ul :class="s.list">
          <li :class="s.row"><span>3 views</span><span :class="s.muted">new</span></li>
          <li :class="s.row"><span>1 canvas</span><span :class="s.muted">new</span></li>
        </ul>
      </div>
      <div :class="s.section">
        <span :class="s.label">What changed?</span>
        <span :class="s.input">First version of the discovery flow</span>
        <span :class="[s.muted, s.small]">Optional. Colleagues see it beside the link.</span>
      </div>
      <div :class="s.section">
        <span :class="s.label">Who can open it</span>
        <span>Anyone at Endless with the link</span>
      </div>
      <div :class="s.footer">
        <PrototypeLink to="Lo-Fi/1 Working" :class="[s.button, s.ghost]">Cancel</PrototypeLink>
        <PrototypeLink to="Lo-Fi/3 Sharing" :class="[s.button, s.primary]">Share</PrototypeLink>
      </div>
    </div>
  </AppWindow>
</template>
