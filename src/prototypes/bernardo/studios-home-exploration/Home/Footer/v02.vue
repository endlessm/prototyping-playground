<!-- @studio-id e9d579h1xwrrq7sw -->
<!-- Four ways in, Learn, Teach, Play and Contribute, each over its own color of a very large Endless Studios word mark. -->
<script setup lang="ts">
import KitSection from '../_kit/KitSection.vue'
import FitWordmark from '../_footer/FitWordmark.vue'
import FooterLink from '../_footer/FooterLink.vue'
import LanguageSwitch from '../_footer/LanguageSwitch.vue'
import { asu, columns, copyright, credit, help, legal, safety } from '../_footer/links'

const fine = [...legal.filter((link) => link !== safety), ...help]
// The word mark takes the four choices' colours in the columns' order, so each colour sits under its own column.
const colors = columns.map((column) => column.accent)
</script>

<template>
  <KitSection as="footer" tone="tint" :tints="['#78716c']" space="tight" label="Footer">
    <div class="ft2">
      <nav class="ft2-columns" aria-label="Footer">
        <div v-for="column in columns" :key="column.id" class="ft2-column">
          <h2 class="ft2-head" :style="{ color: column.ink }">
            <span class="ft2-chip" :style="{ background: column.soft, color: column.ink }">
              <UIcon :name="column.icon" class="ft2-icon" aria-hidden="true" />
            </span>
            {{ column.label }}
          </h2>
          <ul class="ft2-links">
            <li v-for="link in column.links" :key="link.label">
              <FooterLink :link="link" class="ft2-link" />
            </li>
          </ul>
        </div>
      </nav>

      <FitWordmark class="ft2-mark" text="Endless Studios" :colors="colors" />

      <div class="ft2-legal">
        <ul class="ft2-fine">
          <li>
            <FooterLink :link="safety" class="ft2-safety">
              <UIcon name="i-lucide-shield-check" class="ft2-shield" aria-hidden="true" />
              {{ safety.label }}
            </FooterLink>
          </li>
          <li v-for="link in fine" :key="link.label">
            <FooterLink :link="link" class="ft2-link" />
          </li>
          <li class="ft2-copy">{{ copyright }}</li>
        </ul>
        <LanguageSwitch class="ft2-lang" />
        <p class="ft2-asu">{{ asu.line }} {{ asu.disclaimer }}</p>
        <p class="ft2-asu ft2-credit">
          {{ credit.before }}<FooterLink :link="credit.link" class="ft2-credit-link" />{{ credit.middle }}<FooterLink :link="credit.license" class="ft2-credit-link" />{{ credit.after }}
        </p>
      </div>
    </div>
  </KitSection>
</template>

<style scoped>
.ft2 {
  display: flex;
  flex-direction: column;
  gap: 40px;
  color: var(--kit-text);
}

.ft2-columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px 16px;
  padding-top: 8px;
}

.ft2-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 8px;
  font-family: var(--font-heading);
  font-size: 18px;
  font-weight: 800;
}

.ft2-chip {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: var(--kit-radius-sm);
}

.ft2-icon {
  width: 18px;
  height: 18px;
}

.ft2-links {
  display: flex;
  flex-direction: column;
}

.ft2-link {
  font-size: 15px;
}

.ft2-link:hover,
.ft2-safety:hover {
  color: var(--kit-ink);
}

.ft2-mark {
  margin-top: 8px;
}

.ft2-legal {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px 24px;
  padding-top: 20px;
  border-top: 1px solid var(--kit-line-strong);
  color: var(--kit-muted);
}

.ft2-fine {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 20px;
}

.ft2-fine .ft2-link,
.ft2-copy,
.ft2-safety {
  font-size: 13px;
}

.ft2-copy {
  display: inline-flex;
  align-items: center;
  min-height: 28px;
}

.ft2-safety {
  color: var(--kit-ink);
  font-weight: 600;
}

.ft2-shield {
  width: 16px;
  height: 16px;
  color: #15803d;
}

.ft2-lang {
  color: var(--kit-text);
}

.ft2-asu {
  flex: 1 1 100%;
  max-width: 72ch;
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
}

/* The art credit: a link inside a sentence, so it reads as text and keeps the line's height. */
.ft2-credit .ft2-credit-link {
  display: inline;
  min-height: 0;
  text-decoration: underline;
}

@container kit-section (max-width: 639px) {
  .ft2-fine {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 16px;
    width: 100%;
  }

  .ft2-copy {
    grid-column: 1 / -1;
  }
}

@container kit-section (min-width: 1024px) {
  .ft2-columns {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 32px;
  }

  .ft2 {
    gap: 48px;
  }
}
</style>
