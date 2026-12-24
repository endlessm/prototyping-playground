<!-- @studio-id 1v89y4zmpn9xr1nh -->
<!-- From the Paper file's v03: four cells on soft washes of colour. Learning Pathways is a learner at the centre of rings of skills, with three routes that draw themselves and change colour at each skill; XP & Skills shows one skill gaining XP; Tools is a moving row of large icons; Community is one contributor's post. -->
<script setup lang="ts">
import { ref } from 'vue'
import KitSection from '../_kit/KitSection.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import Orbit from '../_next-build/r3-Orbit.vue'
import Post from '../_next-build/r3-Post.vue'
import ToolBelt from '../_next-build/r3-ToolBelt.vue'
import XpGain from '../_next-build/r3-XpGain.vue'
import { community, pathways, tools, xp } from '../_next-build/r3-content'

// The pathways' drawing counts the laps; XP's gain lands again with each one.
const lap = ref(0)
</script>

<template>
  <KitSection>
    <SectionHeading
      title="Your next build starts here"
      lede="Skills, tools and people to take you from a first idea to a game others play."
    />
    <div class="nb7-grid">
      <article class="nb7-card nb7-path" aria-labelledby="nb7-path-title">
        <header class="nb7-head">
          <h3 id="nb7-path-title" class="nb7-title">{{ pathways.title }}</h3>
          <p class="nb7-line">{{ pathways.line }}</p>
        </header>
        <Orbit class="nb7-orbit" :lap="lap" @lap="lap += 1" />
      </article>

      <article class="nb7-card nb7-xp" aria-labelledby="nb7-xp-title">
        <header class="nb7-head">
          <h3 id="nb7-xp-title" class="nb7-title">{{ xp.title }}</h3>
          <p class="nb7-line">
            <span v-for="sentence in xp.lines" :key="sentence" class="nb7-sentence">{{ sentence }}{{ ' ' }}</span>
          </p>
        </header>
        <XpGain class="nb7-gain" :lap="lap" />
      </article>

      <article class="nb7-card nb7-tools" aria-labelledby="nb7-tools-title">
        <header class="nb7-head">
          <h3 id="nb7-tools-title" class="nb7-title">{{ tools.title }}</h3>
          <p class="nb7-line">{{ tools.line }}</p>
        </header>
        <ToolBelt class="nb7-belt" />
      </article>

      <article class="nb7-card nb7-community" aria-labelledby="nb7-community-title">
        <header class="nb7-head">
          <h3 id="nb7-community-title" class="nb7-title">{{ community.title }}</h3>
          <p class="nb7-line">{{ community.line }}</p>
        </header>
        <Post class="nb7-post" />
      </article>
    </div>
  </KitSection>
</template>

<style scoped>
.nb7-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  margin-top: 40px;
}

/* A cell: white running into a faint grey, under two soft washes of its own colours from opposite corners. */
.nb7-card {
  position: relative;
  display: flex;
  overflow: clip;
  flex-direction: column;
  padding: 30px;
  border: 1px solid #e2e8f0;
  border-radius: var(--kit-radius-md);
  background:
    radial-gradient(
      circle farthest-corner at var(--at-a),
      color-mix(in srgb, var(--wash-a) 13%, transparent),
      transparent 55%
    ),
    radial-gradient(
      circle farthest-corner at var(--at-b),
      color-mix(in srgb, var(--wash-b) 11%, transparent),
      transparent 50%
    ),
    linear-gradient(#fff, #f8fafc);
  box-shadow: 0 6px 16px -12px #0f172a2e;
}

.nb7-path {
  --wash-a: #ff6900;
  --wash-b: #ad46ff;
  --at-a: 100% 0%;
  --at-b: 0% 100%;
}

.nb7-xp {
  --wash-a: #ad46ff;
  --wash-b: #ff2056;
  --at-a: 100% 100%;
  --at-b: 0% 0%;
}

.nb7-tools {
  --wash-a: #3b82f6;
  --wash-b: #70e8f0;
  --at-a: 100% 100%;
  --at-b: 0% 0%;
}

.nb7-community {
  --wash-a: #00c16a;
  --wash-b: #70e8f0;
  --at-a: 0% 0%;
  --at-b: 100% 100%;
}

.nb7-head {
  position: relative;
  z-index: 1;
}

.nb7-title {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.01em;
  line-height: 1.2;
}

.nb7-line {
  margin: 8px 0 0;
  color: #475569;
  font-size: 16px;
  line-height: 24px;
  text-wrap: pretty;
}

/* Learning Pathways: the orbit under the text, scaled to a narrow cell. 384px is the skills' rings with their
   tiles. */
.nb7-path .nb7-orbit {
  --orb-s: 0.6;
  min-height: calc(384px * var(--orb-s) + 32px);
  margin-top: 8px;
}

.nb7-xp {
  gap: 20px;
}

.nb7-xp .nb7-line {
  margin-top: 4px;
}

/* Tools: the row runs from edge to edge of the cell, under the text. */
.nb7-tools {
  justify-content: space-between;
  gap: 32px;
}

.nb7-tools .nb7-belt {
  margin: 0 -30px -16px;
}

/* Community: the post sits on the cell's lower edge and runs off it, so its frame has no bottom. */
.nb7-community {
  justify-content: space-between;
  gap: 52px;
  padding-bottom: 0;
}

.nb7-community .nb7-post {
  flex: none;
  margin-bottom: -20px;
  padding-bottom: 35px;
}

@container kit-section (min-width: 440px) {
  .nb7-path .nb7-orbit {
    --orb-s: 0.72;
  }
}

@container kit-section (min-width: 576px) {
  .nb7-path .nb7-orbit {
    --orb-s: 1;
  }
}

@container kit-section (min-width: 640px) {
  .nb7-grid {
    gap: 20px;
  }
}

/* From here Tools and Community share a row. */
@container kit-section (min-width: 800px) {
  .nb7-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .nb7-path,
  .nb7-xp {
    grid-column: 1 / -1;
  }

  /* XP's gain sits beside its text, each sentence on its own line. */
  .nb7-xp {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  .nb7-xp .nb7-head {
    min-width: 0;
    flex: 1;
  }

  .nb7-sentence {
    display: block;
  }

  .nb7-xp .nb7-gain {
    min-width: 240px;
    flex: 0 1 336px;
  }
}

/* Desktop, as drawn: Learning Pathways over XP on the left, Tools over Community on the right. */
@container kit-section (min-width: 1024px) {
  .nb7-grid {
    grid-template-columns: minmax(0, 809fr) minmax(0, 447fr);
    grid-template-rows: 261px 205px minmax(153px, auto);
    gap: 24px;
    margin-top: 52px;
  }

  .nb7-path {
    grid-area: 1 / 1 / 3 / 2;
  }

  .nb7-xp {
    grid-area: 3 / 1;
  }

  .nb7-tools {
    grid-area: 1 / 2;
  }

  /* Its rows set its height: the post must not stretch them, and gives up room above it first. */
  .nb7-community {
    grid-area: 2 / 2 / 4 / 3;
    gap: 16px;
    contain: size;
  }

  /* The orbit fills the cell behind the text, its centre a little under the cell's middle. */
  .nb7-path .nb7-orbit {
    position: absolute;
    inset: 82px 0 0;
    min-height: 0;
    margin: 0;
  }
}
</style>
