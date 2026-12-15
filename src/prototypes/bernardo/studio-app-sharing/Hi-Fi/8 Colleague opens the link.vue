<!-- @studio-id xen95svjaw80mk6w -->
<!-- The other side: a colleague opens the link in a browser, no app and no install, and comments. -->
<script setup lang="ts">
import Avatar from '../_hifi/Avatar.vue'
import HomeScreen from '../_hifi/HomeScreen.vue'
import Icon from '../_hifi/Icon.vue'
import s from '../_hifi/hifi.module.css'

const files = [
  { name: 'Home', icon: 'view' },
  { name: 'Program details', icon: 'view' },
  { name: 'Join a cohort', icon: 'view' },
  { name: 'Flow', icon: 'canvas' },
  { name: 'Brief', icon: 'document' },
]
</script>

<template>
  <div :class="s.page">
    <div :class="s.window" style="grid-template-rows: 40px 52px minmax(0, 1fr)">
      <div :class="s.browserBar">
        <span :class="s.rowStart" style="gap: 14px">
          <Icon name="arrow-left" />
          <Icon name="arrow-right" style="color: var(--dimmed)" />
          <Icon name="refresh" />
        </span>
        <span :class="s.address"><Icon name="lock" :size="13" /> playground.endless.org/p/program-discovery</span>
      </div>
      <div :class="s.banner">
        <span :class="s.rowStart" style="gap: 10px">
          <Avatar who="Bernardo" />
          <span style="display: flex; flex-direction: column">
            <span :class="s.strong">Program discovery</span>
            <span :class="[s.muted, s.small]">Shared by Bernardo · version 2 · 5 min ago</span>
          </span>
        </span>
        <span :class="s.rowStart">
          <span :class="s.badge">“Shorter join step”</span>
          <span :class="[s.button, s.ghost]"><Icon name="comment-plus" /> Comment</span>
        </span>
      </div>
      <div :class="[s.studio, s.studioReadOnly]">
        <nav :class="s.tree">
          <span :class="s.treeLabel">Artifacts <span :class="s.badge"><Icon name="eye" :size="12" /> View only</span></span>
          <span v-for="file in files" :key="file.name" :class="[s.treeItem, file.name === 'Home' && s.treeItemActive]">
            <Icon :name="file.icon" :size="15" />
            <span>{{ file.name }}</span>
          </span>
        </nav>
        <div :class="s.split">
          <div :class="s.stage"><HomeScreen /></div>
          <div :class="s.side">
            <span :class="s.rowStart"><span :class="s.strong">Comments</span><span :class="s.tabCount">1</span></span>
            <div :class="s.threadCard">
              <div :class="s.message">
                <Avatar who="Jo" />
                <div>
                  <span :class="s.messageMeta"><b>Jo</b> <span :class="[s.muted, s.small]">just now</span></span>
                  Love the shorter step. Can the code field come first?
                </div>
              </div>
            </div>
            <span :class="[s.input, s.inputFocus]"><span :class="s.placeholder">Add a comment…</span></span>
            <span :class="[s.hint, s.rowStart]" style="gap: 6px"><Avatar who="Bernardo" small /> Bernardo sees this in the app.</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
