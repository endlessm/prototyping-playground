<script setup lang="ts">
// Agree to the house rules: the second checklist item for everyone. Short, kid-readable, one button.
const open = defineModel<boolean>('open', { required: true })
const emit = defineEmits<{ agree: [] }>()
const RULES = [
  { icon: 'i-lucide-heart-handshake', text: 'Be kind. Give feedback on the game, never the person.' },
  { icon: 'i-lucide-shield', text: 'Keep personal details private: no addresses, phone numbers or last names.' },
  { icon: 'i-lucide-sparkles', text: 'Share your own work, and credit others when you build on theirs.' },
  { icon: 'i-lucide-flag', text: 'If something feels wrong, report it. A real person reads every report.' },
]
function agree() {
  emit('agree')
  open.value = false
}
</script>

<template>
  <UModal v-model:open="open" title="House rules" description="Four rules that keep the studio a good place to make games." :ui="{ footer: 'justify-end' }">
    <template #body>
      <ul class="flex flex-col gap-4">
        <li v-for="r in RULES" :key="r.text" class="flex items-start gap-3">
          <span class="flex size-8 flex-none items-center justify-center rounded-full bg-elevated"><UIcon :name="r.icon" class="size-4 text-highlighted" /></span>
          <span class="pt-1 text-sm text-default">{{ r.text }}</span>
        </li>
      </ul>
    </template>
    <template #footer>
      <UButton color="neutral" variant="outline" :label="$t('cancel')" @click="open = false" />
      <UButton label="I agree" @click="agree" />
    </template>
  </UModal>
</template>
