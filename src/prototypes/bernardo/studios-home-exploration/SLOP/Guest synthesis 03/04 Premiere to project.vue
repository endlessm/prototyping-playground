<!-- @studio-id n0qfxst3gkkwb4zz -->
<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { skills, links } from '../../_revised/content'
import { features } from '../../_synthesis/45/program'

const active = ref(0)
const item = computed(() => features[active.value]!)
const workspace = ref<HTMLElement>()
const stage = ref<HTMLElement>()
const rules = ref([0, 0, 0])
const rule = computed(() => rules.value[active.value]!)
const attempt = ref<number>()
const testing = ref(false)
const answer = computed(() => {
  const i = attempt.value
  if (i === undefined) return item.value.intro
  return i === rule.value ? item.value.win[i]! : item.value.miss[i]!
})
const file = computed(() => {
  const f = item.value
  const lines = [
    f.question,
    f.intro,
    ...f.actions.map(
      (action, i) => action + ': ' + (i === rule.value ? f.win[i] : f.miss[i]),
    ),
    'My original exercise inspired by ' + f.title + ' (' + f.credit + ').',
  ]
  return (
    'data:text/plain;charset=utf-8,' + encodeURIComponent(lines.join('\n\n'))
  )
})
function feature(i: number) {
  if (active.value === i) return
  active.value = i
  testing.value = false
  attempt.value = undefined
}
function reveal(el?: HTMLElement) {
  el?.focus({ preventScroll: true })
  el?.scrollIntoView({ block: 'nearest' })
}
async function mode(play: boolean) {
  testing.value = play
  attempt.value = undefined
  await nextTick()
  reveal(stage.value)
}
</script>

<script lang="ts">
export const system = { user: null, shell: true }
</script>

<template>
  <div
    class="premiere"
    :style="{ '--glow': item.ambient, '--stock': item.tint }"
  >
    <section class="theatre" aria-label="Learner project showcase">
      <div class="lights" aria-hidden="true"></div>
      <div class="span">
        <div class="mast smallcaps">
          <span><UIcon name="i-lucide-clapperboard" />Made by learners</span>
          <span>Endless Studios <b>/</b> 0{{ active + 1 }} of 03</span>
        </div>
        <div class="display">
          <div class="copy">
            <div :key="active" class="reveal" aria-live="polite">
              <h1>
                {{ item.headline }}<br /><em>{{ item.italic }}</em>
              </h1>
              <p>{{ item.description }}</p>
            </div>
            <div class="cta">
              <UButton
                size="xl"
                trailing-icon="i-lucide-arrow-down"
                @click="reveal(workspace)"
                >Build a playable scene</UButton
              >
              <a :href="item.url" target="_blank" rel="noopener noreferrer">
                {{ active === 2 ? 'Meet the makers' : 'See the StoryQuest' }}
                <UIcon name="i-lucide-arrow-up-right" />
              </a>
            </div>
            <span class="hint">One minute · No sign-up needed</span>
          </div>
          <div class="stand">
            <svg
              aria-hidden="true"
              class="rings"
              viewBox="0 0 450 400"
              fill="none"
            >
              <ellipse
                cx="224"
                cy="191"
                rx="234"
                ry="148"
                transform="rotate(-34 224 191)"
                stroke="currentColor"
                stroke-opacity=".52"
              />
              <ellipse
                cx="224"
                cy="191"
                rx="244"
                ry="158"
                transform="rotate(-34 224 191)"
                stroke="currentColor"
                stroke-dasharray="1 7"
              />
              <path
                fill="currentColor"
                d="m26 247 4 17 17 4-17 4-4 17-4-17-17-4 17-4zM417 80l5 20 20 5-20 5-5 20-5-20-20-5 20-5z"
              />
            </svg>
            <figure :key="item.title" class="poster">
              <div class="smallcaps">
                <span>{{ item.source }}</span
                ><span>{{ item.kind }}</span>
              </div>
              <img :src="item.art" :alt="item.alt" />
              <small v-if="active === 2">Endstar platform artwork</small>
              <figcaption>
                <strong>{{ item.title }}</strong>
                <span>{{ item.credit }}</span>
              </figcaption>
              <span class="stamp" aria-hidden="true">0{{ active + 1 }}</span>
            </figure>
          </div>
        </div>
        <div class="reel" role="group" aria-label="Switch learner projects">
          <button
            v-for="(film, i) in features"
            :key="film.title"
            :aria-pressed="active === i"
            @click="feature(i)"
          >
            <img :src="film.art" alt="" />
            <span
              ><small>{{ film.source }}</small
              ><strong>{{ film.title }}</strong></span
            >
          </button>
        </div>
      </div>
    </section>

    <section
      ref="workspace"
      class="span desk"
      tabindex="-1"
      aria-label="Scene workshop"
    >
      <div class="instructions">
        <span class="smallcaps"
          ><UIcon name="i-lucide-scissors" />Your turn</span
        >
        <h2>One choice.<br /><em>Two endings.</em></h2>
        <p>{{ item.takeaway }}</p>
        <div class="badge">
          <img :src="skills[item.skill]!.art" alt="" />{{
            skills[item.skill]!.name
          }}
        </div>
      </div>
      <div ref="stage" class="editor" tabindex="-1">
        <div class="bar smallcaps">
          <span><UIcon name="i-lucide-lock-keyhole" />Private sketch</span
          ><span>{{ testing ? 'Playtest' : 'Design' }}</span>
        </div>
        <div class="pane">
          <template v-if="!testing">
            <h3>{{ item.question }}</h3>
            <p>{{ item.intro }}</p>
            <strong>Pick the winning move:</strong>
            <div class="choices">
              <button
                v-for="(action, i) in item.actions"
                :key="action"
                :aria-pressed="rule === i"
                @click="rules[active] = i"
              >
                <UIcon
                  :name="
                    rule === i ? 'i-lucide-check-circle' : 'i-lucide-circle'
                  "
                />{{ action }}
              </button>
            </div>
            <UButton size="lg" icon="i-lucide-play" @click="mode(true)"
              >Play my scene</UButton
            >
          </template>
          <template v-else>
            <div aria-live="polite">
              <h3>
                {{
                  attempt === undefined
                    ? 'What do you do?'
                    : attempt === rule
                      ? 'You found a way!'
                      : 'Not quite.'
                }}
              </h3>
              <p :key="attempt" class="reveal">{{ answer }}</p>
            </div>
            <div class="choices">
              <button
                v-for="(action, i) in item.actions"
                :key="action"
                :aria-pressed="attempt === i"
                @click="attempt = i"
              >
                <UIcon name="i-lucide-corner-down-right" />{{ action }}
              </button>
            </div>
            <div class="cta">
              <UButton
                size="lg"
                color="neutral"
                variant="outline"
                icon="i-lucide-undo"
                @click="mode(false)"
                >Change the rule</UButton
              >
              <a
                v-if="attempt !== undefined"
                download="my-scene.txt"
                :href="file"
                ><UIcon name="i-lucide-download" /> Save script</a
              >
            </div>
            <p v-if="attempt !== undefined" class="coach">
              Ask someone you trust to try both endings with you. Which one
              surprised them?
            </p>
          </template>
        </div>
      </div>
    </section>
    <footer class="span">
      <a :href="links.game" target="_blank" rel="noopener noreferrer"
        >Play Threadbare with a keyboard <UIcon name="i-lucide-arrow-up-right"
      /></a>
      <a :href="links.endstar" target="_blank" rel="noopener noreferrer"
        >Explore Endstar <UIcon name="i-lucide-arrow-up-right"
      /></a>
      <a :href="links.educators" target="_blank" rel="noopener noreferrer"
        >For educators <UIcon name="i-lucide-arrow-up-right"
      /></a>
    </footer>
  </div>
</template>
<style scoped>
.premiere {
  container-type: inline-size;
  color: #201b32;
  background: #fffcf6;
}
.premiere :is(h1, h2, h3, p, figure) {
  margin: 0;
}
.premiere button {
  cursor: pointer;
}
.premiere :is(button, a):focus-visible {
  outline: 3px solid #ff8a35;
  outline-offset: 4px;
}
.premiere a,
.smallcaps span,
.smallcaps,
.badge {
  display: flex;
  align-items: center;
  gap: 8px;
}
.premiere a {
  min-height: 40px;
  font-size: 14px;
  font-weight: 700;
}
.premiere a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.premiere .span {
  width: min(91%, 1300px);
  margin: auto;
  position: relative;
}
.theatre {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: #171528;
  color: white;
}
.lights {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(ellipse 52% 90% at 78% 46%, var(--glow), transparent 97%),
    linear-gradient(133deg, #211b37, #110f21);
}
.lights::after {
  content: '';
  position: absolute;
  inset: 0;
  background: repeating-radial-gradient(
    circle at center,
    #ffffff3b 0 1px,
    transparent 1px 2px
  );
  background-size: 4px 4px;
  opacity: 0.25;
  mask-image: linear-gradient(100deg, transparent 45%, #000);
}
.smallcaps,
.reel small {
  font-size: 11px;
  line-height: 1.25;
  font-weight: 800;
  letter-spacing: 0.11em;
  text-transform: uppercase;
}
.mast,
.bar,
.poster > .smallcaps {
  justify-content: space-between;
}
.mast {
  border-bottom: 1px solid #ffffff2b;
  padding-block: 23px;
  color: #f3efff;
}
.mast b,
.mast span:first-child,
.copy em {
  color: var(--stock);
}
.smallcaps :deep(.iconify) {
  width: 17px;
  height: 17px;
}
.display {
  display: grid;
  grid-template-columns: 55fr 45fr;
  align-items: center;
  gap: 16px;
  padding: clamp(36px, 5cqw, 76px) 0;
}
.reveal {
  animation: appear 0.32s ease-out;
}
@keyframes appear {
  from {
    transform: translateY(10px);
    opacity: 0;
  }
}
.premiere :is(h1, h2) {
  font-weight: 850;
  letter-spacing: -0.038em;
  font-size: clamp(40px, 7.15cqw, 104px);
  line-height: 0.97;
  text-wrap: balance;
}
.premiere em {
  font-family: Georgia, serif;
  font-style: italic;
  font-weight: 400;
  letter-spacing: -0.06em;
  font-size: 1.05em;
}
.premiere p {
  line-height: 1.54;
  font-size: clamp(16px, 1.86cqw, 21px);
  margin-block: 22px;
  max-width: 38ch;
}
.copy p {
  color: #eeeafa;
}
.cta,
.choices,
footer {
  display: flex;
  gap: 13px 20px;
  flex-wrap: wrap;
  align-items: center;
}
.hint {
  display: block;
  color: #ccc7e1;
  margin-top: 13px;
  font-size: 13px;
}
.stand {
  position: relative;
  isolation: isolate;
  display: grid;
  place-items: center;
}
.rings {
  width: 120%;
  height: 133%;
  position: absolute;
  z-index: -1;
  color: var(--stock);
  transform: rotate(-4deg);
}
.poster {
  position: relative;
  width: 90%;
  background: #fffaf0;
  color: #201c34;
  padding: 4%;
  transform: rotate(5deg);
  box-shadow: 0 22px 36px #12092673;
  animation: print 0.46s cubic-bezier(0.14, 0.8, 0.2, 1);
  transition: transform 0.25s ease-out;
}
@media (hover: hover) {
  .poster:hover {
    transform: rotate(1deg) translateY(-5px);
  }
}
@keyframes print {
  from {
    transform: rotate(14deg) translate(7%, -8%);
    opacity: 0;
  }
}
.poster img {
  display: block;
  aspect-ratio: 12/7;
  object-fit: cover;
  width: 100%;
  margin-block: 11px;
}
.poster small {
  position: absolute;
  right: 5%;
  bottom: 34%;
  background: #19182ad1;
  color: white;
  padding: 3px 6px;
  font-size: 10px;
}
.poster figcaption {
  position: relative;
  margin-inline: -5%;
  padding: 4% 21% 0 5%;
  border-top: 2px dashed #473b5d47;
  line-height: 1.2;
}
.poster strong {
  font-size: clamp(17px, 2.4cqw, 35px);
  display: block;
  letter-spacing: -0.04em;
  font-weight: 850;
}
.poster figcaption span {
  font-size: clamp(12px, 1.3cqw, 17px);
}
.stamp {
  position: absolute;
  right: 4%;
  bottom: 5%;
  display: grid;
  place-items: center;
  background: var(--stock);
  border: 1.5px solid currentColor;
  border-radius: 50%;
  width: 14%;
  aspect-ratio: 1;
  font: italic bold clamp(16px, 2cqw, 27px) Georgia;
  transform: rotate(-12deg);
}
.reel {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2%;
  padding-block: 18px 29px;
  border-top: 1px solid #ffffff26;
}
.reel button {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 6px;
  text-align: left;
  position: relative;
  transition: background 0.2s;
  border-radius: 6px;
}
.reel button:hover {
  background: #ffffff13;
}
.reel button::before {
  content: '';
  position: absolute;
  top: -20px;
  left: 0;
  right: 0;
  height: 3px;
  transform: scaleX(0);
  background: var(--stock);
  transform-origin: left;
  transition: transform 0.3s ease-out;
}
.reel button[aria-pressed='true']::before {
  transform: scaleX(1);
}
.reel img {
  width: 26%;
  aspect-ratio: 1.42;
  object-fit: cover;
  border-radius: 5px;
}
.reel small {
  display: block;
  color: #c5bedb;
  margin-bottom: 4px;
  font-size: 10px;
}
.reel button[aria-pressed='true'] small {
  color: var(--stock);
}
.reel strong {
  font-size: clamp(13px, 1.45cqw, 18px);
  line-height: 1.14;
  display: block;
}
.desk {
  display: grid;
  grid-template-columns: 41fr 54fr;
  gap: 5%;
  padding-block: clamp(42px, 6cqw, 85px);
  align-items: center;
}
.premiere h2 {
  font-size: clamp(38px, 5.8cqw, 78px);
  margin-top: 15px;
}
.instructions .smallcaps,
.instructions em {
  color: #7049ac;
}
.badge {
  font-weight: 700;
  font-size: 14px;
}
.badge img {
  width: 70px;
  mix-blend-mode: multiply;
}
.editor {
  background: white;
  border-radius: 16px;
  border: 1px solid #3029503b;
  overflow: hidden;
  box-shadow: 0 13px 40px #3520560e;
}
.bar {
  background: #24213a;
  padding: 15px 22px;
  color: #fff;
}
.pane {
  padding: clamp(20px, 3cqw, 42px);
}
.pane h3 {
  font-size: clamp(22px, 2.5cqw, 34px);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1.14;
}
.pane p {
  font-size: 16px;
  margin-top: 11px;
}
.pane .coach {
  font-size: 14px;
  margin-bottom: 0;
}
.choices {
  gap: 9px;
  margin: 13px 0 22px;
}
.choices button {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 11px;
  border-radius: 9px;
  border: 1px solid #cec8d7;
  font-size: 14px;
  font-weight: 700;
}
.choices button:hover {
  background: #f8f5fa;
}
.choices [aria-pressed='true'] {
  background: #f2eaff;
  border-color: #705592;
  color: #502788;
}
footer {
  border-top: 1px solid #3029502b;
  padding-block: 18px;
  justify-content: space-between;
}
@container (max-width:800px) {
  .reel img {
    display: none;
  }
  .reel button {
    align-items: start;
  }
  .display {
    gap: 4px;
  }
  .mast {
    font-size: 10px;
  }
}
@container (max-width:660px) {
  .display,
  .desk {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  .display {
    padding-block: 30px;
  }
  .stand {
    width: min(81%, 345px);
    margin: auto;
  }
  .rings {
    width: 120%;
  }
  .premiere h1 {
    font-size: clamp(35px, 12cqw, 65px);
  }
  .copy p {
    margin: 16px 0;
  }
  .copy .cta {
    gap: 4px 16px;
  }
  .hint {
    margin-top: 6px;
  }
  .mast span:last-child {
    font-size: 0;
    letter-spacing: 0;
    gap: 0;
  }
  .mast span:last-child b {
    display: none;
  }
  .mast span:last-child::after {
    content: 'Showcase';
    font-size: 10px;
  }
  .reel {
    padding-bottom: 15px;
  }
  .reel button {
    flex-direction: column;
    padding: 4px 1px;
    gap: 7px;
  }
  .reel img {
    display: block;
    width: 100%;
    aspect-ratio: 1.85;
  }
  .reel small {
    font-size: 9px;
  }
  .reel strong {
    font-size: 12px;
    overflow-wrap: anywhere;
  }
  .reel {
    gap: 12px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .premiere *,
  .premiere *::before {
    transition: none !important;
    animation: none !important;
  }
  .poster:hover {
    transform: rotate(5deg);
  }
}
</style>
