import { readFileSync } from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

const QUERY = '?component'

/**
 * Nuxt apps built with nuxt-svgo import an SVG file as a Vue component with
 * `?component`. The preview has no nuxt-svgo, so this answers those imports
 * inside a system's copied app source: the file's `<svg>` element as a
 * component, its attributes kept and its inner markup unchanged.
 */
export function svgComponent(source: string): Plugin {
  const root = path.resolve(source)
  return {
    name: 'studio-preview-svg-component',
    enforce: 'pre',
    load(id) {
      if (!id.endsWith(`.svg${QUERY}`)) return null
      const file = path.resolve(id.slice(0, -QUERY.length))
      if (!file.startsWith(root + path.sep)) return null
      return svgModule(readFileSync(file, 'utf8'), path.basename(file, '.svg'))
    },
  }
}

/** The module source of a component that draws `svg`. */
export function svgModule(svg: string, name: string): string {
  const [, attributeText = '', inner = ''] =
    svg.match(/<svg([^>]*)>([\s\S]*)<\/svg>/) ?? []
  const attributes = Object.fromEntries(
    [...attributeText.matchAll(/([\w:-]+)="([^"]*)"/g)]
      .filter(([, attribute]) => attribute !== 'xmlns')
      .map(([, attribute, value]) => [attribute, value]),
  )
  return [
    `import { defineComponent, h } from 'vue'`,
    `const attributes = ${JSON.stringify(attributes)}`,
    `const inner = ${JSON.stringify(inner)}`,
    `export default defineComponent({ name: ${JSON.stringify(name)}, setup: () => () => h('svg', { ...attributes, innerHTML: inner }) })`,
  ].join('\n')
}
