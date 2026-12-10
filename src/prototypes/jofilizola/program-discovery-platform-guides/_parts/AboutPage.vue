<script setup lang="ts">
import { computed, ref } from 'vue'
import { usePrototypeArtifactHref } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import EducatorAccountModal from './EducatorAccountModal.vue'
import JoinCard from './JoinCard.vue'
import RunCard from './RunCard.vue'
import Tb from './Tb.vue'
import TeachPrompt from './TeachPrompt.vue'
import asuLogo from './asu-logo.png'
import { programArt, programs, type Audience } from './programs'

// Laid out after the Studios AI program page (studios-ai.netlify.app/learn/explore-godot): title, Overview / Community /
// Projects, the artwork and summary beside a sticky card with the key facts and the way to join, then the curriculum
// as one card per stage, what you'll earn, and projects by other learners. Inside the app's frame (shell) and
// AppSimplePage, built from UCard, UBadge and UNavigationMenu. Overview, Community and Projects are sections of the one
// page here, reached by in-page links, so all three show at once (a non-member's tabs, Programs context, "Proposed
// enrollment").
// Proposed: the About page of Core: Threadbare, the program a non-member sees before joining. It answers what the
// program is, where it fits, who it's for, how long it takes, what's in it, what it builds and who else is there,
// beside the ways to join (learners) or to run it (educators). The About text is the live program page's, with its
// Spanish version behind the language switch. Sessions, hours, credentials, skills, impact figures and technical
// needs come from Endless Access's program guides (24 Nov 2026). The community's numbers, StoryQuests and quote are
// samples.
const props = defineProps<{ audience: Audience; cataloguePath: string }>()

const href = usePrototypeArtifactHref()
const program = programs.find((p) => p.id === 'core-threadbare')!
const teachOpen = ref(false)
const lang = ref<'en' | 'es'>('en')
const langItems = [
  { label: 'English', value: 'en' },
  { label: 'Español', value: 'es' },
]
// The title-less Threadbare scene, as on the catalogue cards; the page's own title sits above it.
const art = programArt(program)
const about = {
  en: 'Core: Threadbare is Endless Access’s flagship game-making program. Over five milestones, learners play and analyze games, form teams, and design, build, playtest, and launch a playable StoryQuest that they contribute to the open-source game Threadbare on GitHub. Learners work through the Play, Create, Share, and Reflect phases in every session and can earn the Community Game Making microcredential.',
  es: 'Core: Threadbare es el programa insignia de creación de videojuegos de Endless Access. A lo largo de cinco etapas, los participantes juegan y analizan videojuegos, forman equipos y diseñan, construyen, prueban y lanzan una StoryQuest jugable que aportan al juego de código abierto Threadbare en GitHub. En cada sesión recorren las fases de Jugar, Crear, Compartir y Reflexionar, y pueden obtener la microcredencial Community Game Making.',
}
const canBecomeEducator = computed(() => props.audience === 'guest' || props.audience === 'independent')
const breadcrumb = computed(() => [{ label: 'Programs', to: href(props.cataloguePath) }, { label: program.en.name }])

const facts = [
  { icon: 'i-lucide-sparkles', value: '2,000 XP', note: 'to earn the microcredential' },
  { icon: 'i-lucide-signal', value: 'Intermediate', note: 'Ages 15+' },
  { icon: 'i-lucide-calendar-days', value: '18 sessions', note: 'One hour each' },
  { icon: 'i-lucide-users', value: 'In a team', note: 'Facilitated or self-paced' },
  { icon: 'i-lucide-languages', value: 'English · Español', note: 'Offered by Endless Access' },
]

// The page's sections, as links within the page.
const sectionItems = [
  { label: 'Overview', to: '#about-overview' },
  { label: 'Community', to: '#community' },
  { label: 'Projects', to: '#projects' },
]

// Sample facilitators and tools, as the reference page lists them beside the join card.
const teachers = [
  { name: 'Evelyn Cho', role: 'Maple Ridge Secondary School' },
  { name: 'Daniel Okafor', role: 'Endless Access' },
  { name: 'Lucía Paredes', role: 'Endless Access · Español' },
]
const tools = ['Godot', 'Backstitch', 'GitHub']
const earnPoints = [
  { title: 'Show what you built', text: 'The certificate names the StoryQuest your team shipped.' },
  { title: 'Yours to keep', text: 'It never expires and stays on your learner profile.' },
  { title: 'Share it anywhere', text: 'Add it to a resume, a portfolio or LinkedIn.' },
]

const journey = [
  { tier: 'Explore', name: 'Explore: Threadbare', text: 'Play Threadbare, then build and submit your first game in short workshops.' },
  { tier: 'Core', name: 'Core: Threadbare', text: 'Design and ship a full StoryQuest across a structured, multi-week program.', current: true },
  { tier: 'More', name: 'More: Threadbare', text: 'Merge real work into the live, open-source game on GitHub.' },
]

const forYou = [
  'You’re 15 or older and want to make a real game, not just play one',
  'You’re new to Godot: the program starts from the fundamentals of game design',
  'You want to work in a team, collaborating like real developers on a shared project board',
  'You like stories: your team creates its own playable StoryQuest in the world of Threadbare',
]

type Domain = 'Game Design' | 'Engineering' | 'Management & Production' | 'Go to Market' | 'Art'
interface Session {
  n: number
  title: string
  question: string
  domain: Domain
}
const s = (n: number, title: string, question: string, domain: Domain): Session => ({ n, title, question, domain })
const BUILD = 'What makes a game good? What makes it great?'
const stages = [
  { title: 'Find the game in you', make: 'Your first ideas, and a sense of what makes a game a game', sessions: [s(1, 'What Makes a Game', 'What makes a video game a game?', 'Game Design'), s(2, 'Blue Sky Brainstorming', 'Can an idea ever be too big?', 'Game Design')] },
  { title: 'Get set up in Godot', make: 'A mechanic made your own, and a first build with your team', sessions: [s(3, 'Get Set Up in Godot', 'What helps you get into a creative space?', 'Engineering'), s(4, 'Make the Mechanic Yours', 'How do you make a mechanic your own?', 'Engineering'), s(5, 'Build the Void Together', 'What does it take to build together?', 'Engineering')] },
  { title: 'Plan as a team', make: 'Your team’s StoryQuest idea and a project board to build it', sessions: [s(6, 'Find Your Team’s Idea', 'How do many ideas become one game?', 'Game Design'), s(7, 'Organize Your Project', 'What’s the best way to organize your project?', 'Management & Production'), s(8, 'Tackle the Unknown', 'How do you make a big challenge feel doable?', 'Management & Production')] },
  { title: 'Build and playtest', make: 'A playable StoryQuest, improved through two rounds of feedback', sessions: [s(9, 'Build Session', BUILD, 'Engineering'), s(10, 'Build Session', BUILD, 'Engineering'), s(11, 'Feedback Session', BUILD, 'Engineering'), s(12, 'Build Session', BUILD, 'Engineering'), s(13, 'Build Session', BUILD, 'Engineering'), s(14, 'Feedback Session', BUILD, 'Game Design'), s(15, 'Build Session', BUILD, 'Game Design'), s(16, 'Build Session', BUILD, 'Management & Production')] },
  { title: 'Launch', make: 'Your pitch, and your StoryQuest shared with the Threadbare community on the Endless platform', sessions: [s(17, 'Sell Your Idea', 'How do you sell an idea?', 'Go to Market'), s(18, 'Showcase Day', 'How does it feel to make it to the finish line?', 'Go to Market')] },
]
const outlineItems = stages.map((st, i) => ({
  label: `${i + 1}. ${st.title}`,
  value: String(i),
  range: st.sessions.length > 1 ? `Sessions ${st.sessions[0]!.n}–${st.sessions.at(-1)!.n}` : `Session ${st.sessions[0]!.n}`,
  // Sample: about 110 XP a session, so the 18 sessions reach the 2,000 XP the microcredential needs.
  xp: st.sessions.length * 110 + (i === stages.length - 1 ? 20 : 0),
  ...st,
}))

// Skill domains in their own palettes, as the app applies them (app conventions, "Skill domains"): the badge is
// `primary`, and the domain's element points primary at the domain's colour.
const domainPalette: Record<Domain, string> = {
  'Game Design': 'cyan',
  Art: 'purple',
  'Go to Market': 'green',
  Engineering: 'orange',
  'Management & Production': 'rose',
}
const domainStyle = (d: Domain) => ({ '--ui-primary': `var(--color-${domainPalette[d]}-700)` })
const skills = ['Creativity & design thinking', 'Problem solving', 'Technical literacy']

const impact = [
  { value: '+108%', label: 'growth in Godot skill', source: 'Jordan · about 1,375 learners' },
  { value: '92%', label: 'motivated by earning the Certificate of Completion', source: 'Peru · UTP · 82 learners' },
  { value: '+15%', label: 'more interest in a games-industry career', source: 'United States · Black Girls Code' },
]

const sceneOf = (id: string) => programArt(programs.find((p) => p.id === id)!)
const quests = [
  { title: 'The Lantern Keeper', by: 'AmberFinch203', line: 'Guide a lantern through the loom’s dark rooms before it burns out.', art: sceneOf('explore-threadbare') },
  { title: 'Moth & Mending', by: 'CleverMarmot118', line: 'Patch a torn quilt before the moths get to the last square.', art: sceneOf('more-threadbare') },
  { title: 'Under the Loom', by: 'WittyCrane281', line: 'A puzzle StoryQuest in the cellar beneath the storyteller’s house.', art: sceneOf('endless-access-facilitators') },
]
const avatars = ['AF', 'CM', 'WC', 'BT', 'MG', 'EP']

const requirements = [
  { icon: 'i-lucide-laptop', text: 'A laptop that can install software. Shared devices are fine, as long as each learner signs in to their own account.' },
  { icon: 'i-lucide-gamepad-2', text: 'Godot, free from godotengine.org (the Standard build). Once installed it works offline, with no account.' },
  { icon: 'i-lucide-git-branch', text: 'Backstitch, for saving versions and sharing builds with your team. No version-control experience needed.' },
  { icon: 'i-lucide-wifi', text: 'A connection only to join, submit your work and take the short surveys. The making itself can happen offline.' },
]

const eyebrow = 'text-xs font-semibold tracking-wide text-muted uppercase'
</script>

<template>
  <AppSimplePage>
    <div class="flex flex-col gap-8">
      <UBreadcrumb :items="breadcrumb" :ui="{ link: 'no-underline' }">
        <template #item-label="{ item }"><Tb :text="item.label ?? ''" /></template>
      </UBreadcrumb>

      <header class="flex flex-col gap-5">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div class="flex flex-col gap-3">
            <span :class="eyebrow">Program · Core</span>
            <h1 class="text-4xl font-semibold text-highlighted lg:text-5xl"><Tb :text="(lang === 'es' && program.es?.name) || program.en.name" /></h1>
          </div>
          <UTabs v-model="lang" :items="langItems" :content="false" size="xs" color="neutral" aria-label="Language" />
        </div>
        <UNavigationMenu :items="sectionItems" color="neutral" variant="pill" aria-label="Sections" :ui="{ link: 'no-underline' }" />
      </header>

      <div class="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div class="flex flex-col gap-12">
          <!-- Overview -->
          <section id="about-overview" class="flex scroll-mt-6 flex-col gap-5" aria-label="Overview">
            <img v-if="art" :src="art.src" alt="" class="aspect-[16/7] w-full rounded-2xl object-cover [image-rendering:pixelated]" :style="{ objectPosition: art.position }" />
            <p class="text-lg text-toned" :lang="lang"><Tb :text="about[lang]" /></p>
          </section>

          <section class="flex flex-col gap-4" aria-labelledby="journey">
            <h2 id="journey" class="text-3xl font-semibold text-highlighted">Where it fits</h2>
            <ol class="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <li v-for="(step, i) in journey" :key="step.tier" :aria-current="step.current ? 'step' : undefined">
                <UCard :variant="step.current ? 'outline' : 'bordered'" class="h-full" :ui="{ body: 'flex flex-col gap-1' }">
                  <span class="text-xs font-semibold tracking-wide text-secondary uppercase">Step 0{{ i + 1 }}{{ step.current ? ' · This program' : '' }}</span>
                  <span class="font-heading text-xl font-semibold text-highlighted"><Tb :text="step.name" /></span>
                  <span class="text-sm text-toned"><Tb :text="step.text" /></span>
                </UCard>
              </li>
            </ol>
          </section>

          <section class="flex flex-col gap-4" aria-labelledby="for-you">
            <h2 id="for-you" class="text-3xl font-semibold text-highlighted">Who it’s for</h2>
            <ul class="flex flex-col gap-2.5">
              <li v-for="line in forYou" :key="line" class="flex items-start gap-2.5 text-base text-default">
                <UIcon name="i-lucide-check" class="mt-1 size-4 flex-none text-primary" /><span><Tb :text="line" /></span>
              </li>
            </ul>
            <p v-if="audience === 'educator'" class="text-sm text-muted">It can be tailored to curricular or social-impact themes.</p>
          </section>

          <section class="flex flex-col gap-4" aria-labelledby="curriculum">
            <div class="flex flex-wrap items-end justify-between gap-3">
              <h2 id="curriculum" class="text-3xl font-semibold text-highlighted">Curriculum</h2>
              <span class="text-sm text-muted">18 sessions · 60 min each</span>
            </div>
            <UCard v-for="st in outlineItems" :key="st.value" variant="bordered" :ui="{ body: 'flex flex-col gap-3' }">
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <h3 class="text-lg font-semibold text-secondary">{{ st.label }}</h3>
                <span class="text-xs text-muted">{{ st.range }}</span>
              </div>
              <p class="flex items-start gap-2 text-sm text-default">
                <UIcon name="i-lucide-hammer" class="mt-0.5 size-4 flex-none text-primary" />
                <span><span class="font-semibold">You make:</span> <Tb :text="st.make" /></span>
              </p>
              <ol class="flex flex-col divide-y divide-default">
                <li v-for="se in st.sessions" :key="se.n" class="flex items-center gap-3 py-2.5">
                  <span class="flex size-7 flex-none items-center justify-center rounded-md bg-elevated text-xs font-semibold text-toned">{{ se.n }}</span>
                  <span class="min-w-0 flex-1">
                    <span class="block text-sm font-medium text-highlighted">{{ se.title }}</span>
                    <span class="block text-xs text-muted">{{ se.question }}</span>
                  </span>
                  <UBadge color="primary" variant="soft" size="sm" :label="se.domain" :style="domainStyle(se.domain)" class="hidden flex-none sm:inline-flex" />
                </li>
              </ol>
              <UBadge color="primary" variant="soft" :label="`+${st.xp} XP`" class="self-start" />
            </UCard>
            <p class="flex items-center gap-2 text-xs text-muted">
              <UIcon name="i-lucide-lock" class="size-3.5" />
              {{ audience === 'educator' ? 'Lesson plans, slides and assessment are in the facilitator playbook.' : 'Lessons, slides and tasks open when you join.' }}
            </p>
          </section>

          <section class="flex flex-col gap-4" aria-labelledby="earn">
            <h2 id="earn" class="text-3xl font-semibold text-highlighted">What you’ll earn</h2>
            <div class="grid grid-cols-1 gap-5 md:grid-cols-[16rem_minmax(0,1fr)] md:items-center">
              <UCard variant="outline" :ui="{ body: 'flex flex-col items-center gap-2 p-6 text-center sm:p-6' }">
                <span :class="eyebrow">Certificate</span>
                <UIcon name="i-lucide-award" class="size-8 text-primary" />
                <span class="font-heading text-lg font-semibold text-highlighted">Core: <em>Threadbare</em> Certificate</span>
                <span class="text-xs text-muted">Endless Access</span>
              </UCard>
              <ul class="flex flex-col gap-3">
                <li v-for="pt in earnPoints" :key="pt.title" class="flex items-start gap-2.5 text-sm">
                  <UIcon name="i-lucide-circle-check" class="mt-0.5 size-4 flex-none text-primary" />
                  <span><span class="font-semibold text-highlighted">{{ pt.title }}.</span> <span class="text-toned">{{ pt.text }}</span></span>
                </li>
              </ul>
            </div>
            <div class="flex flex-col gap-2">
              <span :class="eyebrow">Microcredential</span>
              <UCard variant="bordered" :ui="{ body: 'flex items-center gap-3 p-4 sm:p-4' }">
                <img :src="asuLogo" alt="Arizona State University" class="h-7 w-12 flex-none object-contain" />
                <p class="text-sm text-default">
                  At 2,000 XP you earn <span class="font-semibold">Community Game Making</span> from Arizona State University. Sessions map to CSTA 2026 and ISTE standards.
                </p>
              </UCard>
            </div>
            <div class="flex flex-col gap-2">
              <span :class="eyebrow">Skills, earned as XP</span>
              <div class="flex flex-wrap gap-1.5">
                <UBadge v-for="sk in skills" :key="sk" color="neutral" variant="soft" :label="sk" />
              </div>
            </div>
          </section>

          <section class="flex flex-col gap-4" aria-labelledby="need">
            <h2 id="need" class="text-3xl font-semibold text-highlighted">What you need</h2>
            <ul class="flex flex-col gap-2.5">
              <li v-for="r in requirements" :key="r.text" class="flex items-start gap-2.5 text-sm text-default">
                <UIcon :name="r.icon" class="mt-0.5 size-4 flex-none text-primary" />{{ r.text }}
              </li>
            </ul>
          </section>

          <!-- Community -->
          <section class="flex flex-col gap-4" aria-labelledby="community">
            <h2 id="community" class="scroll-mt-6 text-3xl font-semibold text-highlighted">What learners say</h2>
            <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
              <UAvatarGroup size="sm" :max="5">
                <UAvatar v-for="a in avatars" :key="a" :text="a" />
              </UAvatarGroup>
              <p class="text-sm text-toned"><span class="font-semibold text-highlighted">1,240 learners</span> in 38 groups · 86 StoryQuests published</p>
            </div>
            <UCard variant="outline" :ui="{ body: 'p-6 sm:p-6' }">
              <blockquote>
                <p class="font-heading text-xl text-highlighted">“Playtesting was scary but my team found three bugs I’d never have seen. Seeing our StoryQuest in <em>Threadbare</em> was the best part.”</p>
                <footer class="mt-3 text-sm text-muted">MellowGecko568 · finished in Nov 2026</footer>
              </blockquote>
            </UCard>
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <UCard v-for="m in impact" :key="m.label" variant="bordered" :ui="{ body: 'flex flex-col gap-0.5 p-4 sm:p-4' }">
                <span class="font-heading text-3xl font-semibold text-highlighted">{{ m.value }}</span>
                <span class="text-sm text-default">{{ m.label }}</span>
                <span class="text-xs text-muted">{{ m.source }}</span>
              </UCard>
            </div>
          </section>

          <!-- Projects -->
          <section class="flex flex-col gap-4" aria-labelledby="projects">
            <div class="flex flex-wrap items-end justify-between gap-3">
              <h2 id="projects" class="scroll-mt-6 text-3xl font-semibold text-highlighted">Projects built by other learners</h2>
              <ULink class="text-sm font-medium text-secondary">See all 86 StoryQuests</ULink>
            </div>
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <UCard v-for="q in quests" :key="q.title" variant="bordered" class="overflow-hidden" :ui="{ body: 'flex flex-col p-0 sm:p-0' }">
                <img v-if="q.art" :src="q.art.src" alt="" class="h-32 w-full object-cover [image-rendering:pixelated]" :style="{ objectPosition: q.art.position }" />
                <div class="flex flex-col gap-1 p-4">
                  <p class="text-sm font-semibold text-highlighted">{{ q.title }}</p>
                  <p class="text-sm text-toned">{{ q.line }}</p>
                  <p class="mt-1 text-xs text-muted">by {{ q.by }}</p>
                </div>
              </UCard>
            </div>
          </section>
        </div>

        <!-- Side column: the facts and the way in, then teachers, tools and the teach prompt -->
        <aside class="flex flex-col gap-6 lg:sticky lg:top-8 lg:self-start">
          <UCard variant="outline" :ui="{ body: 'flex flex-col gap-3' }">
            <div v-for="fct in facts" :key="fct.value" class="flex items-center gap-3">
              <span class="flex size-8 flex-none items-center justify-center rounded-md bg-elevated"><UIcon :name="fct.icon" class="size-4 text-primary" /></span>
              <span class="flex flex-col">
                <span class="text-sm font-semibold text-highlighted">{{ fct.value }}</span>
                <span class="text-xs text-muted">{{ fct.note }}</span>
              </span>
            </div>
          </UCard>

          <RunCard v-if="audience === 'educator'" />
          <JoinCard v-else :audience="audience" />

          <div class="flex flex-col gap-3">
            <span :class="eyebrow">Facilitators</span>
            <ul class="flex flex-col gap-2.5">
              <li v-for="t in teachers" :key="t.name" class="flex items-center gap-2.5">
                <UAvatar :alt="t.name" size="sm" />
                <span class="flex flex-col">
                  <span class="text-sm font-medium text-highlighted">{{ t.name }}</span>
                  <span class="text-xs text-muted">{{ t.role }}</span>
                </span>
              </li>
            </ul>
          </div>

          <div class="flex flex-col gap-3">
            <span :class="eyebrow">Tools you’ll use</span>
            <div class="flex flex-wrap gap-1.5">
              <UBadge v-for="tl in tools" :key="tl" color="neutral" variant="outline" :label="tl" />
            </div>
          </div>

          <TeachPrompt
            v-if="canBecomeEducator"
            eyebrow="For educators"
            title="Teach this to your learners"
            :text="`Run ${program.en.name} with your class, club or library group.`"
            :label="audience === 'guest' ? 'Create an educator account' : 'Become an educator'"
            stacked
            @open="teachOpen = true"
          />
        </aside>
      </div>
    </div>

    <EducatorAccountModal v-model:open="teachOpen" :signed-in="audience !== 'guest'" :program="program.en.name" />
  </AppSimplePage>
</template>
