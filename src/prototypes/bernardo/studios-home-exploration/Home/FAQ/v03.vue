<!-- @studio-id b3dxbdjg35334wns -->
<!-- Every answer open at once in a grid of cards, nothing to click: each card leads with a small drawing of its answer, in the color of who asks it. -->
<script setup lang="ts">
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { createAccount } from '../_kit/actions'
import { heroChoices } from '../_kit/tokens'
import FaqAnswer from '../_faq/FaqAnswer.vue'
import FaqGist from '../_faq/FaqGist.vue'
import { askUs, faqs, highlight, lede, title, type Faq } from '../_faq/answers'

// Questions everyone asks take the page's warm neutral; the others take their hero choice's colour.
const neutral = { accent: '#a8a29e', ink: '#44403c', soft: '#f5f5f4' }
const tone = (faq: Faq) => heroChoices.find((choice) => choice.id === faq.group) ?? neutral
</script>

<template>
  <KitSection lines glow="sides" :tints="['#f43f5e', '#16a34a']" :strength="0.3">
    <SectionHeading :title="title" :highlight="highlight" :lede="lede" align="center" />

    <ul class="fq3-grid">
      <li
        v-for="faq in faqs"
        :key="faq.id"
        class="fq3-card"
        :style="{ '--fg-accent': tone(faq).accent, '--fg-ink': tone(faq).ink, '--fq3-soft': tone(faq).soft }"
      >
        <article class="fq3-article" :aria-labelledby="`fq3-q-${faq.id}`">
          <div v-if="faq.gist" class="fq3-gist">
            <FaqGist :gist="faq.gist" />
          </div>
          <div class="fq3-body">
            <h3 :id="`fq3-q-${faq.id}`" class="fq3-question">{{ faq.question }}</h3>
            <FaqAnswer :faq="faq" class="fq3-answer" />
          </div>
        </article>
      </li>
    </ul>

    <div class="fq3-actions">
      <SectionActions :actions="[createAccount, askUs]" align="center" />
    </div>
  </KitSection>
</template>

<style scoped>
.fq3-grid {
  display: grid;
  gap: 16px;
  margin: 48px 0 0;
  padding: 0;
  list-style: none;
}

.fq3-card {
  display: flex;
  min-width: 0;
}

.fq3-article {
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;
  padding: 12px 12px 20px;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-lg);
  background: #fff;
}

.fq3-gist {
  display: flex;
  min-height: 112px;
  flex-direction: column;
  justify-content: center;
  margin-bottom: 4px;
  padding: 16px;
  border-radius: var(--kit-radius-md);
  background: var(--fq3-soft);
}

.fq3-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fq3-question {
  margin: 0;
  padding-inline: 8px;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: 19px;
  font-weight: 800;
  line-height: 24px;
}

.fq3-answer {
  padding-inline: 8px;
  color: var(--ui-text-toned);
  font-size: 15px;
  line-height: 23px;
}

.fq3-actions {
  margin-top: 48px;
}

@container kit-section (min-width: 640px) {
  .fq3-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }

  /* Each card spans two rows of the grid (drawing, then question and answer), so questions line up across a row. */
  .fq3-card,
  .fq3-article {
    display: grid;
    grid-row: span 2;
    grid-template-rows: subgrid;
    row-gap: 12px;
  }
}

@container kit-section (min-width: 1024px) {
  .fq3-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
  }

  .fq3-answer {
    font-size: 14px;
    line-height: 22px;
  }
}

@container kit-section (min-width: 1280px) {
  .fq3-grid {
    gap: 24px;
  }
}
</style>
