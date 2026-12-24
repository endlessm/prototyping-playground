import { quests, links, skills, endstar } from '../../_revised/content'

export { links, endstar, quests }
export const covers = [
  {
    id: 'play',
    title: 'Play',
    skill: skills[5],
    tint: '#c7b0ff',
    color: '#a998fb',
    sound: 'A jump with a beat',
    challenge: 'Make the landing feel like it has weight.',
    proof: 'El Abrigo',
  },
  {
    id: 'story',
    title: 'Story',
    skill: skills[4],
    tint: '#ffb7b1',
    color: '#ff9b90',
    sound: 'An entrance worth noticing',
    challenge: 'Hold an entrance long enough for the player to notice.',
    proof: 'El Hilo Que No Tejí',
  },
  {
    id: 'art',
    title: 'Art',
    skill: skills[0],
    tint: '#ffd784',
    color: '#fed17b',
    sound: 'A prop that comes to life',
    challenge: 'Give an ordinary prop a little personality.',
    proof: 'Renya: Beyond Sorrow',
  },
  {
    id: 'sound',
    title: 'Sound',
    skill: skills[2],
    tint: '#b7ecdb',
    color: '#a3e3cc',
    sound: 'A visual cue for a sound',
    challenge: 'Make one clear beat land in time.',
    proof: 'Nora and the Impossible Homework',
  },
] as const
export type Cover = (typeof covers)[number]
export type Settings = { prep: number; height: number }
export const initial: Settings = { prep: 30, height: 60 }
export const range = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n))
export const ease = (x: number) => x * x * (3 - 2 * x)
export const lift = (p: number, s: Settings) => {
  const wait = 0.06 + s.prep * 0.006
  if (p < wait) return 8 * ease(p / wait)
  if (p < 0.82) {
    const x = range((p - wait) / (0.82 - wait), 0, 1)
    return -s.height * 0.7 * Math.sin(Math.PI * x) + 8 * (1 - x)
  }
  return 5 * Math.sin(Math.PI * range((p - 0.82) / 0.18, 0, 1))
}
export function timingSvg(c: Cover, s: Settings) {
  const nums = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1].map((p) => [
    48 + p * 544,
    179 + lift(p, s) * 1.7,
  ])
  const path = nums
    .map(
      ([x, y], i) =>
        (i === 0 ? 'M' : 'L') + x!.toFixed(1) + ' ' + y!.toFixed(1),
    )
    .join(' ')
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="300" viewBox="0 0 640 300">' +
    '<rect width="640" height="300" rx="24" fill="#201a32"/><text x="48" y="51" font-family="sans-serif" font-weight="700" font-size="25" fill="#fff">' +
    c.title +
    ' · motion study</text>' +
    '<text x="48" y="79" font-family="sans-serif" font-size="13" fill="#e9dafa">A private Endless Studios starter exercise</text>' +
    '<path d="M48 179 H592" stroke="#9d87bc" stroke-dasharray="6 7"/><path d="' +
    path +
    '" fill="none" stroke="' +
    c.tint +
    '" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"/>' +
    '<text x="48" y="266" font-family="sans-serif" font-size="16" fill="#fff">Wind-up ' +
    s.prep +
    '% • height ' +
    s.height +
    '% • duration 1.2s</text></svg>'
  )
}
