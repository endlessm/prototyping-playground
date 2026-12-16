<script setup lang="ts">
import UserAvatar from '~/components/Generic/UserAvatar.vue'
import GatedButton from './GatedButton.vue'
import { AVATARS } from './data'
import { avatarFor } from './avatars'

// The avatar-pick moment (M3): identity fires when the person is about to be seen, not at sign-up. The preset
// library is open to everyone, skippable, and says "this is how you'll appear". Uploading your own picture is a
// custom identity, so for a young learner without consent it's the gated button: consent as identity upgrade.
const model = defineModel<string | null>({ required: true })
defineProps<{ name: string; gated: boolean }>()
defineEmits<{ consent: [] }>()
</script>

<template>
  <div class="flex flex-col gap-3">
    <UCard variant="soft">
      <div class="flex items-center gap-3">
        <UserAvatar :src="model || avatarFor(name)" size="lg" :alt="`${name}’s avatar`" />
        <div class="flex flex-col">
          <span class="text-xs text-muted">This is how you’ll appear</span>
          <span class="text-sm font-semibold text-highlighted">{{ name }}</span>
        </div>
      </div>
    </UCard>
    <div class="grid grid-cols-6 gap-2" role="radiogroup" aria-label="Pick an avatar">
      <button
        v-for="(a, i) in AVATARS"
        :key="a"
        type="button"
        role="radio"
        :aria-checked="model === a"
        :aria-label="`Avatar ${i + 1}`"
        class="overflow-hidden rounded-full ring-offset-2 transition-opacity duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
        :class="model === a ? 'ring-2 ring-secondary' : 'opacity-80 hover:opacity-100'"
        @click="model = model === a ? null : a"
      >
        <img :src="a" alt="" class="aspect-square w-full object-cover" />
      </button>
    </div>
    <GatedButton :gated="gated" label="Upload your own" icon="i-lucide-upload" size="xs" color="neutral" class="self-start" @click="gated && $emit('consent')" />
  </div>
</template>
