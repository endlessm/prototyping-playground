<!-- @studio-id bbpa9za97bp0svrs -->
<!-- The page ends on one deep cobalt sheet: the links set large in white, and The Workshop's name huge in pale blue, cut by the bottom edge on purpose like the last credit running off the screen. -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import { papers } from '../_kit2/tokens'
import FooterLink from '../_footer/FooterLink.vue'
import Languages from '../_footer/r2-Languages.vue'
import { asu, columns, credit, help, legal } from '../_footer/links'

// The maker and the year share one line, so the studio is named once.
const year = new Date().getFullYear()

const ground = {
  '--ft5-ground': papers.cobalt.sheet,
  '--ft5-pale': papers.cobalt.fold,
  '--ft5-soft': papers.cobalt.paper,
}

// The name fills the column exactly: its width is measured once at 100px, then its size is set in container units,
// so it follows the section's width. Measured again when the heading font arrives.
const probe = ref<HTMLElement>()
const fit = ref(17)
let observer: ResizeObserver | undefined
// The name rises into place the first time the footer comes on screen, and stays there.
let seen = false
function arrived(onScreen: boolean) {
  if (onScreen) seen = true
  return seen
}
function measure() {
  const width = probe.value?.getBoundingClientRect().width
  if (width) fit.value = 10000 / width
}
onMounted(() => {
  measure()
  observer = new ResizeObserver(measure)
  if (probe.value) observer.observe(probe.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <Sheet v-slot="{ onScreen, reduced }" as="footer" space="tight" label="Footer" :ground="papers.cobalt.sheet">
    <div class="ft5" :style="ground">
      <nav class="ft5-columns" aria-label="Explore The Workshop">
        <div v-for="column in columns" :key="column.id">
          <h2 class="ft5-head">{{ column.label }}</h2>
          <ul class="ft5-links">
            <li v-for="link in column.links" :key="link.label">
              <FooterLink :link="link" class="ft5-link" />
            </li>
          </ul>
        </div>
      </nav>

      <div class="ft5-fine">
        <div class="ft5-row">
          <h2 class="ft5-label">Support</h2>
          <ul class="ft5-list">
            <li v-for="link in help" :key="link.label"><FooterLink :link="link" class="ft5-small" /></li>
          </ul>
        </div>
        <div class="ft5-row">
          <h2 class="ft5-label">Policies</h2>
          <ul class="ft5-list">
            <li v-for="link in legal" :key="link.label"><FooterLink :link="link" class="ft5-small" /></li>
          </ul>
        </div>
        <div class="ft5-notes">
          <p>{{ asu.line }} {{ asu.disclaimer }}</p>
          <p>
            {{ credit.before }}<FooterLink :link="credit.link" class="ft5-inline" />{{ credit.middle
            }}<FooterLink :link="credit.license" class="ft5-inline" />{{ credit.after }}
          </p>
        </div>
        <div class="ft5-last">
          <p class="ft5-copy"><span class="sr-only">The Workshop, </span>by Endless Studios · © {{ year }}</p>
          <Languages />
        </div>
      </div>

      <div class="ft5-sign">
        <div class="ft5-crop" aria-hidden="true" :style="{ '--ft5-fit': fit }">
          <span class="ft5-mark" :class="{ 'ft5-up': reduced || arrived(onScreen) }">The Workshop</span>
        </div>
        <span ref="probe" class="ft5-probe" aria-hidden="true">The Workshop</span>
      </div>
    </div>
  </Sheet>
</template>

<style scoped>
.ft5 {
  display: grid;
  gap: 20px;
  padding-top: 8px;
  color: #fff;
}

.ft5-columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px 12px;
}

.ft5-head {
  margin: 0 0 2px;
  color: var(--ft5-pale);
  font-family: var(--font-heading);
  font-size: 18px;
  font-weight: 700;
  line-height: 22px;
}

.ft5-links {
  display: grid;
}

/* Support and policies wrap as lines of words, each still a full 44px target on a phone. */
.ft5-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0 20px;
}

.ft5-link {
  font-family: var(--font-heading);
  font-size: 17px;
  font-weight: 500;
  letter-spacing: -0.01em;
  line-height: 22px;
}

.ft5-fine {
  display: grid;
  gap: 10px 32px;
  padding-top: 16px;
  border-top: 1px solid color-mix(in srgb, var(--ft5-soft) 35%, transparent);
  color: var(--ft5-soft);
  font-size: 14px;
  line-height: 1.5;
}

.ft5-row {
  display: grid;
  gap: 4px;
}

.ft5-label {
  margin: 0;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
}

.ft5-small {
  font-size: 15px;
}

.ft5-small:hover,
.ft5-link:hover {
  color: #fff;
}

.ft5-notes {
  display: grid;
  gap: 8px;
}

.ft5-notes p {
  max-width: 62ch;
  margin: 0;
  line-height: 22px;
}

.ft5-notes .ft5-inline {
  display: inline;
  min-height: 0;
  text-decoration: underline;
  white-space: nowrap;
}

.ft5-last {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 24px;
}

.ft5-copy {
  margin: 0;
}

/* The name: as wide as the column, cut by the section's bottom edge a little below the middle of its small letters. */
.ft5-sign {
  position: relative;
  display: grid;
  /* On a phone the name runs to 8px from the screen's edges. */
  margin-inline: calc(8px - var(--kit-gutter));
  margin-bottom: calc(var(--kit-space) / -2);
  container: ft5-sign / inline-size;
}

.ft5-crop {
  /* Cuts only at the bottom, with three quarters of the capitals showing. The letters may reach past the box at the
     top and sides. */
  height: calc(var(--ft5-fit) * 1cqi * 0.67);
  clip-path: inset(-40% -4% 0 -4%);
}

.ft5-mark {
  display: block;
  color: var(--ft5-pale);
  font-family: var(--font-heading);
  font-size: calc(var(--ft5-fit) * 1cqi);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1;
  white-space: nowrap;
  transform: translateY(30%);
  transition: transform 600ms var(--k2-ease);
}

.ft5-up {
  transform: none;
}

.ft5-probe {
  position: absolute;
  top: 0;
  left: 0;
  font-family: var(--font-heading);
  font-size: 100px;
  font-weight: 700;
  letter-spacing: -0.03em;
  white-space: nowrap;
  visibility: hidden;
  pointer-events: none;
}

@container kit-section (min-width: 640px) {
  .ft5 {
    gap: 56px;
  }

  .ft5-link {
    font-size: 22px;
    line-height: 1.4;
  }

  .ft5-sign {
    margin-top: -16px;
    margin-inline: 0;
  }

  .ft5-columns {
    gap: 28px 16px;
  }

  .ft5-fine {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .ft5-row {
    display: flex;
    flex-wrap: wrap;
    grid-column: span 2;
    align-items: baseline;
    gap: 0 20px;
  }

  .ft5-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0 20px;
  }

  .ft5-notes {
    grid-column: 1 / -1;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 32px;
  }

  .ft5-notes p + p {
    max-width: 440px;
  }

  .ft5-last {
    grid-column: 1 / -1;
  }
}

@container kit-section (min-width: 1024px) {
  .ft5-columns {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 32px;
  }

  .ft5-link {
    font-size: 19px;
    line-height: 1.6;
  }

  /* The name leaves the column and runs to 32px from each edge of the screen. */
  .ft5-sign {
    margin-inline: calc((100cqi - 100%) / -2 + 32px);
  }
}

@container kit-section (min-width: 1200px) {
  .ft5-link {
    font-size: 24px;
    line-height: 1.5;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ft5-mark {
    transition: none;
  }
}
</style>
