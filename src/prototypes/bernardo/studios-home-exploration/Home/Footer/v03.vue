<!-- @studio-id x4h3m1s9k12ycata -->
<!-- Threadbare's village as a green horizon whose ground becomes the band of links, the way IKEA's drawing turns into its footer. -->
<script setup lang="ts">
import logo from '~/assets/images/logo-endless-studios-orange.svg'
import KitContainer from '../_kit/KitContainer.vue'
import KitSection from '../_kit/KitSection.vue'
import FooterChoice from '../_footer/FooterChoice.vue'
import FooterLink from '../_footer/FooterLink.vue'
import HorizonPiece from '../_footer/HorizonPiece.vue'
import LanguageSwitch from '../_footer/LanguageSwitch.vue'
import { far, horizonHeight, near, tones } from '../_footer/horizon'
import { asu, columns, copyright, credit, help, home, legal, safety } from '../_footer/links'

const fine = legal.filter((link) => link !== safety)
</script>

<template>
  <KitSection as="footer" bleed space="none" label="Footer">
    <div class="ft3" :style="{ '--ft3-near': tones.near, '--ft3-height': horizonHeight }">
      <div class="ft3-horizon" aria-hidden="true">
        <HorizonPiece v-for="(piece, index) in far" :key="`far-${index}`" :piece="piece" />
        <HorizonPiece v-for="(piece, index) in near" :key="`near-${index}`" :piece="piece" />
      </div>

      <div class="ft3-band">
        <KitContainer>
          <div class="ft3-top">
            <FooterLink :link="home" class="ft3-logo">
              <img :src="logo" alt="Endless Studios" width="132" height="39" />
            </FooterLink>
            <nav aria-label="Footer">
              <ul class="ft3-row">
                <!-- The four ways in do what they do in the top bar: set the hero's choice and go up to it. -->
                <li v-for="way in columns" :key="way.id">
                  <FooterChoice :id="way.id" :label="way.label" class="ft3-link" />
                </li>
                <li v-for="link in help" :key="link.label">
                  <FooterLink :link="link" class="ft3-link" />
                </li>
              </ul>
            </nav>
          </div>
        </KitContainer>
      </div>

      <div class="ft3-base">
        <KitContainer>
          <div class="ft3-legal">
            <ul class="ft3-fine">
              <li>
                <FooterLink :link="safety" class="ft3-safety">
                  <UIcon name="i-lucide-shield-check" class="ft3-shield" aria-hidden="true" />
                  {{ safety.label }}
                </FooterLink>
              </li>
              <li v-for="link in fine" :key="link.label">
                <FooterLink :link="link" class="ft3-small" />
              </li>
              <li class="ft3-copy">{{ copyright }}</li>
            </ul>
            <LanguageSwitch class="ft3-lang" />
            <p class="ft3-asu">{{ asu.line }} {{ asu.disclaimer }}</p>
            <p class="ft3-asu ft3-credit">
              {{ credit.before }}<FooterLink :link="credit.link" class="ft3-credit-link" />{{ credit.middle }}<FooterLink :link="credit.license" class="ft3-credit-link" />{{ credit.after }}
            </p>
          </div>
        </KitContainer>
      </div>
    </div>
  </KitSection>
</template>

<style scoped>
.ft3 {
  --ft3-px: 1px;
  display: flex;
  flex-direction: column;
}

.ft3-horizon {
  position: relative;
  height: calc(var(--ft3-height) * var(--ft3-px));
  margin-top: 40px;
  overflow: hidden;
}

/* The band is the near pieces' own colour, so the horizon runs straight into it. White on it is 7.1:1. */
.ft3-band {
  padding-block: 28px 32px;
  background: var(--ft3-near);
  color: #fff;
}

.ft3-top {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ft3-logo {
  align-self: flex-start;
}

.ft3-logo img {
  display: block;
  width: 132px;
  height: auto;
}

.ft3-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 16px;
}

.ft3-link {
  font-size: 16px;
  font-weight: 600;
}

/* The ground under the band: a deeper green for the fine print. #dcfce7 on it is 10:1. */
.ft3-base {
  padding-block: 20px 28px;
  background: #0f3d22;
  color: #dcfce7;
}

.ft3-legal {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px 24px;
}

.ft3-fine {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 20px;
}

.ft3-small,
.ft3-copy,
.ft3-safety {
  font-size: 13px;
}

.ft3-copy {
  display: inline-flex;
  align-items: center;
  min-height: 28px;
}

.ft3-safety {
  color: #fff;
  font-weight: 600;
}

.ft3-shield {
  width: 16px;
  height: 16px;
  color: #86efac;
}

.ft3-asu {
  flex: 1 1 100%;
  max-width: 72ch;
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
}

/* The art credit: a link inside a sentence, so it reads as text and keeps the line's height. */
.ft3-credit .ft3-credit-link {
  display: inline;
  min-height: 0;
  text-decoration: underline;
}

@container kit-section (max-width: 639px) {
  .ft3-fine {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 16px;
    width: 100%;
  }

  .ft3-fine > li:first-child,
  .ft3-copy {
    grid-column: 1 / -1;
  }
}

@container kit-section (min-width: 640px) {
  .ft3-row {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 28px;
  }

  .ft3-horizon {
    margin-top: 56px;
  }
}

@container kit-section (min-width: 1024px) {
  .ft3-top {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}
</style>
