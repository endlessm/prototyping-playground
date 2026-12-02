<!-- @studio-id fcpc23de9e1ps8zq -->
<script setup lang="ts">
import { PrototypeLink, usePrototypeArtifactHref } from '#studio/prototype'
import { applyPreset } from './_parts/useOnboarding'

// The front page, after Joana's spec doc "Onboarding Flows (WIP)" (Jul 2026) and the Figma file Login (section
// 3036:4024). Each flow starts as a guest from a clean state, so it can be walked end to end. This page is about the
// prototype, not a screen of the app, so it has no app frame.
const href = usePrototypeArtifactHref()
const start = (preset: Record<string, unknown> = {}) => applyPreset(preset)

const SPINE = ['Entry', 'Guest exploration', 'Commitment triggers sign-up', 'Minimal account', 'Back to the committed action', 'Checklist for that commitment', 'First win = onboarding complete']

const FLOWS = [
  { n: '1a', title: 'Restricted school learner', how: 'Programs → I have a code → EXPLORE-4821. No sign-up form: the code is the wall.', path: 'Programs' },
  { n: '1b', title: 'Partner learner, closed cohort', how: 'Programs → I have a code → MAPLE-7Q2K → sign up → cohort.', path: 'Programs' },
  { n: '2a', title: 'Cold arrival, join a cohort', how: 'Home → “learn” card → Core: Threadbare → Join. Try a 2011 birth year for the parent step.', path: 'Home' },
  { n: '2b', title: 'Join a waitlist', how: 'Programs → Explore: Godot → waitlist. Lead capture, no account.', path: 'Program', preset: { programId: 'explore-godot' } },
  { n: '4', title: 'Comment on a game', how: 'Play Threadbare → write a comment → Sign up to post → back to the box, draft kept.', path: 'Game' },
  { n: '5', title: 'Educator', how: 'Home → “bring this to a class” card → training → Join.', path: 'Home' },
  { n: '6', title: 'Contributor', how: 'Contribute → Threadbare → Claim. As a young learner, see the gate and its exits.', path: 'Contribute' },
]

const MATRIX = [
  { who: 'Restricted (NDPA)', closed: 'No consent in play. Work stays in the class; the group is invisible.', open: '—' },
  { who: 'Young learner', closed: 'No consent needed: a partner placed them. Private, visibility deferred.', open: 'Parental consent when work leaves the cohort. Hidden in-cohort until then.' },
  { who: 'Adult (18+)', closed: 'No consent needed. Private by the partner’s choice.', open: 'No consent needed. Public by default.' },
]
</script>

<script lang="ts">
export const system = { user: null }
</script>

<template>
  <UContainer class="flex flex-col gap-12 py-12 md:py-16">
    <header class="flex flex-col gap-4">
      <div class="flex flex-wrap items-center gap-2">
        <UBadge color="secondary" variant="soft" label="Proposed" />
        <span class="text-sm font-medium text-muted">Plan Now · boundary consent model</span>
      </div>
      <h1 class="text-3xl text-highlighted md:text-4xl">Onboarding flows</h1>
      <p class="max-w-3xl text-lg text-default">
        Guests play and browse freely. Sign-up happens only when they commit to something, and afterwards they go straight back to it. Consent comes at the boundary, when work or identity leaves its cohort, never at sign-up and never in front of the first win.
      </p>
      <div class="flex flex-wrap gap-2 pt-2">
        <UButton :to="href('Home')" size="lg" label="Start as a guest" trailing-icon="i-lucide-arrow-right" class="no-underline" @click="start()" />
        <UButton :to="href('Home')" size="lg" color="neutral" variant="outline" label="Home in all its states" class="no-underline" />
      </div>
    </header>

    <section class="flex flex-col gap-4" aria-labelledby="spine">
      <h2 id="spine" class="text-xl text-highlighted">The spine</h2>
      <ol class="flex flex-wrap items-center gap-2">
        <li v-for="(step, i) in SPINE" :key="step" class="flex items-center gap-2">
          <UBadge :color="i === 2 || i === 6 ? 'secondary' : 'neutral'" :variant="i === 2 || i === 6 ? 'solid' : 'outline'" size="lg" :label="`${i + 1} ${step}`" />
          <UIcon v-if="i < SPINE.length - 1" name="i-lucide-arrow-right" class="size-4 text-dimmed" aria-hidden="true" />
        </li>
      </ol>
    </section>

    <section class="flex flex-col gap-4" aria-labelledby="flows">
      <h2 id="flows" class="text-xl text-highlighted">Walk a flow</h2>
      <p class="text-sm text-muted">Each one starts you as a guest. The Prototype button in the corner shows who you are and starts over.</p>
      <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
        <PrototypeLink v-for="f in FLOWS" :key="f.n" :to="f.path" class="group block rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" @click="start(f.preset)">
          <UCard variant="bordered" class="h-full transition-colors duration-150 ease-out group-hover:bg-elevated/50 motion-reduce:transition-none">
            <div class="flex items-start gap-4">
              <span class="flex size-10 flex-none items-center justify-center rounded-full bg-elevated font-heading text-sm font-semibold text-highlighted">{{ f.n }}</span>
              <span class="flex flex-col gap-1">
                <span class="font-heading text-lg font-semibold text-highlighted">{{ f.title }}</span>
                <span class="text-sm text-default">{{ f.how }}</span>
              </span>
            </div>
          </UCard>
        </PrototypeLink>
      </div>
    </section>

    <section class="flex flex-col gap-4" aria-labelledby="matrix">
      <h2 id="matrix" class="text-xl text-highlighted">Where the boundary sits</h2>
      <UCard variant="bordered" :ui="{ body: 'p-0 sm:p-0' }" class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="bg-elevated">
            <tr>
              <th class="p-4 font-medium text-muted"><span class="sr-only">Account</span></th>
              <th class="p-4 font-medium text-muted">Closed cohort</th>
              <th class="p-4 font-medium text-muted">Open cohort</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-default">
            <tr v-for="r in MATRIX" :key="r.who" class="align-top">
              <th class="p-4 font-semibold text-highlighted">{{ r.who }}</th>
              <td class="p-4 text-default">{{ r.closed }}</td>
              <td class="p-4 text-default">{{ r.open }}</td>
            </tr>
          </tbody>
        </table>
      </UCard>
    </section>

    <UCard as="section" aria-labelledby="open">
      <template #header>
        <h2 id="open" class="text-xl text-highlighted">Still open in the spec</h2>
      </template>
      <ul class="list-disc space-y-1 ps-5 text-sm text-default">
        <li>Tier 2 (closed cohort) legal pass, which underpins the majority path.</li>
        <li>Workshop win: registration or attendance. Workshops (Flow 3) are Later and aren’t drawn.</li>
        <li>How the platform learns a GitHub task was claimed or done.</li>
        <li>What replaces the intent cards per persona once signed in; navigate now, lens later.</li>
        <li>Dates, cohorts, games, bounties and tasks here are samples.</li>
      </ul>
    </UCard>
  </UContainer>
</template>
