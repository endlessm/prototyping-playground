<!-- @studio-id y8m9f54tx7bth3ez -->
<!-- @lofi -->
<!-- The other side: a colleague opens the link in a browser, no app and no install, and comments. -->
<script setup lang="ts">
import s from '../_wire/wire.module.css'

const files = ['Home', 'Program details', 'Join a cohort', 'Flow']
</script>

<template>
  <div :class="s.page">
    <div :class="s.window" style="grid-template-rows: 32px 38px minmax(0, 1fr)">
      <div :class="s.browserBar">
        <span>← →</span>
        <span :class="s.address">playground.endless.org/p/program-discovery</span>
      </div>
      <div :class="s.banner">
        <span><b>Program discovery</b> <span :class="s.muted">· shared by Bernardo · version 2 · 5 min ago</span></span>
        <span :class="s.muted">“Shorter join step”</span>
      </div>
      <div :class="[s.studio, s.studioReadOnly]">
        <nav :class="s.tree">
          <span v-for="file in files" :key="file" :class="[s.treeItem, file === 'Home' && s.treeItemActive]">{{ file }}</span>
        </nav>
        <div :class="s.split">
          <div :class="s.canvas">The prototype's view</div>
          <div :class="s.comments">
            <span :class="s.label">Comments</span>
            <div :class="s.comment">
              <div :class="s.row" style="justify-content: flex-start"><span :class="s.avatar">JF</span> <b>Jo</b></div>
              <p style="margin: 6px 0 0">Love the shorter step. Can the code field come first?</p>
            </div>
            <span :class="s.input">Add a comment…</span>
            <span :class="[s.muted, s.small]">Bernardo sees this in the app.</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
