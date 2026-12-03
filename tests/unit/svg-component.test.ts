// Nuxt apps import an SVG file as a component with nuxt-svgo's `?component`;
// the preview answers those imports inside a system's copied app source.
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, expect, test } from 'vitest'
import { svgComponent, svgModule } from '../../tooling/preview/svg-component'

let dir: string
beforeEach(() => {
  dir = mkdtempSync(path.join(os.tmpdir(), 'svg-component-'))
})
afterEach(() => rmSync(dir, { recursive: true, force: true }))

const load = (plugin: ReturnType<typeof svgComponent>, id: string) =>
  (plugin.load as (id: string) => string | null)(id)

test('[SY-195] an SVG imported with ?component from the copied source becomes a component drawing that <svg>', () => {
  const source = path.join(dir, 'studios')
  mkdirSync(path.join(source, 'assets'), { recursive: true })
  const file = path.join(source, 'assets', 'icon.svg')
  writeFileSync(
    file,
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><path d="M1 1h22"/></svg>',
  )
  const code = load(svgComponent(source), `${file}?component`)
  expect(code).toContain(`"viewBox":"0 0 24 24"`)
  expect(code).toContain(`"fill":"none"`)
  expect(code).not.toContain('xmlns')
  expect(code).toContain(JSON.stringify('<path d="M1 1h22"/>'))
  expect(code).toContain(`export default defineComponent`)
})

test('[SY-195] leaves other imports and SVG files outside the copied source alone', () => {
  const source = path.join(dir, 'studios')
  mkdirSync(source, { recursive: true })
  const outside = path.join(dir, 'other.svg')
  writeFileSync(outside, '<svg></svg>')
  const plugin = svgComponent(source)
  expect(load(plugin, `${outside}?component`)).toBeNull()
  expect(load(plugin, path.join(source, 'icon.svg'))).toBeNull()
  expect(load(plugin, `${path.join(source, 'icon.svg')}?raw`)).toBeNull()
})

test('[SY-195] the module names the component after the file', () => {
  expect(svgModule('<svg><g/></svg>', 'marketing')).toContain(
    `name: "marketing"`,
  )
})
