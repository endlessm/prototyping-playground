<!-- @studio-id 43tv8rggskde403f -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { skills } from '../../_revised/content'
import SafeArtwork from '../../_hero04/shared/SafeArtwork.vue'
import {
  starterKits,
  links,
  animatePointer,
  focusSection,
  saveLocal,
  escapeHtml,
  imageData,
} from '../../_community05/56/context'

const selected = ref(starterKits[0]?.id ?? '')
const kit = computed(
  () => starterKits.find((x) => x.id === selected.value) ?? starterKits[0],
)
const drafts = ref(
  Object.fromEntries(starterKits.map((x) => [x.id, { option: 0, title: '' }])),
)
const draft = computed(() =>
  kit.value ? drafts.value[kit.value.id] : undefined,
)
const work = ref<HTMLElement>()
const highlight = ref(false)
const saving = ref(false)
const status = ref('')
const sample = computed(
  () => draft.value?.title.trim() || kit.value?.start || 'My first idea',
)
const option = computed(
  () => kit.value?.alternates[draft.value?.option ?? 0] || '',
)
function pick(id: (typeof starterKits)[number]['id'], e: MouseEvent) {
  if (selected.value === id) {
    focusSection(work.value)
    return
  }
  highlight.value = animatePointer(e)
  selected.value = id
  focusSection(work.value)
  status.value = ''
}
async function download() {
  const chosen = kit.value
  if (!chosen || saving.value) return
  const title = sample.value,
    answer = option.value
  saving.value = true
  status.value = ''
  try {
    const poster = await imageData(chosen.art)
    const name = escapeHtml(title)
    const idea = escapeHtml(answer)
    const reference =
      '<a href="' +
      escapeHtml(chosen.source) +
      '">' +
      escapeHtml(chosen.project) +
      '</a>'
    const html =
      '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' +
      name +
      ' | Endless Studios</title><style>body{margin:0;background:#f7f4e9;color:#171819;font:16px/1.5 system-ui,sans-serif}main{max-width:730px;margin:auto;padding:6vw}h1{font-size:clamp(36px,7vw,84px);line-height:1;overflow-wrap:anywhere}img{width:100%;max-height:430px;object-fit:cover;border-radius:8px}small{display:block;color:#444}blockquote{margin:0;font-size:1.45em;font-weight:bold}label{display:block;margin:24px 0 8px}textarea{width:100%;font:inherit;min-height:120px;box-sizing:border-box;padding:12px;border-radius:9px}a{color:#3c37a2}section{border-top:1px solid #8a8d8f;padding-top:15px;margin-top:25px}</style><main><p>ENDLESS STUDIOS / REMIX LIBRARY / ' +
      escapeHtml(chosen.piece) +
      '</p><h1>' +
      name +
      '</h1><blockquote>' +
      idea +
      '</blockquote><p>' +
      escapeHtml(chosen.line) +
      '</p>' +
      (poster
        ? '<img alt="Artwork from the featured project" src="' + poster + '">'
        : '') +
      '<small>Inspired by ' +
      reference +
      (chosen.credit ? ' • ' + escapeHtml(chosen.credit) : '') +
      '. This is an original practice card, not an official level or program.</small><section><label for="scene">What would the player do first?</label><textarea id="scene" placeholder="Sketch a first move…"></textarea><p>Try your idea with someone you trust and write down what they notice first. Use Print or Save as PDF to keep your edited card.</p></section></main></html>'
    saveLocal(
      'my-' + chosen.id + '-starter.html',
      'text/html;charset=utf-8',
      html,
    )
    status.value = 'Your editable starter file is ready.'
  } catch {
    status.value = 'The starter could not be downloaded. Please try again.'
  } finally {
    saving.value = false
  }
}
</script>

<script lang="ts">
export const system = { user: null, shell: true }
</script>

<template>
  <div class="remix">
    <section class="agency">
      <div class="remix-wrap">
        <div class="catalog-meta">
          <span><UIcon name="i-lucide-library-big" /> ENDLESS STUDIOS</span
          ><span>OPEN WORKSHOP / STARTER LIBRARY</span>
        </div>
        <div class="pitch">
          <p class="micro"><i /> The remix library</p>
          <h1>Start from something real.</h1>
          <p>
            See what a learner made. Then make a small piece of your own game in
            the browser.
          </p>
          <div class="pitch-actions">
            <UButton
              v-if="kit"
              class="volt"
              size="xl"
              trailing-icon="i-lucide-arrow-down"
              @click="focusSection(work)"
              >Open the starter</UButton
            >
            <a :href="links.game" target="_blank" rel="noopener noreferrer"
              ><UIcon name="i-lucide-external-link" /> Play Threadbare</a
            >
          </div>
          <p class="promise">One minute to start. No sign-up or install.</p>
        </div>
        <div
          v-if="kit && draft"
          ref="work"
          tabindex="-1"
          class="cabinet"
          aria-label="Starter preview"
        >
          <div class="exhibit" :class="{ moving: highlight }">
            <div class="sleeve" aria-hidden="true"></div>
            <div class="sleeve back" aria-hidden="true"></div>
            <div :key="kit.id" class="cover">
              <SafeArtwork
                :src="kit.art"
                :alt="kit.project + ' reference artwork'"
                ratio="1.9"
              />
              <div class="caption">
                <span>{{
                  kit.id === 'world' || kit.id === 'playtest'
                    ? 'Threadbare world artwork'
                    : 'Threadbare StoryQuest artwork'
                }}</span>
                <div>
                  <span class="micro">Learner proof</span
                  ><a
                    v-if="kit.source"
                    :href="kit.source"
                    target="_blank"
                    rel="noopener noreferrer"
                    >{{ kit.project }}
                    <UIcon name="i-lucide-arrow-up-right" /></a
                  ><strong v-else>{{ kit.project }}</strong
                  ><small v-if="kit.credit">{{ kit.credit }}</small>
                </div>
              </div>
            </div>
          </div>
          <div class="worksheet">
            <div class="sheet-top">
              <span class="micro">Original practice card</span
              ><span>{{ kit.piece }}</span>
            </div>
            <div class="sheet-body">
              <div class="sheet-intro">
                <div>
                  <h2>{{ kit.title }}</h2>
                  <p>{{ kit.line }}</p>
                </div>
                <div>
                  <SafeArtwork :src="skills[kit.skill]?.art" alt="" ratio="1" />
                </div>
              </div>
              <label for="starter-place">Name your set-up</label>
              <input
                id="starter-place"
                v-model="draft.title"
                type="text"
                maxlength="58"
                :placeholder="kit.start"
                autocomplete="off"
                spellcheck="false"
              />
              <div
                class="alternates"
                role="group"
                aria-label="Choose one change"
              >
                <button
                  v-for="(item, i) in kit.alternates"
                  :key="item"
                  :aria-pressed="draft.option === i"
                  @click="draft.option = i"
                >
                  {{ item }}
                </button>
              </div>
              <div class="output">
                <span><UIcon name="i-lucide-file-code" /> Editable HTML</span
                ><UButton
                  size="lg"
                  :loading="saving"
                  icon="i-lucide-download"
                  @click="download"
                  >Download starter</UButton
                >
              </div>
              <span role="status" class="sr-only">{{ status }}</span>
            </div>
          </div>
        </div>
        <p v-else class="empty">
          No starters are available right now. You can still play Threadbare and
          explore the learner StoryQuests.
        </p>
      </div>
    </section>

    <section class="remix-wrap inventory" aria-labelledby="all-starters">
      <div class="inventory-heading">
        <h2 id="all-starters">Pick another starting point.</h2>
        <p>A different first step, not a different account.</p>
      </div>
      <div v-if="starterKits.length" class="shelf">
        <button
          v-for="(row, i) in starterKits"
          :key="row.id"
          :aria-pressed="selected === row.id"
          @click="pick(row.id, $event)"
        >
          <span class="index">0{{ i + 1 }}</span>
          <SafeArtwork :src="row.art" alt="" ratio="1.65" />
          <span class="row-copy"
            ><small>{{ row.piece }}</small
            ><strong>{{ row.title }}</strong
            ><span>Inspired by {{ row.project }}</span></span
          >
          <span class="try"
            >Open starter <UIcon name="i-lucide-arrow-up"
          /></span>
        </button>
      </div>
      <p class="educators">
        <a :href="links.educators" target="_blank" rel="noopener noreferrer"
          >Materials for educators <UIcon name="i-lucide-arrow-up-right"
        /></a>
      </p>
    </section>
  </div>
</template>

<style scoped src="../../_community05/56/remix.css"></style>
