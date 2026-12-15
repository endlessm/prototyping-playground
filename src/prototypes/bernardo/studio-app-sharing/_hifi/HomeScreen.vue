<script setup lang="ts">
import { threads } from '../_data/comments'
import s from './hifi.module.css'

// Program discovery's Home, the screen the flow's prototype holds, drawn as the Endless app would.
// v03 puts the code field first; v02 lists the open cohorts first. With `pins`, open comments sit
// on the element they're about, and the `thread` slot opens one beside its pin (left of it when
// the pin sits at the screen's right edge).
withDefaults(defineProps<{ version?: 'v02' | 'v03'; pins?: boolean; open?: number; compact?: boolean }>(), {
  version: 'v03',
})
defineEmits<{ pin: [n: number] }>()

const anchors: Record<number, 'title' | 'join' | 'code'> = { 1: 'title', 2: 'join', 3: 'code' }
const at = (where: string) => threads.filter((t) => anchors[t.n] === where && !('resolved' in t))
const cohorts = [
  { name: 'Game Makers · Spring', meta: 'Ms. Rivera · 18 learners', color: '#c4b5fd' },
  { name: 'Storytellers Club', meta: 'Mr. Okafor · 12 learners', color: '#fbcfe8' },
]
</script>

<template>
  <div :class="[s.app, compact && s.appCompact]">
    <div :class="s.appBar">
      <span :class="s.appLogo"><span />Endless Studios</span>
      <span :class="s.avatar" style="background: #a78bfa">MK</span>
    </div>
    <span :class="s.pinAnchor">
      <h1 :class="s.appTitle">Find your cohort</h1>
      <template v-if="pins">
        <template v-for="t in at('title')" :key="t.n">
          <button type="button" :class="[s.pin, open === t.n && s.pinOpen]" :aria-label="`Comment ${t.n} by ${t.who}`" @click="$emit('pin', t.n)">
            {{ t.n }}
          </button>
          <div v-if="open === t.n" :class="s.floatThread"><slot name="thread" :thread="t" /></div>
        </template>
      </template>
    </span>
    <p v-if="!compact" :class="s.appSub">Enter the code your educator shared, or pick an open cohort.</p>
    <template v-for="block in version === 'v03' ? ['code', 'list'] : ['list', 'code']" :key="block">
      <div v-if="block === 'code'" :class="s.appCode">
        <label :class="[s.appField, s.pinAnchor]">
          <span style="font-weight: 600">Access code</span>
          <span :class="s.appInput">e.g. 7KQ-2M4</span>
          <template v-if="pins">
            <template v-for="t in at('code')" :key="t.n">
              <button type="button" :class="[s.pin, open === t.n && s.pinOpen]" :aria-label="`Comment ${t.n} by ${t.who}`" @click="$emit('pin', t.n)">
                {{ t.n }}
              </button>
            </template>
          </template>
        </label>
        <span :class="[s.appJoin, s.pinAnchor]">
          Join
          <template v-if="pins">
            <template v-for="t in at('join')" :key="t.n">
              <button type="button" :class="[s.pin, open === t.n && s.pinOpen]" :aria-label="`Comment ${t.n} by ${t.who}`" @click.prevent="$emit('pin', t.n)">
                {{ t.n }}
              </button>
              <div v-if="open === t.n" :class="[s.floatThread, s.floatThreadLeft]"><slot name="thread" :thread="t" /></div>
            </template>
          </template>
        </span>
      </div>
      <div v-else :class="s.appCohorts">
        <span style="font-weight: 600">Open cohorts</span>
        <div v-for="cohort in compact ? cohorts.slice(0, 1) : cohorts" :key="cohort.name" :class="s.appCohort">
          <span :style="{ background: cohort.color }" />
          <span style="flex: 1">
            <b>{{ cohort.name }}</b><br />
            <span style="color: #6b7280">{{ cohort.meta }}</span>
          </span>
          <span style="color: #7c3aed; font-weight: 600">Join</span>
        </div>
      </div>
    </template>
  </div>
</template>
