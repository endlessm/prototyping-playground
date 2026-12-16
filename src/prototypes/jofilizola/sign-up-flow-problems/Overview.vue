<!-- @studio-id 58hmk1gzqkjyct8w -->
<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import { DOC, FLOWS, PROTOTYPE } from './_parts/flows'
import { STATE_IDS } from './_parts/stateIds'

// The prototype's front page, in the blueprint style of Sharing Task Updates' overview: what goes wrong today, what the
// prototype proposes, then one card per case, each listing its steps with a link to each. Every flow shows only the
// proposal; each step's lab button says what changed from today. A page about the prototype, not a screen of the app,
// so it has no app frame. Contrast, all above WCAG AA: white and blue-200 on blue-800, blue-900 and blue-700 on white,
// teal-800 on white.
const state = (view: string, title: string) => `/prototypes/${PROTOTYPE}/artifacts/${STATE_IDS[`${view}|${title}`] ?? ''}`

const problems = [
  'No sign-up page links to log-in, and log-in pages, errors and emails say sign in, server or developer text.',
  'Several pages are dead ends: no way forward, no way back, or an error with the raw message as its heading.',
  'Codes get lost: signed out, mistyped in a sign-up link, or applied with no message at all.',
  'Teens can’t fix a wrong date of birth, and nothing says the date is permanent.',
  'Signing up with an email that already has an account leaves the person waiting for a code that never comes.',
  'Every error in the account service is in English, even for a Spanish reader.',
]
const fixes = [
  'Already have an account? Log in on every sign-up page, and log in everywhere.',
  'A new order: choose how to sign up first, then enter the date of birth.',
  'Change date of birth for adults and teens, and a line saying the date can’t change later.',
  'A way forward on every page, plain errors that say what to do, and access codes that are kept or explained.',
  'Signing up with an email that has an account looks like any sign-up, and the owner gets an email instead of a code.',
  'Every screen in English and Spanish, with the doc’s copy word for word where it has it.',
]

// The cases, grouped as they appear in the list.
const GROUPS = [
  { title: 'Signing up', keys: ['emailAdult', 'emailTeen', 'providerSignup', 'tooYoung'] },
  { title: 'An email that already has an account', keys: ['existingEmail', 'providerExisting'] },
  { title: 'Logging in', keys: ['login', 'loginTooYoung', 'reset', 'cantLogIn'] },
  { title: 'Codes and links', keys: ['codeSignedOut', 'badCodeLink', 'codeSignedIn', 'otherDevice'] },
  { title: 'Errors', keys: ['errors'] },
].map((g) => ({ ...g, flows: g.keys.map((k) => FLOWS.find((f) => f.key === k)!) }))
</script>

<script lang="ts">
export const system = { user: null }
</script>

<template>
  <div class="min-h-screen bg-blue-800">
    <div class="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-12 md:px-8 md:py-16">
      <header class="flex flex-col gap-4">
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="neutral" variant="solid" label="Work in progress" class="bg-blue-300 text-blue-900" />
          <span class="text-sm font-medium text-blue-200">Sign-up and account</span>
        </div>
        <h1 class="text-4xl font-semibold text-white lg:text-5xl">Sign-up flow problems</h1>
        <p class="max-w-3xl text-lg text-blue-200">
          Sign-up and log-in live in the account service, apart from the Workshop. Its pages have dead ends, lose access
          codes and show developer text, in English only. This prototype walks through the proposed flow for each case.
          Each step’s lab button says what changed from today.
        </p>
        <div class="flex flex-wrap gap-2 pt-2">
          <UButton
            :to="state('Sign up with email', '1 · How to sign up')"
            color="neutral"
            size="lg"
            class="bg-white text-blue-900 no-underline hover:bg-blue-50"
            label="Start with sign-up"
            trailing-icon="i-lucide-arrow-right"
          />
          <UButton
            :to="state('Email that already has an account', '1 · How to sign up')"
            color="neutral"
            variant="outline"
            size="lg"
            class="bg-transparent text-white ring-blue-300 no-underline hover:bg-blue-700"
            label="Email that already has an account"
          />
        </div>
      </header>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <UCard variant="outline" class="bg-white ring-blue-100" :ui="{ body: 'flex flex-col gap-3' }">
          <h2 class="text-lg font-semibold text-blue-900">The problem today</h2>
          <ul class="flex flex-col gap-2">
            <li v-for="p in problems" :key="p" class="flex items-start gap-3 text-sm text-blue-700">
              <UIcon name="i-lucide-circle-alert" class="mt-0.5 size-5 flex-none text-blue-600" aria-hidden="true" />{{ p }}
            </li>
          </ul>
        </UCard>
        <UCard variant="outline" class="bg-white ring-blue-100" :ui="{ body: 'flex flex-col gap-3' }">
          <h2 class="text-lg font-semibold text-blue-900">What the prototype proposes</h2>
          <ul class="flex flex-col gap-2">
            <li v-for="f in fixes" :key="f" class="flex items-start gap-3 text-sm text-blue-700">
              <UIcon name="i-lucide-check" class="mt-0.5 size-5 flex-none text-blue-600" aria-hidden="true" />{{ f }}
            </li>
          </ul>
        </UCard>
      </div>

      <section v-for="g in GROUPS" :key="g.title" class="flex flex-col gap-4" :aria-label="g.title">
        <h2 class="text-2xl font-semibold text-white">{{ g.title }}</h2>
        <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
          <article v-for="f in g.flows" :key="f.key" class="flex flex-col gap-3 rounded-xl bg-white p-4">
            <div class="flex flex-col gap-1">
              <h3 class="font-semibold text-blue-900">
                <PrototypeLink :to="state(f.view, f.steps[0]!.state)" class="underline-offset-2 hover:underline">{{ f.title }}</PrototypeLink>
              </h3>
              <p class="text-sm text-blue-700">{{ f.summary }}</p>
            </div>
            <ol class="flex flex-wrap gap-x-3 gap-y-1 border-t border-blue-100 pt-3 text-sm">
              <li v-for="(s, i) in f.steps" :key="s.key">
                <PrototypeLink :to="state(f.view, s.state)" class="font-medium text-teal-800 underline-offset-2 hover:underline">
                  {{ i + 1 }}. {{ s.title }}
                </PrototypeLink>
              </li>
            </ol>
          </article>
        </div>
      </section>

      <p class="flex items-start gap-2 text-sm text-blue-200">
        <UIcon name="i-lucide-info" class="mt-0.5 size-4 flex-none" aria-hidden="true" />
        <span>
          Every screen switches between English and Spanish with its English and Español buttons, or the lab button. The
          copy comes from the
          <ULink :to="DOC" target="_blank" class="font-medium text-white underline underline-offset-2">Copy and translations review</ULink>.
          Ana García, BraveBadger426, QuietOtter204 and Threadbare are sample names.
        </span>
      </p>
    </div>
  </div>
</template>
