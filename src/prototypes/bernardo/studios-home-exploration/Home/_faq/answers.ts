// The FAQ's eight questions and answers, written once for every version. Each answer is at most two sentences,
// worded here from the published pages in `sources` (read 2026-12-22), and each names where it comes from.
// Claims follow the spec's "What may be claimed": free only in Endless Access programs, ages by program, paid
// bounties 18+.
import type { HeroChoiceId } from '../_kit/tokens'

// Where a question belongs in v02: one of the hero's four choices, or everyone (shown once, never repeated).
export type FaqGroup = HeroChoiceId | 'everyone'

// One sentence of an answer. A label splits an answer into named parts (the price: Free, then Paid).
export interface AnswerPart {
  label?: string
  text: string
}

// A small drawn summary of the answer, for the version that shows every answer at once (v03).
export interface Gist {
  kind: 'scale' | 'steps' | 'pair' | 'figures'
  items: { label: string; detail?: string; icon?: string }[]
}

export interface Source {
  name: string
  url: string
  // The published words the answer stands on, quoted as read.
  quote: string
}

export interface Faq {
  id: string
  question: string
  answer: AnswerPart[]
  group: FaqGroup
  icon: string
  gist?: Gist
  sources: Source[]
}

const pages = {
  workshop: 'https://access.endlessstudios.com/workshop',
  learners: 'https://access.endlessstudios.com/learners',
  educators: 'https://access.endlessstudios.com/educators',
  threadbare: 'https://access.endlessstudios.com/games/threadbare',
  studiosEducators: 'https://endlessstudios.com/educators',
  exploreThreadbare: 'https://endlessstudios.com/educators/programs/threadbare',
  safety: 'Onboarding Flows, Safety (Joana’s prototype, artifact jf4kbw4a8272rsa2)',
} as const

export const faqs: Faq[] = [
  {
    id: 'free',
    question: 'Is it free?',
    group: 'everyone',
    icon: 'i-lucide-wallet',
    gist: {
      kind: 'figures',
      items: [
        { label: 'Free', detail: 'Every Endless Access program' },
        { label: 'Paid', detail: 'Live coaching from our team' },
      ],
    },
    answer: [
      {
        label: 'Free',
        text: 'Threadbare, the Workshop and every Endless Access program, for learners and educators.',
      },
      {
        label: 'Paid',
        text: 'Live coaching from our team, a program we set up and run with you, and programs from other organizations.',
      },
    ],
    sources: [
      {
        name: 'Endless Access, The Workshop',
        url: pages.workshop,
        quote:
          'Endless Access programs are free. Programs run by other organizations can be paid.',
      },
      {
        name: 'Endless Access, Threadbare',
        url: pages.threadbare,
        quote: 'The game, the Workshop and every program are free for learners and educators.',
      },
      {
        name: 'Endless Studios, Explore: Threadbare',
        url: pages.exploreThreadbare,
        quote:
          'If you want instructor training and live support, or a program we set up and run with you, we quote that separately.',
      },
    ],
  },
  {
    id: 'code',
    question: 'Do I need to know how to code?',
    group: 'learn',
    icon: 'i-lucide-code-xml',
    answer: [
      { text: 'No, and neither does your educator.' },
      {
        text: 'You start by playing Threadbare, and the programs take you from your first mod (a change to a game that already exists) to a game of your own.',
      },
    ],
    gist: {
      kind: 'steps',
      items: [
        { label: 'Play', icon: 'i-lucide-gamepad-2' },
        { label: 'Change a game', icon: 'i-lucide-paintbrush' },
        { label: 'Make your own', icon: 'i-lucide-rocket' },
      ],
    },
    sources: [
      {
        name: 'Endless Access, Educators',
        url: pages.educators,
        quote: 'No game dev experience needed, for you or for them.',
      },
      {
        name: 'Endless Access, Threadbare',
        url: pages.threadbare,
        quote: 'No. You start by playing, and the programs take you from your first mod onwards.',
      },
      {
        name: 'Endless Access, The Workshop',
        url: pages.workshop,
        quote: 'Programs with step-by-step tasks take you from your first mod to a game of your own.',
      },
    ],
  },
  {
    id: 'age',
    question: 'How old do I have to be?',
    group: 'learn',
    icon: 'i-lucide-cake',
    answer: [
      {
        text: 'Anyone can play Threadbare, and programs start at 13: Explore is 13+, Core and More are 15+, and Encore, internships by selection, is 18+.',
      },
      { text: 'Bounties, paid tasks on Threadbare, are only for adults, 18 and over.' },
    ],
    gist: {
      kind: 'scale',
      items: [
        { label: '13+', detail: 'Explore' },
        { label: '15+', detail: 'Core and More' },
        { label: '18+', detail: 'Encore internships, bounties' },
      ],
    },
    sources: [
      {
        name: 'Endless Access, Threadbare',
        url: pages.threadbare,
        quote: 'Anyone. Our programs are for learners 13+, and Core and More are for 15+.',
      },
      {
        name: 'Endless Access, Educators',
        url: pages.educators,
        quote: 'Encore 18+ · BY SELECTION',
      },
      {
        name: pages.safety,
        url: '',
        quote: 'Paid bounties are only for adults, 18 and over, on a separate site.',
      },
    ],
  },
  {
    id: 'install',
    question: 'Do I need to install anything?',
    group: 'play',
    icon: 'i-lucide-download',
    answer: [
      { text: 'Threadbare and Explore: Threadbare run in a web browser, with nothing to install.' },
      { text: 'Explore: Godot, Core and More use Godot, a free game engine you install once on a laptop.' },
    ],
    gist: {
      kind: 'pair',
      items: [
        { label: 'In the browser', detail: 'Threadbare, Explore: Threadbare', icon: 'i-lucide-globe' },
        { label: 'Install Godot once', detail: 'Explore: Godot, Core and More', icon: 'i-lucide-laptop' },
      ],
    },
    sources: [
      {
        name: 'Endless Access, Learners',
        url: pages.learners,
        quote:
          'A laptop or Chromebook with a browser. Explore: Godot, Core and More use Godot, a free game engine you install once.',
      },
      {
        name: 'Endless Access, The Workshop',
        url: pages.workshop,
        quote:
          'Explore: Threadbare runs in a browser. Godot programs need a laptop that can install Godot.',
      },
    ],
  },
  {
    id: 'account',
    question: 'Can I play without an account?',
    group: 'play',
    icon: 'i-lucide-gamepad-2',
    answer: [
      { text: 'Yes, Threadbare plays in your browser with no account.' },
      { text: 'Joining a program takes a free account and the code your educator gives you.' },
    ],
    gist: {
      kind: 'pair',
      items: [
        { label: 'No account', detail: 'Play Threadbare', icon: 'i-lucide-play' },
        { label: 'Free account', detail: 'Join a program with a code', icon: 'i-lucide-key-round' },
      ],
    },
    sources: [
      {
        name: 'Endless Access, Learners',
        url: pages.learners,
        quote: 'Threadbare is free to play in your browser, no account needed.',
      },
      {
        name: 'Endless Access, The Workshop',
        url: pages.workshop,
        quote: 'Create a free account, then join with the code your educator gives you.',
      },
    ],
  },
  {
    id: 'class',
    question: 'Can I bring it to my class?',
    group: 'teach',
    icon: 'i-lucide-school',
    answer: [
      { text: 'Yes, every Endless Access program is free for educators too. Create an account, take the facilitator training (about two hours), and our team helps you set up.' },
    ],
    gist: {
      kind: 'steps',
      items: [
        { label: 'Free account', icon: 'i-lucide-user-plus' },
        { label: 'Training, about 2 h', icon: 'i-lucide-video' },
        { label: 'Your first session', icon: 'i-lucide-presentation' },
      ],
    },
    sources: [
      {
        name: 'Endless Access, Educators',
        url: pages.educators,
        quote:
          'Short videos, about two hours in all, with a quick reflection after each. … Contact our team. We’ll set up your program and help you bring in your learners.',
      },
      {
        name: 'Endless Access, Threadbare',
        url: pages.threadbare,
        quote: 'Yes. Create a free educator account and run any program in the Workshop.',
      },
    ],
  },
  {
    id: 'work',
    question: 'Who can see my work?',
    group: 'contribute',
    icon: 'i-lucide-eye',
    answer: [
      { text: 'In a program, your educator and your group: learner work stays private to that group.' },
      { text: 'Work you contribute to Threadbare is public, and every piece is credited.' },
    ],
    gist: {
      kind: 'pair',
      items: [
        { label: 'Your educator and group', detail: 'Work in a program', icon: 'i-lucide-users' },
        { label: 'Everyone', detail: 'Work in Threadbare, credited', icon: 'i-lucide-globe' },
      ],
    },
    sources: [
      {
        name: 'Endless Access, The Workshop',
        url: pages.workshop,
        quote: 'Learner work in a program is kept private to that group.',
      },
      {
        name: 'Endless Studios, Educators',
        url: pages.studiosEducators,
        quote: 'You do, and so do the students in the cohort you set up.',
      },
      {
        name: 'Endless Access, Threadbare',
        url: pages.threadbare,
        quote: 'it means your work on it is public and yours to show',
      },
      {
        name: 'Endless Access, Threadbare (Made by players)',
        url: pages.threadbare,
        quote: 'Every one is credited.',
      },
    ],
  },
  {
    id: 'spanish',
    question: 'Is it in Spanish?',
    group: 'everyone',
    icon: 'i-lucide-languages',
    answer: [
      { text: 'Yes. The Workshop, Threadbare and the program materials all work in English and Spanish.' },
    ],
    gist: {
      kind: 'figures',
      items: [
        { label: 'English' },
        { label: 'Español' },
      ],
    },
    sources: [
      {
        name: 'Endless Access, The Workshop',
        url: pages.workshop,
        quote: 'The whole site works in English and Spanish.',
      },
      {
        name: 'Endless Access, Threadbare',
        url: pages.threadbare,
        quote: 'English and Spanish, for both the game and the programs.',
      },
      {
        name: 'Endless Studios, Explore: Threadbare',
        url: pages.exploreThreadbare,
        quote: 'Materials come in English and Spanish',
      },
    ],
  },
]

// The section's own words. The title is borrowed from the Learners page's FAQ heading.
export const title = 'Questions? '
export const highlight = 'We got you'
export const lede = 'The quick answers people ask us most.'

// Where to ask anything else: the Endless Access contact page, which the Workshop page links as "Talk to us".
export const contactUrl = 'https://access.endlessstudios.com/contact-us'
export const askUs = { label: 'Ask us something else', kind: 'secondary' as const, href: contactUrl }

// v02's groups, in the hero's order, then the questions everyone asks.
export const groupOrder: FaqGroup[] = ['learn', 'teach', 'play', 'contribute', 'everyone']
export const faqsIn = (group: FaqGroup) => faqs.filter((faq) => faq.group === group)
export const everyoneLabel = 'Everyone asks'
