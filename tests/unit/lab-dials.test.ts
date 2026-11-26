// The Playground's controls as DialKit dials, and the class dials Inspect
// gives a selected element: which tokens become dials, how a dial writes a
// token back into one class attribute, and how an element on the stage is
// found in its component's source. [LAB-05] [LAB-06] [LAB-07]
import { describe, expect, test } from 'vitest'
import type { PropDoc } from '../../tooling/systems/props'
import { controlFor } from '../../src/modules/lab/utils/playground'
import {
  dialShows,
  dialsSignature,
  fromDial,
  propsConfig,
  shownValue,
  UNSET,
} from '../../src/modules/lab/utils/dials'
import {
  attributeAt,
  bestClassAttribute,
  classConfig,
  classDial,
  classDials,
  elementRange,
  findElementSource,
  NOT_SET,
  rewriteToken,
  setToken,
  tokenFor,
  typeScale,
} from '../../src/modules/lab/utils/classDials'

const prop = (fields: Partial<PropDoc> & { name: string; type: string }) => ({
  required: false,
  default: null,
  description: '',
  ...fields,
})
const WORDS = { default: 'Default', choose: 'Choose' }

describe('[LAB-05] prop controls as dials', () => {
  const label = controlFor(prop({ name: 'label', type: 'string' }), 'Save')
  const color = controlFor(
    prop({
      name: 'color',
      type: '"primary" | "neutral"',
      default: '"primary"',
    }),
  )
  const tone = controlFor(prop({ name: 'tone', type: '"calm" | "loud"' }))
  const tier = controlFor(
    prop({ name: 'tier', type: '"a" | "b"', required: true }),
  )
  const loading = controlFor(prop({ name: 'loading', type: 'boolean' }))
  const level = controlFor(prop({ name: 'level', type: 'number' }))
  const ui = controlFor(prop({ name: 'ui', type: '{ base?: string }' }))
  const controls = [label, color, tone, tier, loading, level, ui]

  test('each control the panel can change is a dial at its shown value', () => {
    expect(propsConfig(controls, { loading: true }, WORDS)).toEqual({
      label: { type: 'text', default: 'Save' },
      color: {
        type: 'select',
        options: [
          { value: 'primary', label: 'primary' },
          { value: 'neutral', label: 'neutral' },
        ],
        default: 'primary',
      },
      tone: {
        type: 'select',
        options: [
          { value: UNSET, label: 'Default' },
          { value: 'calm', label: 'calm' },
          { value: 'loud', label: 'loud' },
        ],
        default: UNSET,
      },
      tier: {
        type: 'select',
        options: [
          { value: UNSET, label: 'Choose' },
          { value: 'a', label: 'a' },
          { value: 'b', label: 'b' },
        ],
        default: UNSET,
      },
      loading: true,
      level: { type: 'text', default: '' },
    })
  })

  test('an emptied seeded prop shows as left out, a text one as empty', () => {
    expect(shownValue(tone, { tone: '' })).toBeUndefined()
    expect(shownValue(label, { label: '' })).toBe('')
    expect(shownValue(label, {})).toBe('Save')
  })

  test('a dial’s value reads back as the control’s value', () => {
    expect(fromDial(tone, UNSET)).toBeUndefined()
    expect(fromDial(tone, 'loud')).toBe('loud')
    expect(fromDial(loading, true)).toBe(true)
    expect(fromDial(level, ' 12 ')).toBe(12)
    expect(fromDial(level, '')).toBeUndefined()
    expect(fromDial(level, '1.')).toBe('invalid')
    expect(fromDial(label, '')).toBeUndefined()
  })

  test('a number being typed keeps its text until it reads as one', () => {
    expect(dialShows(level, '1.', 1)).toBe(true)
    expect(dialShows(level, '2', 1)).toBe(false)
    expect(dialShows(label, '', undefined)).toBe(true)
  })

  test('only a new set of dials changes the signature, not their values', () => {
    expect(dialsSignature(controls)).toBe(dialsSignature([...controls]))
    expect(dialsSignature([label])).not.toBe(dialsSignature([label, color]))
  })
})

describe('[LAB-07] class tokens as dials', () => {
  test('spacing tokens are sliders on the spacing scale', () => {
    expect(classDial('px-4')).toMatchObject({
      key: 'paddingX',
      folder: 'spacing',
      utility: 'px',
      value: 4,
      area: { kind: 'padding', sides: ['left', 'right'] },
      range: [0, 16, 0.5],
    })
    expect(classDial('gap-x-2.5')).toMatchObject({
      key: 'gapX',
      value: 2.5,
      area: { kind: 'gap' },
    })
    expect(classDial('-mt-2')).toMatchObject({
      key: 'marginTop',
      value: -2,
      range: [-16, 16, 0.5],
    })
  })

  test('radius and size tokens are dials too', () => {
    expect(classDial('rounded-lg')).toMatchObject({
      key: 'radius',
      value: 'lg',
    })
    expect(classDial('rounded-t')).toMatchObject({
      key: 'radiusTop',
      value: 'base',
    })
    expect(classDial('w-64')).toMatchObject({ key: 'width', value: 64 })
    expect(classDial('max-w-sm')).toMatchObject({
      key: 'maxWidth',
      value: 'sm',
    })
    expect(classDial('h-1/2')).toMatchObject({ key: 'height', value: '1/2' })
  })

  test('variants, arbitrary values, colours and negative padding are left to code', () => {
    for (const token of [
      'md:p-4',
      'hover:rounded-lg',
      'p-[13px]',
      'text-sm',
      'bg-primary',
      '-p-2',
      'rounded-huge',
      'flex',
    ])
      expect(classDial(token)).toBeNull()
  })

  test('the first token of each utility is the dial', () => {
    expect(
      classDials(['flex', 'p-2', 'p-4', 'rounded-xl', 'md:p-6']).map(
        (dial) => dial.token,
      ),
    ).toEqual(['p-2', 'rounded-xl'])
  })

  test('a dial writes its token back, snapped to its step', () => {
    const padding = classDial('px-4')!
    expect(tokenFor(padding, 6.26)).toBe('px-6.5')
    expect(tokenFor(classDial('-mt-2')!, -3)).toBe('-mt-3')
    expect(tokenFor(classDial('mt-2')!, -1)).toBe('-mt-1')
    expect(tokenFor(classDial('rounded-lg')!, 'base')).toBe('rounded')
    expect(tokenFor(classDial('rounded-t-lg')!, 'full')).toBe('rounded-t-full')
    expect(tokenFor(classDial('w-full')!, 'fit')).toBe('w-fit')
  })

  test('the dials are grouped in folders', () => {
    const config = classConfig(
      classDials(['p-2', 'rounded-md', 'w-4']),
      WORDS_FOR_CLASSES,
    )
    expect(Object.keys(config)).toEqual(['Spacing', 'Radius', 'Size'])
    expect(config.Spacing).toEqual({ padding: [2, 0, 16, 0.5] })
  })

  test('a select offers Not set first, which leaves the class out', () => {
    const config = classConfig(classDials(['rounded-md']), WORDS_FOR_CLASSES)
    const radius = (config.Radius as Record<string, { options: unknown[] }>)
      .radius!
    expect(radius.options[0]).toEqual({ value: NOT_SET, label: 'Not set' })
    expect(tokenFor(classDial('rounded-md')!, NOT_SET)).toBeNull()
  })
})

const WORDS_FOR_CLASSES = {
  folders: {
    spacing: 'Spacing',
    typography: 'Typography',
    radius: 'Radius',
    size: 'Size',
  },
  notSet: (rendered?: string) =>
    rendered ? `Not set · ${rendered}` : 'Not set',
}

// A theme as `stylesheetTokens` reads it: Tailwind's scale and the system's.
const THEME = typeScale([
  { name: '--text-sm', value: '0.875rem' },
  { name: '--text-sm--line-height', value: '1.25rem' },
  { name: '--text-h1', value: '56px' },
  { name: '--text-2_8xl', value: '28px' },
  { name: '--text-color-gray-mid', value: '#808097' },
  { name: '--text-shadow-xs', value: '0px 1px 1px black' },
  { name: '--font-weight-bold', value: '700' },
  { name: '--font-weight-normal', value: '400' },
  { name: '--leading-tight', value: '1.25' },
  { name: '--leading-body', value: '24px' },
  { name: '--tracking-thin', value: '-1px' },
])

describe('[LAB-07] typography dials', () => {
  test('the theme’s type scale, named as its classes write it, labelled with its value', () => {
    expect(THEME.fontSize).toEqual([
      { value: 'sm', label: 'sm · 14px' },
      { value: '2.8xl', label: '2.8xl · 28px' },
      { value: 'h1', label: 'h1 · 56px' },
    ])
    expect(THEME.fontWeight.map((option) => option.value)).toEqual([
      'normal',
      'bold',
    ])
    expect(THEME.lineHeight.map((option) => option.value)).toEqual([
      'none',
      'tight',
      'body',
    ])
    expect(THEME.letterSpacing).toEqual([
      { value: 'thin', label: 'thin · -1px' },
    ])
  })

  test('size, weight, line height, tracking and alignment tokens are selects', () => {
    expect(classDial('text-h1', THEME)).toMatchObject({
      key: 'fontSize',
      folder: 'typography',
      utility: 'text',
      value: 'h1',
    })
    expect(classDial('font-bold', THEME)).toMatchObject({
      key: 'fontWeight',
      value: 'bold',
    })
    expect(classDial('leading-6', THEME)?.options?.[0]).toEqual({
      value: '6',
      label: '6',
    })
    expect(classDial('tracking-thin', THEME)).toMatchObject({
      key: 'letterSpacing',
    })
    expect(classDial('text-center', THEME)).toMatchObject({
      key: 'textAlign',
      value: 'center',
    })
    expect(tokenFor(classDial('text-sm', THEME)!, 'h1')).toBe('text-h1')
  })

  test('colours, families and sizes with a line height are left to code', () => {
    for (const token of [
      'text-gray-mid',
      'text-muted',
      'font-heading',
      'text-sm/6',
      'text-[13px]',
    ])
      expect(classDial(token, THEME)).toBeNull()
  })
})

describe('[LAB-07] dials for classes the element lacks', () => {
  const rendered: Record<string, string> = {
    display: 'flex',
    'padding-left': '12px',
    'padding-top': '6px',
    'margin-left': '0px',
    'margin-top': '0px',
    'row-gap': '8px',
    'font-size': '14px',
    'font-weight': '400',
    'line-height': '20px',
    'letter-spacing': 'normal',
    'text-align': 'start',
    'border-top-left-radius': '0px',
  }
  const read = (property: string) => rendered[property] ?? ''

  test('the common ones are offered at what the element renders, in a fixed order', () => {
    const dials = classDials(['flex', 'text-h1', 'px-4'], THEME, read)
    expect(dials.map((dial) => [dial.key, dial.token])).toEqual([
      ['paddingX', 'px-4'],
      ['paddingY', null],
      ['marginX', null],
      ['marginY', null],
      ['gap', null],
      ['fontSize', 'text-h1'],
      ['fontWeight', null],
      ['lineHeight', null],
      ['letterSpacing', null],
      ['textAlign', null],
      ['radius', null],
    ])
    expect(dials.find((dial) => dial.key === 'paddingY')).toMatchObject({
      value: 1.5,
      utility: 'py',
    })
    expect(dials.find((dial) => dial.key === 'fontWeight')).toMatchObject({
      value: NOT_SET,
      rendered: '400',
    })
  })

  test('a class already setting it, even one the dial can’t read, keeps it out', () => {
    const keys = classDials(
      ['p-[13px]', 'text-sm/6', 'leading-[1.1]', 'rounded-[3px]'],
      THEME,
      (property) => (property === 'display' ? 'block' : '0px'),
    ).map((dial) => dial.key)
    expect(keys).toEqual([
      'marginX',
      'marginY',
      'fontWeight',
      'letterSpacing',
      'textAlign',
    ])
  })

  test('a side’s own class leaves its axis out', () => {
    const keys = classDials(['mt-2', 'pl-1'], THEME, read).map(
      (dial) => dial.key,
    )
    expect(keys).toContain('paddingY')
    expect(keys).toContain('marginX')
    expect(keys).not.toContain('paddingX')
    expect(keys).not.toContain('marginY')
  })

  test('Not set shows what the element renders without the class', () => {
    const config = classConfig(
      classDials(['flex'], THEME, read),
      WORDS_FOR_CLASSES,
    )
    const weight = (config.Typography as Record<string, { options: unknown[] }>)
      .fontWeight!
    expect(weight.options[0]).toEqual({
      value: NOT_SET,
      label: 'Not set · 400',
    })
  })
})

const CARD = `<script setup lang="ts">
const tone = 'class="p-9 not-this"'
</script>

<template>
  <article class="rounded-xl p-4 shadow">
    <header class="flex gap-2 px-4">
      <h2 class="text-lg">Title</h2>
      <UButton icon="i-lucide-send" />
    </header>
    <p class="text-sm">Body</p>
    <img class="w-full" src="x.png" />
  </article>
</template>
`

describe('[LAB-06] finding a stage element in its source', () => {
  test('the longest class attribute all on the element, in the template only', () => {
    const found = bestClassAttribute(CARD, [
      'flex',
      'gap-2',
      'px-4',
      'is-open',
    ])!
    expect(found.tokens).toEqual(['flex', 'gap-2', 'px-4'])
    expect(bestClassAttribute(CARD, ['p-9', 'not-this'])).toBeNull()
  })

  test('the whole element block, to its matching close tag or its self-closing end', () => {
    const header = CARD.indexOf('<header')
    const block = elementRange(CARD, header + 10)
    expect(CARD.slice(block.start, block.end)).toMatch(
      /^<header[\s\S]*<\/header>$/,
    )
    const image = elementRange(CARD, CARD.indexOf('class="w-full"'))
    expect(CARD.slice(image.start, image.end)).toBe(
      '<img class="w-full" src="x.png" />',
    )
  })

  test('a button without classes of its own is found by its icon', () => {
    const found = findElementSource(CARD, [
      { classes: ['shrink-0', 'size-5', 'i-lucide:send'], control: false },
      {
        classes: ['inline-flex', 'items-center'],
        control: true,
        icon: 'i-lucide:send',
      },
    ])!
    expect(found.depth).toBe(1)
    expect(CARD.slice(found.block.start, found.block.end)).toBe(
      '<UButton icon="i-lucide-send" />',
    )
  })

  test('an element without a match of its own takes its nearest ancestor’s', () => {
    const found = findElementSource(CARD, [
      { classes: ['font-bold'], control: false },
      { classes: ['text-lg'], control: false },
    ])!
    expect(found.depth).toBe(1)
    expect(found.attribute?.tokens).toEqual(['text-lg'])
  })

  test('a missing token is added at the attribute’s end, and Not set takes one out', () => {
    const header = bestClassAttribute(CARD, ['flex', 'gap-2', 'px-4'])!
    const added = setToken(CARD, header, null, 'font-bold')
    expect(added).toContain('<header class="flex gap-2 px-4 font-bold">')
    expect(setToken(CARD, header, 'gap-2', null)).toContain(
      '<header class="flex px-4">',
    )
    expect(setToken(CARD, header, 'flex', null)).toContain(
      '<header class="gap-2 px-4">',
    )
    const title = bestClassAttribute(CARD, ['text-lg'])!
    expect(setToken(CARD, title, 'text-lg', null)).toContain('<h2 class="">')
  })

  test('a token is rewritten in that one attribute only', () => {
    const header = bestClassAttribute(CARD, ['flex', 'gap-2', 'px-4'])!
    const next = rewriteToken(CARD, header, 'px-4', 'px-6')
    expect(next).toContain('<header class="flex gap-2 px-6">')
    expect(next).toContain('<article class="rounded-xl p-4 shadow">')
    expect(rewriteToken(CARD, header, 'px-9', 'px-6')).toBe(CARD)
    expect(attributeAt(next, header.start)?.tokens).toEqual([
      'flex',
      'gap-2',
      'px-6',
    ])
  })
})
