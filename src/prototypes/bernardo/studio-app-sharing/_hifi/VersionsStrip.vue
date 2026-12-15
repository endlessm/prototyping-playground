<script setup lang="ts">
import Avatar from './Avatar.vue'
import Icon from './Icon.vue'
import s from './hifi.module.css'

// The Versions strip from the view-versions branch: the count, the Next card, then the versions
// newest first with their status icons; the open one carries Pick, Reject and Compare.
// `by` is this prototype's proposal: the branch doesn't show who made a version yet.
type Version = {
  name: string
  status?: 'running' | 'picked' | 'rejected'
  by?: 'Ana' | 'Bernardo'
  open?: boolean
  compared?: boolean
  isNew?: boolean
}

defineProps<{ versions: Version[]; next: { name: string; from: string; direction?: string }; actions?: boolean }>()

const marks = {
  running: { icon: 'circle', color: 'var(--dimmed)' },
  picked: { icon: 'circle-check', color: 'var(--green)' },
  rejected: { icon: 'circle-slash', color: 'var(--muted)' },
}
</script>

<template>
  <div :class="s.strip">
    <div :class="s.row">
      <span :class="s.rowStart">
        <span :class="s.strong">Versions</span>
        <span :class="s.tabCount">{{ versions.length }}</span>
      </span>
      <span :class="[s.rowStart, s.small, s.muted]" style="gap: 12px">
        <span :class="s.rowStart" style="gap: 4px"><Icon name="circle" :size="13" /> In the running</span>
        <span :class="s.rowStart" style="gap: 4px"><Icon name="circle-check" :size="13" style="color: var(--green)" /> Picked</span>
        <span :class="s.rowStart" style="gap: 4px"><Icon name="circle-slash" :size="13" /> Rejected</span>
      </span>
    </div>
    <div :class="s.stripCards">
      <div :class="[s.versionCard, s.nextCard]">
        <span :class="s.rowStart" style="gap: 6px">
          <Icon name="plus" :size="14" />
          <span :class="s.strong">{{ next.name }}</span>
          <span :class="s.muted">Next</span>
        </span>
        <span :class="[s.muted, s.small]">From {{ next.from }}</span>
        <span :class="s.small" style="white-space: normal">{{ next.direction ?? 'No direction yet' }}</span>
      </div>
      <div v-for="version in versions" :key="version.name" :class="s.versionColumn">
        <div :class="[s.versionCard, version.open && s.versionOpen, version.compared && s.versionCompared]">
          <span v-if="version.isNew" :class="[s.badge, s.badgeNew]">New</span>
          <span :class="s.thumbLine" style="width: 40%; height: 7px; background: #c4b5fd" />
          <span :class="s.thumbLine" style="width: 70%" />
          <span :class="s.thumbBlock" :style="{ order: version.name === 'v03' ? 0 : 2 }" />
          <span :class="s.thumbLine" style="width: 85%; order: 1" />
          <span :class="s.thumbLine" style="width: 60%; order: 1" />
        </div>
        <div :class="s.row">
          <span :class="s.rowStart" style="gap: 6px">
            <Icon :name="marks[version.status ?? 'running'].icon" :size="14" :style="{ color: marks[version.status ?? 'running'].color }" />
            <span :class="s.strong" style="font-weight: 500">{{ version.name }}</span>
            <Avatar v-if="version.by" :who="version.by" small />
          </span>
          <span v-if="version.open && actions" :class="s.cardActions">
            <span title="Pick"><Icon name="circle-check" :size="14" /></span>
            <span title="Reject"><Icon name="circle-slash" :size="14" /></span>
            <span title="Compare"><Icon name="columns" :size="14" /></span>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
