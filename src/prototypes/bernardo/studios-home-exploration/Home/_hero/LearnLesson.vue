<script setup lang="ts">
import { computed, ref } from 'vue'
import logo from '~/assets/images/logo-endless-navbar.svg'
import { course, sidebar } from './content'

// Learn: a lesson page drawn as interface inside a browser window. The site's sidebar on the left, the video and the
// lesson in the middle, the course's chapters on the right. Choosing a chapter changes the video and the lesson.
// It lays itself out by its own width, so a hero can give it any room.
const props = withDefaults(defineProps<{ start?: string }>(), { start: 'q2' })

const currentId = ref(props.start)
const index = computed(() => Math.max(0, course.lessons.findIndex((lesson) => lesson.id === currentId.value)))
const lesson = computed(() => course.lessons[index.value]!)
const total = course.lessons.length
</script>

<template>
  <div class="hl-place">
    <div class="hl-window" role="group" aria-label="A lesson in the Workshop">
      <div class="hl-chrome" aria-hidden="true">
        <span class="hl-dots"><i /><i /><i /></span>
        <span class="hl-address">
          <UIcon name="i-lucide-lock" class="hl-lock" />{{ course.title }} · Lesson {{ index + 1 }}
        </span>
      </div>
      <div class="hl-body">
        <div class="hl-side">
          <img class="hl-logo" :src="logo" alt="Endless Studios" width="104" height="30" />
          <ul class="hl-nav">
            <li v-for="item in sidebar" :key="item.label" class="hl-nav-item" :class="{ 'hl-on': item.active }">
              <UIcon :name="item.icon" class="hl-nav-icon" aria-hidden="true" />
              <span class="hl-nav-label">{{ item.label }}</span>
            </li>
          </ul>
        </div>

        <div class="hl-main">
          <div class="hl-video" :class="{ 'hl-canvas': lesson.pixel }">
            <img
              :key="lesson.id"
              class="hl-art"
              :class="lesson.pixel ? 'hl-sprite' : 'hl-shot'"
              :src="lesson.art"
              alt=""
              draggable="false"
            />
            <div class="hl-bar" aria-hidden="true">
              <UIcon name="i-lucide-play" class="hl-bar-icon" />
              <span class="hl-track" />
              <span class="hl-time">0:00 / {{ lesson.mins }}:00</span>
              <UIcon name="i-lucide-captions" class="hl-bar-icon" />
              <UIcon name="i-lucide-maximize" class="hl-bar-icon" />
            </div>
          </div>

          <div :key="lesson.id" class="hl-lesson" aria-live="polite">
            <div class="hl-about">
              <p class="hl-kicker">Lesson {{ index + 1 }} of {{ total }} · {{ lesson.mins }} min</p>
              <p class="hl-title">{{ lesson.title }}</p>
              <p class="hl-make"><span>You’ll make:</span> {{ lesson.make }}</p>
              <p class="hl-tool">
                <UIcon name="i-lucide-wrench" class="hl-tool-icon" aria-hidden="true" />{{ lesson.tool }}
              </p>
            </div>
            <div class="hl-turn">
              <p class="hl-turn-title">Your turn</p>
              <ol class="hl-steps">
                <li v-for="(step, i) in lesson.steps" :key="step">
                  <span class="hl-step-n">{{ i + 1 }}</span>{{ step }}
                </li>
              </ol>
            </div>
          </div>
        </div>

        <div class="hl-chapters" role="group" aria-label="Chapters">
          <p class="hl-course">{{ course.title }}</p>
          <p class="hl-course-line">{{ total }} lessons</p>
          <ol class="hl-list">
            <li v-for="(item, i) in course.lessons" :key="item.id">
              <button
                type="button"
                class="hl-chapter"
                :class="{ 'hl-done': i < index, 'hl-now': i === index }"
                :aria-current="i === index ? 'step' : undefined"
                @click="currentId = item.id"
              >
                <span class="hl-mark" aria-hidden="true">
                  <UIcon v-if="i < index" name="i-lucide-check" />
                  <template v-else>{{ i + 1 }}</template>
                </span>
                <span class="hl-chapter-title">{{ item.title }}</span>
                <span class="hl-mins">{{ item.mins }} min</span>
              </button>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hl-place {
  container: hero-learn / inline-size;
  width: 100%;
}

.hl-window {
  --hl-accent: #ff6900;
  --hl-ink: #c2410c;
  /* A hero may let the window run past the page's edge by --hero-bleed; its content keeps the room it measured. */
  margin-right: calc(-1 * var(--hero-bleed, 0px));
  overflow: hidden;
  border: 1px solid #0f172914;
  border-radius: var(--kit-radius-lg, 20px);
  background: #fff;
  box-shadow:
    0 24px 48px -16px #0f172a33,
    0 4px 12px #0f172a0d;
  text-align: left;
}

.hl-chrome {
  display: flex;
  align-items: center;
  gap: 16px;
  height: 40px;
  padding: 0 calc(14px + var(--hero-bleed, 0px)) 0 14px;
  border-bottom: 1px solid #0f17290f;
  background: #f8fafc;
}

.hl-dots {
  display: flex;
  gap: 6px;
}

.hl-dots i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #e2e8f0;
}

.hl-address {
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  gap: 6px;
  min-width: 0;
  margin-inline: auto;
  padding: 4px 14px;
  overflow: hidden;
  border-radius: 999px;
  background: #fff;
  color: var(--ui-text-muted);
  font-size: 12px;
  white-space: nowrap;
  text-overflow: ellipsis;
  box-shadow: inset 0 0 0 1px #0f172914;
}

.hl-lock {
  flex: none;
  width: 12px;
  height: 12px;
}

.hl-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  padding-right: var(--hero-bleed, 0px);
}

/* Sidebar: hidden on a phone, an icon rail when there's some room, full when there's plenty. */
.hl-side {
  display: none;
  flex-direction: column;
  gap: 18px;
  padding: 16px 10px;
  border-right: 1px solid #0f17290f;
}

.hl-logo {
  display: none;
  width: 104px;
  height: auto;
  margin: 2px 8px 0;
}

.hl-nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.hl-nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 34px;
  padding: 0 9px;
  border-radius: var(--kit-radius-sm, 6px);
  color: var(--ui-text-toned);
  font-size: 13px;
  font-weight: 500;
}

.hl-nav-item.hl-on {
  background: color-mix(in srgb, var(--hl-accent) 10%, #fff);
  color: var(--hl-ink);
  font-weight: 600;
}

.hl-nav-icon {
  flex: none;
  width: 16px;
  height: 16px;
}

.hl-nav-label {
  display: none;
}

.hl-main {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  padding: 14px;
  container: hl-main / inline-size;
}

.hl-video {
  position: relative;
  display: grid;
  overflow: hidden;
  border-radius: var(--kit-radius-md, 12px);
  background: #1e293b;
  aspect-ratio: 16 / 9;
  place-items: center;
}

/* A pixel canvas, as in Pixel Stitch: the sprite sits big on a light checkerboard. */
.hl-video.hl-canvas {
  background-color: #fff7ed;
  background-image:
    linear-gradient(45deg, #ffedd5 25%, transparent 25%, transparent 75%, #ffedd5 75%),
    linear-gradient(45deg, #ffedd5 25%, transparent 25%, transparent 75%, #ffedd5 75%);
  background-position:
    0 0,
    12px 12px;
  background-size: 24px 24px;
}

.hl-art {
  grid-area: 1 / 1;
  animation: hl-in 0.4s ease-out both;
}

.hl-shot {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hl-sprite {
  width: auto;
  height: 56%;
  max-width: none;
  image-rendering: pixelated;
}

.hl-bar {
  position: absolute;
  right: 10px;
  bottom: 10px;
  left: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
  height: 32px;
  padding: 0 12px;
  border-radius: var(--kit-radius-sm, 6px);
  background: #0f172acc;
  color: #fff;
  font-size: 12px;
}

.hl-bar-icon {
  flex: none;
  width: 14px;
  height: 14px;
}

/* Nothing has played yet, so the bar is empty. */
.hl-track {
  flex: 1;
  height: 4px;
  border-radius: 999px;
  background: #ffffff4d;
}

.hl-time {
  font-variant-numeric: tabular-nums;
}

.hl-lesson {
  display: grid;
  gap: 16px;
  animation: hl-in 0.4s ease-out both;
}

.hl-about,
.hl-turn {
  min-width: 0;
}

.hl-kicker {
  margin: 0;
  color: var(--hl-ink);
  font-size: 12px;
  font-weight: 600;
}

.hl-title {
  margin: 4px 0 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

.hl-make {
  margin: 6px 0 0;
  color: var(--ui-text-toned);
  font-size: 14px;
}

.hl-make span {
  color: var(--ui-text-muted);
}

.hl-tool {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 10px 0 0;
  padding: 4px 10px;
  border-radius: 999px;
  background: #f1f5f9;
  color: var(--ui-text-highlighted);
  font-size: 12px;
  font-weight: 600;
}

.hl-tool-icon {
  width: 13px;
  height: 13px;
}

.hl-turn {
  padding: 12px 14px;
  border-radius: var(--kit-radius-md, 12px);
  background: #f8fafc;
}

.hl-turn-title {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-size: 13px;
  font-weight: 700;
}

.hl-steps {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 8px 0 0;
  padding: 0;
  color: var(--ui-text-toned);
  font-size: 13px;
  line-height: 18px;
  list-style: none;
}

.hl-steps li {
  display: flex;
  gap: 8px;
}

.hl-step-n {
  display: grid;
  flex: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff;
  color: var(--ui-text-toned);
  font-size: 12px;
  font-weight: 600;
  box-shadow: inset 0 0 0 1px #0f17291f;
  place-items: center;
}

.hl-chapters {
  padding: 4px 14px 16px;
}

.hl-course {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-size: 14px;
  font-weight: 700;
}

.hl-course-line {
  margin: 2px 0 0;
  color: var(--ui-text-muted);
  font-size: 12px;
}

.hl-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 10px 0 0;
  padding: 0;
  list-style: none;
}

.hl-chapter {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 40px;
  padding: 6px 8px;
  border: 0;
  border-radius: var(--kit-radius-sm, 6px);
  background: none;
  color: var(--ui-text-toned);
  font-size: 13px;
  line-height: 17px;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease-out;
}

.hl-chapter:hover {
  background: #f1f5f9;
}

.hl-chapter:focus-visible {
  outline: 2px solid var(--hl-ink);
  outline-offset: 1px;
}

.hl-chapter.hl-now {
  background: color-mix(in srgb, var(--hl-accent) 10%, #fff);
  color: var(--ui-text-highlighted);
  font-weight: 600;
}

.hl-mark {
  display: grid;
  flex: none;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #fff;
  color: var(--ui-text-toned);
  font-size: 12px;
  font-weight: 600;
  box-shadow: inset 0 0 0 1px #0f172926;
  place-items: center;
}

.hl-done .hl-mark {
  background: #15803d;
  color: #fff;
  box-shadow: none;
}

.hl-now .hl-mark {
  background: var(--hl-ink);
  color: #fff;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--hl-accent) 22%, transparent);
}

.hl-chapter-title {
  flex: 1;
  min-width: 0;
}

.hl-mins {
  flex: none;
  color: var(--ui-text-muted);
  font-size: 12px;
  font-weight: 400;
}

@container hl-main (min-width: 520px) {
  .hl-lesson {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
}

/* A phone gets chapter rows big enough for a thumb. */
@container kit-section (max-width: 639px) {
  .hl-chapter {
    min-height: 44px;
  }
}

/* Some room: an icon rail, the lesson, then the chapters under it. */
@container hero-learn (min-width: 640px) {
  .hl-body {
    grid-template-columns: 56px minmax(0, 1fr);
  }

  .hl-side {
    display: flex;
    grid-row: span 2;
  }

  .hl-main {
    padding: 16px 16px 8px;
  }

  .hl-chapters {
    padding: 8px 16px 16px;
  }

  .hl-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 8px;
  }
}

/* Room for the chapters beside the lesson: the icon rail, the lesson, and the chapters in a column on the right. */
@container hero-learn (min-width: 720px) {
  .hl-body {
    grid-template-columns: 56px minmax(0, 1fr) 224px;
  }

  .hl-side {
    grid-row: auto;
  }

  .hl-main {
    padding: 16px;
  }

  .hl-chapters {
    padding: 18px 14px 16px 4px;
  }

  .hl-list {
    display: flex;
  }
}

/* Plenty of room: the full sidebar, the lesson, and the chapters beside it. */
@container hero-learn (min-width: 960px) {
  .hl-body {
    grid-template-columns: 176px minmax(0, 1fr) 272px;
  }

  .hl-side {
    grid-row: auto;
  }

  .hl-logo {
    display: block;
  }

  .hl-nav-label {
    display: inline;
  }

  .hl-main {
    padding: 16px;
  }

  .hl-chapters {
    padding: 18px 14px 16px 4px;
  }

  .hl-list {
    display: flex;
  }
}

@keyframes hl-in {
  from {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hl-art,
  .hl-lesson,
  .hl-chapter {
    animation: none;
    transition: none;
  }
}
</style>
