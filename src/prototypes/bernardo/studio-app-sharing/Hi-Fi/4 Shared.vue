<!-- @studio-id q1xr0kzc26ewn9m0 -->
<!-- Done, in two stages. Sharing opens a review request (a pull request on GitHub) and the permanent link only works once it's approved and merged, when Railway deploys main. Until then a preview link (Railway's PR environment, one per request) lets colleagues open it right away. Proposal: needs PR environments turned on in Railway. -->
<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import AppWindow from '../_hifi/AppWindow.vue'
import Icon from '../_hifi/Icon.vue'
import s from '../_hifi/hifi.module.css'
</script>

<template>
  <AppWindow share="shared">
    <div :class="s.popover">
      <div :class="s.rowStart" style="gap: 10px">
        <Icon name="circle-check" :size="22" :class="s.stepDone" />
        <div :class="s.popoverHead">
          <span :class="s.popoverTitle">Program discovery is sent for review</span>
          <span :class="s.hint">Version 1 · just now</span>
        </div>
      </div>
      <div :class="s.linkRow">
        <Icon name="github" :size="18" />
        <span :class="s.linkRowBody">
          <span :class="s.strong">Review request #128</span>
          <span :class="[s.muted, s.small]">Waiting for approval</span>
        </span>
        <span :class="[s.button, s.ghost]" style="height: 30px"><Icon name="external" /> Open on GitHub</span>
      </div>
      <div :class="s.linkRow">
        <Icon name="eye" :size="18" />
        <span :class="s.linkRowBody">
          <span :class="s.strong">Preview link</span>
          <span :class="[s.muted, s.small, s.linkText]">program-discovery-pr-128.up.railway.app</span>
        </span>
        <span :class="[s.button, s.primary]" style="height: 30px"><Icon name="copy" /> Copy</span>
      </div>
      <div :class="[s.linkRow, s.linkRowPending]">
        <Icon name="clock" :size="18" />
        <span :class="s.linkRowBody">
          <span>Permanent link</span>
          <span :class="[s.small, s.linkText]">Works once the request is approved</span>
        </span>
      </div>
      <span :class="s.callout"><Icon name="link" :size="14" /> You'll get a notice when the permanent link works. It never changes after that.</span>
      <div :class="s.footer">
        <PrototypeLink to="Hi-Fi/5 New changes" :class="s.button">Done</PrototypeLink>
      </div>
    </div>
    <div :class="s.toast"><Icon name="circle-check" :size="18" :class="s.stepDone" /> Preview link copied</div>
  </AppWindow>
</template>
