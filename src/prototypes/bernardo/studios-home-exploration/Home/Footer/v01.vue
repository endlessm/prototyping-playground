<!-- @studio-id hpsv5hxy02keg4d7 -->
<!-- Joana's short footer: the logo and one row of links, then one legal row with the language and the ASU note, on her warm dark. -->
<script setup lang="ts">
import logo from '~/assets/images/logo-endless-studios-orange.svg'
import KitSection from '../_kit/KitSection.vue'
import FooterChoice from '../_footer/FooterChoice.vue'
import FooterLink from '../_footer/FooterLink.vue'
import LanguageSwitch from '../_footer/LanguageSwitch.vue'
import { asu, columns, copyright, credit, help, home, legal, safety } from '../_footer/links'

const fine = legal.filter((link) => link !== safety)
</script>

<template>
  <KitSection as="footer" tone="none" space="tight" label="Footer" :style="{ background: '#0c0a09' }">
    <div class="ft1-inner">
      <div class="ft1-top">
        <FooterLink :link="home" class="ft1-logo">
          <img :src="logo" alt="Endless Studios" width="124" height="36" />
        </FooterLink>
        <nav aria-label="Footer">
          <ul class="ft1-row">
            <!-- The four ways in do what they do in the top bar: set the hero's choice and go up to it. -->
            <li v-for="way in columns" :key="way.id">
              <FooterChoice :id="way.id" :label="way.label" class="ft1-link" />
            </li>
            <li v-for="link in help" :key="link.label">
              <FooterLink :link="link" class="ft1-link" />
            </li>
          </ul>
        </nav>
      </div>

      <div class="ft1-legal">
        <ul class="ft1-fine">
          <li>
            <FooterLink :link="safety" class="ft1-safety">
              <UIcon name="i-lucide-shield-check" class="ft1-shield" aria-hidden="true" />
              {{ safety.label }}
            </FooterLink>
          </li>
          <li v-for="link in fine" :key="link.label">
            <FooterLink :link="link" class="ft1-link" />
          </li>
          <li class="ft1-copy">{{ copyright }}</li>
        </ul>
        <LanguageSwitch class="ft1-lang" />
        <p class="ft1-asu">{{ asu.line }} {{ asu.disclaimer }}</p>
        <p class="ft1-asu ft1-credit">
          {{ credit.before }}<FooterLink :link="credit.link" class="ft1-credit-link" />{{ credit.middle }}<FooterLink :link="credit.license" class="ft1-credit-link" />{{ credit.after }}
        </p>
      </div>
    </div>
  </KitSection>
</template>

<style scoped>
/* Joana's warm dark: stone, not midnight. Muted text is stone-400 (8:1 on stone-950). */
.ft1-inner {
  color: #a8a29e;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.ft1-top {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ft1-logo {
  align-self: flex-start;
}

.ft1-logo img {
  display: block;
  width: 124px;
  height: auto;
}

.ft1-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 16px;
}

.ft1-link {
  font-size: 15px;
}

.ft1-link:hover,
.ft1-safety:hover {
  color: #fafaf9;
}

.ft1-legal {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px 24px;
  padding-top: 20px;
  border-top: 1px solid #292524;
}

.ft1-fine {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 20px;
  font-size: 13px;
}

.ft1-fine .ft1-link {
  font-size: 13px;
}

.ft1-safety {
  color: #fafaf9;
  font-weight: 500;
}

.ft1-shield {
  width: 16px;
  height: 16px;
  color: #ff8a3d;
}

.ft1-copy {
  display: inline-flex;
  align-items: center;
  min-height: 28px;
}

.ft1-lang {
  color: #d6d3d1;
}

.ft1-asu {
  flex: 1 1 100%;
  max-width: 72ch;
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
}

/* The art credit: a link inside a sentence, so it reads as text and keeps the line's height. */
.ft1-credit .ft1-credit-link {
  display: inline;
  min-height: 0;
  text-decoration: underline;
}

@container kit-section (min-width: 640px) {
  .ft1-row {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 24px;
  }

  .ft1-link {
    font-size: 14px;
  }
}

@container kit-section (min-width: 1024px) {
  .ft1-top {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}
</style>
