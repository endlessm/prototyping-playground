<script setup lang="ts">
import patchworkshop from './clay/blocks.webp'
import signposting from './clay/cursor.webp'
import melodyLoom from './clay/headphones.webp'
import pixelStitch from './clay/palette.webp'
import whisperingWell from './clay/scroll.webp'
import bountyArt from './clay/target.webp'
import skillWeaver from './clay/trophy.webp'

// Low: for a low, wide room under the hero's copy. The bounty's examples sit beside its words, and the tools run three
// to a row.
defineProps<{ low?: boolean }>()

// Bounties are not in the app: these three are examples of what one could be.
const examples = [
  { reward: '$60', title: 'Walk cycle for a village elder', about: 'Pixel art · 9 days left' },
  { reward: '$50', title: 'Three ambient loops for a cave', about: 'Sound · 6 days left' },
  { reward: '$40', title: 'Opening lines for a StoryQuest', about: 'Story · 12 days left' },
]

// Six of the Threadbare Tailor tools, each named with what it makes.
const tools = [
  { name: 'Pixel Stitch', makes: 'Pixel art', art: pixelStitch },
  { name: 'Melody Loom', makes: 'Sound', art: melodyLoom },
  { name: 'PatchWorkShop', makes: 'Scenes', art: patchworkshop },
  { name: 'Whispering Well', makes: 'Story', art: whisperingWell },
  { name: 'Signposting', makes: 'Level design', art: signposting },
  { name: 'SkillWeaver', makes: 'Skill trees', art: skillWeaver },
]
</script>

<template>
  <div class="make" :class="{ 'low-room': low }">
    <article class="bounty">
      <img class="prize" :src="bountyArt" alt="" draggable="false" />
      <p class="tag">
        <i class="pip" />Get paid
        <UBadge color="neutral" variant="subtle" size="sm">Proposed</UBadge>
      </p>
      <h2 class="name">Bounties</h2>
      <p class="line">
        Make the art, sound or story a community game needs, for a reward.
      </p>
      <p class="small">Examples</p>
      <ul class="jobs">
        <li
          v-for="(job, i) in examples"
          :key="job.title"
          class="job"
          :style="{ '--i': i }"
        >
          <span class="reward">{{ job.reward }}</span>
          <span class="what">
            <span class="task">{{ job.title }}</span>
            <span class="about">{{ job.about }}</span>
          </span>
        </li>
      </ul>
      <div class="actions">
        <UButton size="lg" trailing-icon="i-lucide-arrow-right">
          See bounties
        </UButton>
        <span class="age">Ages 18+</span>
      </div>
    </article>

    <section class="bench">
      <p class="small">Threadbare tools</p>
      <div class="tools">
        <button
          v-for="(tool, i) in tools"
          :key="tool.name"
          type="button"
          class="tool"
          :style="{ '--i': i }"
        >
          <UIcon name="i-lucide-arrow-up-right" class="go" />
          <span class="float" :style="{ animationDelay: `${i * -0.9}s` }">
            <img :src="tool.art" alt="" draggable="false" />
          </span>
          <span class="tool-name">{{ tool.name }}</span>
          <span class="tool-makes">{{ tool.makes }}</span>
        </button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.make {
  --accent: #16a34a;
  position: absolute;
  top: 50%;
  left: calc(var(--u) * 522);
  display: grid;
  grid-template-columns: calc(var(--u) * 328) minmax(0, 1fr);
  align-items: center;
  gap: calc(var(--u) * 22);
  width: calc(var(--u) * 632);
  translate: 0 -50%;
}

.bounty {
  position: relative;
  padding: calc(var(--u) * 26) calc(var(--u) * 24) calc(var(--u) * 24);
  border: 1px solid #0f172914;
  border-radius: calc(var(--u) * 28);
  background: #fffffff5;
  box-shadow:
    0 calc(var(--u) * 26) calc(var(--u) * 60) #0f172a1c,
    0 calc(var(--u) * 4) calc(var(--u) * 12) #0f172a0a;
  translate: calc(var(--look-x) * var(--u) * -6)
    calc(var(--look-y) * var(--u) * -5);
  animation: open 0.75s cubic-bezier(0.34, 1.25, 0.64, 1) 0.2s both;
}

/* The piece sits on the card's corner, in front of it. */
.prize {
  position: absolute;
  top: calc(var(--u) * -40);
  right: calc(var(--u) * -18);
  width: calc(var(--u) * 124);
  height: calc(var(--u) * 124);
  object-fit: contain;
  filter: drop-shadow(0 calc(var(--u) * 14) calc(var(--u) * 12) #0d142929);
  animation: bob 5s ease-in-out infinite alternate;
}

.tag {
  display: flex;
  align-items: center;
  gap: calc(var(--u) * 8);
  margin: 0;
  color: #4d5c75;
  font-size: calc(var(--u) * 11);
  font-weight: 500;
  letter-spacing: calc(var(--u) * 0.6);
  text-transform: uppercase;
}

.pip {
  width: calc(var(--u) * 7);
  height: calc(var(--u) * 7);
  border-radius: 50%;
  background: var(--accent);
}

.name {
  margin: calc(var(--u) * 6) 0 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: calc(var(--u) * 34);
  font-weight: 800;
  line-height: calc(var(--u) * 40);
  letter-spacing: calc(var(--u) * -0.4);
}

.line {
  max-width: calc(var(--u) * 236);
  margin: calc(var(--u) * 8) 0 0;
  color: var(--ui-text-toned);
  font-size: calc(var(--u) * 15);
  line-height: calc(var(--u) * 23);
}

.small {
  margin: 0;
  color: #5c6b85;
  font-size: calc(var(--u) * 10);
  font-weight: 500;
  letter-spacing: calc(var(--u) * 0.7);
  text-transform: uppercase;
}

.bounty .small {
  margin-top: calc(var(--u) * 18);
}

.jobs {
  display: flex;
  flex-direction: column;
  gap: calc(var(--u) * 8);
  margin: calc(var(--u) * 8) 0 0;
  padding: 0;
  list-style: none;
}

.job {
  display: flex;
  align-items: center;
  gap: calc(var(--u) * 12);
  padding: calc(var(--u) * 10) calc(var(--u) * 12);
  border-radius: calc(var(--u) * 14);
  background: color-mix(in srgb, var(--accent) 6%, #fff);
  animation: slide 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: calc(var(--i) * 90ms + 520ms);
}

.reward {
  flex: none;
  min-width: calc(var(--u) * 46);
  padding: calc(var(--u) * 5) 0;
  border-radius: calc(var(--u) * 10);
  background: var(--accent);
  color: #fff;
  font-family: var(--font-heading);
  font-size: calc(var(--u) * 15);
  font-weight: 700;
  line-height: calc(var(--u) * 20);
  text-align: center;
}

.what {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.task {
  color: var(--ui-text-highlighted);
  font-size: calc(var(--u) * 14);
  font-weight: 500;
  line-height: calc(var(--u) * 19);
}

.about {
  color: var(--ui-text-dimmed);
  font-size: calc(var(--u) * 12);
  line-height: calc(var(--u) * 16);
}

.actions {
  display: flex;
  align-items: center;
  gap: calc(var(--u) * 14);
  margin-top: calc(var(--u) * 20);
}

.age {
  color: var(--ui-text-dimmed);
  font-size: calc(var(--u) * 13);
}

.tools {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: calc(var(--u) * 12);
  margin-top: calc(var(--u) * 10);
}

.tool {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: calc(var(--u) * 12) calc(var(--u) * 8) calc(var(--u) * 12);
  border: 1px solid #0f172914;
  border-radius: calc(var(--u) * 20);
  background: #fff;
  box-shadow: 0 calc(var(--u) * 6) calc(var(--u) * 18) #0f172a0d;
  cursor: pointer;
  transition:
    transform 0.35s cubic-bezier(0.34, 1.5, 0.64, 1),
    border-color 0.2s ease-out,
    box-shadow 0.2s ease-out;
  animation: open 0.6s cubic-bezier(0.34, 1.35, 0.64, 1) both;
  animation-delay: calc(var(--i) * 70ms + 320ms);
}

.tool:hover,
.tool:focus-visible {
  border-color: color-mix(in srgb, var(--accent) 55%, transparent);
  box-shadow: 0 calc(var(--u) * 14) calc(var(--u) * 30) #0f172a21;
  transform: translateY(calc(var(--u) * -5));
}

.tool:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: 3px;
}

.float {
  display: block;
  animation: bob 5.5s ease-in-out infinite alternate;
}

.tool img {
  display: block;
  width: calc(var(--u) * 70);
  height: calc(var(--u) * 70);
  object-fit: contain;
  filter: drop-shadow(0 calc(var(--u) * 8) calc(var(--u) * 8) #0d14291f);
  transition: transform 0.4s cubic-bezier(0.34, 1.6, 0.64, 1);
}

.tool:hover img,
.tool:focus-visible img {
  transform: scale(1.16) rotate(-8deg);
}

.tool-name {
  margin-top: calc(var(--u) * 6);
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: calc(var(--u) * 14);
  font-weight: 700;
  line-height: calc(var(--u) * 18);
  white-space: nowrap;
}

.tool-makes {
  color: var(--ui-text-dimmed);
  font-size: calc(var(--u) * 12);
  line-height: calc(var(--u) * 16);
}

.go {
  position: absolute;
  top: calc(var(--u) * 10);
  right: calc(var(--u) * 10);
  width: calc(var(--u) * 14);
  height: calc(var(--u) * 14);
  color: var(--accent);
  opacity: 0;
  transition: opacity 0.2s ease-out;
}

.tool:hover .go,
.tool:focus-visible .go {
  opacity: 1;
}

/* The class sits on the root itself: some heroes wrap this in an element of their own called .wide. */
.make.low-room {
  top: calc(var(--u) * 622);
  left: 50%;
  grid-template-columns: calc(var(--u) * 624) minmax(0, 1fr);
  gap: calc(var(--u) * 26);
  width: calc(var(--u) * 1090);
  translate: -50% -50%;
}

.make.low-room .bounty {
  display: grid;
  grid-template-columns: calc(var(--u) * 262) minmax(0, 1fr);
  grid-template-rows: auto auto auto 1fr;
  column-gap: calc(var(--u) * 24);
}

.make.low-room .tag {
  grid-area: 1 / 1;
}

.make.low-room .name {
  grid-area: 2 / 1;
}

.make.low-room .line {
  grid-area: 3 / 1;
}

.make.low-room .actions {
  grid-area: 4 / 1;
  align-self: end;
}

.make.low-room .bounty .small {
  grid-area: 1 / 2;
  margin-top: 0;
}

.make.low-room .jobs {
  grid-area: 2 / 2 / 5 / 3;
}

/* The piece moves off the corner, which the examples now fill, to the end of the words' column. */
.make.low-room .prize {
  top: calc(var(--u) * -38);
  right: auto;
  left: calc(var(--u) * 192);
  width: calc(var(--u) * 104);
  height: calc(var(--u) * 104);
}

.make.low-room .tools {
  grid-template-columns: repeat(3, 1fr);
}

@keyframes open {
  from {
    opacity: 0;
    transform: translateY(calc(var(--u) * 30)) scale(0.92);
  }
}

@keyframes slide {
  from {
    opacity: 0;
    transform: translateX(calc(var(--u) * -14));
  }
}

@keyframes bob {
  from {
    transform: translateY(calc(var(--u) * -4)) rotate(-3deg);
  }
  to {
    transform: translateY(calc(var(--u) * 4)) rotate(3deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .bounty,
  .prize,
  .job,
  .tool,
  .float {
    animation: none;
  }
}
</style>
