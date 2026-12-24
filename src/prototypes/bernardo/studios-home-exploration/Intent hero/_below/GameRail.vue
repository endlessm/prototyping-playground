<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { makeYourOwnArt, railGames } from './sections'

const rail = ref<HTMLElement>()
const atStart = ref(true)
const atEnd = ref(false)

function measure() {
  const el = rail.value
  if (!el) return
  atStart.value = el.scrollLeft < 4
  atEnd.value = el.scrollLeft + el.clientWidth > el.scrollWidth - 4
}

function page(by: number) {
  const el = rail.value
  if (!el) return
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollBy({ left: by * el.clientWidth * 0.8, behavior: calm ? 'auto' : 'smooth' })
}

// The preview document can lay the rail out after mount, so the arrows follow its size, not the first measure.
let observer: ResizeObserver | undefined

onMounted(() => {
  measure()
  observer = new ResizeObserver(measure)
  if (rail.value) observer.observe(rail.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section class="games" aria-labelledby="games-title">
    <div class="head">
      <div>
        <p class="eyebrow">Made here</p>
        <h2 id="games-title" class="title">Games by learners and the community</h2>
        <p class="lede">Every one of these started in a workshop or a program.</p>
      </div>
      <div class="controls">
        <UButton
          icon="i-lucide-chevron-left"
          color="neutral"
          variant="outline"
          size="lg"
          square
          aria-label="Previous games"
          :disabled="atStart"
          @click="page(-1)"
        />
        <UButton
          icon="i-lucide-chevron-right"
          color="neutral"
          variant="outline"
          size="lg"
          square
          aria-label="Next games"
          :disabled="atEnd"
          @click="page(1)"
        />
        <UButton
          color="neutral"
          variant="ghost"
          size="lg"
          trailing-icon="i-lucide-arrow-right"
        >
          See all games
        </UButton>
      </div>
    </div>

    <div class="frame" :class="{ 'fade-start': !atStart, 'fade-end': !atEnd }">
      <ul ref="rail" class="rail" @scroll.passive="measure">
        <li v-for="game in railGames" :key="game.id">
          <a href="#" class="card" @click.prevent>
            <span class="cover">
              <img :src="game.art" alt="" loading="lazy" />
              <span class="badge" :class="game.by">
                {{ game.by === 'learners' ? 'By learners' : 'By the community' }}
              </span>
              <span class="play" aria-hidden="true">
                <UIcon name="i-lucide-play" />
              </span>
            </span>
            <span class="kind">{{ game.kind }}</span>
            <span class="name">{{ game.name }}</span>
            <span class="credit">{{ game.credit }}</span>
          </a>
        </li>
        <li>
          <a href="#" class="card own" @click.prevent>
            <span class="cover own-cover">
              <img :src="makeYourOwnArt" alt="" class="clay" />
            </span>
            <span class="kind">Your turn</span>
            <span class="name">Make your own</span>
            <span class="credit">Start with a one-hour workshop</span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.games {
  width: min(100%, 1216px);
  margin: 0 auto;
  padding: 72px 0 96px;
  font-family: var(--font-sans);
}

.head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding: 0 96px;
}

.eyebrow {
  margin: 0;
  color: var(--ui-text-muted);
  font-size: 14px;
  font-weight: 500;
}

.title {
  margin: 10px 0 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: 34px;
  font-weight: 800;
  line-height: 40px;
  letter-spacing: -0.6px;
  text-wrap: balance;
}

.lede {
  margin: 8px 0 0;
  color: var(--ui-text-muted);
  font-size: 16px;
  line-height: 24px;
}

.controls {
  display: flex;
  flex: none;
  align-items: center;
  gap: 8px;
}

.frame {
  position: relative;
  margin-top: 32px;
}

.frame::before,
.frame::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 1;
  width: 72px;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.25s ease-out;
}

.frame::before {
  left: 0;
  background: linear-gradient(90deg, #fff, #fff0);
}

.frame::after {
  right: 0;
  background: linear-gradient(270deg, #fff, #fff0);
}

.frame.fade-start::before,
.frame.fade-end::after {
  opacity: 1;
}

.rail {
  display: flex;
  gap: 20px;
  margin: 0;
  padding: 4px 96px 12px;
  overflow-x: auto;
  list-style: none;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: 96px;
  scrollbar-width: none;
}

.rail::-webkit-scrollbar {
  display: none;
}

.rail li {
  flex: none;
  width: 248px;
  scroll-snap-align: start;
}

.card {
  display: flex;
  flex-direction: column;
  color: inherit;
  text-decoration: none;
  outline: none;
}

.cover {
  position: relative;
  display: block;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: 16px;
  background: var(--ui-bg-elevated);
  box-shadow: 0 1px 2px rgb(15 23 42 / 0.08);
  transition:
    translate 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.35s ease-out;
}

.cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: scale 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.card:hover .cover,
.card:focus-visible .cover {
  translate: 0 -4px;
  box-shadow: 0 14px 30px -12px rgb(15 23 42 / 0.35);
}

.card:hover .cover img {
  scale: 1.04;
}

.card:focus-visible .cover {
  outline: 2px solid var(--ui-primary);
  outline-offset: 3px;
}

.badge {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.92);
  color: #0f172a;
  font-size: 12px;
  font-weight: 600;
  backdrop-filter: blur(6px);
}

.badge.community {
  background: #0f172a;
  color: #fff;
}

.play {
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #fff;
  color: #0f172a;
  font-size: 18px;
  opacity: 0;
  scale: 0.8;
  transition:
    opacity 0.2s ease-out,
    scale 0.3s cubic-bezier(0.34, 1.4, 0.64, 1);
}

.card:hover .play,
.card:focus-visible .play {
  opacity: 1;
  scale: 1;
}

.kind {
  margin-top: 14px;
  color: var(--ui-text-muted);
  font-size: 12px;
  font-weight: 500;
}

.name {
  margin-top: 2px;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: 17px;
  font-weight: 700;
  line-height: 22px;
}

.credit {
  margin-top: 4px;
  color: var(--ui-text-muted);
  font-size: 13px;
  line-height: 18px;
}

.own-cover {
  display: grid;
  place-items: center;
  border: 2px dashed var(--ui-border-accented);
  background: var(--ui-bg-muted);
  box-shadow: none;
}

.own-cover .clay {
  width: 62%;
  height: auto;
  object-fit: contain;
}

@media (max-width: 720px) {
  .games {
    padding: 48px 0 64px;
  }

  .head {
    flex-direction: column;
    align-items: flex-start;
    padding: 0 20px;
  }

  .title {
    font-size: 26px;
    line-height: 32px;
  }

  .rail {
    gap: 14px;
    padding-inline: 20px;
    scroll-padding-inline: 20px;
  }

  .rail li {
    width: 200px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cover,
  .cover img,
  .play {
    transition-duration: 0.01s;
  }
}
</style>