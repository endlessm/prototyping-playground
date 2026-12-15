<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import ChangeMark from './ChangeMark.vue'
import Icon from './Icon.vue'
import HomeScreen from './HomeScreen.vue'
import s from './hifi.module.css'

// The studio running as a desktop app, as it looks today (Nuxt UI, neutral) inside a Windows
// window: rail, the prototype's file tree, its top bar and the stage. Same props and slots as the
// lo-fi frame: `share` draws the Share button, `shareTo` links it to the flow's next view,
// `viewer: 'colleague'` makes Bernardo's views view only, `version` opens a versioned view with the
// `strip` slot under the stage, and `chat` opens Claude's column on the right. `tree`, `canvas`,
// `comments` and `action` replace those regions; the default slot draws over the page (popovers, toasts).
withDefaults(
  defineProps<{
    share?: 'never' | 'shared' | 'changes' | 'busy'
    changes?: number
    shareTo?: string
    /** Marks beside files changed since the last share. */
    marks?: Record<string, 'new' | 'edited'>
    viewer?: 'owner' | 'colleague'
    active?: string
    version?: string
  }>(),
  { share: 'never', changes: 0, marks: () => ({}), viewer: 'owner', active: 'Home' },
)

const files = [
  { name: 'Home', icon: 'view' },
  { name: 'Program details', icon: 'view' },
  { name: 'Join a cohort', icon: 'view' },
  { name: 'Flow.excalidraw', icon: 'canvas' },
  { name: 'Brief', icon: 'document' },
]
const rail = ['search', 'prototypes', 'shapes', 'flask', 'book']
</script>

<template>
  <div :class="s.page">
    <div :class="s.window">
      <div :class="s.titleBar">
        <span :class="s.appName">
          <span :class="s.appMark"><Icon name="prototypes" :size="11" :stroke="2.2" /></span>
          Endless Prototyping Playground
        </span>
        <span :class="s.windowButtons">
          <span><Icon name="minus" :size="14" :stroke="1.5" /></span>
          <span><Icon name="square" :size="12" :stroke="1.5" /></span>
          <span><Icon name="x" :size="14" :stroke="1.5" /></span>
        </span>
      </div>
      <div :class="[s.studio, $slots.chat && s.studioWithChat]">
        <div :class="s.rail">
          <span :class="s.railButton"><Icon name="panel-left" :size="18" /></span>
          <span
            v-for="icon in rail"
            :key="icon"
            :class="[s.railButton, icon === 'prototypes' && s.railButtonActive]"
          >
            <Icon :name="icon" :size="18" />
          </span>
          <span :class="s.railSpacer" />
          <span :class="s.railButton"><Icon name="users" :size="18" /></span>
          <span :class="s.railButton"><Icon name="settings" :size="18" /></span>
        </div>
        <slot name="tree">
          <nav :class="s.tree">
            <span :class="s.treeHead">Program discovery <Icon name="ellipsis" :size="16" /></span>
            <span :class="s.treeSub">System · Endless Studios</span>
            <span :class="s.treeLabel">Artifacts <Icon name="plus" :size="15" /></span>
            <span v-for="file in files" :key="file.name" :class="[s.treeItem, file.name === active && s.treeItemActive]">
              <Icon :name="file.icon" :size="15" />
              <span>{{ file.name }}</span>
              <ChangeMark v-if="marks[file.name]" :mark="marks[file.name]" />
            </span>
          </nav>
        </slot>
        <div :class="[s.main, $slots.strip && s.mainWithStrip]">
          <div :class="s.topBar">
            <span :class="s.crumbs">
              <Icon name="view" :size="16" />
              {{ active }}
              <span v-if="version" :class="s.badge">{{ version }}</span>
              <span v-if="viewer === 'colleague'" :class="s.badge"><Icon name="eye" :size="12" /> View only</span>
            </span>
            <div :class="s.actions">
              <template v-if="version">
                <span :class="[s.button, s.ghost, s.iconButton]" title="Previous version"><Icon name="chevron-left" /></span>
                <span :class="[s.button, s.ghost, s.iconButton]" title="Next version"><Icon name="chevron-right" /></span>
                <span :class="s.divider" />
              </template>
              <span :class="[s.button, $slots.chat ? s.pressed : s.ghost]">
                <Icon name="sparkles" :style="{ color: 'var(--claude)' }" /> Claude
              </span>
              <slot name="comments">
                <span :class="[s.button, s.ghost]"><Icon name="comment-plus" /> Comment</span>
              </slot>
              <span v-if="!$slots.chat" :class="[s.button, s.ghost, s.iconButton]" title="Preview"><Icon name="eye" /></span>
              <slot name="action">
                <component :is="shareTo ? PrototypeLink : 'span'" :to="shareTo" :class="[s.button, s.primary]" style="margin-left: 4px">
                  <template v-if="share === 'busy'"><Icon name="loader" :class="s.spin" /> Sharing…</template>
                  <template v-else-if="share === 'changes'">
                    <Icon name="send" /> Share <span :class="s.count">{{ changes }}</span>
                  </template>
                  <template v-else-if="share === 'shared'"><Icon name="check" /> Shared</template>
                  <template v-else><Icon name="send" /> Share</template>
                </component>
              </slot>
            </div>
          </div>
          <div :class="s.stage">
            <slot name="canvas"><HomeScreen /></slot>
          </div>
          <slot name="strip" />
          <slot />
        </div>
        <slot name="chat" />
      </div>
    </div>
  </div>
</template>
