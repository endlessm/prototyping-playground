<!-- @studio-id cfcn3098xt84mr6c -->
<!-- Three columns: each student stands at the top of their column, portrait beside name and university, with their words below and the columns divided by the page's lines. -->
<script setup lang="ts">
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { createAccount } from '../_kit/actions'
import { heroChoices } from '../_kit/tokens'
import { highlight, lede, portraitMax, quotes, title } from '../_student-quotes/content'
</script>

<template>
  <KitSection lines glow="sides" :tints="heroChoices.map((c) => c.accent)" :strength="0.35">
    <SectionHeading :title="title" :highlight="highlight" :lede="lede" align="center" />

    <ul class="sq1-columns">
      <li v-for="item in quotes" :key="item.id" class="sq1-column" :style="{ '--sq1-accent': item.tone.accent, '--sq1-ink': item.tone.ink, '--sq1-soft': item.tone.soft }">
        <figure class="sq1-figure">
          <figcaption class="sq1-person">
            <img
              class="sq1-portrait"
              :src="item.portrait"
              :alt="`Portrait of ${item.name}`"
              :width="portraitMax"
              :height="portraitMax"
            />
            <span class="sq1-who">
              <span class="sq1-name">{{ item.name }}</span>
              <span class="sq1-school">{{ item.school }}</span>
            </span>
          </figcaption>
          <blockquote class="sq1-quote">
            <UIcon name="i-lucide-quote" class="sq1-mark" aria-hidden="true" />
            <p>{{ item.quote }}</p>
          </blockquote>
        </figure>
      </li>
    </ul>

    <div class="sq1-actions">
      <SectionActions :actions="[createAccount]" align="center" />
    </div>
  </KitSection>
</template>

<style scoped>
.sq1-columns {
  display: grid;
  margin: 48px 0 0;
  padding: 0;
  list-style: none;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-lg);
  overflow: hidden;
  background: #fff;
}

.sq1-column + .sq1-column {
  border-top: 1px solid var(--kit-line-strong);
}

.sq1-figure {
  display: flex;
  flex-direction: column;
  height: 100%;
  margin: 0;
}

.sq1-person {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 20px;
  border-bottom: 1px solid color-mix(in srgb, var(--sq1-accent) 28%, #fff);
  background: color-mix(in srgb, var(--sq1-accent) 11%, #fff);
}

.sq1-portrait {
  flex: none;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow:
    0 0 0 3px #fff,
    0 0 0 5px var(--sq1-accent);
}

.sq1-who {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.sq1-name {
  color: var(--kit-ink);
  font-family: var(--font-heading);
  font-size: 18px;
  font-weight: 700;
  line-height: 1.3;
}

.sq1-school {
  color: var(--sq1-ink);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.35;
}

.sq1-mark {
  width: 28px;
  height: 28px;
  color: var(--sq1-accent);
}

.sq1-quote {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 0;
  padding: 22px 20px 28px;
}

.sq1-quote p {
  margin: 0;
  color: var(--kit-ink);
  font-family: var(--font-heading);
  font-size: 19px;
  font-weight: 500;
  line-height: 1.5;
  text-wrap: pretty;
}

.sq1-actions {
  margin-top: 40px;
}

@container kit-section (min-width: 640px) {
  .sq1-portrait {
    width: 64px;
    height: 64px;
  }
}

/* Side by side: three columns divided by upright lines, each student at the top of their own. */
@container kit-section (min-width: 1024px) {
  .sq1-columns {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin-top: 64px;
  }

  .sq1-person {
    padding: 28px 32px;
  }

  .sq1-quote {
    gap: 18px;
    padding: 32px 32px 40px;
  }

  .sq1-column + .sq1-column {
    border-top: 0;
    border-left: 1px solid var(--kit-line-strong);
  }

  .sq1-quote p {
    font-size: 21px;
  }

  .sq1-actions {
    margin-top: 56px;
  }
}
</style>
