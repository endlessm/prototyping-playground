<script setup lang="ts">
import { computed, ref } from 'vue'
import { skills, scenery } from './content'

const props = withDefaults(
  defineProps<{ skill?: number; compact?: boolean }>(),
  { skill: 3 },
)
const selected = ref(0)
const stage = ref(0)
const entered = ref(false)
const practice = ref(false)
const muted = ref(true)
const position = ref(0)
const status = ref('Make a choice, then test your version.')
const label = computed(() => skills[props.skill]!)
const jump = computed(
  () => props.skill === 3 || props.skill === 5 || props.skill === 9,
)
const narrative = computed(() => props.skill === 4)
const visual = computed(() => props.skill === 0 || props.skill === 1)
const choice = computed(() => label.value.options[selected.value]!)
const file = computed(
  () =>
    'data:text/plain;charset=utf-8,' +
    encodeURIComponent(
      'Endless Studios · First draft\n' +
        label.value.name +
        '\n' +
        label.value.prompt +
        '\nChoice: ' +
        choice.value +
        '\n' +
        status.value +
        '.',
    ),
)
function tone() {
  if (muted.value) return
  try {
    const ac = new AudioContext()
    const gain = ac.createGain()
    gain.gain.setValueAtTime(0.065, ac.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.62)
    gain.connect(ac.destination)
    const notes = selected.value === 0 ? [262, 330, 392] : [330, 392, 440]
    for (const [i, n] of notes.entries()) {
      const o = ac.createOscillator()
      o.type = 'sine'
      o.frequency.value = n
      o.connect(gain)
      o.start(ac.currentTime + i * 0.14)
      o.stop(ac.currentTime + i * 0.14 + 0.15)
    }
    setTimeout(() => {
      void ac.close()
    }, 800)
  } catch {}
}
function reset(i: number) {
  position.value = 0
  stage.value = 0
  practice.value = false
  selected.value = i
  status.value = 'Make a choice, then test your version.'
}
function test() {
  entered.value = true
  if (jump.value) {
    if (position.value === 3) {
      reset(selected.value)
      return
    }
    if (selected.value === (props.skill === 5 || props.skill === 9 ? 0 : 1)) {
      position.value = 3
      status.value =
        'You made it across. Try the other setting to feel the difference.'
    } else {
      position.value = 1
      status.value = 'You landed short. Change the jump and try again.'
    }
  } else if (narrative.value) {
    stage.value = (stage.value + 1) % 3
    if (stage.value === 1)
      status.value =
        selected.value === 0
          ? 'A note reads: Don’t wake the house.'
          : 'A note reads: The house has been waiting for you.'
    if (stage.value === 2)
      status.value =
        selected.value === 0
          ? 'You knock softly. The house yawns, and the front steps unfold.'
          : 'You knock softly. The house sings and swings the door open.'
    if (stage.value === 0)
      status.value = 'Change the opening. Does the same knock feel different?'
  } else if (props.skill === 2) {
    muted.value = false
    tone()
    status.value =
      selected.value === 0
        ? 'You played three notes rising gently.'
        : 'You played a higher cue to signal a discovery.'
  } else {
    stage.value = (stage.value + 1) % 2
    status.value = visual.value
      ? selected.value === 0
        ? 'A quiet moment. What would you notice first?'
        : 'A brighter scene. What feels different now?'
      : 'Your first design note is ready. Test the other option and compare.'
  }
}
function simulate() {
  practice.value = true
  status.value =
    'Private preview. This draft stays on this page; you haven’t created an account.'
}
</script>

<template>
  <div class="labcard" :class="{ compact }">
    <div class="terminal">
      <span><i /><i /><i /></span
      ><strong>{{ jump ? 'Jump lab' : label.name }}</strong
      ><span class="draft">Private draft</span>
    </div>
    <div class="world" :class="{ jump: jump, late: selected === 1 }">
      <div v-if="jump" class="stage" aria-hidden="true">
        <div class="cloud" />
        <div class="ridge" />
        <div class="p1" />
        <div class="p2" />
        <div class="gap-mark" />
        <span class="marker">FINISH</span>
        <div class="runner" :class="'at' + position">
          <div class="pawn"><UIcon name="i-lucide-star" class="glyph" /></div>
        </div>
      </div>
      <div
        v-else-if="visual"
        class="visual"
        :style="{ backgroundImage: 'url(' + scenery + ')' }"
      />
      <div v-else class="picture"><img :src="label.art" alt="" /></div>
    </div>
    <div class="labactions">
      <div class="option-list" role="group" :aria-label="label.name">
        <button
          v-for="(option, i) in label.options"
          :key="option"
          :aria-pressed="selected === i"
          @click="reset(i)"
        >
          {{ option }}
        </button>
      </div>
      <UButton
        class="test"
        :icon="position === 3 ? 'i-lucide-rotate-ccw' : 'i-lucide-play'"
        size="lg"
        color="neutral"
        @click="test"
      >
        {{
          jump
            ? position === 3
              ? 'Play again'
              : 'Test jump'
            : narrative
              ? stage === 1
                ? 'Knock softly'
                : stage === 2
                  ? 'Start over'
                  : 'Read the note'
              : skill === 2
                ? 'Play cue'
                : 'Preview'
        }}
      </UButton>
      <p role="status">{{ status }}</p>
      <div v-if="entered && !compact" class="save">
        <a :href="file" download="endless-first-draft.txt"
          >Download your draft</a
        >
        <button v-if="!practice" @click="simulate">
          Preview saving to a project
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.labcard {
  background: #fff;
  color: #2c2c43;
  border: 1px solid #2824402e;
  border-radius: 20px;
  box-shadow: 0 18px 48px #15132422;
  overflow: hidden;
}
.terminal {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  padding: 8px 14px;
  background: #f4f1fb;
  color: #28243c;
  border-bottom: 1px solid #28244026;
  font-size: 12px;
}
.terminal span:first-child {
  display: flex;
  gap: 5px;
}
.terminal i {
  background: #9d98b1;
  display: block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
}
.terminal .draft {
  margin-left: auto;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
}
.world {
  background: #efebfb;
  height: clamp(156px, 24vh, 230px);
  position: relative;
  overflow: hidden;
}
.picture,
.visual,
.stage {
  height: 100%;
  width: 100%;
  position: relative;
}
.picture {
  display: grid;
  place-items: center;
}
.picture img {
  max-width: 48%;
  max-height: 96%;
  object-fit: contain;
  mix-blend-mode: multiply;
}
.visual {
  background-size: cover;
  background-position: 50% 54%;
}
.late .visual {
  filter: hue-rotate(-31deg) saturate(1.3) brightness(0.86);
}
.stage {
  background: linear-gradient(180deg, #cdbfff, #f6dbfa 68%);
  isolation: isolate;
}
.cloud {
  position: absolute;
  top: 17%;
  left: 5%;
  width: 26%;
  height: 14%;
  border-radius: 50%;
  background: #ffffffb0;
  filter: blur(11px);
}
.ridge {
  position: absolute;
  bottom: 0;
  left: 10%;
  background: #c1ade8;
  width: 100%;
  height: 75%;
  clip-path: polygon(
    0 100%,
    20% 48%,
    38% 74%,
    63% 0,
    87% 58%,
    100% 24%,
    100% 100%
  );
}
.stage > .p1,
.stage > .p2 {
  position: absolute;
  bottom: 0;
  height: 24%;
  border-top: 5px solid #a0e6ba;
  background: repeating-linear-gradient(
    45deg,
    #44346b,
    #44346b 9px,
    #4d3a78 9px,
    #4d3a78 18px
  );
  border-radius: 8px 8px 0 0;
}
.stage > .p1 {
  width: 40%;
  left: 0;
}
.stage > .p2 {
  width: 35%;
  right: 0;
}
.marker {
  font-size: 10px;
  font-weight: 900;
  position: absolute;
  right: 14%;
  bottom: 28%;
  color: #38265a;
  letter-spacing: 0.14em;
  font-family: monospace;
}
.pawn {
  border-radius: 9px;
  background: #ffe585;
  color: #412a54;
  border: 2px solid #4c366a;
  box-shadow: 0 4px 0 #4c366a;
  position: absolute;
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  left: 15%;
  bottom: 0;
}
.runner {
  position: absolute;
  bottom: 26%;
  left: 0;
  width: 100%;
  height: 1px;
  pointer-events: none;
  transition:
    translate 0.34s cubic-bezier(0.22, 0.6, 0.26, 1),
    opacity 0.2s;
}
.runner.at1 {
  translate: 30% 22px;
  opacity: 0.2;
}
.runner.at3 {
  translate: 59% 0;
}
.labactions {
  padding: 14px;
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 12px;
}
.option-list {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.option-list button {
  border: 1px solid #d0c9e2;
  border-radius: 9px;
  padding: 8px 11px;
  color: #393251;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  min-height: 36px;
}
.option-list button[aria-pressed='true'] {
  background: #e8ddff;
  border-color: #704ac2;
  color: #351777;
}
.labactions p,
.save {
  grid-column: 1/-1;
  margin: 0;
  font-size: 13px;
}
.labactions p {
  min-height: 20px;
  color: #47445b;
}
.save {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}
.save :is(a, button) {
  font-weight: 700;
  text-decoration: underline;
  color: #4e2793;
  cursor: pointer;
  min-height: 34px;
}
@media (max-width: 480px) {
  .labactions {
    grid-template-columns: 1fr;
  }
  .test {
    justify-self: start;
  }
  .marker {
    right: 9%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .runner {
    transition: none;
  }
}
</style>
