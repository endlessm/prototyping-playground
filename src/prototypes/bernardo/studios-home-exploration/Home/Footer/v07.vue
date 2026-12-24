<!-- @studio-id qe8n0kqdz3hbmswg -->
<!-- The Workshop's name huge and cut by the bottom edge, on a light grey, its letters in the colours of the four ways in above it. -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import Sheet from '../_kit2/Sheet.vue'
import FooterLink from '../_footer/FooterLink.vue'
import Languages from '../_footer/r2-Languages.vue'
import { asu, columns, credit, help, legal } from '../_footer/links'

// The maker and the year share one line, so the studio is named once.
const year = new Date().getFullYear()

// The name fills the column exactly: its width is measured once at 100px, then its size is set in container units,
// so it follows the section's width. Measured again when the heading font arrives. Each letter takes the colour of
// the way in whose quarter of the width its middle falls in.
const name = 'The Workshop'
const probe = ref<HTMLElement>()
const fit = ref(17)
const paint = ref([...name].map(() => columns[0]!.accent))
let observer: ResizeObserver | undefined
// The name rises into place the first time the footer comes on screen, and stays there.
let seen = false
function arrived(onScreen: boolean) {
  if (onScreen) seen = true
  return seen
}
function measure() {
  if (!probe.value) return
  const { left, width } = probe.value.getBoundingClientRect()
  if (!width) return
  fit.value = 10000 / width
  paint.value = [...probe.value.children].map((letter) => {
    const box = letter.getBoundingClientRect()
    const part = Math.floor(((box.left + box.width / 2 - left) / width) * columns.length)
    return columns[Math.min(columns.length - 1, part)]!.accent
  })
}
onMounted(() => {
  measure()
  observer = new ResizeObserver(measure)
  if (probe.value) observer.observe(probe.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <Sheet v-slot="{ onScreen, reduced }" ground="#f3f4f6" as="footer" space="tight" label="Footer">
    <div class="ft7">
      <nav class="ft7-columns" aria-label="Explore The Workshop">
        <div v-for="column in columns" :key="column.id">
          <h2 class="ft7-head" :style="{ color: column.ink }">{{ column.label }}</h2>
          <ul class="ft7-links">
            <li v-for="link in column.links" :key="link.label">
              <FooterLink :link="link" class="ft7-link" />
            </li>
          </ul>
        </div>
      </nav>

      <div class="ft7-fine">
        <div class="ft7-row">
          <h2 class="ft7-label">Support</h2>
          <ul class="ft7-list">
            <li v-for="link in help" :key="link.label"><FooterLink :link="link" class="ft7-small" /></li>
          </ul>
        </div>
        <div class="ft7-row">
          <h2 class="ft7-label">Policies</h2>
          <ul class="ft7-list">
            <li v-for="link in legal" :key="link.label"><FooterLink :link="link" class="ft7-small" /></li>
          </ul>
        </div>
        <div class="ft7-notes">
          <p>{{ asu.line }} {{ asu.disclaimer }}</p>
          <p>
            {{ credit.before }}<FooterLink :link="credit.link" class="ft7-inline" />{{ credit.middle
            }}<FooterLink :link="credit.license" class="ft7-inline" />{{ credit.after }}
          </p>
        </div>
        <div class="ft7-last">
          <p class="ft7-copy"><span class="sr-only">The Workshop, </span>by Endless Studios · © {{ year }}</p>
          <Languages />
        </div>
      </div>

      <div class="ft7-sign">
        <div class="ft7-crop" aria-hidden="true" :style="{ '--ft7-fit': fit }">
          <span class="ft7-mark" :class="{ 'ft7-up': reduced || arrived(onScreen) }"
            ><span v-for="(letter, i) in name" :key="i" :style="{ color: paint[i] }">{{ letter }}</span></span
          >
        </div>
        <span ref="probe" class="ft7-probe" aria-hidden="true"
          ><span v-for="(letter, i) in name" :key="i">{{ letter }}</span></span
        >
      </div>
    </div>
  </Sheet>
</template>

<style scoped>
.ft7 {
  display: grid;
  gap: 20px;
  padding-top: 8px;
  color: var(--k2-ink);
}

.ft7-columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px 12px;
}

.ft7-head {
  margin: 0 0 2px;
  font-family: var(--font-heading);
  font-size: 18px;
  font-weight: 700;
  line-height: 22px;
}

.ft7-links {
  display: grid;
}

/* Support and policies wrap as lines of words, each still a full 44px target on a phone. */
.ft7-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0 20px;
}

.ft7-link {
  font-family: var(--font-heading);
  font-size: 17px;
  font-weight: 500;
  letter-spacing: -0.01em;
  line-height: 22px;
}

.ft7-fine {
  display: grid;
  gap: 10px 32px;
  padding-top: 16px;
  border-top: 1px solid var(--k2-rule);
  color: var(--k2-text);
  font-size: 14px;
  line-height: 1.5;
}

.ft7-row {
  display: grid;
  gap: 4px;
}

.ft7-label {
  margin: 0;
  color: var(--k2-ink);
  font-size: 14px;
  font-weight: 600;
}

.ft7-small {
  font-size: 15px;
}

.ft7-small:hover,
.ft7-link:hover {
  color: var(--k2-ink);
}

.ft7-notes {
  display: grid;
  gap: 8px;
}

.ft7-notes p {
  max-width: 62ch;
  margin: 0;
  line-height: 22px;
}

.ft7-notes .ft7-inline {
  display: inline;
  min-height: 0;
  text-decoration: underline;
  white-space: nowrap;
}

.ft7-last {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 24px;
}

.ft7-copy {
  margin: 0;
}

/* The name: as wide as the column, cut by the section's bottom edge a little below the middle of its small letters. */
.ft7-sign {
  position: relative;
  display: grid;
  /* On a phone the name runs to 8px from the screen's edges. */
  margin-inline: calc(8px - var(--kit-gutter));
  margin-bottom: calc(var(--kit-space) / -2);
  container: ft7-sign / inline-size;
}

.ft7-crop {
  /* Cuts only at the bottom, with three quarters of the capitals showing. The letters may reach past the box at the
     top and sides. */
  height: calc(var(--ft7-fit) * 1cqi * 0.67);
  clip-path: inset(-40% -4% 0 -4%);
}

.ft7-mark {
  display: block;
  font-family: var(--font-heading);
  font-size: calc(var(--ft7-fit) * 1cqi);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1;
  white-space: pre;
  transform: translateY(30%);
  transition: transform 600ms var(--k2-ease);
}

.ft7-up {
  transform: none;
}

.ft7-probe {
  position: absolute;
  top: 0;
  left: 0;
  font-family: var(--font-heading);
  font-size: 100px;
  font-weight: 700;
  letter-spacing: -0.03em;
  white-space: pre;
  visibility: hidden;
  pointer-events: none;
}

@container kit-section (min-width: 640px) {
  .ft7 {
    gap: 56px;
  }

  .ft7-link {
    font-size: 22px;
    line-height: 1.4;
  }

  .ft7-sign {
    margin-top: -16px;
    margin-inline: 0;
  }

  .ft7-columns {
    gap: 28px 16px;
  }

  .ft7-fine {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .ft7-row {
    display: flex;
    flex-wrap: wrap;
    grid-column: span 2;
    align-items: baseline;
    gap: 0 20px;
  }

  .ft7-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0 20px;
  }

  .ft7-notes {
    grid-column: 1 / -1;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 32px;
  }

  .ft7-notes p + p {
    max-width: 440px;
  }

  .ft7-last {
    grid-column: 1 / -1;
  }
}

@container kit-section (min-width: 1024px) {
  .ft7-columns {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 32px;
  }

  .ft7-link {
    font-size: 19px;
    line-height: 1.6;
  }

  /* The name leaves the column and runs to 32px from each edge of the screen. */
  .ft7-sign {
    margin-inline: calc((100cqi - 100%) / -2 + 32px);
  }
}

@container kit-section (min-width: 1200px) {
  .ft7-link {
    font-size: 24px;
    line-height: 1.5;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ft7-mark {
    transition: none;
  }
}
</style>
