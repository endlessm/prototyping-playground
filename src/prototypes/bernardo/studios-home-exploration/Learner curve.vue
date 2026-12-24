<!-- @studio-id 0heh65nj9y6kbh2t -->
<!--
  The learner's S-curve from Matt Dalio's Phase II memo, with what Endless Studios offers at each stage today and what
  could change. A solid stretch is a step the product already leads a learner across; a dotted one has no way across yet.
  Drawn as a slide: a document shows it as a picture at half size, so the type is large and nothing needs a click.
-->
<script setup lang="ts">
import { stages } from './_curve/stages'

const WIDTH = 1000
const HEIGHT = 268
const TOP = 70
const BOTTOM = 22

function level(x: number) {
  return 0.03 + 0.9 / (1 + Math.exp(-13 * (x - 0.5))) + 0.05 * x
}

function at(x: number) {
  return { x: x * WIDTH, y: HEIGHT - BOTTOM - level(x) * (HEIGHT - TOP - BOTTOM) }
}

function stretch(from: number, to: number) {
  const steps = 24
  return Array.from({ length: steps + 1 }, (_, index) => {
    const point = at(from + ((to - from) * index) / steps)
    return `${index ? 'L' : 'M'}${point.x.toFixed(1)} ${point.y.toFixed(1)}`
  }).join(' ')
}

// Each stage sits over the middle of its column below.
function middle(index: number) {
  return (index + 0.5) / stages.length
}

const stretches = stages.slice(0, -1).map((stage, index) => ({
  key: stage.key,
  d: stretch(middle(index), middle(index + 1)),
  leadsOn: stage.leadsOn ?? false,
}))

const placements: Record<string, string> = {
  share: 'right-full bottom-1/2 pr-2 text-right',
  lead: 'left-full top-1/2 pl-2 text-left',
}

const nodes = stages.map((stage, index) => {
  const point = at(middle(index))
  return {
    ...stage,
    left: `${(point.x / WIDTH) * 100}%`,
    top: `${(point.y / HEIGHT) * 100}%`,
    placement: placements[stage.key] ?? 'bottom-full left-1/2 -translate-x-1/2 pb-2 text-center',
  }
})

const tailTop = `${(at(1).y / HEIGHT) * 100}%`

const bands = [
  { key: 'today', title: 'We have today', icon: 'i-lucide-check', tone: 'text-success', rule: 'border-success' },
  { key: 'change', title: 'What could change', icon: 'i-lucide-plus', tone: 'text-primary', rule: 'border-primary' },
] as const
</script>

<template>
  <main class="@container min-h-screen bg-default">
    <div class="px-4 py-6 @5xl:px-12 @5xl:py-7">
    <h1 class="sr-only">The learner’s curve</h1>

    <div class="relative hidden aspect-[1000/268] w-full @5xl:block">
      <svg
        :viewBox="`0 0 ${WIDTH} ${HEIGHT}`"
        class="absolute inset-0 size-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <path
          :d="stretch(0, middle(0))"
          class="text-primary opacity-40"
          stroke="currentColor"
          stroke-width="5"
          stroke-linecap="round"
          vector-effect="non-scaling-stroke"
        />
        <path
          v-for="item in stretches"
          :key="item.key"
          :d="item.d"
          :class="item.leadsOn ? 'text-primary' : 'text-dimmed'"
          :stroke-dasharray="item.leadsOn ? undefined : '1 12'"
          stroke="currentColor"
          stroke-width="5"
          stroke-linecap="round"
          vector-effect="non-scaling-stroke"
        />
        <path
          :d="stretch(middle(stages.length - 1), 1)"
          class="text-primary opacity-40"
          stroke="currentColor"
          stroke-width="5"
          stroke-linecap="round"
          vector-effect="non-scaling-stroke"
        />
      </svg>

      <ul class="absolute start-0 top-0 space-y-2 text-lg text-muted">
        <li class="flex items-center gap-3">
          <span class="h-1 w-10 rounded-full bg-primary" />
          Leads on today
        </li>
        <li class="flex items-center gap-3">
          <span class="w-10 border-t-4 border-dotted border-dimmed" />
          No way across yet
        </li>
      </ul>

      <p class="absolute end-0 z-10 mt-4 bg-default ps-3 text-base tracking-widest text-dimmed uppercase" :style="{ top: tailTop }">
        The path keeps going.
      </p>

      <div
        v-for="node in nodes"
        :key="node.key"
        class="absolute bottom-0 w-px border-l border-dashed border-accented"
        :style="{ left: node.left, top: node.top }"
      />

      <div
        v-for="node in nodes"
        :key="node.key"
        class="absolute size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-4 ring-primary/20"
        :style="{ left: node.left, top: node.top }"
      >
        <div class="absolute whitespace-nowrap" :class="node.placement">
          <p class="font-heading text-2xl font-semibold tracking-wide text-highlighted uppercase">{{ node.label }}</p>
          <p class="text-lg text-muted">{{ node.sub }}</p>
        </div>
      </div>
    </div>

    <section v-for="band in bands" :key="band.key" class="mt-4 hidden @5xl:block">
      <h2 class="flex items-center gap-3 text-lg tracking-widest uppercase" :class="band.tone">
        <UIcon :name="band.icon" class="size-6 shrink-0" />
        {{ band.title }}
        <span class="h-px flex-1 bg-accented" />
      </h2>
      <div class="mt-3 grid grid-cols-5">
        <div v-for="stage in stages" :key="stage.key" class="px-3">
          <ul class="space-y-1.5 border-l-2 pl-3 text-xl text-default" :class="band.rule">
            <li v-for="item in stage[band.key]" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- On a narrow screen the curve becomes a list: the line between two stages keeps the solid or dotted stretch. -->
    <ol class="@5xl:hidden">
      <li v-for="(stage, index) in stages" :key="stage.key">
        <div class="flex items-center gap-3">
          <span class="size-3.5 shrink-0 rounded-full bg-primary ring-4 ring-primary/20" />
          <h2 class="text-lg tracking-wide text-highlighted uppercase">{{ stage.label }}</h2>
          <span class="text-sm text-muted">{{ stage.sub }}</span>
        </div>
        <div
          class="ms-1.5 border-l-2 py-3 ps-6"
          :class="
            index === stages.length - 1
              ? 'border-transparent'
              : stage.leadsOn
                ? 'border-primary'
                : 'border-dotted border-dimmed'
          "
        >
          <template v-for="band in bands" :key="band.key">
            <h3 class="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase" :class="band.tone">
              <UIcon :name="band.icon" class="size-4 shrink-0" />
              {{ band.title }}
            </h3>
            <ul class="mt-1.5 mb-3 space-y-1 text-sm text-default">
              <li v-for="item in stage[band.key]" :key="item">{{ item }}</li>
            </ul>
          </template>
          <p v-if="index < stages.length - 1" class="text-xs text-muted">
            {{ stage.leadsOn ? 'Leads on today' : 'No way across yet' }}
          </p>
        </div>
      </li>
    </ol>
    </div>
  </main>
</template>
