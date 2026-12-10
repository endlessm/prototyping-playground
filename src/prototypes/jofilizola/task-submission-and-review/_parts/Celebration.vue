<script setup lang="ts">
import { computed, ref } from 'vue'
import ConsentModal from './ConsentModal.vue'
import SkillToken from './SkillToken.vue'
import { DOMAIN_PALETTE, domainStyle, rewardXp, TASK, type Attachment, type Consent } from './data'

// The end of the conversation once XP is earned: the XP and the skills it went to, then, once the work is approved,
// an invite to share it with the Threadbare community, where StoryQuest characters, art and sounds are welcome.
// Sharing is a public post, so for a digital youth without parental consent the button is the app's gated one
// (kids colour, shield, tooltip) and opens the trusted-adult challenge. Proposed: the app has no such invite today.
const props = defineProps<{ approved: boolean; consent: Consent; shared: boolean; media: Attachment[] }>()
const emit = defineEmits<{ share: [caption: string]; requestConsent: []; grantConsent: [] }>()

const caption = ref('Meet Pip the lantern keeper and the moth, from my StoryQuest Lantern Quest!')
const chosen = ref<string[]>(props.media.filter((m) => m.kind === 'image').map((m) => m.name))
const images = computed(() => props.media.filter((m) => m.kind === 'image'))
const toggle = (name: string) => (chosen.value = chosen.value.includes(name) ? chosen.value.filter((n) => n !== name) : [...chosen.value, name])
const consentOpen = ref(false)

// The band takes the colour of the domains the XP went to, as the reward cards do: the first domain's palette is
// pointed at primary, the app's way, and the band runs through its tints, or through each domain's tint when the XP
// spans several. Text uses the first domain's dark shades, so it stays readable on any of the tints.
const domains = computed(() => [...new Set(TASK.rewards.map((r) => r.domain))])
const band = computed(() => {
  const multi = domains.value.length > 1
  const stops = multi
    ? domains.value.map((d) => `var(--color-${DOMAIN_PALETTE[d] ?? 'slate'}-100)`).join(', ')
    : 'var(--ui-color-primary-50), var(--ui-color-primary-100) 60%, var(--ui-color-primary-200)'
  return { ...domainStyle(domains.value[0] ?? ''), background: `linear-gradient(120deg, ${stops})` }
})

function share() {
  if (props.consent !== 'granted') {
    consentOpen.value = true
    return
  }
  emit('share', caption.value)
}
function simulate() {
  emit('grantConsent')
  consentOpen.value = false
}
</script>

<template>
  <UCard as="section" aria-label="XP earned" :ui="{ root: 'overflow-hidden', body: 'p-0 sm:p-0' }">
    <!-- The XP, the moment's headline. -->
    <div class="relative flex flex-col items-center gap-3 overflow-hidden px-6 py-8 text-center" :style="band">
      <span v-for="i in 14" :key="i" class="confetti motion-reduce:hidden" :style="{ '--i': i }" aria-hidden="true" />
      <p class="text-sm font-semibold text-(--ui-color-primary-700)">{{ approved ? 'Task complete' : 'XP earned' }}</p>
      <p class="pop font-heading text-5xl font-semibold text-(--ui-color-primary-900) tabular-nums">+{{ TASK.xp }} XP</p>
      <div class="flex flex-wrap justify-center gap-4">
        <div v-for="r in TASK.rewards" :key="r.subdomain" class="flex items-center gap-2 rounded-full bg-default/70 py-1 ps-1 pe-4" :style="domainStyle(r.domain)">
          <SkillToken :subdomain="r.subdomain" size="sm" />
          <div class="text-start">
            <p class="text-sm font-semibold text-highlighted">{{ r.name }}</p>
            <p class="text-xs text-(--ui-color-primary-700)">+{{ rewardXp(r) }} XP · {{ r.domain }}</p>
          </div>
        </div>
      </div>
      <p v-if="!approved" class="text-xs text-toned">Granted when you submitted. It stays unless Evelyn sends the task back.</p>
    </div>

    <!-- The invite to share, once the work is approved. -->
    <div v-if="approved" class="flex flex-col gap-4 p-4 sm:p-6">
      <div v-if="shared" class="flex items-start gap-3">
        <span class="flex size-10 flex-none items-center justify-center rounded-full bg-elevated"><UIcon name="i-lucide-party-popper" class="size-5 text-primary" /></span>
        <div class="flex flex-col gap-1">
          <h3 class="text-lg text-highlighted">Shared with the Threadbare community</h3>
          <p class="text-sm text-toned">Your post is in the Threadbare feed. Other creators can play with Pip and leave a Compliment, Coach or Encourage.</p>
          <UButton variant="link" color="neutral" trailing-icon="i-lucide-arrow-right" class="-ms-2.5 self-start" label="See your post" />
        </div>
      </div>
      <template v-else>
        <div class="flex flex-col gap-1">
          <h3 class="text-xl text-highlighted">Share Pip with the Threadbare community</h3>
          <p class="text-sm text-toned">Characters like yours can end up in other people’s StoryQuests. Pick what to show and say a few words.</p>
        </div>
        <ul class="flex flex-wrap gap-2" aria-label="Images to share">
          <li v-for="m in images" :key="m.name">
            <button
              type="button"
              class="relative block overflow-hidden rounded-lg ring-2 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
              :class="chosen.includes(m.name) ? 'ring-primary' : 'opacity-60 ring-transparent'"
              :aria-pressed="chosen.includes(m.name)"
              :aria-label="m.name"
              @click="toggle(m.name)"
            >
              <img :src="m.url" :alt="m.name" class="h-24 w-[170px] object-cover [image-rendering:pixelated]" />
              <span v-if="chosen.includes(m.name)" class="absolute end-1.5 top-1.5 flex size-5 items-center justify-center rounded-full bg-inverted text-inverted">
                <UIcon name="i-lucide-check" class="size-3.5" />
              </span>
            </button>
          </li>
        </ul>
        <UTextarea v-model="caption" :rows="2" autoresize class="w-full" aria-label="Caption" />

        <UAlert
          v-if="consent !== 'granted'"
          color="kids"
          variant="subtle"
          icon="i-lucide-shield"
          :title="
            consent === 'pending'
              ? 'Waiting for your trusted adult. You can share as soon as they say yes.'
              : 'Sharing is public, so a trusted adult needs to give permission first. Your work stays approved and your XP is yours either way.'
          "
        />

        <div class="flex flex-wrap items-center justify-end gap-2">
          <UButton variant="ghost" color="neutral" label="Not now" />
          <UTooltip v-if="consent !== 'granted'" :text="$t('kid_challenge.restricted_feature_click_for_more_information')" :content="{ side: 'top' }" :delay-duration="0">
            <UButton color="kids" variant="gating" trailing-icon="i-lucide-shield" label="Share to Threadbare" @click="share" />
          </UTooltip>
          <UButton v-else icon="i-lucide-send" label="Share to Threadbare" :disabled="!chosen.length" @click="share" />
        </div>
      </template>
    </div>

    <ConsentModal
      v-model:open="consentOpen"
      action="share to the community"
      :pending="consent === 'pending'"
      @request="emit('requestConsent')"
      @simulate="simulate"
    />
  </UCard>
</template>

<style scoped>
/* A short burst on arrival, ease-out on opacity and transform; none for reduced motion. The confetti is drawn in the
   domain's palette. */
.pop {
  animation: pop 400ms cubic-bezier(0.16, 1, 0.3, 1) both;
}
@keyframes pop {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
}
.confetti {
  position: absolute;
  top: -12px;
  left: calc(var(--i) * 7%);
  width: 6px;
  height: 10px;
  border-radius: 1px;
  background: var(--ui-color-primary-400);
  opacity: 0;
  animation: fall 1400ms ease-out calc(var(--i) * 40ms) 1 forwards;
}
.confetti:nth-child(3n) {
  background: var(--ui-color-primary-300);
}
.confetti:nth-child(3n + 1) {
  background: var(--ui-color-primary-200);
}
@keyframes fall {
  0% {
    opacity: 1;
    transform: translateY(0) rotate(0);
  }
  100% {
    opacity: 0;
    transform: translateY(180px) rotate(calc(var(--i) * 70deg));
  }
}
@media (prefers-reduced-motion: reduce) {
  .pop,
  .confetti {
    animation: none;
  }
}
</style>
