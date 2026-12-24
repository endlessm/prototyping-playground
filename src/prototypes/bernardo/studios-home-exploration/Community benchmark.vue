<!-- @studio-id gnsrrg8c6a1ggs3n -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import data from './_benchmark/data.json'
import { images } from './_benchmark/screens'

const query = ref('')
const filter = ref(-1)
const selected = ref(data.cards[0]!.id)
const all = [...data.cards, ...data.closed]
const entries = computed(() =>
  all.filter((card) => {
    if (
      filter.value >= 0 &&
      (!('row' in card) || card.row[filter.value + 3] !== 'Yes')
    )
      return false
    return [
      card.name,
      card.description,
      ...card.chips,
      ...card.points,
      ...Object.values(card.facts),
    ]
      .join(' ')
      .toLowerCase()
      .includes(query.value.trim().toLowerCase())
  }),
)
const focus = computed(
  () =>
    entries.value.find((card) => card.id === selected.value) ??
    entries.value[0],
)
const active = computed(() =>
  data.cards.filter((card) =>
    entries.value.some((item) => item.id === card.id),
  ),
)
const section = ref<HTMLElement>()
function choose(id: string) {
  selected.value = id
  section.value?.scrollIntoView({ block: 'start' })
}
function reset() {
  filter.value = -1
  query.value = ''
}
const figma = (id: string) =>
  'https://www.figma.com/design/eWcM5VzCfRzo9gzumWTI2l/Community-benchmark?node-id=' +
  id.replace(':', '-')
const zoom = ref<{ file: string; caption: string }>()
const viewer = ref<HTMLDialogElement>()
function enlarge(screen: { file: string; caption: string }) {
  zoom.value = screen
  viewer.value?.showModal()
}
</script>

<template>
  <main
    class="mx-auto min-w-0 max-w-[1520px] space-y-10 [overflow-wrap:anywhere] px-2 py-8 text-default sm:px-8 lg:px-12"
  >
    <header class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <span class="text-sm text-muted">{{ data.meta }}</span>
        <UButton
          :href="figma('2:2')"
          target="_blank"
          variant="outline"
          color="neutral"
          trailing-icon="i-lucide-arrow-up-right"
          >Open in Figma</UButton
        >
      </div>
      <h1
        class="text-2xl font-bold tracking-tight text-highlighted sm:text-5xl"
      >
        {{ data.title }}
      </h1>
      <p class="max-w-3xl text-lg">{{ data.subtitle }}</p>
    </header>
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-highlighted">Seven criteria</h2>
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <button
          v-for="(item, i) in data.patterns"
          :key="item.title"
          type="button"
          :aria-pressed="filter === i"
          class="space-y-2 rounded-lg border p-4 text-left transition-colors hover:bg-elevated"
          :class="
            filter === i ? 'border-primary bg-primary/10' : 'border-default'
          "
          @click="filter = filter === i ? -1 : i"
        >
          <span class="block text-xs font-medium text-muted"
            >0{{ i + 1 }} · {{ item.source }}</span
          >
          <strong class="block text-highlighted">{{ item.title }}</strong>
          <span class="block text-sm">{{ item.description }}</span>
        </button>
        <div class="self-center space-y-3 p-4 text-sm">
          <p>Choose a criterion to show only communities rated Yes.</p>
          <UButton variant="link" color="neutral" class="px-0" @click="reset"
            >Clear filters</UButton
          >
        </div>
      </div>
    </section>
    <section class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h2 class="text-2xl font-semibold text-highlighted">
          Compare communities
        </h2>
        <UInput
          v-model="query"
          icon="i-lucide-search"
          aria-label="Search references"
          placeholder="Search references"
          class="w-full sm:w-72"
        />
      </div>
      <p class="text-sm text-muted">{{ data.legendNote }}</p>
      <div
        v-if="active.length"
        class="overflow-x-auto rounded-lg border border-default"
      >
        <table class="w-full min-w-[1040px] text-sm">
          <thead class="bg-elevated">
            <tr>
              <th
                v-for="(column, i) in data.columns"
                :key="column"
                class="p-3 align-bottom font-semibold text-highlighted"
                :class="i < 3 ? 'text-left' : 'text-center'"
                scope="col"
              >
                {{ column }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="item in active"
              :key="item.id"
              class="border-t border-default hover:bg-elevated"
              :class="focus?.id === item.id ? 'bg-primary/10' : ''"
            >
              <th scope="row" class="sticky left-0 bg-default p-3 text-left">
                <button
                  type="button"
                  class="font-semibold text-highlighted underline decoration-muted underline-offset-4"
                  @click="choose(item.id)"
                >
                  {{ item.name }}
                </button>
              </th>
              <td
                v-for="(value, index) in item.row.slice(1)"
                :key="index"
                class="p-3"
                :class="index >= 2 ? 'text-center' : ''"
              >
                <span v-if="index < 2">{{ value }}</span>
                <UBadge
                  v-else
                  size="sm"
                  variant="subtle"
                  :color="
                    value === 'Yes'
                      ? 'success'
                      : value === 'No'
                        ? 'neutral'
                        : 'warning'
                  "
                  >{{ value }}</UBadge
                >
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-else>No active communities match these filters.</p>
    </section>
    <section ref="section" class="scroll-mt-5 space-y-4">
      <h2 class="text-2xl font-semibold text-highlighted">Reference library</h2>
      <p class="max-w-3xl text-sm text-muted">{{ data.closedSubtitle }}</p>
      <div
        v-if="focus"
        class="grid min-w-0 grid-cols-1 items-start gap-6 lg:grid-cols-[230px_minmax(0,1fr)]"
      >
        <nav
          aria-label="References"
          class="flex min-w-0 gap-1 overflow-x-auto lg:sticky lg:top-4 lg:max-h-[88vh] lg:flex-col"
        >
          <UButton
            v-for="item in entries"
            :key="item.id"
            color="neutral"
            :variant="focus.id === item.id ? 'solid' : 'ghost'"
            :aria-pressed="focus.id === item.id"
            class="shrink-0 justify-start"
            @click="choose(item.id)"
            >{{ item.name }}{{ 'why' in item ? ' · Closed' : '' }}</UButton
          >
        </nav>
        <article :key="focus.id" class="min-w-0 space-y-5">
          <div class="flex flex-wrap items-center gap-2">
            <UBadge
              v-for="chip in focus.chips"
              :key="chip"
              color="neutral"
              variant="subtle"
              >{{ chip }}</UBadge
            >
            <a
              :href="figma(focus.id)"
              class="ml-auto text-sm underline"
              target="_blank"
              rel="noopener"
              >Source frame ↗</a
            >
          </div>
          <h3 class="text-3xl font-bold text-highlighted">{{ focus.name }}</h3>
          <p class="text-lg">{{ focus.description }}</p>
          <dl
            class="grid grid-cols-1 gap-4 rounded-lg bg-elevated p-4 sm:grid-cols-3"
          >
            <div v-for="(value, label) in focus.facts" :key="label">
              <dt
                class="text-xs font-semibold uppercase tracking-wide text-muted"
              >
                {{ label }}
              </dt>
              <dd class="mt-1">{{ value }}</dd>
            </div>
          </dl>
          <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
            <figure v-for="screen in focus.screens" :key="screen.id">
              <button
                type="button"
                class="block w-full overflow-hidden rounded-lg border border-default bg-muted"
                :aria-label="'Enlarge ' + screen.caption"
                @click="enlarge(screen)"
              >
                <img
                  :src="images[screen.file]"
                  :alt="focus.name + ' · ' + screen.caption"
                  class="aspect-video w-full object-contain"
                  loading="lazy"
                />
              </button>
              <figcaption class="mt-2 text-sm text-muted">
                {{ screen.caption }}
              </figcaption>
            </figure>
          </div>
          <ul class="list-disc space-y-2 pl-5">
            <li v-for="point in focus.points" :key="point">{{ point }}</li>
          </ul>
          <p v-if="'watch' in focus">
            <strong>Watch for: </strong>{{ focus.watch }}
          </p>
          <template v-else
            ><p><strong>Why it closed: </strong>{{ focus.why }}</p>
            <p class="text-sm text-muted">{{ focus.credit }}</p></template
          >
          <p v-if="'site' in focus">{{ focus.site }}</p>
        </article>
      </div>
      <UButton v-else color="neutral" variant="outline" @click="reset"
        >Show all references</UButton
      >
    </section>
    <footer
      class="grid grid-cols-1 gap-6 border-t border-default pt-6 md:grid-cols-2"
    >
      <section v-for="note in data.notes" :key="note.title">
        <h2 class="mb-3 text-xl font-semibold text-highlighted">
          {{ note.title }}
        </h2>
        <ul class="list-disc space-y-2 pl-5">
          <li v-for="item in note.items" :key="item">{{ item }}</li>
        </ul>
      </section>
    </footer>
    <dialog
      ref="viewer"
      class="fixed inset-0 m-auto max-h-[94vh] max-w-[96vw] rounded-lg bg-default p-4 text-default backdrop:bg-black/70"
      @click.self="viewer?.close()"
    >
      <div class="mb-3 flex items-center justify-between gap-3">
        <span>{{ zoom?.caption }}</span
        ><UButton
          aria-label="Close image"
          icon="i-lucide-x"
          color="neutral"
          variant="outline"
          @click="viewer?.close()"
        />
      </div>
      <img
        v-if="zoom"
        :src="images[zoom.file]"
        :alt="zoom.caption"
        class="max-h-[80vh] max-w-full object-contain"
      />
    </dialog>
  </main>
</template>
