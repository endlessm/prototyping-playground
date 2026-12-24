<!-- @studio-id yh1r8cfxmys541az -->
<!-- Two ways: a switch between Specialize and Branch out deals the same pieces as a hand of three cards, one domain in depth or one card from each of three domains. Any card can be swapped for another that keeps the rule; the hand is your course, with its time. -->
<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import KitSection from '../_kit/KitSection.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import KitAction from '../_kit/KitAction.vue'
import { createAccount } from '../_kit/actions'
import { domainList, domains, type DomainId } from '../_kit/tokens'
import { kindLabel, type Piece } from '../_learning-path/pieces'
import { createPath, formatTime, speakTime } from '../_learning-path/path'
import { deal, deckOf, handSize, mixes, swapFor, type Way } from '../_learning-path/deal'

const ways: { id: Way; label: string; line: string; icon: string }[] = [
  { id: 'specialize', label: 'Specialize', line: 'Go deep in one domain', icon: 'i-lucide-crosshair' },
  { id: 'branch', label: 'Branch out', line: 'Mix three domains', icon: 'i-lucide-git-fork' },
]

const way = ref<Way>('specialize')
const domain = ref<DomainId>('art')
const turn = ref(0)
const hand = ref<Piece[]>(deal(way.value, domain.value, turn.value))
// Dealing staggers the cards in; a swap turns one card alone.
const dealing = ref(true)
const said = ref('')

const path = createPath(hand.value.map((piece) => piece.id))
watch(hand, (cards) => {
  path.ids.value = cards.map((piece) => piece.id)
})

function dealAgain(reason: string) {
  dealing.value = true
  hand.value = deal(way.value, domain.value, turn.value)
  nextTick(() => (said.value = `${reason} ${hand.value.map((piece) => piece.name).join(', ')}. ${speakTime(path.minutes.value)}.`))
}

function chooseWay(next: Way) {
  if (way.value === next) return
  way.value = next
  turn.value = 0
  dealAgain(next === 'specialize' ? `Specializing in ${domains[domain.value].label}:` : 'Branching out:')
}

function chooseDomain(next: DomainId) {
  if (domain.value === next) return
  domain.value = next
  turn.value = 0
  dealAgain(`Specializing in ${domains[next].label}:`)
}

function shuffle() {
  turn.value += 1
  dealAgain('Dealt again:')
}

// The swapped card is a new card: focus moves to its own Swap, so the keyboard stays where it was.
const refocus = ref<number | null>(null)

function swap(index: number) {
  const next = swapFor(hand.value, index)
  if (!next) return
  dealing.value = false
  refocus.value = index
  const old = hand.value[index]!
  hand.value = hand.value.map((piece, place) => (place === index ? next : piece))
  nextTick(() => (said.value = `${old.name} swapped for ${next.name}. ${speakTime(path.minutes.value)}.`))
}

function entered(card: Element, index: number) {
  if (refocus.value !== index) return
  refocus.value = null
  card.querySelector<HTMLElement>('.lp4-swap')?.focus()
}

// Radio groups move with the arrow keys and select as they move.
function arrows(event: KeyboardEvent, options: string[], current: string, choose: (id: string) => void) {
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
  let index = options.indexOf(current)
  if (step) index = (index + step + options.length) % options.length
  else if (event.key === 'Home') index = 0
  else if (event.key === 'End') index = options.length - 1
  else return
  event.preventDefault()
  const group = event.currentTarget as HTMLElement
  choose(options[index]!)
  nextTick(() => group.querySelector<HTMLElement>('[aria-checked="true"]')?.focus())
}

const mix = computed(() => (way.value === 'branch' ? mixes[turn.value % mixes.length]! : [domain.value]))
const tone = (id: DomainId) => ({ '--lp4-color': domains[id].color, '--lp4-ink': domains[id].ink, '--lp4-soft': domains[id].soft })

const course = computed(() => {
  if (way.value === 'specialize') return { title: `Your ${domains[domain.value].label} course`, line: 'One domain, in depth' }
  const names = mix.value.map((id) => domains[id].label)
  return { title: `${names[0]}, ${names[1]} and ${names[2]}`, line: 'Three domains, side by side' }
})

const counts = computed(() => {
  const kinds = { skill: 0, lesson: 0, program: 0 }
  for (const piece of path.list.value) kinds[piece.kind] += 1
  return [kinds.skill && `${kinds.skill} ${kinds.skill === 1 ? 'workshop' : 'workshops'}`, kinds.lesson && `${kinds.lesson} ${kinds.lesson === 1 ? 'lesson' : 'lessons'}`]
    .filter(Boolean)
    .join(' · ')
})

// Places left empty when a domain holds fewer pieces than a hand.
const missing = computed(() => Math.max(0, handSize - hand.value.length))
// A domain whose pieces all fit in one hand has nothing else to deal.
const nothingToDeal = computed(() => way.value === 'specialize' && deckOf(domain.value).length <= handSize)
// Said beside a short hand, in plain words: why it's short and why its cards can't be swapped.
const shortReason = computed(() => {
  const deck = deckOf(domain.value)
  const workshops = deck.filter((piece) => piece.kind === 'skill').length
  const short = deck.length - workshops
  const lessonsText = short ? `${short} short ${short === 1 ? 'lesson' : 'lessons'}` : 'no short lessons yet'
  return `${domains[domain.value].label} has ${workshops} workshops and ${lessonsText}, so there's nothing to swap in. Branch out to mix it with two more domains.`
})

// The Branch out button leaves with its card, so focus moves to the switch's own Branch out.
const waysEl = ref<HTMLElement>()
function branchFromShort() {
  chooseWay('branch')
  nextTick(() => waysEl.value?.querySelector<HTMLElement>('[data-way="branch"]')?.focus())
}
</script>

<template>
  <KitSection lines glow="top" :tints="[domains.art.color, domains['go-to-market'].color]" :strength="0.3">
    <SectionHeading
      title="Make your own"
      highlight="learning path"
      lede="You can specialize in something or you can branch out and pursue multiple domains."
    />

    <div class="lp4-table">
      <div class="lp4-controls">
        <div
          ref="waysEl"
          class="lp4-ways"
          role="radiogroup"
          aria-label="How to build your path"
          @keydown="arrows($event, ways.map((w) => w.id), way, (id) => chooseWay(id as Way))"
        >
          <button
            v-for="option in ways"
            :key="option.id"
            type="button"
            role="radio"
            class="lp4-way"
            :aria-checked="way === option.id"
            :tabindex="way === option.id ? 0 : -1"
            :data-way="option.id"
            @click="chooseWay(option.id)"
          >
            <UIcon :name="option.icon" class="lp4-way-icon size-5" aria-hidden="true" />
            <span class="lp4-way-words">
              <span class="lp4-way-label">{{ option.label }}</span>
              <span class="lp4-way-line">{{ option.line }}</span>
            </span>
          </button>
        </div>

        <UButton
          color="neutral"
          variant="outline"
          size="lg"
          icon="i-lucide-shuffle"
          class="lp4-again"
          :disabled="nothingToDeal"
          @click="shuffle"
        >
          Deal again
        </UButton>

        <div class="lp4-pick">
          <div
            v-if="way === 'specialize'"
            class="lp4-domains"
            role="radiogroup"
            aria-label="Domain"
            @keydown="arrows($event, domainList.map((d) => d.id), domain, (id) => chooseDomain(id as DomainId))"
          >
            <button
              v-for="option in domainList"
              :key="option.id"
              type="button"
              role="radio"
              class="lp4-chip"
              :style="tone(option.id)"
              :aria-checked="domain === option.id"
              :tabindex="domain === option.id ? 0 : -1"
              :data-domain="option.id"
              @click="chooseDomain(option.id)"
            >
              <i class="lp4-pip" aria-hidden="true" />{{ option.label }}
            </button>
          </div>
          <ul v-else class="lp4-domains" aria-label="Domains in this mix">
            <li v-for="id in mix" :key="id" class="lp4-chip lp4-chip-static" :style="tone(id)">
              <i class="lp4-pip" aria-hidden="true" />{{ domains[id].label }}
            </li>
          </ul>
        </div>
      </div>

      <ul class="lp4-hand" :class="{ 'lp4-dealing': dealing }" aria-label="Your hand">
        <li v-for="(card, index) in hand" :key="index" class="lp4-slot" :style="{ '--lp4-order': index }">
          <Transition name="lp4-card" mode="out-in" @after-enter="(el: Element) => entered(el, index)">
            <article :key="card.id" class="lp4-card" :style="tone(card.domain!)" :data-card="card.id">
              <div class="lp4-card-top">
                <span class="lp4-kind">{{ kindLabel[card.kind] }} · {{ formatTime(card.minutes) }}</span>
                <img v-if="card.art" :src="card.art" alt="" class="lp4-art" draggable="false" />
                <span v-else class="lp4-icon" aria-hidden="true"><UIcon :name="card.icon!" class="size-9" /></span>
              </div>
              <div class="lp4-card-body">
                <p class="lp4-domain"><i class="lp4-pip" aria-hidden="true" />{{ domains[card.domain!].label }}</p>
                <h3 class="lp4-name">{{ card.name }}</h3>
                <p class="lp4-makes">{{ card.makes }}</p>
                <p v-if="card.tool" class="lp4-tool">With {{ card.tool }}</p>
              </div>
              <UButton
                color="neutral"
                variant="outline"
                size="lg"
                icon="i-lucide-refresh-cw"
                block
                class="lp4-swap"
                :disabled="!swapFor(hand, index)"
                :aria-label="`Swap ${card.name} for another ${domains[card.domain!].label} piece`"
                @click="swap(index)"
              >
                {{ swapFor(hand, index) ? 'Swap' : 'Nothing to swap in' }}
              </UButton>
            </article>
          </Transition>
        </li>
        <li v-for="n in missing" :key="`missing-${n}`" class="lp4-slot">
          <div class="lp4-card lp4-card-empty" :style="tone(domain)" data-why-short>
            <UIcon name="i-lucide-info" class="size-6 lp4-empty-icon" aria-hidden="true" />
            <p class="lp4-empty-title">Only {{ hand.length }} pieces here so far</p>
            <p class="lp4-empty-line">{{ shortReason }}</p>
            <UButton color="neutral" variant="solid" size="lg" icon="i-lucide-git-fork" class="lp4-swap" @click="branchFromShort">
              Branch out
            </UButton>
          </div>
        </li>
      </ul>

      <section class="lp4-course" aria-labelledby="lp4-course-title">
        <div class="lp4-course-sum">
          <p class="lp4-course-line">{{ course.line }}</p>
          <h3 id="lp4-course-title" class="lp4-course-title">{{ course.title }}</h3>
          <p class="lp4-total" :aria-label="`Total time ${speakTime(path.minutes.value)}`">{{ path.time.value }}</p>
          <p class="lp4-counts">{{ counts }}</p>
          <div class="lp4-mix" aria-hidden="true">
            <span v-for="share in path.shares.value" :key="share.id" :style="{ flexGrow: share.minutes, background: share.color }" />
          </div>
        </div>
        <div class="lp4-course-makes">
          <p class="lp4-makes-title">You'd make</p>
          <ul>
            <li v-for="piece in path.list.value" :key="piece.id">{{ piece.makes }}</li>
          </ul>
        </div>
        <div class="lp4-course-act">
          <KitAction v-bind="createAccount" size="lg" block />
          <p class="lp4-keep">Create an account to keep your path.</p>
        </div>
      </section>
    </div>
    <p class="sr-only" aria-live="polite">{{ said }}</p>
  </KitSection>
</template>

<style scoped>
.lp4-table {
  display: grid;
  gap: 24px;
  margin-top: 40px;
}

.lp4-controls {
  display: grid;
  gap: 16px;
}

/* The switch: two ways side by side on one track. */
.lp4-ways {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px;
  padding: 4px;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-lg);
  background: #f1f5f9;
}

.lp4-way {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 56px;
  padding: 10px 14px;
  border: 0;
  border-radius: calc(var(--kit-radius-lg) - 4px);
  background: transparent;
  color: var(--kit-text);
  text-align: start;
  cursor: pointer;
  transition:
    background-color 0.15s ease-out,
    box-shadow 0.15s ease-out;
}

.lp4-way:hover {
  background: #ffffffa6;
}

.lp4-way[aria-checked='true'] {
  background: #fff;
  color: var(--kit-ink);
  box-shadow: 0 1px 2px #0f172a14, 0 8px 20px -12px #0f172a40;
}

.lp4-way-icon {
  flex: none;
  color: var(--kit-muted);
}

.lp4-way[aria-checked='true'] .lp4-way-icon {
  color: var(--kit-action);
}

.lp4-way-words {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.lp4-way-label {
  font-size: 16px;
  font-weight: 700;
}

.lp4-way-line {
  color: var(--kit-muted);
  font-size: 13px;
}

.lp4-way:focus-visible,
.lp4-chip:focus-visible,
.lp4-again:focus-visible,
.lp4-swap:focus-visible {
  outline: 3px solid var(--kit-action);
  outline-offset: 2px;
}

.lp4-pick {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: 12px;
}

.lp4-domains {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.lp4-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 8px 14px;
  border: 1px solid color-mix(in srgb, var(--lp4-color) 50%, #e2e8f0);
  border-radius: 999px;
  background: #fff;
  color: var(--kit-ink);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease-out;
}

.lp4-chip:hover {
  background: var(--lp4-soft);
}

.lp4-chip[aria-checked='true'],
.lp4-chip-static {
  border-color: var(--lp4-ink);
  background: var(--lp4-ink);
  color: #fff;
}

.lp4-chip-static {
  cursor: default;
}

.lp4-pip {
  flex: none;
  width: 9px;
  height: 9px;
  border-radius: 999px;
  background: var(--lp4-color);
}

.lp4-chip[aria-checked='true'] .lp4-pip,
.lp4-chip-static .lp4-pip {
  box-shadow: 0 0 0 2px #fff;
}

.lp4-again {
  min-height: 44px;
}

/* The hand: three cards of one height, so dealing again never moves the page. */
.lp4-hand {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-auto-rows: 1fr;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.lp4-slot {
  display: flex;
  min-width: 0;
}

.lp4-card {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--lp4-color) 55%, #e2e8f0);
  border-radius: var(--kit-radius-xl);
  background: #fff;
  box-shadow: 0 1px 2px #0f172a0d, 0 20px 40px -28px #0f172a59;
}

.lp4-card-top {
  position: relative;
  display: grid;
  place-items: center;
  height: 132px;
  background-color: var(--lp4-soft);
  background-image:
    linear-gradient(color-mix(in srgb, var(--lp4-color) 16%, transparent) 1px, transparent 1px),
    linear-gradient(90deg, color-mix(in srgb, var(--lp4-color) 16%, transparent) 1px, transparent 1px);
  background-size: 22px 22px;
}

.lp4-kind {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 3px 10px;
  border-radius: 999px;
  background: #fff;
  color: var(--kit-ink);
  font-size: 12px;
  font-weight: 600;
  box-shadow: 0 1px 2px #0f172a14;
}

.lp4-art {
  width: 104px;
  height: 104px;
  margin-top: 14px;
  object-fit: contain;
  pointer-events: none;
}

.lp4-icon {
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  margin-top: 14px;
  border: 3px solid var(--lp4-color);
  border-radius: var(--kit-radius-lg);
  background: #fff;
  color: var(--lp4-ink);
}

.lp4-card-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
  /* Room for a two-line name and three lines of what it makes, so a new deal never changes the hand's height. */
  min-height: 170px;
  padding: 18px 18px 12px;
}

.lp4-domain {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--lp4-ink);
  font-size: 13px;
  font-weight: 700;
}

.lp4-name {
  color: var(--kit-ink);
  font-family: var(--font-heading, inherit);
  font-size: 19px;
  font-weight: 700;
  line-height: 1.2;
}

.lp4-makes {
  color: var(--kit-text);
  font-size: 14px;
  line-height: 1.4;
}

.lp4-tool {
  margin-top: auto;
  padding-top: 6px;
  color: var(--kit-muted);
  font-size: 13px;
}

.lp4-swap {
  justify-content: center;
  min-height: 44px;
}

.lp4-card > .lp4-swap {
  width: auto;
  margin: 0 18px 18px;
}

/* In the short hand's note the button lines up with the text above it. */
.lp4-card-empty > .lp4-swap {
  margin: 4px 0 0;
}

.lp4-card-empty {
  align-items: flex-start;
  justify-content: center;
  gap: 10px;
  padding: 24px;
  border-style: dashed;
  background: color-mix(in srgb, var(--lp4-soft) 60%, #fff);
  box-shadow: none;
}

.lp4-empty-icon {
  color: var(--lp4-ink);
}

.lp4-empty-title {
  color: var(--kit-ink);
  font-size: 17px;
  font-weight: 700;
}

.lp4-empty-line {
  color: var(--kit-text);
  font-size: 14px;
}

/* Dealing: cards come in one after another; a swap turns one card. */
.lp4-card-enter-active {
  transition:
    opacity 0.32s ease-out,
    transform 0.32s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.lp4-dealing .lp4-card-enter-active {
  transition-delay: calc(var(--lp4-order) * 70ms);
}

.lp4-card-leave-active {
  transition:
    opacity 0.14s ease-in,
    transform 0.14s ease-in;
}

.lp4-card-enter-from {
  opacity: 0;
  transform: translateY(28px) rotate(4deg) scale(0.96);
}

.lp4-card-leave-to {
  opacity: 0;
  transform: translateY(-10px) scale(0.97);
}

.lp4-course {
  display: grid;
  gap: 20px;
  padding: 24px;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-xl);
  background: #fff;
  box-shadow: 0 24px 56px -40px #0f172a59;
}

.lp4-course-line {
  color: var(--kit-muted);
  font-size: 13px;
  font-weight: 600;
}

.lp4-course-title {
  margin-top: 2px;
  color: var(--kit-ink);
  font-family: var(--font-heading, inherit);
  font-size: 20px;
  font-weight: 700;
  line-height: 1.25;
}

.lp4-total {
  margin-top: 10px;
  color: var(--kit-ink);
  font-family: var(--font-heading, inherit);
  font-size: 44px;
  font-weight: 700;
  line-height: 1.05;
}

.lp4-counts {
  margin-top: 4px;
  color: var(--kit-muted);
  font-size: 14px;
}

.lp4-mix {
  display: flex;
  gap: 2px;
  height: 10px;
  margin-top: 14px;
  overflow: hidden;
  border-radius: 999px;
}

.lp4-makes-title {
  color: var(--kit-ink);
  font-size: 14px;
  font-weight: 700;
}

.lp4-course-makes ul {
  display: grid;
  gap: 4px;
  margin: 6px 0 0;
  padding-left: 18px;
  list-style: disc;
  color: var(--kit-text);
  font-size: 14px;
}

.lp4-keep {
  margin-top: 8px;
  color: var(--kit-muted);
  font-size: 13px;
  text-align: center;
}

@container kit-section (min-width: 640px) {
  /* The switch and Deal again share the top row; the domains get a row of their own, all five on one line. */
  .lp4-controls {
    grid-template-columns: minmax(0, 440px) auto;
    justify-content: space-between;
    align-items: center;
  }

  .lp4-pick {
    grid-column: 1 / -1;
  }

  .lp4-again {
    justify-self: end;
  }

  .lp4-hand {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .lp4-art {
    width: 96px;
    height: 96px;
  }

  .lp4-course {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }

  .lp4-course-act {
    grid-column: 1 / -1;
  }
}

@container kit-section (min-width: 1024px) {
  .lp4-table {
    gap: 32px;
    margin-top: 48px;
  }

  .lp4-controls {
    gap: 20px 24px;
  }

  .lp4-hand {
    gap: 24px;
    padding-inline: 12px;
  }

  /* Dealt like a hand of cards: a slight fan, the middle card a little higher. */
  .lp4-slot:nth-child(1) .lp4-card {
    rotate: -1.5deg;
    translate: 0 10px;
  }

  .lp4-slot:nth-child(3) .lp4-card {
    rotate: 1.5deg;
    translate: 0 10px;
  }

  .lp4-card-top {
    height: 168px;
  }

  .lp4-art {
    width: 128px;
    height: 128px;
  }

  .lp4-course {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr) 280px;
    align-items: center;
    gap: 40px;
    padding: 28px 32px;
  }

  .lp4-course-act {
    grid-column: auto;
  }

  .lp4-course > * + * {
    padding-left: 40px;
    border-left: 1px solid var(--kit-line-strong);
  }
}

@media (prefers-reduced-motion: reduce) {
  .lp4-card-enter-active,
  .lp4-card-leave-active,
  .lp4-way,
  .lp4-chip {
    transition: none;
  }

  .lp4-card-enter-from,
  .lp4-card-leave-to {
    transform: none;
  }
}
</style>
