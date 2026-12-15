<script setup lang="ts">
import s from './wire.module.css'

// The Versions strip from the view-versions branch, drawn in wireframe: the count, the Next card,
// then the versions newest first with their status marks; the open one carries Pick, Reject and Compare.
// `by` is this prototype's proposal: the branch doesn't show who made a version yet.
type Version = { name: string; status?: 'running' | 'picked' | 'rejected'; by?: string; open?: boolean; compared?: boolean; isNew?: boolean }

defineProps<{ versions: Version[]; next: { name: string; from: string; direction?: string }; actions?: boolean }>()

const marks = { running: '○', picked: '✓', rejected: '⊘' }
</script>

<template>
  <div :class="s.strip">
    <div :class="s.row">
      <span><b>Versions</b> <span :class="s.chip" style="margin-left: 4px">{{ versions.length }}</span></span>
      <span :class="[s.muted, s.small]">In the running · Picked · Rejected</span>
    </div>
    <div :class="s.stripCards">
      <div :class="[s.versionCard, s.nextCard]">
        <span>
          <b>{{ next.name }}</b> <span :class="s.muted">· Next</span>
        </span>
        <span :class="[s.muted, s.small]">From {{ next.from }}</span>
        <span :class="s.small">{{ next.direction ?? 'No direction yet' }}</span>
      </div>
      <div v-for="version in versions" :key="version.name" :class="s.versionColumn">
        <div :class="[s.versionCard, version.open && s.versionOpen, version.compared && s.versionCompared]">
          <span v-if="version.isNew" :class="s.newTag">New</span>
        </div>
        <div :class="s.row">
          <span>
            {{ marks[version.status ?? 'running'] }} {{ version.name }}
            <span v-if="version.by" :class="s.muted">· {{ version.by }}</span>
          </span>
          <span v-if="version.open && actions" :class="s.cardActions">
            <span title="Pick">✓</span>
            <span title="Reject">⊘</span>
            <span title="Compare">◫</span>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
