<script setup lang="ts">
import type { Update } from '../_data/updates'
import Avatar from './Avatar.vue'
import s from './hifi.module.css'

// One shared change, as its pull request summarizes it (see "Update summaries.md").
defineProps<{ update: Update; when?: boolean }>()

const tone: Record<string, string> = {
  'New prototype': 'badgeNew',
  'New version': 'badgeEdited',
  'Component version': 'badgeEdited',
  Changes: 'badgeEdited',
  'Studio update': 'badgeSolid',
}
</script>

<template>
  <div :class="s.updateItem">
    <span :class="s.row">
      <span :class="[s.badge, s[tone[update.kind] ?? 'badge']]">{{ update.kind }}</span>
      <span v-if="when" :class="[s.muted, s.small]">{{ update.when }}</span>
    </span>
    <span :class="s.updateTitle">{{ update.title }}</span>
    <span>{{ update.summary }}</span>
    <span :class="s.updateMeta">
      <Avatar :who="update.who" small />
      {{ update.who }} · {{ update.where }}
    </span>
  </div>
</template>
