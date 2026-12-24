<script setup lang="ts">
import playbookArt from './clay/checklist.webp'
import trainingArt from './clay/steps-flag.webp'

// Low: for a low, wide room under the hero's copy. The words sit beside the two halves, and the card leaves the asking
// to the hero's own button.
defineProps<{ low?: boolean }>()

// Facts from the system's Programs: the training's four parts, and the programs that have a playbook.
const parts = ['Overview', 'Structure and tools', 'Walk the Walk', 'Wrap-up']
const playbooks = [
  { program: 'Explore: Threadbare', size: '13 workshops' },
  { program: 'Explore: Godot', size: '10 sessions' },
  { program: 'Core: Threadbare', size: '18 sessions' },
  { program: 'More: Threadbare', size: '6 milestones' },
]
</script>

<template>
  <div class="teach" :class="{ 'low-room': low }">
    <article class="binder">
      <div class="lead">
        <p class="tag"><i class="pip" />Start here</p>
        <h2 class="name">Training and playbooks</h2>
        <p class="line">
          Learn to run a program at your own pace, then follow its playbook,
          session by session.
        </p>
      </div>
      <div class="halves">
        <section class="half">
          <img class="art" :src="trainingArt" alt="" draggable="false" />
          <h3>Educator Training</h3>
          <ol class="parts">
            <li v-for="(part, i) in parts" :key="part" :style="{ '--n': i }">
              <span class="count">{{ i + 1 }}</span
              >{{ part }}
            </li>
          </ol>
          <p class="note">At your own pace · Certificate</p>
        </section>
        <section class="half">
          <img class="art late" :src="playbookArt" alt="" draggable="false" />
          <h3>Playbooks</h3>
          <ul class="books">
            <li v-for="book in playbooks" :key="book.program">
              <button type="button" class="book">
                <span class="program">{{ book.program }}</span>
                <span class="size">{{ book.size }}</span>
                <UIcon name="i-lucide-arrow-right" class="go" />
              </button>
            </li>
          </ul>
          <p class="note">One for each program</p>
        </section>
      </div>
      <div v-if="!low" class="actions">
        <UButton size="xl" trailing-icon="i-lucide-arrow-right">
          Start the training
        </UButton>
        <span class="free">Free for educators</span>
      </div>
    </article>
  </div>
</template>

<style scoped>
.teach {
  --accent: #3b82f6;
  position: absolute;
  top: 50%;
  left: calc(var(--u) * 526);
  width: calc(var(--u) * 620);
  translate: 0 -50%;
  animation: open 0.75s cubic-bezier(0.34, 1.25, 0.64, 1) 0.2s both;
}

/* The card leans a little toward the pointer. */
.binder {
  padding: calc(var(--u) * 28);
  border: 1px solid #0f172914;
  border-radius: calc(var(--u) * 28);
  background: #fffffff5;
  box-shadow:
    0 calc(var(--u) * 26) calc(var(--u) * 60) #0f172a1c,
    0 calc(var(--u) * 4) calc(var(--u) * 12) #0f172a0a;
  transform: perspective(calc(var(--u) * 1500))
    rotateY(calc(var(--look-x) * 2.4deg))
    rotateX(calc(var(--look-y) * -2.4deg));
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
  max-width: calc(var(--u) * 440);
  margin: calc(var(--u) * 8) 0 0;
  color: var(--ui-text-toned);
  font-size: calc(var(--u) * 16);
  line-height: calc(var(--u) * 24);
}

.halves {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: calc(var(--u) * 14);
  margin-top: calc(var(--u) * 20);
}

.half {
  position: relative;
  padding: calc(var(--u) * 18) calc(var(--u) * 18) calc(var(--u) * 16);
  border-radius: calc(var(--u) * 18);
  background: color-mix(in srgb, var(--accent) 6%, #fff);
}

.half h3 {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: calc(var(--u) * 18);
  font-weight: 700;
  line-height: calc(var(--u) * 24);
}

/* The piece sits on the corner of its half, in front of the card. */
.art {
  position: absolute;
  top: calc(var(--u) * -34);
  right: calc(var(--u) * -12);
  width: calc(var(--u) * 92);
  height: calc(var(--u) * 92);
  object-fit: contain;
  filter: drop-shadow(0 calc(var(--u) * 12) calc(var(--u) * 10) #0d142929);
  translate: calc(var(--look-x) * var(--u) * -8)
    calc(var(--look-y) * var(--u) * -6);
  animation: bob 5s ease-in-out infinite alternate;
}

.art.late {
  animation-delay: -2.5s;
}

.parts,
.books {
  display: flex;
  flex-direction: column;
  gap: calc(var(--u) * 4);
  margin: calc(var(--u) * 12) 0 0;
  padding: 0;
  list-style: none;
}

.parts li {
  display: flex;
  align-items: center;
  gap: calc(var(--u) * 10);
  height: calc(var(--u) * 30);
  color: var(--ui-text-toned);
  font-size: calc(var(--u) * 14);
}

/* The four parts light up one after the other, like a training being taken. */
.count {
  display: grid;
  flex: none;
  place-items: center;
  width: calc(var(--u) * 22);
  height: calc(var(--u) * 22);
  border-radius: 50%;
  background: #fff;
  color: #4d5c75;
  font-size: calc(var(--u) * 11);
  font-weight: 600;
  box-shadow: inset 0 0 0 1px #0f17291f;
  animation: lit 6.4s infinite;
  animation-delay: calc(var(--n) * 1.6s);
}

.book {
  display: flex;
  align-items: center;
  gap: calc(var(--u) * 8);
  width: 100%;
  height: calc(var(--u) * 30);
  padding: 0 calc(var(--u) * 8);
  border: 0;
  border-radius: calc(var(--u) * 8);
  background: none;
  color: var(--ui-text-toned);
  font-size: calc(var(--u) * 14);
  text-align: left;
  cursor: pointer;
  translate: calc(var(--u) * -8) 0;
  transition:
    background-color 0.2s ease-out,
    translate 0.3s cubic-bezier(0.34, 1.5, 0.64, 1);
}

.book:hover,
.book:focus-visible {
  background: #fff;
  translate: calc(var(--u) * -4) 0;
}

.book:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: 1px;
}

.program {
  color: var(--ui-text-highlighted);
  font-weight: 500;
  white-space: nowrap;
}

.size {
  margin-left: auto;
  color: var(--ui-text-dimmed);
  font-size: calc(var(--u) * 12);
  white-space: nowrap;
}

.go {
  flex: none;
  width: 0;
  height: calc(var(--u) * 14);
  opacity: 0;
  transition:
    width 0.2s ease-out,
    opacity 0.2s ease-out;
}

.book:hover .go,
.book:focus-visible .go {
  width: calc(var(--u) * 14);
  opacity: 1;
}

.note {
  margin: calc(var(--u) * 10) 0 0;
  color: var(--ui-text-dimmed);
  font-size: calc(var(--u) * 12);
}

.actions {
  display: flex;
  align-items: center;
  gap: calc(var(--u) * 16);
  margin-top: calc(var(--u) * 22);
}

.free {
  color: var(--ui-text-dimmed);
  font-size: calc(var(--u) * 13);
}

/* The class sits on the root itself: some heroes wrap this in an element of their own called .wide. */
.teach.low-room {
  top: calc(var(--u) * 622);
  left: 50%;
  width: calc(var(--u) * 940);
  translate: -50% -50%;
}

.teach.low-room .binder {
  display: grid;
  grid-template-columns: calc(var(--u) * 240) minmax(0, 1fr);
  align-items: center;
  gap: calc(var(--u) * 28);
  padding: calc(var(--u) * 24) calc(var(--u) * 24) calc(var(--u) * 24)
    calc(var(--u) * 30);
}

.teach.low-room .name {
  font-size: calc(var(--u) * 30);
  line-height: calc(var(--u) * 34);
}

.teach.low-room .line {
  font-size: calc(var(--u) * 15);
  line-height: calc(var(--u) * 23);
}

.teach.low-room .halves {
  margin-top: 0;
}

@keyframes open {
  from {
    opacity: 0;
    transform: translateY(calc(var(--u) * 34)) scale(0.94);
  }
}

@keyframes bob {
  from {
    transform: translateY(calc(var(--u) * -5)) rotate(-3deg);
  }
  to {
    transform: translateY(calc(var(--u) * 5)) rotate(3deg);
  }
}

@keyframes lit {
  0%,
  22% {
    background: var(--accent);
    color: #fff;
    box-shadow: 0 0 0 calc(var(--u) * 4)
      color-mix(in srgb, var(--accent) 18%, transparent);
  }
  28%,
  100% {
    background: #fff;
    color: #4d5c75;
    box-shadow: inset 0 0 0 1px #0f17291f;
  }
}

@media (prefers-reduced-motion: reduce) {
  .teach,
  .art,
  .count {
    animation: none;
  }
}
</style>
