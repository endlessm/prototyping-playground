<script setup lang="ts">
import { threads, type Thread } from '../_data/comments'
import s from './wire.module.css'

// A wireframe of Home v03 with its comment pins. `open` is the pin whose thread is open;
// the `thread` slot draws it beside that pin, for the versions that float threads.
defineProps<{ open?: number; showResolved?: boolean }>()
defineEmits<{ pin: [n: number] }>()
const visible = (t: Thread, showResolved?: boolean) => showResolved || !('resolved' in t && t.resolved)
</script>

<template>
  <div :class="s.mock">
    <div :class="s.mockScreen">
      <span :class="s.mockTitle">Find your cohort</span>
      <span :class="s.mockLine" style="width: 60%" />
      <span :class="s.mockField">Access code</span>
      <span :class="s.mockLine" style="width: 80%" />
      <span :class="s.mockLine" style="width: 70%" />
      <span :class="s.mockButton">Join</span>
      <template v-for="t in threads" :key="t.n">
      <button
        v-if="visible(t, showResolved)"
        type="button"
        :class="[s.pin, open === t.n && s.pinOpen]"
        :style="{ left: t.x, top: t.y }"
        :aria-label="`Comment ${t.n} by ${t.who}`"
        @click="$emit('pin', t.n)"
      >
        {{ t.n }}
      </button>
      <div v-if="open === t.n" :class="s.floatThread" :style="{ left: `calc(${t.x} + 34px)`, top: t.y }">
        <slot name="thread" :thread="t" />
      </div>
      </template>
    </div>
  </div>
</template>
