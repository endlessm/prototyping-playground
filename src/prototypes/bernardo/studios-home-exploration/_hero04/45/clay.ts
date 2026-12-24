import { computed, ref } from 'vue'
import { skills } from '../../_revised/content'
import { downloadDraft } from './studio'

const parts = [
  {
    label: 'Base',
    options: [
      { name: 'Gear', i: 3, tone: '#f69f56', text: 'A brass gear' },
      { name: 'Canvas', i: 0, tone: '#7bbee3', text: 'A little canvas' },
      { name: 'Spring', i: 5, tone: '#c29beb', text: 'A spring' },
    ],
  },
  {
    label: 'Power',
    options: [
      { name: 'Magic', i: 1, tone: '#f7d967', text: 'lights up hidden clues' },
      { name: 'Sound', i: 2, tone: '#bd9cec', text: 'plays a secret tune' },
      {
        name: 'Link',
        i: 7,
        tone: '#95d8b7',
        text: 'connects two parts of a machine',
      },
    ],
  },
  {
    label: 'When',
    options: [
      {
        name: 'Discovery',
        i: 6,
        tone: '#9fcb93',
        text: 'when you find a hidden room',
      },
      {
        name: 'Playtest',
        i: 9,
        tone: '#f5a696',
        text: 'when you try it twice',
      },
      { name: 'Time', i: 8, tone: '#a7cef1', text: 'when the timer runs out' },
    ],
  },
] as const

const presets = [
  { id: 'coat', name: 'The Icebreaker', choices: [0, 0, 2] },
  { id: 'moth', name: 'The Listener', choices: [1, 1, 0] },
  { id: 'boss', name: 'The Lockpick', choices: [2, 2, 1] },
]
const esc = (s: string) =>
  s.replace(
    /[<>&"']/g,
    (c) =>
      ({
        '<': '&lt;',
        '>': '&gt;',
        '&': '&amp;',
        '"': '&quot;',
        "'": '&apos;',
      })[c]!,
  )

async function imageData(url?: string) {
  if (!url) return ''
  try {
    const response = await fetch(url)
    if (!response.ok) return ''
    const blob = await response.blob()
    if (!blob.type.startsWith('image/') || blob.size > 2_000_000) return ''
    return await new Promise<string>((resolve) => {
      const reader = new FileReader()
      reader.onload = () =>
        resolve(typeof reader.result === 'string' ? reader.result : '')
      reader.onerror = () => resolve('')
      reader.readAsDataURL(blob)
    })
  } catch {
    return ''
  }
}

export function useClay() {
  const active = ref(presets[0]!.id)
  const choices = ref<Record<string, number[]>>(
    Object.fromEntries(presets.map((x) => [x.id, [...x.choices]])),
  )
  const name = computed(
    () => presets.find((x) => x.id === active.value)?.name ?? 'My game object',
  )
  const selected = computed(() =>
    parts.map((row, index) => {
      const value = choices.value[active.value]?.[index] ?? 0
      const option = row.options[value] ?? row.options[0]
      return { ...option, image: skills[option.i]?.art }
    }),
  )
  const story = computed(
    () => selected.value.map((x) => x.text).join(' ') + '.',
  )
  const saving = ref(false)
  const status = ref('')
  function select(id: string) {
    if (Object.hasOwn(choices.value, id)) active.value = id
  }
  function choose(index: number, next: number) {
    const draft = choices.value[active.value]
    if (draft && parts[index]?.options[next]) draft[index] = next
  }
  async function save() {
    if (saving.value) return
    const title = name.value,
      slots = selected.value,
      caption = story.value
    saving.value = true
    status.value = ''
    try {
      const images = await Promise.all(slots.map((x) => imageData(x.image)))
      const artwork = slots
        .map((part, i) => {
          const x = 70 + i * 201
          return (
            '<g><rect x="' +
            x +
            '" y="168" rx="28" width="176" height="210" fill="' +
            part.tone +
            '"/>' +
            (images[i]
              ? '<image x="' +
                (x + 17) +
                '" y="187" width="142" height="140" href="' +
                images[i] +
                '" style="mix-blend-mode:multiply"/>'
              : '<circle cx="' +
                (x + 88) +
                '" cy="253" r="47" fill="#fff8e9" opacity=".8"/>') +
            '<text x="' +
            (x + 88) +
            '" y="353" text-anchor="middle" fill="#222036" font-size="23" font-weight="bold">' +
            esc(part.name) +
            '</text></g>'
          )
        })
        .join('')
      const captionLines = caption.match(/.{1,51}(?:\s|$)|\S+/g) ?? [caption]
      const svg =
        '<svg xmlns="http://www.w3.org/2000/svg" width="720" height="560" viewBox="0 0 720 560"><title>' +
        esc(title) +
        '</title><rect width="720" height="560" rx="30" fill="#fdf4de"/><g font-family="system-ui,sans-serif" fill="#222036"><text x="70" y="63" font-size="15" letter-spacing="3">ENDLESS STUDIOS / CLAY FOUNDRY</text><text x="66" y="133" font-size="61" font-weight="bold">' +
        esc(title) +
        '</text>' +
        artwork +
        captionLines
          .map(
            (s, i) =>
              '<text x="70" y="' +
              (435 + i * 30) +
              '" font-size="22">' +
              esc(s.trim()) +
              '</text>',
          )
          .join('') +
        '<text x="70" y="527" font-size="14">My private game-object sketch</text></g></svg>'
      downloadDraft(svg, 'my-game-object.svg', 'image/svg+xml;charset=utf-8')
      status.value = 'Your game-object card is ready to save.'
    } catch {
      status.value = 'Couldn’t prepare the card. Try again.'
    } finally {
      saving.value = false
    }
  }
  return {
    active,
    choices,
    name,
    selected,
    story,
    parts,
    saving,
    status,
    select,
    choose,
    save,
  }
}
