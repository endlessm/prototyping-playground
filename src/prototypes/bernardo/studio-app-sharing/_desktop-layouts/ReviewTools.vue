<script setup lang="ts">
import { ref } from 'vue'
import { threads } from '../_data/comments'
import type { AltNode } from '../_card/model'
import type { ReviewTool } from './layouts'

const props = defineProps<{
  tool: ReviewTool
  selected: number
  alternates: AltNode[]
  active: string
  committed: string
  replies: Record<number, string[]>
  resolved: number[]
  horizontal?: boolean
}>()
const emit = defineEmits<{
  comment: [id: number]
  preview: [id: string]
  use: []
  reply: [id: number, text: string]
  resolve: [id: number]
  compose: [text: string]
  close: []
}>()
const draft = ref('')
function reply() {
  if (!draft.value.trim()) return
  emit('reply', props.selected, draft.value.trim())
  draft.value = ''
}
</script>

<template>
  <section aria-label="Review tools" class="panel">
    <header class="panel-head">
      <h2
        tabindex="-1"
        data-panel-heading
        class="text-sm font-semibold text-highlighted"
      >
        {{ tool === 'comments' ? 'Comments' : 'Alternatives' }}
      </h2>
      <UButton
        icon="i-lucide-x"
        aria-label="Close review tools"
        color="neutral"
        variant="ghost"
        size="xs"
        @click="emit('close')"
      />
    </header>
    <div v-if="tool === 'comments'" class="panel-body" :class="{ horizontal }">
      <ul class="choices" aria-label="Comment threads">
        <li v-for="thread in threads" :key="thread.n">
          <button
            type="button"
            class="choice"
            :aria-pressed="selected === thread.n"
            @click="emit('comment', thread.n)"
          >
            <span class="tag">{{ thread.n }}</span
            ><span>{{ thread.target }}</span>
            <UIcon
              v-if="resolved.includes(thread.n)"
              name="i-lucide-check"
              class="shrink-0 text-success"
              aria-label="Resolved"
            />
          </button>
        </li>
      </ul>
      <template v-for="thread in threads" :key="'thread-' + thread.n">
        <article v-if="selected === thread.n" class="thread">
          <p class="text-xs text-muted">
            <strong class="text-highlighted">{{ thread.who }}</strong> ·
            {{ thread.when }}
          </p>
          <p class="mt-1 text-sm text-default">{{ thread.text }}</p>
          <ul v-if="replies[thread.n]?.length" class="mt-2 space-y-1 text-sm">
            <li v-for="(message, i) in replies[thread.n]" :key="i">
              <strong>You:</strong> {{ message }}
            </li>
          </ul>
          <form class="reply" @submit.prevent="reply">
            <UInput
              v-model="draft"
              aria-label="Reply to comment"
              placeholder="Write a reply"
            />
            <UButton
              label="Reply"
              size="xs"
              type="submit"
              :disabled="!draft.trim()"
            />
          </form>
          <div class="thread-actions">
            <UButton
              :label="resolved.includes(thread.n) ? 'Reopen' : 'Resolve'"
              size="xs"
              color="neutral"
              variant="ghost"
              @click="emit('resolve', thread.n)"
            />
            <UButton
              label="Add to chat"
              size="xs"
              icon="i-lucide-paperclip"
              color="neutral"
              variant="ghost"
              @click="emit('compose', thread.text)"
            />
          </div>
        </article>
      </template>
    </div>
    <div v-else class="panel-body" :class="{ horizontal }">
      <div class="choices">
        <p class="text-xs text-muted">Access code · existing study</p>
        <ul class="alt-options" aria-label="Access code alternatives">
          <li v-for="item in alternates" :key="item.id">
            <button
              class="choice"
              type="button"
              :aria-pressed="active === item.id"
              @click="emit('preview', item.id)"
            >
              <UIcon
                :name="
                  item.base === 'boxes'
                    ? 'i-lucide-grid-2x2'
                    : item.base === 'card'
                      ? 'i-lucide-panel-top'
                      : item.base === 'big'
                        ? 'i-lucide-expand'
                        : 'i-lucide-undo-2'
                "
                class="shrink-0"
              />
              <span>{{ item.name }}</span>
              <UIcon
                v-if="committed === item.id"
                name="i-lucide-check"
                class="shrink-0 text-success"
                aria-label="In use"
              />
            </button>
          </li>
        </ul>
      </div>
      <div class="apply">
        <p class="text-xs text-muted">
          Preview an option in the canvas. Apply keeps it for this session only.
        </p>
        <UButton
          label="Apply to preview"
          icon="i-lucide-check"
          size="xs"
          color="neutral"
          variant="outline"
          :disabled="active === committed"
          @click="emit('use')"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.panel {
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--ui-bg);
  color: var(--ui-text);
}
.panel-head {
  min-height: 40px;
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
  padding: 5px 10px;
  border-bottom: 1px solid var(--ui-border);
}
.panel-head h2:focus {
  outline: none;
}
.panel-body {
  display: flex;
  flex: 1;
  min-height: 0;
  overflow: auto;
  flex-direction: column;
  gap: 8px;
  padding: 9px;
  overflow-wrap: anywhere;
}
.panel-body.horizontal {
  display: grid;
  grid-template-columns: minmax(100px, 32%) minmax(0, 1fr);
  align-items: start;
}
.choices,
.alt-options {
  display: grid;
  gap: 4px;
  min-width: 0;
}
.choice {
  display: flex;
  gap: 6px;
  text-align: start;
  border-radius: 6px;
  align-items: center;
  padding: 5px 7px;
  width: 100%;
  min-height: 30px;
  font-size: 12px;
  cursor: pointer;
}
.choice:hover,
.choice[aria-pressed='true'] {
  background: var(--ui-bg-elevated);
}
.choice:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: -2px;
}
.tag {
  display: grid;
  place-items: center;
  border-radius: 4px;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  background: var(--ui-bg-accented);
  font-size: 10px;
}
.thread,
.apply {
  min-width: 0;
  padding: 9px;
  border: 1px solid var(--ui-border);
  border-radius: 8px;
}
.reply {
  margin-top: 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  align-items: center;
}
.reply > :first-child {
  min-width: 80px;
  flex: 1 1 100px;
}
.thread-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1px;
  margin-top: 5px;
}
.apply button {
  margin-top: 7px;
}
@media (max-width: 650px) {
  .panel-body.horizontal {
    display: flex;
  }
}
</style>
