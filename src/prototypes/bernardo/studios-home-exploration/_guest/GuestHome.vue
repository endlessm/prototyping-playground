<script setup lang="ts">
import { computed, ref } from 'vue'
import { breakdown, exercises, links, quests, type Direction } from './content'
import FirstScene from './FirstScene.vue'
import endstar from '~/assets/images/endstar-bg.webp'
import logo from '~/assets/images/logo-endless-navbar.svg'
import lightLogo from '~/assets/images/logo-endless-studios-orange.svg'
import meadow from '../_home/art/game-meadow.webp'
import water from '../_home/art/game-explore-left.webp'

const props = defineProps<{ direction: Direction }>()
const index = ref(props.direction === 3 ? 2 : 0)
const project = computed(() => quests[index.value]!)
const beat = ref(0)
const scene = ref<InstanceType<typeof FirstScene>>()
const saved = ref(false)
const code = ref(false)
const selected = ref<number>()
const detail = computed(() =>
  selected.value !== undefined ? quests[selected.value] : undefined,
)
const tools = ref<HTMLElement>()
const projects = ref<HTMLElement>()
const first = computed(() =>
  saved.value ? 'Continue your scene' : exercises[props.direction]!.cta,
)
const duration = computed(() =>
  saved.value
    ? 'Private preview · This page only'
    : '2 min · No account needed',
)

function move(n: number) {
  index.value = (index.value + n + quests.length) % quests.length
}
function jump(target?: HTMLElement) {
  target?.scrollIntoView({ block: 'start' })
  target?.focus({ preventScroll: true })
}
</script>

<template>
  <div class="guest" :class="'version-' + direction">
    <header>
      <div class="wrap top">
        <img
          :src="direction === 3 ? lightLogo : logo"
          class="brand"
          alt="Endless Studios"
        />
        <nav aria-label="Explore">
          <button @click="jump(tools)">Games &amp; tools</button>
          <a :href="links.educators" target="_blank" rel="noopener noreferrer"
            >For educators</a
          >
          <button @click="code = true">{{ $t('i_have_a_code') }}</button>
        </nav>
        <a
          class="login"
          :href="links.login"
          target="_blank"
          rel="noopener noreferrer"
          >{{ $t('login') }} <UIcon name="i-lucide-arrow-up-right"
        /></a>
      </div>
    </header>
    <main>
      <section v-if="direction === 0" class="premiere">
        <img :src="meadow" alt="" />
        <div class="wrap">
          <div class="tag">
            <UIcon name="i-lucide-gamepad-2" /> Featured game · Threadbare
          </div>
          <h1>Play their world.<br /><em>Make yours.</em></h1>
          <p>
            A world made of fabric is coming apart. Step into the stories
            learners built for Threadbare, then try making a scene of your own.
          </p>
          <div class="actions">
            <button class="primary" @click="scene?.start()">
              {{ first }} <UIcon name="i-lucide-arrow-right" />
            </button>
            <a
              :href="links.game"
              target="_blank"
              rel="noopener noreferrer"
              class="secondary"
              ><UIcon name="i-lucide-play" />Play Threadbare</a
            >
          </div>
          <span class="meta"
            >{{ duration }} <span>Game requires a keyboard</span></span
          >
        </div>
      </section>

      <section v-else-if="direction === 1" class="spotlight">
        <div class="wrap">
          <div class="edition">
            <span><UIcon name="i-lucide-asterisk" /> Made by learners</span
            ><span>StoryQuest &nbsp; 0{{ index + 1 }} / 04</span>
          </div>
          <div class="split">
            <div aria-live="polite">
              <h1>{{ project.hook }}</h1>
              <p>
                {{ project.pitch }} Learners turned that idea into a playable
                story in Threadbare.
              </p>
              <div class="lesson">{{ project.lesson }}</div>
              <div class="actions">
                <button class="primary" @click="scene?.start()">
                  {{ first }} <UIcon name="i-lucide-arrow-right" />
                </button>
                <span class="meta">{{ duration }}</span>
              </div>
            </div>
            <div class="folio">
              <figure>
                <img :src="project.art" :alt="project.name + ' artwork'" />
                <figcaption>
                  <strong>{{ project.name }}</strong
                  ><span>{{ project.credit }}</span>
                </figcaption>
              </figure>
              <div class="arrows">
                <button aria-label="Previous story" @click="move(-1)">
                  <UIcon name="i-lucide-arrow-left" />
                </button>
                <button class="text-link" @click="selected = index">
                  How to play
                </button>
                <button aria-label="Next story" @click="move(1)">
                  <UIcon name="i-lucide-arrow-right" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section v-else-if="direction === 2" class="breakdown">
        <div class="wrap">
          <div class="tag">
            <UIcon name="i-lucide-layers" /> Inside a learner project · El
            Abrigo
          </div>
          <h1>How a coat becomes a quest</h1>
          <p>
            See how learners turned a mountain crossing into a playable story in
            Threadbare.
          </p>
          <div class="workshop">
            <figure>
              <img
                :src="quests[1]!.art"
                alt="A character on a snowy knitted path in El Abrigo"
              />
              <figcaption>
                El Abrigo · Explore and Core programs
                <button class="text-link" @click="selected = 1">
                  How to play
                </button>
              </figcaption>
            </figure>
            <div class="beats">
              <div
                v-for="(part, i) in breakdown"
                :key="part.name"
                :class="{ on: beat === i }"
              >
                <button :aria-expanded="beat === i" @click="beat = i">
                  <span>0{{ i + 1 }}</span
                  >{{ part.name
                  }}<UIcon
                    :name="
                      beat === i
                        ? 'i-lucide-circle-check'
                        : 'i-lucide-chevron-down'
                    "
                  />
                </button>
                <p v-if="beat === i">{{ part.body }}</p>
              </div>
              <div class="actions">
                <button class="primary" @click="scene?.start()">
                  {{ first }} <UIcon name="i-lucide-arrow-right" />
                </button>
                <span class="meta">{{ duration }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        v-else-if="direction === 3"
        ref="projects"
        tabindex="-1"
        class="arcade"
      >
        <div class="wrap">
          <div class="tag">
            <UIcon name="i-lucide-joystick" /> Threadbare · Learner arcade
          </div>
          <h1>What would you play?</h1>
          <p>
            Try a StoryQuest made by learners. Then play with two endings in a
            scene of your own.
          </p>
          <div class="cabinet">
            <div class="marquee" aria-live="polite">
              <img :src="project.art" :alt="project.name + ' artwork'" />
              <div>
                <span>{{ project.credit }}</span>
                <h2>{{ project.name }}</h2>
                <p>{{ project.pitch }}</p>
                <button class="secondary" @click="selected = index">
                  <UIcon name="i-lucide-play" /> How to play
                </button>
              </div>
            </div>
            <div class="playlist">
              <button
                v-for="(game, i) in quests"
                :key="game.name"
                :aria-pressed="index === i"
                @click="index = i"
              >
                <img :src="game.art" alt="" /><span>{{ game.name }}</span
                ><UIcon v-if="index === i" name="i-lucide-chevron-right" />
              </button>
            </div>
          </div>
          <div class="arcade-start">
            <strong>Now you choose what happens next.</strong>
            <div class="actions">
              <span class="meta">{{ duration }}</span>
              <button class="primary" @click="scene?.start()">
                {{ first }} <UIcon name="i-lucide-arrow-right" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section v-else class="challenge">
        <div class="wrap">
          <div class="brief">
            <div class="tag">
              <UIcon name="i-lucide-shuffle" /> Studio challenge · Switch sides
            </div>
            <h1>What if you were <em>the final boss?</em></h1>
            <p>
              Two students made their first game in Endstar by switching sides.
              Try it yourself: take a familiar story and swap who saves the day.
            </p>
            <div class="actions">
              <button class="primary" @click="scene?.start()">
                {{ first }} <UIcon name="i-lucide-arrow-right" />
              </button>
              <span class="meta">{{ duration }}</span>
            </div>
          </div>
          <div class="challenge-art">
            <img
              :src="endstar"
              alt="Endstar, the 3D game-making tool used in the challenge"
            />
            <span>Endstar</span>
          </div>
        </div>
      </section>

      <section v-if="direction === 4" class="case wrap">
        <div>
          <div class="tag">Student game · 2025</div>
          <h2>Dungeon Unexplorer</h2>
        </div>
        <div>
          <p>
            Instead of fighting a boss, you are the boss. Solve puzzles to
            escape the dungeon and reach sunlight. Darkspawn Devils built this
            game for Arizona State University’s Endstar Game Maker Spark
            Challenge.
          </p>
          <a
            class="text-link"
            :href="links.challenge"
            target="_blank"
            rel="noopener noreferrer"
            >Read the story at ASU <UIcon name="i-lucide-arrow-up-right"
          /></a>
        </div>
      </section>

      <section
        v-if="direction !== 3"
        ref="projects"
        tabindex="-1"
        class="showroom wrap"
      >
        <div class="section-head">
          <div>
            <h2>
              {{
                direction === 0
                  ? 'Made by learners'
                  : direction === 1
                    ? 'More from the storybook'
                    : direction === 2
                      ? 'More ideas to take apart'
                      : 'From the Threadbare community'
              }}
            </h2>
            <p>
              These StoryQuests are part of Threadbare. Talk to an Elder in the
              game to find them.
            </p>
          </div>
          <a
            class="text-link"
            :href="links.book"
            target="_blank"
            rel="noopener noreferrer"
            >See all StoryQuests <UIcon name="i-lucide-arrow-up-right"
          /></a>
        </div>
        <div
          class="shelf"
          :class="{ three: direction === 1 || direction === 2 }"
        >
          <template v-for="(item, i) in quests" :key="item.name">
            <button
              v-if="
                !(direction === 1 && i === index) &&
                !(direction === 2 && i === 1)
              "
              @click="selected = i"
            >
              <img :src="item.art" alt="" loading="lazy" />
              <strong
                >{{ item.name }} <UIcon name="i-lucide-arrow-up-right"
              /></strong>
              <span>{{ item.credit }}</span>
            </button>
          </template>
        </div>
      </section>

      <section ref="tools" tabindex="-1" class="tools wrap">
        <h2>Where will you make your game?</h2>
        <div class="duo">
          <article>
            <img :src="water" alt="" loading="lazy" />
            <div>
              <h3>Threadbare</h3>
              <p>
                Make art, music or a StoryQuest for an open-source adventure.
                Play in your browser with a keyboard.
              </p>
              <a
                :href="links.game"
                class="text-link"
                target="_blank"
                rel="noopener noreferrer"
                >Play Threadbare <UIcon name="i-lucide-arrow-up-right"
              /></a>
            </div>
          </article>
          <article>
            <img :src="endstar" alt="" loading="lazy" />
            <div>
              <h3>Endstar</h3>
              <p>
                Build a 3D world with friends. You’ll need a Windows PC or Mac
                and an account to create in Endstar.
              </p>
              <a
                :href="links.endstar"
                class="text-link"
                target="_blank"
                rel="noopener noreferrer"
                >Explore Endstar <UIcon name="i-lucide-arrow-up-right"
              /></a>
            </div>
          </article>
        </div>
      </section>
    </main>

    <footer class="wrap">
      <button @click="jump(projects)">Learner projects</button>
      <a :href="links.educators" target="_blank" rel="noopener noreferrer"
        >For educators</a
      >
      <button @click="code = true">{{ $t('i_have_a_code') }}</button>
      <button class="text-link" @click="scene?.start()">
        {{ first }} <UIcon name="i-lucide-arrow-right" />
      </button>
    </footer>

    <UModal
      :open="!!detail"
      :title="detail?.name"
      :description="detail?.credit"
      @update:open="!$event && (selected = undefined)"
    >
      <template #body>
        <div v-if="detail" class="info">
          <img :src="detail.art" :alt="detail.name + ' artwork'" />
          <p>{{ detail.pitch }}</p>
          <p>
            In Threadbare, talk to an Elder and look for
            <strong>{{ detail.name }}</strong> in the storybook. Use a computer
            with a keyboard.
          </p>
          <div class="actions">
            <a
              class="primary"
              :href="links.game"
              target="_blank"
              rel="noopener noreferrer"
              >Play Threadbare <UIcon name="i-lucide-arrow-up-right"
            /></a>
            <a
              class="text-link"
              :href="links.book"
              target="_blank"
              rel="noopener noreferrer"
              >View the storybook</a
            >
          </div>
        </div>
      </template>
    </UModal>

    <UModal
      v-model:open="code"
      title="Join your program"
      description="Use the access code your educator gave you."
    >
      <template #body>
        <div class="info">
          <p>
            Log in or sign up for Endless Studios. Choose “I have a code” and
            enter it there. You’ll find the program under My Programs.
          </p>
          <a
            class="primary"
            :href="links.login"
            target="_blank"
            rel="noopener noreferrer"
            >Open Endless Studios <UIcon name="i-lucide-arrow-up-right"
          /></a>
        </div>
      </template>
    </UModal>
    <FirstScene ref="scene" :direction="direction" @saved="saved = true" />
  </div>
</template>

<style scoped src="./guest.css"></style>
