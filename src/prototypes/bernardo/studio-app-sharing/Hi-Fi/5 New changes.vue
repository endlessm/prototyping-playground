<!-- @studio-id 70q75rsv89srcdrj -->
<!-- Later edits: the button counts what isn't shared yet; sharing them is another review request, and the same link shows them once approved. -->
<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import AppWindow from '../_hifi/AppWindow.vue'
import ChangeMark from '../_hifi/ChangeMark.vue'
import Icon from '../_hifi/Icon.vue'
import s from '../_hifi/hifi.module.css'
</script>

<template>
  <AppWindow share="changes" :changes="2" :marks="{ Home: 'edited', 'Join a cohort': 'edited' }">
    <div :class="s.popover">
      <div :class="s.popoverHead">
        <span :class="s.popoverTitle">2 changes not shared</span>
        <span :class="s.hint">Shared as version 1 · Dec 9</span>
      </div>
      <ul :class="s.list">
        <li><Icon name="view" /><span>Home</span><ChangeMark mark="edited" /></li>
        <li><Icon name="view" /><span>Join a cohort</span><ChangeMark mark="edited" /></li>
      </ul>
      <div :class="s.section">
        <span :class="s.label">What changed?</span>
        <span :class="[s.input, s.inputFocus]">Shorter join step</span>
        <span :class="s.hint">Goes for review like the first time. The link shows version 2 once it's approved.</span>
      </div>
      <div :class="s.footer">
        <span :class="[s.button, s.ghost]"><Icon name="link" /> Copy link</span>
        <PrototypeLink to="Hi-Fi/6 Colleague makes a version" :class="[s.button, s.primary]">
          <Icon name="send" /> Share update
        </PrototypeLink>
      </div>
    </div>
  </AppWindow>
</template>
