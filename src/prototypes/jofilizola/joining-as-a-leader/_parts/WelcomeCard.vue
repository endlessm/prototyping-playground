<script setup lang="ts">
import { computed, ref } from 'vue'
import { SETUP, WELCOME, type RoleKey } from './copy'

// A leader's first visit: one card that says what the role can do and where to start. Program admins also get the
// setup checklist. In the prototype, the checklist's steps tick on click.
const props = defineProps<{ role: RoleKey }>()
const { locale } = useI18n()
const lang = computed(() => (locale.value === 'es' ? 'es' : 'en'))
const w = computed(() => WELCOME[props.role]?.[lang.value])

const ICON: Partial<Record<RoleKey, string>> = {
  facilitator: 'i-lucide-users',
  programManager: 'i-lucide-book-open',
  programAdmin: 'i-lucide-book-open',
  institutionAdmin: 'i-lucide-school',
  gameLeader: 'i-lucide-gamepad-2',
  gameMentor: 'i-lucide-gamepad-2',
}

const done = ref<number[]>([])
const toggle = (i: number) => (done.value = done.value.includes(i) ? done.value.filter((d) => d !== i) : [...done.value, i])
</script>

<template>
  <UCard v-if="w">
    <div class="flex items-start gap-4">
      <span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
        <UIcon :name="ICON[role] ?? 'i-lucide-shield-check'" class="size-5" />
      </span>
      <div class="flex min-w-0 flex-1 flex-col gap-1">
        <h2 class="text-lg font-semibold text-balance text-highlighted">{{ w.title }}</h2>
        <p v-if="w.body" class="text-sm text-pretty text-muted">{{ w.body }}</p>
      </div>
    </div>

    <div v-if="role === 'programAdmin'" class="mt-5 flex flex-col gap-3 rounded-xl bg-elevated p-4">
      <div class="flex items-baseline justify-between gap-3">
        <h3 class="text-sm font-semibold text-highlighted">{{ SETUP.title[lang] }}</h3>
        <p class="text-xs text-muted">{{ SETUP.progress[lang](done.length, SETUP.steps.length) }}</p>
      </div>
      <UProgress :model-value="done.length" :max="SETUP.steps.length" color="secondary" size="sm" />
      <ul class="flex flex-col gap-1">
        <li v-for="(step, i) in SETUP.steps" :key="step.en">
          <button
            type="button"
            class="flex w-full items-center gap-2 rounded-md px-1 py-1 text-start text-sm hover:bg-accented/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            :aria-pressed="done.includes(i)"
            @click="toggle(i)"
          >
            <UIcon
              :name="done.includes(i) ? 'i-lucide-circle-check' : 'i-lucide-circle'"
              class="size-4 shrink-0"
              :class="done.includes(i) ? 'text-secondary' : 'text-dimmed'"
            />
            <span :class="done.includes(i) ? 'text-muted line-through' : 'text-default'">{{ step[lang] }}</span>
          </button>
        </li>
      </ul>
    </div>

    <div class="mt-4 flex justify-end">
      <UButton color="secondary" trailing-icon="i-lucide-arrow-right" :ui="{ trailingIcon: 'size-4' }" :label="w.button" />
    </div>
  </UCard>
</template>
