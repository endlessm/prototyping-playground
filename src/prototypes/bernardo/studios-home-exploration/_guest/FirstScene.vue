<script setup lang="ts">
import { computed, ref } from 'vue'
import { exercises, type Direction } from './content'

const props = defineProps<{ direction: Direction }>()
const emit = defineEmits<{ saved: [] }>()
const scene = computed(() => exercises[props.direction]!)
const step = ref<'create' | 'test' | 'finish' | 'account' | 'kept'>('create')
const pick = ref<0 | 1>(0)
const route = ref(0)
const current = computed(() => scene.value.takes[pick.value])
const open = ref(false)
const kept = ref(false)
const completed = ref(false)
const copy = computed(() => {
  const { line, actions, endings } = current.value
  const script = [
    line,
    ...actions.map((label, i) => label + ': ' + endings[i]),
  ].join('\n\n')
  return 'data:text/plain;charset=utf-8,' + encodeURIComponent(script)
})
function start() {
  if (!completed.value) step.value = props.direction === 3 ? 'test' : 'create'
  open.value = true
}
function test(i: number) {
  pick.value = i === 0 ? 0 : 1
  step.value = 'test'
}
function play(i: number) {
  route.value = i
  step.value = 'finish'
  completed.value = true
}
function save() {
  kept.value = true
  step.value = 'kept'
  emit('saved')
}
defineExpose({ start })
</script>

<template>
  <UModal
    v-model:open="open"
    title="Your first scene"
    description="A private story exercise. Nothing is published."
    :ui="{ content: 'max-w-xl', body: 'p-0 sm:p-0' }"
  >
    <template #body>
      <div class="scene">
        <img :src="scene.art" alt="" class="setting" />
        <div class="body" aria-live="polite">
          <template v-if="step === 'create'">
            <small>01 / Make a choice</small>
            <h2>{{ scene.prompt }}</h2>
            <p>{{ scene.tip }}</p>
            <div class="options">
              <UButton
                v-for="(take, i) in scene.takes"
                :key="take.pick"
                trailing-icon="i-lucide-arrow-right"
                color="neutral"
                variant="outline"
                size="xl"
                @click="test(i)"
                >{{ take.pick }}</UButton
              >
            </div>
          </template>
          <template v-else-if="step === 'test'">
            <small>{{
              direction === 3 ? 'Play the scene' : '02 / Play your scene'
            }}</small>
            <h2>{{ current.line }}</h2>
            <p>What do you do?</p>
            <div class="options">
              <UButton
                v-for="(action, i) in current.actions"
                :key="action"
                size="xl"
                color="neutral"
                variant="outline"
                @click="play(i)"
                >{{ action }}</UButton
              >
            </div>
            <button class="quiet" @click="step = 'create'">
              Change the setup
            </button>
          </template>
          <template v-else-if="step === 'finish'">
            <small
              >{{ direction === 3 ? 'Your choice' : '03' }} /
              {{ current.actions[route] }}</small
            >
            <h2>{{ current.endings[route] }}</h2>
            <p>
              {{
                direction === 3
                  ? 'Try the other ending, or change the opening line to see how the story shifts.'
                  : 'You made a playable scene. Try the other ending, or keep a copy of both paths.'
              }}
            </p>
            <div class="options">
              <UButton
                size="xl"
                color="neutral"
                icon="i-lucide-bookmark"
                @click="kept ? save() : (step = 'account')"
                >{{
                  kept ? 'Keep this version' : 'Save to my projects'
                }}</UButton
              >
              <UButton
                size="xl"
                color="neutral"
                variant="outline"
                icon="i-lucide-rotate-ccw"
                @click="step = 'test'"
                >Play again</UButton
              >
            </div>
            <a class="quiet" :href="copy" download="my-first-scene.txt"
              >Download the script without signing up</a
            >
          </template>
          <template v-else-if="step === 'account'">
            <small>Account preview</small>
            <h2>Keep your scene private</h2>
            <p>
              An account lets you return to a project. Sharing it for feedback
              is a separate choice.
            </p>
            <p>
              This demo skips registration. It keeps your scene only while this
              page is open.
            </p>
            <div class="options">
              <UButton color="neutral" size="xl" @click="save"
                >Preview sign-up and save</UButton
              >
              <UButton
                variant="outline"
                color="neutral"
                size="xl"
                @click="step = 'finish'"
                >Stay a guest</UButton
              >
            </div>
          </template>
          <template v-else>
            <small>First scene complete · Private preview</small>
            <h2>{{ current.line }}</h2>
            <p>
              Next, try the other ending. Ask someone you trust which path
              surprised them and why.
            </p>
            <div class="options">
              <UButton color="neutral" size="xl" @click="step = 'test'"
                >Continue playing</UButton
              >
              <a class="quiet" :href="copy" download="my-first-scene.txt"
                >Download script</a
              >
            </div>
            <button class="quiet" @click="open = false">Back to home</button>
          </template>
        </div>
      </div>
    </template>
  </UModal>
</template>

<style scoped>
.scene {
  color: #252639;
  background: white;
}
.setting {
  width: 100%;
  height: clamp(80px, 21vh, 175px);
  object-fit: cover;
}
.body {
  padding: clamp(20px, 5vw, 32px);
}
small {
  font-weight: 750;
  color: #6551ba;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
h2 {
  margin: 0.45em 0;
  font: 800 clamp(24px, 4vw, 31px)/1.15 var(--font-heading);
  letter-spacing: -0.03em;
}
p {
  font-size: 16px;
  line-height: 1.5;
  color: #58596a;
  margin: 0.4em 0 1em;
}
.options {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
}
.options button {
  min-height: 44px;
  justify-content: center;
  cursor: pointer;
}
.quiet {
  display: inline-block;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 4px;
  font-size: 14px;
  padding: 13px 0;
  font-weight: 700;
}
@media (max-width: 470px) {
  .options button {
    width: 100%;
  }
}
</style>
