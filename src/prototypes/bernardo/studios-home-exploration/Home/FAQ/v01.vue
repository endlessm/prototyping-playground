<!-- @studio-id kt980qrg774da3rc -->
<!-- Heading and actions held on the left while the eight questions open on the right, the price open first. -->
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { createAccount } from '../_kit/actions'
import { heroChoices } from '../_kit/tokens'
import FaqAnswer from '../_faq/FaqAnswer.vue'
import { askUs, faqs, highlight, lede, title, type Faq } from '../_faq/answers'

const tone = (faq: Faq) => heroChoices.find((choice) => choice.id === faq.group) ?? null

const items = faqs.map((faq) => ({ label: faq.question, value: faq.id, faq }))

// Nuxt UI draws each question's header as a div: name it a heading, as the accordion pattern asks, so screen
// readers can move from question to question. The button inside keeps its own role.
const list = ref<HTMLElement>()
onMounted(() => {
  list.value?.querySelectorAll('[data-slot="header"]').forEach((header) => {
    header.setAttribute('role', 'heading')
    header.setAttribute('aria-level', '3')
  })
})
</script>

<template>
  <KitSection lines glow="left" :tints="['#ff6900', '#3b82f6']" :strength="0.35">
    <div class="fq1-layout">
      <div class="fq1-aside">
        <div class="fq1-head">
          <SectionHeading :title="title" :highlight="highlight" :lede="lede" />
        </div>
        <div class="fq1-actions">
          <SectionActions :actions="[createAccount, askUs]" />
        </div>
      </div>

      <div ref="list" class="fq1-list">
        <UAccordion
          :items="items"
          type="multiple"
          :default-value="['free']"
          :unmount-on-hide="false"
          trailing-icon="i-lucide-plus"
          :ui="{
            item: 'fq1-item border-b border-[var(--kit-line-strong)] last:border-b-0',
            trigger:
              'fq1-trigger gap-4 py-5 px-5 text-base font-semibold text-highlighted cursor-pointer rounded-[var(--kit-radius-md)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#c2410c]',
            label: 'text-[17px] leading-6',
            content:
              'data-[state=open]:animate-none data-[state=closed]:animate-none',
            body: 'fq1-body px-5 pb-6 ps-[76px] text-[15px] leading-6 text-toned',
            trailingIcon:
              'size-5 text-muted group-data-[state=open]:rotate-45 group-data-[state=open]:text-highlighted',
          }"
        >
          <template #leading="{ item }">
            <span
              class="fq1-icon"
              :style="{
                '--fq1-soft': tone(item.faq)?.soft ?? '#f4f4f5',
                '--fq1-ink': tone(item.faq)?.ink ?? '#3f3f46',
              }"
              aria-hidden="true"
            >
              <UIcon :name="item.faq.icon" class="size-5" />
            </span>
          </template>
          <template #body="{ item }">
            <FaqAnswer :faq="item.faq" class="fq1-answer" />
          </template>
        </UAccordion>
      </div>
    </div>
  </KitSection>
</template>

<style scoped>
.fq1-layout {
  display: grid;
  gap: 40px;
}

/* On a phone the heading, the list and the actions stack in reading order: the actions end the section. */
.fq1-aside {
  display: contents;
}

.fq1-head {
  order: 1;
}

.fq1-list {
  order: 2;
  min-width: 0;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-lg);
  background: #fff;
  overflow: hidden;
}

.fq1-actions {
  order: 3;
}

.fq1-icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--kit-radius-md);
  background: var(--fq1-soft);
  color: var(--fq1-ink);
}

.fq1-answer {
  max-width: 60ch;
  animation: fq1-rise 220ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

@keyframes fq1-rise {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .fq1-answer {
    animation: none;
  }
}

@container kit-section (max-width: 639px) {
  .fq1-list :deep(.fq1-trigger) {
    padding-inline: 16px;
    gap: 12px;
  }

  .fq1-list :deep(.fq1-body) {
    padding-inline: 16px;
  }

  .fq1-icon {
    width: 36px;
    height: 36px;
  }

}

@container kit-section (min-width: 1024px) {
  .fq1-layout {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    align-items: start;
    gap: 64px;
  }

  .fq1-aside {
    position: sticky;
    top: 96px;
    display: flex;
    flex-direction: column;
    gap: 32px;
  }
}
</style>
