<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import CircularLoading from '~/components/Generic/CircularLoading.vue'
import GatedButton from './GatedButton.vue'
import { avatarLibrary, coverLibrary, type LibraryImage } from './data'
import { useProfile } from './useProfile'

// The avatar and cover maker, three ways: make one with AI, pick from the library, or upload a picture.
// - Under 18: the AI helper is guided only. There is no text box, so nobody can type a name, a school or a description
//   of themselves; every option makes a character or a place, never a person; 5 makes a day.
// - Adults get more freedom: they can also describe the picture in their own words, and have 20 makes a day.
// - Uploading a picture needs a trusted adult's consent for anyone under 18 (Restricted Content, "Photo Cover Upload").
// Every picture, made or uploaded, is checked before it shows. In the prototype, "making" picks matching pictures from
// the Figma library (6194:31183) instead of calling a model.
const p = useProfile()
const open = computed({ get: () => !!p.studio.value, set: (v) => { if (!v) p.studio.value = null } })
const kind = computed(() => p.studio.value ?? 'avatar')
type Mode = 'make' | 'library' | 'upload'
const mode = ref<Mode>('make')
const adult = computed(() => !p.isMinor)
const MODES = [
  { v: 'make', l: 'Make one with AI', i: 'i-lucide-wand-sparkles' },
  { v: 'library', l: 'Pick from the library', i: 'i-lucide-images' },
  { v: 'upload', l: 'Upload a picture', i: 'i-lucide-upload' },
] as const
function pickMode(m: Mode) {
  if (m === 'upload') p.guard('upload a picture', () => (mode.value = 'upload'))
  else mode.value = m
}

interface Choice { key: string; label: string; icon?: string; tag?: string }
interface Question { key: string; ask: string; choices: Choice[] }

const AVATAR: Question[] = [
  { key: 'who', ask: 'Who is your character?', choices: [
    { key: 'explorer', label: 'Explorer', icon: 'i-lucide-compass', tag: 'explorer' },
    { key: 'pirate', label: 'Sky pirate', icon: 'i-lucide-sailboat', tag: 'pirate' },
    { key: 'robot', label: 'Robot', icon: 'i-lucide-bot', tag: 'robot' },
    { key: 'spirit', label: 'Forest spirit', icon: 'i-lucide-leaf', tag: 'spirit' },
    { key: 'alien', label: 'Space traveller', icon: 'i-lucide-rocket', tag: 'space' },
    { key: 'knight', label: 'Castle hero', icon: 'i-lucide-castle', tag: 'castle' },
  ] },
  { key: 'style', ask: 'Pick an art style', choices: [
    { key: 'pixel', label: 'Pixel art', icon: 'i-lucide-grid-2x2', tag: 'pixel' },
    { key: 'cartoon', label: 'Cartoon', icon: 'i-lucide-smile', tag: 'cartoon' },
    { key: 'painted', label: 'Painted', icon: 'i-lucide-paintbrush', tag: 'painted' },
  ] },
  { key: 'colour', ask: 'Choose colours', choices: [
    { key: 'sunny', label: 'Sunny' }, { key: 'ocean', label: 'Ocean' }, { key: 'forest', label: 'Forest' }, { key: 'night', label: 'Night' }, { key: 'candy', label: 'Candy' },
  ] },
  { key: 'extra', ask: 'Add one thing', choices: [
    { key: 'none', label: 'Nothing' }, { key: 'hat', label: 'A hat' }, { key: 'goggles', label: 'Goggles' }, { key: 'pet', label: 'A tiny pet' }, { key: 'cape', label: 'A cape' }, { key: 'headphones', label: 'Headphones' },
  ] },
]
const COVER: Question[] = [
  { key: 'place', ask: 'Where is it?', choices: [
    { key: 'beach', label: 'Beach', icon: 'i-lucide-palmtree', tag: 'beach' },
    { key: 'desert', label: 'Desert', icon: 'i-lucide-sun', tag: 'desert' },
    { key: 'seas', label: 'Open sea', icon: 'i-lucide-waves', tag: 'seas' },
    { key: 'city', label: 'Future city', icon: 'i-lucide-building-2', tag: 'city' },
    { key: 'garden', label: 'Garden', icon: 'i-lucide-flower-2', tag: 'garden' },
    { key: 'sky', label: 'Sky castle', icon: 'i-lucide-cloud', tag: 'sky' },
    { key: 'forest', label: 'Forest', icon: 'i-lucide-trees', tag: 'forest' },
    { key: 'library', label: 'Magic library', icon: 'i-lucide-library', tag: 'library' },
  ] },
  { key: 'time', ask: 'What time is it?', choices: [
    { key: 'day', label: 'Daytime', tag: 'day' }, { key: 'sunset', label: 'Sunset', tag: 'sunset' }, { key: 'night', label: 'Night', tag: 'night' },
  ] },
  { key: 'feel', ask: 'How should it feel?', choices: [
    { key: 'calm', label: 'Calm', tag: 'calm' }, { key: 'adventure', label: 'Adventurous', tag: 'castle' }, { key: 'pixel', label: 'Retro pixel', tag: 'pixel' },
  ] },
]

const questions = computed(() => (kind.value === 'avatar' ? AVATAR : COVER))
const picks = reactive<Record<string, string>>({})
const results = ref<LibraryImage[]>([])
const chosen = ref<string | null>(null)
const phase = ref<'choose' | 'making' | 'results' | 'checking'>('choose')
const madeToday = ref(1)
const LIMIT = computed(() => (adult.value ? 20 : 5))
/** Adults only: the picture in their own words. */
const prompt = ref('')
const file = ref<File | null>(null)
const uploaded = ref<string | null>(null)
watch(file, (f) => (uploaded.value = f ? URL.createObjectURL(f) : null))
// Make and library switch the dialog in place (UTabs). Upload is gated for a youth account without consent, so then it
// stays beside the tabs as the Kids gating button and opens the consent challenge instead.
const modeItems = computed(() => MODES.filter((m) => m.v !== 'upload' || !p.gated.value).map((m) => ({ label: m.l, icon: m.i, value: m.v })))
const modeModel = computed({ get: () => mode.value, set: (v: string | number) => pickMode(v as Mode) })

watch(p.studio, () => {
  Object.keys(picks).forEach((k) => delete picks[k])
  results.value = []
  chosen.value = null
  phase.value = 'choose'
  prompt.value = ''
  file.value = null
  mode.value = 'make'
})

const ready = computed(() => questions.value.every((q) => picks[q.key]) || (adult.value && prompt.value.trim().length > 3))
const sentence = computed(() => {
  if (adult.value && prompt.value.trim()) return prompt.value.trim()
  const get = (k: string) => questions.value.find((q) => q.key === k)?.choices.find((c) => c.key === picks[k])?.label.toLowerCase()
  const a = (word?: string) => (word ? `${/^[aeiou]/.test(word) ? 'An' : 'A'} ${word}` : 'A …')
  if (kind.value === 'avatar') {
    return `${a(get('who'))} in ${get('style') ?? '…'} style, with ${get('colour') ?? '…'} colours${picks.extra && picks.extra !== 'none' ? ` and ${get('extra')}` : ''}.`
  }
  return `${a(get('feel'))} ${get('place') ?? '…'}, ${get('time') === 'daytime' ? 'in the daytime' : `at ${get('time') ?? '…'}`}.`
})

function surprise() {
  for (const q of questions.value) picks[q.key] = q.choices[Math.floor(Math.random() * q.choices.length)].key
}
function make() {
  const lib = kind.value === 'avatar' ? avatarLibrary : coverLibrary
  const tags = questions.value.map((q) => q.choices.find((c) => c.key === picks[q.key])?.tag).filter(Boolean) as string[]
  const scored = lib.map((img, i) => ({ img, score: img.tags.filter((t) => tags.includes(t)).length * 10 + ((i + madeToday.value * 7) % 10) / 10 }))
  results.value = scored.sort((a, b) => b.score - a.score).slice(0, 4).map((s) => s.img)
  chosen.value = null
  phase.value = 'making'
  setTimeout(() => {
    phase.value = 'results'
    madeToday.value += 1
  }, 1400)
}
function use(src: string) {
  phase.value = 'checking'
  setTimeout(() => {
    if (kind.value === 'avatar') p.avatar.value = src
    else p.cover.value = src
    open.value = false
  }, 900)
}
const library = computed(() => (kind.value === 'avatar' ? avatarLibrary : coverLibrary))
const selectedSrc = computed(() => (mode.value === 'upload' ? uploaded.value : [...results.value, ...library.value].find((i) => i.id === chosen.value)?.src) ?? undefined)
</script>

<template>
  <UModal v-model:open="open" :title="kind === 'avatar' ? 'Your avatar' : 'Your cover'" :ui="{ content: 'sm:max-w-4xl' }">
    <template #body>
      <div class="flex flex-col gap-5">
        <div class="flex flex-wrap items-center gap-2">
          <UTabs v-model="modeModel" :items="modeItems" :content="false" size="sm" color="neutral" aria-label="How to make it" />
          <GatedButton v-if="p.gated.value" label="Upload a picture" gated size="sm" @click="pickMode('upload')" />
        </div>

        <div v-if="mode === 'upload'" class="flex flex-col gap-3">
          <span class="text-sm font-semibold text-highlighted">Upload Photo (Dimensions: {{ kind === 'avatar' ? '400×400px' : '1318×300px' }})</span>
          <UFileUpload
            v-model="file"
            accept="image/png,image/jpeg,image/svg+xml"
            icon="i-lucide-image"
            label="Drop your image or click to upload"
            description="SVG, PNG, JPG (max 2MB)"
            :preview="false"
            class="w-full"
            :class="kind === 'avatar' ? 'min-h-56' : 'min-h-40'"
          />
          <img v-if="uploaded" :src="uploaded" alt="" class="self-center object-cover" :class="kind === 'avatar' ? 'size-40 rounded-full' : 'h-32 w-full rounded-xl'" />
          <p class="flex items-start gap-2 text-xs text-toned">
            <UIcon name="i-lucide-scan-eye" class="mt-0.5 size-4 flex-none" />
            {{ adult ? 'Pictures are checked before they show. Upload only pictures you have the right to use.' : 'Your trusted adult said yes to uploads. Pictures are checked before they show, so don’t upload a photo of yourself or anyone else.' }}
          </p>
        </div>

        <div v-else-if="mode === 'library'" class="grid gap-3" :class="kind === 'avatar' ? 'grid-cols-4 sm:grid-cols-6 md:grid-cols-8' : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'">
          <!-- Picture choices keep the art's own shape: round avatars in round frames. -->
          <button
            v-for="img in library"
            :key="img.id"
            type="button"
            class="relative overflow-hidden ring-offset-2 transition-shadow ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary motion-reduce:transition-none"
            :class="[kind === 'avatar' ? 'aspect-square rounded-full' : 'h-24 rounded-xl', chosen === img.id ? 'ring-4 ring-secondary' : 'hover:ring-2 hover:ring-accented']"
            :aria-pressed="chosen === img.id"
            :aria-label="`Picture ${img.id}`"
            @click="chosen = img.id"
          >
            <img :src="img.src" alt="" class="size-full object-cover" />
          </button>
        </div>

        <div v-else class="grid grid-cols-1 gap-6 md:grid-cols-[1fr_15rem]">
          <div class="flex flex-col gap-5">
            <template v-if="phase === 'choose'">
              <fieldset v-for="(q, qi) in questions" :key="q.key" class="flex flex-col gap-2">
                <legend class="mb-2 text-sm font-semibold text-highlighted">{{ qi + 1 }}. {{ q.ask }}</legend>
                <div class="flex flex-wrap gap-2">
                  <UButton
                    v-for="c in q.choices"
                    :key="c.key"
                    size="sm"
                    :color="picks[q.key] === c.key ? 'secondary' : 'neutral'"
                    :variant="picks[q.key] === c.key ? 'solid' : 'outline'"
                    :icon="c.icon"
                    :label="c.label"
                    :aria-pressed="picks[q.key] === c.key"
                    @click="picks[q.key] = c.key"
                  />
                </div>
              </fieldset>
              <UFormField v-if="adult" label="Or describe it in your own words" help="Characters and places, not real people. No names or personal details.">
                <UTextarea v-model="prompt" :rows="2" :maxlength="200" placeholder="A lighthouse keeper fox on a stormy cliff, watercolour" class="w-full" />
              </UFormField>
              <div class="flex flex-col gap-1 rounded-xl bg-elevated p-3">
                <span class="text-xs font-semibold uppercase text-muted">What we’ll make</span>
                <span class="text-sm text-highlighted">{{ sentence }}</span>
              </div>
            </template>

            <div v-else-if="phase === 'making'" class="grid gap-3" :class="kind === 'avatar' ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2'">
              <USkeleton v-for="n in 4" :key="n" :class="kind === 'avatar' ? 'aspect-square rounded-full' : 'h-28 rounded-xl'" />
              <div class="col-span-full flex flex-col items-center gap-2">
                <CircularLoading :size="56" label="Making four ideas" />
                <p class="text-sm text-toned" aria-hidden="true">Making four ideas…</p>
              </div>
            </div>

            <template v-else>
              <p class="text-sm text-toned">{{ sentence }} Pick the one you like.</p>
              <div class="grid gap-3" :class="kind === 'avatar' ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2'">
                <button
                  v-for="img in results"
                  :key="img.id"
                  type="button"
                  class="relative overflow-hidden ring-offset-2 transition-shadow ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary motion-reduce:transition-none"
                  :class="[kind === 'avatar' ? 'aspect-square rounded-full' : 'h-28 rounded-xl', chosen === img.id ? 'ring-4 ring-secondary' : 'hover:ring-2 hover:ring-accented']"
                  :aria-pressed="chosen === img.id"
                  :aria-label="`Idea ${img.id}`"
                  @click="chosen = img.id"
                >
                  <img :src="img.src" alt="" class="size-full object-cover" />
                </button>
              </div>
              <p v-if="phase === 'checking'" class="flex items-center gap-2 text-sm text-toned"><UIcon name="i-lucide-shield-check" class="size-4 text-success" />Checking it’s safe to show…</p>
            </template>
          </div>

          <aside class="flex flex-col gap-3 rounded-xl bg-elevated p-4">
            <h3 class="flex items-center gap-2 text-sm font-semibold text-highlighted"><UIcon name="i-lucide-shield-check" class="size-5 text-success" />Made to be safe</h3>
            <ul class="flex flex-col gap-2 text-sm text-toned">
              <li v-if="adult" class="flex gap-2"><UIcon name="i-lucide-pencil-line" class="mt-0.5 size-4 flex-none" />Pick, or describe it yourself. Descriptions are checked too.</li>
              <li v-else class="flex gap-2"><UIcon name="i-lucide-mouse-pointer-click" class="mt-0.5 size-4 flex-none" />You build it by picking. There’s nothing to type.</li>
              <li class="flex gap-2"><UIcon name="i-lucide-camera-off" class="mt-0.5 size-4 flex-none" />It never uses a photo of you.</li>
              <li class="flex gap-2"><UIcon name="i-lucide-venetian-mask" class="mt-0.5 size-4 flex-none" />It makes characters and places, not real people.</li>
              <li class="flex gap-2"><UIcon name="i-lucide-scan-eye" class="mt-0.5 size-4 flex-none" />Every picture is checked before it shows.</li>
              <li class="flex gap-2"><UIcon name="i-lucide-gauge" class="mt-0.5 size-4 flex-none" />{{ LIMIT - madeToday }} of {{ LIMIT }} makes left today.</li>
            </ul>
          </aside>
        </div>
      </div>
    </template>
    <template #footer>
      <div class="flex w-full flex-wrap items-center justify-between gap-2">
        <div class="flex gap-2">
          <UButton v-if="mode === 'make' && phase === 'choose'" color="neutral" variant="ghost" icon="i-lucide-dices" label="Surprise me" @click="surprise" />
          <UButton v-if="mode === 'make' && phase === 'results'" color="neutral" variant="ghost" icon="i-lucide-arrow-left" label="Change choices" @click="phase = 'choose'" />
        </div>
        <div class="flex gap-2">
          <UButton v-if="mode === 'make' && phase === 'choose'" icon="i-lucide-wand-sparkles" label="Make it" :disabled="!ready || madeToday >= LIMIT" @click="make" />
          <UButton v-if="mode === 'make' && phase === 'results'" color="neutral" variant="outline" icon="i-lucide-refresh-cw" label="Make 4 more" :disabled="madeToday >= LIMIT" @click="make" />
          <UButton v-if="(mode !== 'make' || phase === 'results') && phase !== 'checking'" :label="kind === 'avatar' ? 'Use as avatar' : 'Use as cover'" :disabled="!selectedSrc" @click="use(selectedSrc!)" />
        </div>
      </div>
    </template>
  </UModal>
</template>
