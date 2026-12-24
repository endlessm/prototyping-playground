<!-- @studio-id vckysf8jz3wtdrna -->
<!-- Three wide color bands stacked down the page, one per student: the words in large type, the person beside them. -->
<script setup lang="ts">
import KitContainer from '../_kit/KitContainer.vue'
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { createAccount } from '../_kit/actions'
import { heroChoices } from '../_kit/tokens'
import { highlight, lede, portraitMax, quotes, title } from '../_student-quotes/content'
</script>

<template>
  <KitSection lines bleed glow="top" :tints="heroChoices.map((c) => c.accent)" :strength="0.3">
    <KitContainer>
      <SectionHeading :title="title" :highlight="highlight" :lede="lede" />
    </KitContainer>

    <ul class="sq2-bands">
      <li
        v-for="item in quotes"
        :key="item.id"
        class="sq2-band"
        :style="{ '--sq2-accent': item.tone.accent, '--sq2-ink': item.tone.ink }"
      >
        <KitContainer>
          <figure class="sq2-figure">
            <figcaption class="sq2-person">
              <img
                class="sq2-portrait"
                :src="item.portrait"
                :alt="`Portrait of ${item.name}`"
                :width="portraitMax"
                :height="portraitMax"
              />
              <span class="sq2-who">
                <span class="sq2-name">{{ item.name }}</span>
                <span class="sq2-school">{{ item.school }}</span>
              </span>
            </figcaption>
            <blockquote class="sq2-quote">
              <p>
                <span class="sq2-open" aria-hidden="true">“</span>{{ item.quote }}<span
                  class="sq2-close"
                  aria-hidden="true"
                  >”</span
                >
              </p>
            </blockquote>
          </figure>
        </KitContainer>
      </li>
    </ul>

    <KitContainer>
      <div class="sq2-actions">
        <SectionActions :actions="[createAccount]" />
      </div>
    </KitContainer>
  </KitSection>
</template>

<style scoped>
.sq2-bands {
  margin: 48px 0 0;
  padding: 0;
  list-style: none;
}

.sq2-band {
  position: relative;
  padding-block: 36px;
  background: color-mix(in srgb, var(--sq2-accent) 13%, #fff);
}

.sq2-band + .sq2-band {
  border-top: 1px solid color-mix(in srgb, var(--sq2-accent) 30%, #fff);
}

.sq2-figure {
  display: flex;
  flex-direction: column;
  gap: 22px;
  margin: 0;
}

.sq2-person {
  display: flex;
  align-items: center;
  gap: 14px;
}

.sq2-portrait {
  flex: none;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow:
    0 0 0 3px #fff,
    0 0 0 5px var(--sq2-accent);
}

.sq2-who {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.sq2-name {
  color: var(--kit-ink);
  font-family: var(--font-heading);
  font-size: 18px;
  font-weight: 700;
  line-height: 1.3;
}

.sq2-school {
  color: color-mix(in srgb, var(--sq2-ink) 85%, #000);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.35;
}

.sq2-quote {
  margin: 0;
}

.sq2-quote p {
  margin: 0;
  color: var(--kit-ink);
  font-family: var(--font-heading);
  font-size: 24px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.3;
  text-wrap: pretty;
}

.sq2-open,
.sq2-close {
  color: var(--sq2-ink);
}

.sq2-actions {
  margin-top: 48px;
}

@container kit-section (min-width: 640px) {
  .sq2-band {
    padding-block: 48px;
  }

  .sq2-portrait {
    width: 64px;
    height: 64px;
  }

  .sq2-quote p {
    font-size: 30px;
  }

  /* The opening mark hangs in the margin, so the words line up on the left, in a box a little wider than the mark
     so it never touches the first letter. */
  .sq2-open {
    display: inline-block;
    width: 0.52em;
    margin-left: -0.52em;
  }
}

/* Wide: the person on the left, the words large on the right, every band on the same two columns. */
@container kit-section (min-width: 1024px) {
  .sq2-bands {
    margin-top: 64px;
  }

  .sq2-band {
    padding-block: 64px;
  }

  .sq2-figure {
    display: grid;
    grid-template-columns: 300px minmax(0, 1fr);
    align-items: start;
    gap: 48px;
  }

  .sq2-person {
    order: -1;
    padding-top: 6px;
  }

  .sq2-quote p {
    max-width: 30ch;
    font-size: 40px;
    line-height: 1.22;
  }

  .sq2-actions {
    margin-top: 64px;
  }
}
</style>
