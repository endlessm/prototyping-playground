<!-- @studio-id kbr3v803zt4rcggk -->
<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import SafeArtwork from '../../_hero04/shared/SafeArtwork.vue'
import { patches, links } from '../../_community05/lead/proof'
const pick = ref(1)
const active = computed(() => (patches[pick.value] ? pick.value : 0))
const patch = computed(() => patches[active.value])
const previews = reactive<Record<string, boolean>>({})
const played = computed(
  () => !!patch.value && previews[patch.value.id] === true,
)
const withMotion = ref(false)
function select(i: number) {
  if (i === pick.value) return
  pick.value = i
  withMotion.value = false
}
function demo(event: MouseEvent) {
  if (!patch.value) return
  withMotion.value = event.detail > 0
  previews[patch.value.id] = true
}
function reset() {
  if (!patch.value) return
  withMotion.value = false
  previews[patch.value.id] = false
}
</script>
<script lang="ts">
export const system = { user: null, shell: true }
</script>

<template>
  <div class="margins" :style="{ '--scene': patch?.tone ?? '#e6cda8' }">
    <div class="edition envelope">
      <span>Endless Studios · Field Guide</span
      ><span>THREADBARE / ISSUE 01</span
      ><a :href="links.book" target="_blank" rel="noopener noreferrer"
        >Read the official feature <UIcon name="i-lucide-arrow-up-right"
      /></a>
    </div>
    <section class="heading envelope" aria-labelledby="field-title">
      <div>
        <small>THE WORK INSIDE THE GAME</small>
        <h1 id="field-title">It took a lot<br />of little things.</h1>
      </div>
      <div class="manifest">
        <p>
          That cat didn’t animate itself. Meet the makers behind small, real
          changes to Threadbare.
        </p>
        <a
          v-if="patch"
          :href="patch.url"
          target="_blank"
          rel="noopener noreferrer"
          >Open a credited contribution <UIcon name="i-lucide-arrow-up-right"
        /></a>
      </div>
    </section>

    <section
      v-if="patch"
      class="folio envelope"
      aria-label="Credited contributions in Threadbare"
    >
      <nav class="toc" aria-label="Choose a real contribution">
        <span>IN THIS ISSUE</span>
        <button
          v-for="(p, i) in patches"
          :key="p.id"
          :aria-pressed="active === i"
          @click="select(i)"
        >
          <span
            ><b>0{{ i + 1 }}</b
            ><strong>{{ p.kind }}</strong></span
          ><UIcon name="i-lucide-arrow-right" />
        </button>
      </nav>
      <div class="patch">
        <div class="artboard">
          <div class="scenemeta">
            <span>FIG. 0{{ active + 1 }} / PRACTICE DIAGRAM</span
            ><span>{{ played ? 'AFTER' : 'BEFORE' }}</span>
          </div>
          <div
            class="render"
            :class="['for-' + patch.id, { played, move: withMotion }]"
            aria-hidden="true"
          >
            <div class="terrain" />
            <div class="haze" />
            <div class="object" :key="patch.id">
              <UIcon :name="patch.icon" />
            </div>
            <div class="response">
              <template v-if="patch.id === 'trail'"
                ><span /><span /><span
              /></template>
              <template v-else-if="patch.id === 'animal'"
                ><UIcon name="i-lucide-heart"
              /></template>
              <template v-else-if="patch.id === 'zones'"
                ><span>Frays End</span></template
              >
              <template v-else><UIcon name="i-lucide-signpost" /></template>
            </div>
          </div>
          <div class="playbar">
            <button @click="demo" :aria-pressed="played">
              {{ patch.control }} <UIcon name="i-lucide-play" /></button
            ><button v-if="played" class="plain" @click="reset">
              Show before
            </button>
          </div>
          <p class="state" role="status">
            {{ played ? patch.after : patch.before }}
          </p>
        </div>
        <article class="page" aria-live="polite">
          <div class="paper-label">
            <span>ACTUAL GAME CHANGE</span><span>NO. {{ patch.num }}</span>
          </div>
          <h2>{{ patch.headline }}</h2>
          <p>{{ patch.detail }}</p>
          <div class="paper-art">
            <SafeArtwork :src="patch.art" alt="" ratio="1 / 1" /><span>{{
              patch.kind
            }}</span>
          </div>
          <div class="by">
            <small>CONTRIBUTED BY</small><strong>{{ patch.credit }}</strong>
          </div>
          <a :href="patch.url" target="_blank" rel="noopener noreferrer"
            >See the merged work <UIcon name="i-lucide-arrow-up-right"
          /></a>
        </article>
      </div>
    </section>

    <section class="credits envelope">
      <div>
        <small>YOUR TURN</small>
        <h2>Make one small thing better.</h2>
        <p>
          Start with the game. Find one detail you would change, then see how
          contributors work with the maintainers.
        </p>
      </div>
      <div class="links">
        <a :href="links.game" target="_blank" rel="noopener noreferrer"
          >Play Threadbare <UIcon name="i-lucide-arrow-up-right"
        /></a>
        <a
          href="https://access.endlessstudios.com/workshop"
          target="_blank"
          rel="noopener noreferrer"
          >Explore the Workshop <UIcon name="i-lucide-arrow-up-right"
        /></a>
        <a :href="links.challenge" target="_blank" rel="noopener noreferrer"
          >See what ASU learners made in Endstar
          <UIcon name="i-lucide-arrow-up-right"
        /></a>
      </div>
    </section>
  </div>
</template>
<style scoped src="../../_community05/lead/margins.css"></style>
