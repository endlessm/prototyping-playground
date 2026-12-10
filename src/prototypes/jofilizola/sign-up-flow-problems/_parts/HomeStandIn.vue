<script setup lang="ts">
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import AccessCode from '~/components/shared/AccessCode.vue'
import { AFTER, pick, type L } from './copy'

// The app's home page, reduced to what the code problems need: the Access Code card in the right column, where the
// home page has it (pages/index.vue). The feed and the rest of the page are left out. Before, the card shows the app's
// strings; After, the doc's proposed copy from the Joining table.
defineProps<{ after?: boolean }>()
defineEmits<{ open: [] }>()
const { locale } = useI18n()
const t = (s: L) => pick(s, locale.value)
</script>

<template>
  <AppSimplePage>
    <div class="grid grid-cols-12 gap-6">
      <section class="col-span-12 lg:col-span-9">
        <UCard variant="soft" :ui="{ body: 'py-6' }">
          <p class="text-center text-sm text-muted">The home page’s feed (left out here)</p>
        </UCard>
      </section>
      <section class="col-span-12 lg:col-span-3">
        <AccessCode
          v-if="after"
          :title="t(AFTER.accessCard.title)"
          :description="t(AFTER.accessCard.description)"
          :button-text="t(AFTER.accessCard.button)"
          @open="$emit('open')"
        />
        <AccessCode
          v-else
          :title="$t('access_code')"
          :description="$t('access_code_if_you_are_part_of_a_program')"
          :button-text="$t('i_have_a_code')"
          @open="$emit('open')"
        />
      </section>
    </div>
  </AppSimplePage>
</template>
