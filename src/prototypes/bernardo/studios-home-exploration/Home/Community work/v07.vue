<!-- @studio-id 89dntbhwy7dwzmyf -->
<!-- A plain gallery, after Bernardo's note on v03: the eight games in a grid, each a thumbnail with its name, who made it and its story. Nothing opens or moves, and there is no grid behind the section. -->
<script setup lang="ts">
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { createAccount } from '../_kit/actions'
import { games, threadbareUrl } from '../_community-work/games'
</script>

<template>
  <KitSection>
    <SectionHeading
      align="center"
      title="Selected work from the"
      highlight="community"
      lede="Threadbare, and the short games learners built inside it."
    />

    <ul class="cw7-gallery">
      <li v-for="game in games" :key="game.id" class="cw7-game">
        <span class="cw7-thumb" :style="{ background: game.ground }">
          <img
            :src="game.art"
            alt=""
            :width="game.width"
            :height="game.height"
            loading="lazy"
            :style="{ objectPosition: game.position }"
          />
        </span>
        <h3 class="cw7-name" :lang="game.lang">{{ game.name }}</h3>
        <p class="cw7-made">Made by {{ game.credit }}</p>
        <p class="cw7-story">{{ game.line }}</p>
      </li>
    </ul>

    <SectionActions
      class="cw7-actions"
      align="center"
      :actions="[createAccount, { label: 'Play Threadbare', kind: 'secondary', href: threadbareUrl }]"
    />
  </KitSection>
</template>

<style scoped>
.cw7-gallery {
  display: grid;
  gap: 32px var(--kit-gap);
  margin: 40px 0 0;
  padding: 0;
  list-style: none;
}

.cw7-game {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

/* Every thumbnail has the StoryQuests' own shape (480 by 280), so the rows line up. */
.cw7-thumb {
  display: block;
  overflow: hidden;
  aspect-ratio: 12 / 7;
  border-radius: var(--kit-radius-md);
  box-shadow: inset 0 0 0 1px #0f172a14;
}

.cw7-thumb img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cw7-name {
  margin: 14px 0 0;
  color: var(--kit-ink);
  font-family: var(--font-heading);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.01em;
  line-height: 1.3;
  text-wrap: balance;
}

.cw7-made {
  margin: 4px 0 0;
  color: var(--kit-muted);
  font-size: 14px;
  line-height: 1.4;
}

.cw7-story {
  margin: 8px 0 0;
  color: var(--kit-text);
  font-size: 15px;
  line-height: 1.5;
  text-wrap: pretty;
}

.cw7-actions {
  margin-top: 48px;
}

@container kit-section (min-width: 520px) {
  .cw7-gallery {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container kit-section (min-width: 1024px) {
  .cw7-gallery {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 40px var(--kit-gap);
    margin-top: 56px;
  }

  .cw7-story {
    font-size: 16px;
  }
}
</style>
