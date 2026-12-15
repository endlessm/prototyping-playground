<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import s from './wire.module.css'

// The studio running as a desktop app: window chrome, rail, the prototype's file tree and its top bar.
// `share` draws the Share button's state; `shareTo` makes it a link to the next view of the flow.
// `viewer: 'colleague'` is someone else in Bernardo's prototype: his views are view only.
// `version` opens a versioned view (the view-versions branch): the tree still lists the view once,
// the top bar steps through versions, and the `strip` slot holds the Versions strip under the stage.
// The `chat` slot opens Claude in a column along the window's right edge; the top bar's Claude
// button, on every screen, opens and closes it. The `tree` and `comments` slots replace the file tree
// and the top bar's Comment button, for the comment explorations.
withDefaults(
  defineProps<{
    share?: 'never' | 'shared' | 'changes' | 'busy'
    changes?: number
    shareTo?: string
    /** Marks beside files changed since the last share. */
    marks?: Record<string, string>
    viewer?: 'owner' | 'colleague'
    active?: string
    version?: string
  }>(),
  { share: 'never', changes: 0, marks: () => ({}), viewer: 'owner', active: 'Home' },
)

const files = ['Home', 'Program details', 'Join a cohort', 'Flow.excalidraw']
</script>

<template>
  <div :class="s.page">
    <div :class="s.window">
      <div :class="s.titleBar">
        <span>Endless Prototyping Playground</span>
        <span :class="s.windowButtons">— ▢ ✕</span>
      </div>
      <div :class="s.studio" :style="$slots.chat ? 'grid-template-columns: 52px 210px minmax(0, 1fr) 320px' : undefined">
        <div :class="s.rail">
          <span :class="[s.railDot, s.railDotActive]" />
          <span :class="s.railDot" />
          <span :class="s.railDot" />
          <span :class="s.railDot" />
        </div>
        <slot name="tree">
          <nav :class="s.tree">
            <span :class="s.treeTitle">Program discovery</span>
            <span v-for="file in files" :key="file" :class="[s.treeItem, file === active && s.treeItemActive]">
              {{ file }}
              <span v-if="marks[file]" :class="s.treeMark">{{ marks[file] }}</span>
            </span>
          </nav>
        </slot>
        <div :class="[s.main, $slots.strip && s.mainWithStrip]">
          <div :class="s.topBar">
            <span :class="s.crumbs">
              <b>{{ active }}<template v-if="version"> · {{ version }}</template></b>
              <span v-if="viewer === 'colleague'" :class="s.chip">View only</span>
            </span>
            <div :class="s.actions">
              <template v-if="version">
                <span :class="[s.button, s.ghost]">‹</span>
                <span :class="[s.button, s.ghost]">›</span>
              </template>
              <span :class="[s.button, $slots.chat ? s.pressed : s.ghost]">✦ Claude</span>
              <slot name="comments"><span :class="[s.button, s.ghost]">Comment</span></slot>
              <slot name="action">
                <component :is="shareTo ? PrototypeLink : 'span'" :to="shareTo" :class="[s.button, s.primary]">
                  <template v-if="share === 'busy'">Sharing…</template>
                  <template v-else-if="share === 'changes'">
                    Share <span :class="s.badge" style="background: #fff; color: #000">{{ changes }}</span>
                  </template>
                  <template v-else-if="share === 'shared'"><span :class="s.dot" style="background: #fff" /> Shared</template>
                  <template v-else>Share</template>
                </component>
              </slot>
            </div>
          </div>
          <div :class="s.canvas">
            <slot name="canvas">The prototype's view</slot>
          </div>
          <slot name="strip" />
        </div>
        <slot name="chat" />
      </div>
      <slot />
    </div>
  </div>
</template>
