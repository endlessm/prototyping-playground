<script setup lang="ts">
import { nextTick, ref } from 'vue'
import ClaudeMark from '../_hifi/ClaudeMark.vue'
defineProps<{ view: string }>()
const draft = ref('')
const messages = ref<string[]>([])
const list = ref<HTMLElement>()
const composer = ref<HTMLElement>()
async function append(text: string) {
  draft.value = draft.value ? draft.value + '\n' + text : text
  await nextTick()
  composer.value?.querySelector('textarea')?.focus()
}
async function save() {
  if (!draft.value.trim()) return
  messages.value.push(draft.value.trim())
  draft.value = ''
  await nextTick()
  list.value?.scrollTo({ top: list.value.scrollHeight })
}
defineExpose({ append })
</script>

<template>
  <aside id="workspace-chat" class="desk-chat" aria-label="Claude conversation">
    <header>
      <span class="flex items-center gap-2 text-sm font-semibold"
        ><ClaudeMark /> Claude</span
      >
      <UBadge color="neutral" variant="soft">Local demo</UBadge>
    </header>
    <div ref="list" role="log" class="chat-scroll">
      <p class="message mine">
        Make the code field bigger and put it before the cohort list.
      </p>
      <div class="answer">
        <ClaudeMark />
        <div>
          <span class="text-xs font-medium text-muted"
            >Example conversation</span
          >
          <p>
            Home v03 puts the code field first and full width. v02 stays as it
            was.
          </p>
        </div>
      </div>
      <p v-for="(message, i) in messages" :key="i" class="message mine">
        <span class="block text-xs text-muted">Saved locally</span>{{ message }}
      </p>
    </div>
    <form ref="composer" class="composer" @submit.prevent="save">
      <UBadge
        :label="'Program discovery · ' + view"
        icon="i-lucide-app-window"
        color="neutral"
        variant="soft"
        size="sm"
      />
      <UTextarea
        v-model="draft"
        :rows="2"
        placeholder="Ask Claude about this view."
        aria-label="Message Claude"
        variant="none"
        @keydown.enter.exact.prevent="save"
      />
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs text-muted">No AI connected in this preview.</span>
        <UButton
          icon="i-lucide-arrow-up"
          size="sm"
          type="submit"
          label="Save note"
          :disabled="!draft.trim()"
        />
      </div>
    </form>
  </aside>
</template>

<style scoped>
.desk-chat {
  display: flex;
  min-height: 0;
  min-width: 0;
  flex-direction: column;
  border-inline-start: 1px solid var(--ui-border);
  background: var(--ui-bg);
  color: var(--ui-text);
}
.desk-chat header {
  display: flex;
  gap: 8px;
  min-height: 52px;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-bottom: 1px solid var(--ui-border);
}
.chat-scroll {
  min-height: 0;
  min-width: 0;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  overflow: auto;
  gap: 14px;
  padding: 14px;
  font-size: 14px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.message {
  align-self: flex-end;
  max-width: 90%;
  border-radius: 14px 14px 3px 14px;
  background: var(--ui-bg-elevated);
  padding: 9px 12px;
  white-space: pre-wrap;
}
.answer {
  display: flex;
  gap: 8px;
}
.composer {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 5px;
  margin: 10px;
  padding: 8px;
  border: 1px solid var(--ui-border);
  border-radius: 12px;
}
.composer > :first-child {
  align-self: flex-start;
}
@media (max-width: 800px) {
  .desk-chat {
    min-height: 430px;
    border-inline-start: 0;
    border-top: 1px solid var(--ui-border);
  }
  .chat-scroll {
    max-height: 300px;
  }
}
</style>
