<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, useId } from 'vue'
import { choices, featuredPlay, skillsLine, type ChoiceId } from './content'
import ContributeStage from './ContributeStage.vue'
import DomainMosaic from './DomainMosaic.vue'
import HeroLine from './HeroLine.vue'
import HeroMenu from './HeroMenu.vue'
import LearnLanes from './LearnLanes.vue'
import LearnStage from './LearnStage.vue'
import PlayStage from './PlayStage.vue'
import QuietMosaic from './QuietMosaic.vue'
import SoftCurves from './SoftCurves.vue'
import TeachStage from './TeachStage.vue'
import WrapMosaic from './WrapMosaic.vue'

// The home's hero: four choices, the words of the picked one and something to look at under them. White, grey and
// black with the brand orange, whatever is picked.
// `backdrop` is what lies behind it: v03's line with a ball, v04's folds of orange, v05's field of small shapes
// in the domain colours, the same shapes kept to the two sides (`quiet`) or wrapped around the words (`wrap`).
// `learn` is what Learn shows: the lesson at work, or the skill cards sliding past on two `lanes`.
// `bright` sets the headline larger and heavier, its second line in a gradient from orange to yellow.
// `featured` puts the featured games first in Play, with See All Games as its one button.
const { backdrop = 'line', learn = 'lesson', featured = false, bright = false } = defineProps<{
  backdrop?: 'line' | 'curves' | 'mosaic' | 'quiet' | 'wrap'
  learn?: 'lesson' | 'lanes'
  featured?: boolean
  bright?: boolean
}>()
const choice = ref<ChoiceId>('play')
const current = computed(() => {
  const entry = choices.find(({ id }) => id === choice.value)!
  if (featured && entry.id === 'play') return { ...entry, ...featuredPlay }
  if (learn === 'lanes' && entry.id === 'learn') return { ...entry, line: skillsLine }
  return entry
})
const stages = computed(() => ({
  play: PlayStage,
  learn: learn === 'lanes' ? LearnLanes : LearnStage,
  contribute: ContributeStage,
  teach: TeachStage,
}))

const panelId = useId()
const tabPrefix = useId()

const root = ref<HTMLElement>()
const words = ref<HTMLElement>()
const place = reactive({ width: 0, height: 0, low: 0 })
const onScreen = ref(false)
const still = matchMedia('(prefers-reduced-motion: reduce)').matches
const running = computed(() => onScreen.value && !still)

// The backdrop passes between the words and the stage.
function measure() {
  if (!root.value || !words.value) return
  const from = root.value.getBoundingClientRect()
  const box = words.value.getBoundingClientRect()
  Object.assign(place, {
    width: from.width,
    height: from.height,
    low: box.bottom - from.top + (from.width < 760 ? 28 : 34),
  })
}

let sizes: ResizeObserver | undefined
let seen: IntersectionObserver | undefined
onMounted(() => {
  measure()
  sizes = new ResizeObserver(measure)
  seen = new IntersectionObserver((entries) => (onScreen.value = Boolean(entries.at(-1)?.isIntersecting)))
  if (root.value) {
    sizes.observe(root.value)
    seen.observe(root.value)
  }
  if (words.value) sizes.observe(words.value)
})
onBeforeUnmount(() => {
  sizes?.disconnect()
  seen?.disconnect()
})
</script>

<template>
  <section ref="root" class="hero">
    <template v-if="place.width">
      <DomainMosaic v-if="backdrop === 'mosaic'" v-bind="place" :running="running" :still="still" />
      <QuietMosaic v-else-if="backdrop === 'quiet'" v-bind="place" :running="running" :still="still" />
      <WrapMosaic v-else-if="backdrop === 'wrap'" v-bind="place" :choice="choice" :running="running" :still="still" />
      <SoftCurves v-else-if="backdrop === 'curves'" v-bind="place" :choice="choice" :running="running" :still="still" />
      <HeroLine v-else v-bind="place" :choice="choice" :running="running" :still="still" />
    </template>

    <HeroMenu v-model="choice" :choices="choices" :panel-id="panelId" :tab-prefix="tabPrefix" />

    <div :id="panelId" role="tabpanel" :aria-labelledby="`${tabPrefix}-${choice}`">
      <div ref="words" class="words">
        <Transition name="swap" mode="out-in">
          <div :key="choice" class="flex flex-col items-center">
            <h1 class="title" :class="{ bright }">
              <span class="block">{{ current.title }}</span>
              <span class="highlight block text-primary">{{ current.highlight }}</span>
            </h1>
            <p class="mt-5 max-w-xl text-base text-balance text-muted sm:text-lg">{{ current.line }}</p>
            <div class="mt-7 flex flex-wrap justify-center gap-2">
              <UButton size="xl" class="no-underline" v-bind="current.primary" />
              <UButton
                v-if="current.secondary"
                size="xl"
                color="neutral"
                variant="ghost"
                class="no-underline"
                v-bind="current.secondary"
              />
            </div>
          </div>
        </Transition>
      </div>

      <UContainer class="stage">
        <Transition name="swap" mode="out-in">
          <PlayStage v-if="choice === 'play'" key="play" :featured="featured" />
          <component :is="stages[choice]" v-else :key="choice" :running="running" :still="still" />
        </Transition>
      </UContainer>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  isolation: isolate;
  overflow: clip;
  container: hero / inline-size;
  padding-block: 32px 40px;
}

.words {
  padding: 32px 20px 0;
  text-align: center;
}

.title {
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: clamp(34px, 5.2cqw, 64px);
  font-weight: 700;
  letter-spacing: var(--title-tracking, -0.03em);
  line-height: 1.08;
  text-wrap: balance;
}

/* The headline of the Studios Home Exploration's Hero v10, with the orange one of its four gradients for every choice.
   That hero fills the screen, less 20px at each side. Following the screen, not the room beside a sidebar, gives the same
   size everywhere and keeps it still while a sidebar moves. */
.title.bright {
  font-size: clamp(34px, min((100vw - 40px) * 0.0521, 6.6cqw), 75px);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.147;
}

.title.bright > span {
  width: fit-content;
  max-width: 100%;
  margin-inline: auto;
  text-wrap: balance;
}

.title.bright > .highlight {
  background: linear-gradient(100deg in oklab, var(--color-orange-500), var(--color-yellow-500));
  background-clip: text;
  color: transparent;
  letter-spacing: -0.02em;
}

.stage {
  margin-top: 56px;
}

.swap-enter-active {
  transition:
    opacity 0.35s ease-out,
    transform 0.45s cubic-bezier(0.23, 1, 0.32, 1);
}

.swap-leave-active {
  transition: opacity 0.12s ease-out;
}

.swap-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.swap-leave-to {
  opacity: 0;
}

/* Every choice's words and stage keep one height, so nothing below moves when the choice changes. */
@container hero (min-width: 900px) {
  .words {
    min-height: 326px;
  }

  .words:has(.bright) {
    min-height: 348px;
  }

  .stage {
    min-height: 284px;
    margin-top: 68px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .swap-enter-active,
  .swap-leave-active {
    transition: opacity 0.12s ease-out;
  }

  .swap-enter-from {
    transform: none;
  }
}
</style>
