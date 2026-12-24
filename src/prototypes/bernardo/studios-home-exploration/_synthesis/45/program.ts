import { quests, links, endstar } from '../../_revised/content'

const renya = quests[2]!
const abrigo = quests[1]!

// The three student projects are references. The exercises are original,
// private sketches; none of the following branching scenes are in the games.
export const features = [
  {
    title: renya.name,
    source: 'Threadbare',
    kind: 'StoryQuest',
    credit: renya.credit,
    art: renya.art,
    alt: 'Renya in a blue starry hat, holding a wand.',
    url: links.book,
    ambient: '#5740a4',
    tint: '#f1dc75',
    headline: 'Turn a feeling',
    italic: 'into a quest.',
    description:
      'In this student-made quest, you help lost souls by listening to them. What would you ask your player to do?',
    takeaway:
      'Renya turns listening into an action. Give the player a sound to follow.',
    question: 'What sound wakes the forest?',
    intro:
      'A forest has been asleep for a hundred years. You hear a tiny sound under the leaves.',
    actions: ['Hum a tune', 'Tap the ground'],
    win: [
      'The branches sing along. A path unfolds through the trees.',
      'Roots drum in reply. A staircase rises from the moss.',
    ],
    miss: [
      'A bird stirs but the trees stay still. Try a beat instead.',
      'A pebble rolls away. Maybe the forest misses a song.',
    ],
    skill: 4,
  },
  {
    title: abrigo.name,
    source: 'Threadbare',
    kind: 'StoryQuest',
    credit: abrigo.credit,
    art: abrigo.art,
    alt: 'An overhead view of a scene from El Abrigo.',
    url: links.book,
    ambient: '#26586d',
    tint: '#9cf1ce',
    headline: 'Turn the cold',
    italic: 'into a puzzle.',
    description:
      'Learners made the cold part of the game. To cross an icy pass, the player weaves a coat from three sacred threads.',
    takeaway:
      'El Abrigo puts the solution in the player’s hands. Pick a tool that changes the route.',
    question: 'Which tool gets you over the river?',
    intro: 'The old bridge has washed away. Two things are left on the bank.',
    actions: ['Tie a rope', 'Unfold a sail'],
    win: [
      'You swing off a branch and land on the far bank.',
      'The cloth catches the wind and pulls your raft across.',
    ],
    miss: [
      'The rope falls short. A breeze picks up.',
      'The air is still. A sturdy branch hangs overhead.',
    ],
    skill: 3,
  },
  {
    title: 'Dungeon Unexplorer',
    source: 'Endstar',
    kind: 'Spark Challenge',
    credit: 'Two Arizona State University students',
    art: endstar,
    alt: 'World artwork from Endstar, the platform used to make Dungeon Unexplorer.',
    url: links.challenge,
    ambient: '#903251',
    tint: '#ffcca1',
    headline: 'Turn the boss',
    italic: 'into the hero.',
    description:
      'Two students flipped the rules for their first finished game. You play the final boss solving puzzles to get out into the sun.',
    takeaway:
      'Dungeon Unexplorer flips the player’s role. What if you played the door instead of the visitor?',
    question: 'Who will the door let in?',
    intro:
      'You are the door of a secret library. Two visitors arrive at midnight.',
    actions: ['Admit the moth', 'Admit the owl'],
    win: [
      'The moth dusts off a lost alphabet. The books can speak again.',
      'The owl reads the night sky and finishes the last page.',
    ],
    miss: [
      'The moth needs a light. Perhaps a night reader can help.',
      'The owl can’t read the dusty letters. Try a smaller friend.',
    ],
    skill: 5,
  },
] as const
