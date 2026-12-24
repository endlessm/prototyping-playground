// The FAQ's second look: the same eight questions in two named groups of four, with answers reworded from the
// published words quoted in `answers.ts` (its `sources`). Nothing here claims more than those sources.
import { contactUrl, faqs } from './answers'

// A piece of an answer. `lead` opens it in bold; `ages` is a short table of minimum ages; `link` ends it.
export interface R2Part {
  lead?: string
  text?: string
  ages?: { age: string; what: string }[]
  link?: { label: string; href: string }
}

export interface R2Faq {
  id: string
  question: string
  // The same question in Spanish, shown beside it.
  es?: string
  answer: R2Part[]
}

export interface R2Group {
  id: 'start' | 'programs'
  name: string
  faqs: R2Faq[]
}

const playUrl = 'https://play.threadbare.game/'
const educatorsUrl = 'https://access.endlessstudios.com/educators'

const question = (id: string) => faqs.find((faq) => faq.id === id)!.question

export const groups: R2Group[] = [
  {
    id: 'start',
    name: 'Getting started',
    faqs: [
      {
        id: 'free',
        question: question('free'),
        answer: [
          {
            lead: 'Yes.',
            text: 'The Workshop, Threadbare and every Endless Access program are free for learners and educators.',
          },
          {
            text: 'Live coaching from our team, or a program we run with you, is quoted separately. Other providers may charge.',
          },
        ],
      },
      {
        id: 'account',
        question: question('account'),
        answer: [
          { lead: 'Yes.', text: 'Threadbare plays in your browser, no account needed.' },
          { text: 'Joining a program takes a free account and the code your educator gives you.' },
          { link: { label: 'Play Threadbare', href: playUrl } },
        ],
      },
      {
        id: 'code',
        question: question('code'),
        answer: [
          {
            lead: 'No.',
            text: 'You start by playing Threadbare, then change something in it: that first change is a mod. Step by step, the programs take you to a game of your own.',
          },
        ],
      },
      {
        id: 'install',
        question: question('install'),
        answer: [
          {
            lead: 'Browser only:',
            text: 'Threadbare and Explore: Threadbare. A laptop or Chromebook is enough.',
          },
          {
            lead: 'Laptop with Godot:',
            text: 'Explore: Godot, Core and More use Godot, a free game engine you install once.',
          },
        ],
      },
    ],
  },
  {
    id: 'programs',
    name: 'Programs and your work',
    faqs: [
      {
        id: 'age',
        question: question('age'),
        answer: [
          { text: 'Anyone can play Threadbare. Programs start at 13.' },
          {
            ages: [
              { age: '13+', what: 'Explore programs' },
              { age: '15+', what: 'Core and More' },
              { age: '18+', what: 'Encore internships, by selection, and paid bounties' },
            ],
          },
        ],
      },
      {
        id: 'class',
        question: question('class'),
        answer: [
          {
            lead: 'Yes, free for educators too.',
            text: 'No game dev experience needed. The facilitator training takes about two hours, then our team helps you set up.',
          },
          { link: { label: 'See how to run a program', href: educatorsUrl } },
        ],
      },
      {
        id: 'work',
        question: question('work'),
        answer: [
          { lead: 'In a program,', text: 'only your educator and your group: learner work stays private to it.' },
          { text: 'Work you contribute to Threadbare is public, and every piece is credited.' },
        ],
      },
      {
        id: 'spanish',
        question: question('spanish'),
        es: '¿Está en español?',
        answer: [
          {
            lead: 'Yes.',
            text: 'The Workshop, Threadbare and the program materials all work in English and Spanish.',
          },
        ],
      },
    ],
  },
]

export const allFaqs = groups.flatMap((group) => group.faqs)

export const title = 'Questions? We got you'
export const firstOpen = 'free'
export const askUs = { label: 'Ask us something else', href: contactUrl }
export const createAccount = 'Create free account'
