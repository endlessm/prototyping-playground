<!-- @studio-id y91zhz9xrx040z1p -->
<!-- @studio-state 7p7zafxsy3p0d4y2 English -->
<!-- @studio-state n5ee9bppba8825pm Spanish -->
<!-- @studio-state 2qb80sn9w3mdhcay Halfway through Explore: Godot -->
<!-- @studio-state fzcrbs81ehrhj85k Core: Threadbare, coming soon -->
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import logo from '~/assets/images/logo-endless-access-white.svg'
import hero from './_parts/hero.jpg'
import Titled from './_parts/Titled.vue'
import VideoList from './_parts/VideoList.vue'
import {
  FINISH_URL,
  PLAYLIST,
  PREVIEW_CODE,
  PROGRAM_NAME,
  PROGRAM_ORDER,
  PROGRAM_WRAP,
  T,
  journeyLength,
  videosFor,
  type Lang,
  type ProgramKey,
  type SectionKey,
} from './_parts/training'

// The facilitator training as it is today on endlessm.github.io/program-guides/facilitator-training, rebuilt from
// the platform's components so changes can be proposed in the app's own language. Same content, steps and behaviour:
// pick a program, watch the shared Introduction once, the program's videos, then the Closing (its wrap-up and the
// shared Getting Support), reflect on each in the Studio, then send the form. Progress is kept in memory only here;
// the guide keeps it in the browser's storage.
const props = withDefaults(defineProps<{ lang?: Lang; program?: ProgramKey; done?: string[] }>(), {
  lang: 'en',
  program: 'explore-tb',
  done: () => [],
})

const lang = ref<Lang>(props.lang)
const program = ref<ProgramKey>(props.program)
const done = ref(new Set(props.done))
const playing = ref<string | null>(null)
watch(
  () => [props.lang, props.program, props.done] as const,
  ([l, p, d]) => {
    lang.value = l
    program.value = p
    done.value = new Set(d)
  },
)

const t = computed(() => T[lang.value])
const toast = useToast()

const programItems = computed(() =>
  PROGRAM_ORDER.map((key) => {
    const n = journeyLength(key)
    return { value: key, label: PROGRAM_NAME[key], description: n === null ? t.value.soon : t.value.videos(n) }
  }),
)

type Block = { key: string; name: string; shared: boolean; groups: { shared: boolean; section: SectionKey }[] }
const blocks = computed<Block[]>(() => [
  { key: 'introduction', name: t.value.introName, shared: true, groups: [{ shared: false, section: 'introduction' }] },
  { key: program.value, name: PROGRAM_NAME[program.value], shared: false, groups: [{ shared: false, section: program.value }] },
  {
    key: 'closing',
    name: t.value.wrapName,
    shared: false,
    groups: [
      { shared: false, section: PROGRAM_WRAP[program.value] },
      { shared: true, section: 'support' as SectionKey },
    ],
  },
])

function videos(b: Block) {
  return b.groups.flatMap((g) => videosFor(g.section, lang.value))
}
function progress(b: Block) {
  const v = videos(b)
  return { done: v.filter((x) => done.value.has(x.id)).length, total: v.length }
}

function toggle(id: string, value: boolean) {
  const next = new Set(done.value)
  if (value) next.add(id)
  else next.delete(id)
  done.value = next
}
function play(id: string) {
  playing.value = playing.value === id ? null : id
  if (playing.value) toggle(id, true)
}

const code = computed(() => PREVIEW_CODE[program.value]?.[lang.value])
async function copyCode() {
  if (!code.value) return
  await navigator.clipboard?.writeText(code.value).catch(() => {})
  toast.add({ title: t.value.copied, color: 'success' })
}
</script>

<script lang="ts">
export const states = [
  { title: 'English', props: { lang: 'en' } },
  { title: 'Spanish', props: { lang: 'es' }, system: { locale: 'es' } },
  { title: 'Halfway through Explore: Godot', props: { program: 'explore-godot', done: ['urEzL35f6Io', 'jesOj7CbKqI', 'sqhOwVfE6b4', 'ygRkptf6YqE', 'wLY7X_xAnqc', '3mWxJlJrFXw', 'S5OMYO33o1A', '3gn41-unAWk'] } },
  { title: 'Core: Threadbare, coming soon', props: { program: 'core-tb' } },
]
</script>

<template>
  <AppSimplePage>
    <template #hero>
      <header
        class="relative overflow-hidden rounded-2xl bg-cover bg-[center_25%]"
        :style="{ backgroundImage: `url(${hero})` }"
      >
        <div class="absolute inset-0 bg-linear-to-l from-black/80 via-black/55 to-black/5" aria-hidden="true" />
        <div class="relative flex flex-col gap-10 p-5 md:p-8">
          <div class="flex items-center justify-between gap-4">
            <img :src="logo" alt="Endless Access" class="h-8 w-auto" />
            <UFieldGroup size="sm" :aria-label="lang === 'es' ? 'Idioma' : 'Language'">
              <UButton
                v-for="l in (['en', 'es'] as const)"
                :key="l"
                :label="l.toUpperCase()"
                color="neutral"
                :variant="lang === l ? 'solid' : 'outline'"
                :aria-pressed="lang === l"
                @click="lang = l"
              />
            </UFieldGroup>
          </div>
          <div class="ml-auto max-w-lg text-right md:text-left">
            <p class="font-heading text-xs font-semibold tracking-widest text-white/80 uppercase">{{ t.kicker }}</p>
            <h1 class="mt-1 text-3xl text-white md:text-4xl">{{ t.title }}</h1>
            <p class="mt-2 text-base text-white/90">{{ t.lede }}</p>
          </div>
        </div>
      </header>
    </template>

    <div class="mx-auto flex max-w-4xl flex-col gap-10 pb-16">
      <!-- Step 1 -->
      <section class="flex flex-col gap-4">
        <h2 class="text-lg text-highlighted">
          <span class="text-secondary">{{ t.step }} 1</span> · {{ t.step1 }}
        </h2>
        <URadioGroup
          v-model="program"
          :items="programItems"
          variant="card"
          orientation="horizontal"
          :legend="t.step1"
          :ui="{ legend: 'sr-only', fieldset: 'grid gap-3 sm:grid-cols-3', item: 'bg-default' }"
          @update:model-value="playing = null"
        >
          <template #label="{ item }"><Titled :text="(item as { label: string }).label" /></template>
        </URadioGroup>

        <UCard v-if="code" variant="soft">
          <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <div class="flex flex-col gap-1">
              <span class="text-xs text-muted"><Titled :text="t.previewLabel(PROGRAM_NAME[program])" /></span>
              <div class="flex items-center gap-2">
                <span class="font-heading text-2xl font-bold text-highlighted select-all">{{ code }}</span>
                <UTooltip :text="t.copy">
                  <UButton icon="i-lucide-copy" color="neutral" variant="ghost" :aria-label="t.copy" @click="copyCode" />
                </UTooltip>
              </div>
            </div>
            <p class="flex-1 text-sm text-toned">{{ t.previewHint }}</p>
          </div>
        </UCard>
      </section>

      <!-- Step 2 -->
      <section class="flex flex-col gap-4">
        <div class="flex flex-col gap-1">
          <h2 class="text-lg text-highlighted">
            <span class="text-secondary">{{ t.step }} 2</span> · {{ t.step2 }}
          </h2>
          <p class="text-sm text-toned">{{ t.reflectHint }}</p>
        </div>

        <UCard v-for="b in blocks" :key="b.key">
          <template #header>
            <div class="flex flex-col gap-3">
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="text-base text-highlighted"><Titled :text="b.name" /></h3>
                <UBadge v-if="b.shared" :label="t.sharedTag" color="neutral" variant="soft" size="sm" />
                <span v-if="progress(b).total" class="ml-auto text-sm font-medium text-muted tabular-nums">
                  {{ progress(b).done }} / {{ progress(b).total }}
                </span>
              </div>
              <UProgress
                v-if="progress(b).total"
                :model-value="progress(b).done"
                :max="progress(b).total"
                size="sm"
                aria-hidden="true"
              />
            </div>
          </template>

          <UCard v-if="!progress(b).total" variant="soft">
            <p class="py-6 text-center text-sm text-muted">{{ t.soonCore }}</p>
          </UCard>
          <div v-else class="flex flex-col gap-4">
            <template v-for="g in b.groups" :key="g.section">
              <template v-if="videosFor(g.section, lang).length">
                <UBadge v-if="g.shared" :label="t.sharedTag" color="neutral" variant="soft" size="sm" class="self-start" />
                <VideoList
                  :videos="videosFor(g.section, lang)"
                  :lang="lang"
                  :done="done"
                  :playing="playing"
                  @toggle="toggle"
                  @play="play"
                />
              </template>
            </template>
          </div>
        </UCard>

        <UButton
          :to="`https://www.youtube.com/playlist?list=${PLAYLIST[lang]}`"
          target="_blank"
          :label="t.playlist"
          trailing-icon="i-lucide-external-link"
          color="secondary"
          variant="link"
          class="self-start no-underline"
        />
      </section>

      <!-- Step 3 -->
      <section class="flex flex-col gap-4">
        <h2 class="text-lg text-highlighted">
          <span class="text-secondary">{{ t.step }} 3</span> · {{ t.step3 }}
        </h2>
        <UCard>
          <div class="flex flex-col items-start gap-3">
            <h3 class="text-lg text-highlighted">{{ t.finishH }}</h3>
            <p class="text-sm text-toned">{{ t.finishP }}</p>
            <UButton :to="FINISH_URL" target="_blank" :label="t.finishB" trailing-icon="i-lucide-arrow-right" class="no-underline" />
          </div>
        </UCard>
      </section>
    </div>
  </AppSimplePage>
</template>
