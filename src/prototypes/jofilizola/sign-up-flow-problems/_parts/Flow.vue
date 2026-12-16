<script setup lang="ts">
import { usePrototypeNavigate } from '#studio/prototype'
import Notes from './Notes.vue'
import Screen from './Screen.vue'
import { flowByKey, PROTOTYPE } from './flows'
import { STATE_IDS } from './stateIds'

// One case, walked step by step. Each step is a named state of the flow's view; a button moves to the state its action
// names (the next step by default), so the studio's list, Back and Forward follow along. A target can also be another
// flow ("flow:login"), which opens at its first step.
const props = defineProps<{ flow: string; step?: string }>()
const flow = flowByKey(props.flow)
const current = ref(props.step ?? flow.steps[0]!.key)
watch(
  () => props.step,
  (v) => {
    if (v) current.value = v
  },
)
const index = computed(() => Math.max(0, flow.steps.findIndex((s) => s.key === current.value)))
const step = computed(() => flow.steps[index.value]!)

// Where an action goes when the step doesn't say: log-in and sign-up links open those flows.
const DEFAULTS: Record<string, string> = { login: 'flow:login', signup: 'flow:emailAdult', forgot: 'flow:reset' }

const navigate = usePrototypeNavigate()
function open(flowKey: string, stepKey?: string) {
  const target = flowByKey(flowKey)
  const s = (stepKey && target.steps.find((x) => x.key === stepKey)) || target.steps[0]!
  const id = STATE_IDS[`${target.view}|${s.state}`]
  if (id) navigate(`/prototypes/${PROTOTYPE}/artifacts/${id}`)
  else if (target.key === flow.key) current.value = s.key
}
function act(action: string) {
  const target = step.value.on[action] ?? (action === 'next' ? flow.steps[index.value + 1]?.key : DEFAULTS[action])
  if (!target || target === 'end') return
  if (target.startsWith('flow:')) open(target.slice(5))
  else open(flow.key, target)
}
</script>

<template>
  <Screen :key="step.key" :screen="step.screen" :opts="step.opts" @act="act" />
  <Notes :flow="flow" :index="index" />
</template>
