<!-- @studio-id tgcvhvzwsr3s687t -->
<!-- First share: what goes out and, only if wanted, a note for colleagues. The summary of what changed is written for them (it goes with the review request), so the note is for anything extra. No branch, commit or push words. -->
<script setup lang="ts">
import { ref } from 'vue'
import { PrototypeLink } from '#studio/prototype'
import AppWindow from '../_hifi/AppWindow.vue'
import ChangeMark from '../_hifi/ChangeMark.vue'
import Icon from '../_hifi/Icon.vue'
import s from '../_hifi/hifi.module.css'

const noting = ref(false)
</script>

<template>
  <AppWindow share="never" :marks="{ Home: 'new', 'Program details': 'new', 'Join a cohort': 'new', 'Flow.excalidraw': 'new', Brief: 'new' }">
    <div :class="s.popover">
      <div :class="s.popoverHead">
        <span :class="s.popoverTitle">Share Program discovery</span>
        <span :class="s.hint">Colleagues get a link that opens in any browser.</span>
      </div>
      <div :class="s.section">
        <span :class="s.label">What goes out</span>
        <ul :class="s.list">
          <li><Icon name="view" /><span>3 views</span><ChangeMark mark="new" /></li>
          <li><Icon name="canvas" /><span>1 canvas</span><ChangeMark mark="new" /></li>
          <li><Icon name="document" /><span>1 document</span><ChangeMark mark="new" /></li>
        </ul>
      </div>
      <div v-if="noting" :class="s.section">
        <span :class="s.label">Note for colleagues</span>
        <textarea :class="s.textarea" aria-label="Note for colleagues" placeholder="Anything to look at first, open questions…" autofocus />
        <span :class="s.hint">What changed is summarized for you.</span>
      </div>
      <div :class="s.footer">
        <button v-if="!noting" type="button" :class="[s.button, s.ghost]" style="margin-right: auto" @click="noting = true">
          <Icon name="comment-plus" /> Add a note
        </button>
        <PrototypeLink to="Hi-Fi/1 Working" :class="[s.button, s.ghost]">Cancel</PrototypeLink>
        <PrototypeLink to="Hi-Fi/3 Sharing" :class="[s.button, s.primary]"><Icon name="send" /> Share</PrototypeLink>
      </div>
    </div>
  </AppWindow>
</template>
