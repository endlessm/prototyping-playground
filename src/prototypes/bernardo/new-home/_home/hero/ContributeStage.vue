<script setup lang="ts">
import elder from './art/elder.png'
import musician from './art/musician.png'
import player from './art/player.png'
import { useCardVariant } from '../cards'

const cast = [player, elder, musician]
const body = 'flex h-full flex-col p-5 sm:p-5'

const cards = useCardVariant()
</script>

<template>
  <ul class="requests">
    <li style="--tilt: -1.5deg">
      <UCard :variant="cards" class="relative h-full" :ui="{ body: 'flex h-full p-0 sm:p-0' }">
        <div class="flex min-w-0 flex-1 flex-col p-5">
          <p class="text-sm text-muted">Bounty</p>
          <h3 class="mt-1 text-lg font-semibold text-balance text-highlighted">Three ambient loops for the village</h3>
          <p class="mt-1 mb-5 text-sm text-muted">Under 18: your name in the credits</p>
          <UButton
            class="mt-auto self-start no-underline"
            color="neutral"
            variant="outline"
            label="See the bounty"
            to="https://contributions.endlessstudios.com/"
            target="_blank"
          />
        </div>
        <div class="stub">
          <span class="amount">$50</span>
          <span class="text-sm text-muted">18+</span>
        </div>
      </UCard>
    </li>

    <li style="--tilt: 1deg">
      <UCard :variant="cards" class="h-full" :ui="{ body: 'flex h-full flex-col p-0 sm:p-0' }">
        <div class="poster" aria-hidden="true">
          <div class="house">
            <i /><i /><i />
            <span class="wall"><b class="door" /><b class="window" /></span>
          </div>
        </div>
        <div class="flex flex-1 flex-col p-5">
          <p class="text-sm text-muted">Monthly challenge · Ends Jan 15</p>
          <h3 class="mt-1 mb-4 text-lg font-semibold text-balance text-highlighted">Build a house for the village</h3>
          <UButton class="mt-auto self-start" color="neutral" variant="outline" label="Join the challenge" />
        </div>
      </UCard>
    </li>

    <li style="--tilt: -1deg">
      <UCard :variant="cards" class="h-full" :ui="{ body }">
        <p class="text-sm text-muted">Help wanted</p>
        <h3 class="mt-1 text-lg font-semibold text-balance text-highlighted">Rosmery needs a character for Night Market</h3>
        <div class="my-5 flex gap-2" aria-hidden="true">
          <span v-for="art in cast" :key="art" class="frame"><img :src="art" alt="" /></span>
          <span class="frame frame-empty"><UIcon name="i-lucide-plus" class="size-5" /></span>
        </div>
        <UButton class="mt-auto self-start" color="neutral" variant="outline" label="Offer to help" />
      </UCard>
    </li>
  </ul>
</template>

<style scoped>
.requests {
  display: grid;
  max-width: 440px;
  gap: 16px;
  margin-inline: auto;
}

.stub {
  position: relative;
  display: flex;
  width: 104px;
  flex: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-inline-start: 2px dashed var(--ui-border-accented);
}

/* The bites at the ends of the ticket's tear line: the card clips their outer half. */
.stub::before,
.stub::after {
  position: absolute;
  left: -11px;
  width: 20px;
  height: 20px;
  border: 1px solid var(--ui-border);
  border-radius: 50%;
  background: var(--ui-bg);
  content: '';
}

.stub::before {
  top: -11px;
}

.stub::after {
  bottom: -11px;
}

.amount {
  color: var(--ui-primary);
  font-family: var(--font-heading);
  font-size: 32px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 40px;
}

.poster {
  display: flex;
  height: 112px;
  align-items: flex-end;
  justify-content: center;
  background: var(--ui-primary);
}

.house {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.house i {
  width: 100px;
  height: 9px;
  background: var(--ui-bg-inverted);
}

.house i:nth-child(1) {
  width: 52px;
}

.house i:nth-child(2) {
  width: 76px;
}

.wall {
  position: relative;
  width: 84px;
  height: 46px;
  background: var(--ui-bg);
}

.door {
  position: absolute;
  bottom: 0;
  left: 14px;
  width: 20px;
  height: 32px;
  background: var(--ui-bg-inverted);
}

.window {
  position: absolute;
  top: 11px;
  right: 13px;
  width: 18px;
  height: 16px;
  background: var(--ui-primary);
}

.frame {
  display: grid;
  width: 56px;
  height: 56px;
  place-items: center;
  border-radius: 10px;
  background: var(--ui-bg-elevated);
}

.frame img {
  max-width: 40px;
  max-height: 44px;
  image-rendering: pixelated;
}

.frame-empty {
  border: 2px dashed var(--ui-primary);
  background: none;
  color: var(--ui-primary);
}

@container hero (min-width: 900px) {
  .requests {
    max-width: none;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 32px;
  }

  .requests > li {
    rotate: var(--tilt);
    transition: rotate 0.3s cubic-bezier(0.23, 1, 0.32, 1);
  }

  .requests > li:hover,
  .requests > li:focus-within {
    rotate: 0deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .requests > li {
    transition: none;
  }
}
</style>
