import path from 'node:path'
import { expect, test } from 'vitest'
import { sourceProblems } from '../../tooling/checks/imports'
import { appRelativeImports } from '../../tooling/systems/app-versions'
import type { InstalledSystem } from '../../tooling/systems/registry'

const root = path.resolve(import.meta.dirname, '../..')
// The real system folder, for its package.json's dependencies.
const system = {
  id: 'es',
  dir: path.join(root, 'src/systems/endless-studios'),
  spec: { libraries: [], app: {} },
} as unknown as InstalledSystem
const policy = {
  root,
  prototypesDir: path.join(root, 'src/prototypes'),
  system,
  modules: [],
}
const file = path.join(root, 'src/prototypes/ada/card-versions/Version 1.vue')
const version = (body: string) =>
  `<!-- @studio-id abc -->\n<!-- @lab-version es feed-card 123 -->\n${body}`
const appFile = `<script>
import { Mentionable } from 'vue-mention'
</script>
<style scoped>.a { color: red }</style>
<style>.mention-item { padding: 4px }</style>`

test('a Lab version may use its system’s packages and unscoped styles, as the app file does', () => {
  expect(sourceProblems(version(appFile), file, policy)).toEqual([])
})

test('a view that isn’t a Lab version of its system still keeps both rules', () => {
  const problems = sourceProblems(appFile, file, policy).join('\n')
  expect(problems).toContain('Forbidden import "vue-mention"')
  expect(problems).toContain('Styles must be scoped')
  const other = sourceProblems(
    `<!-- @lab-version other feed-card 123 -->\n${appFile}`,
    file,
    policy,
  ).join('\n')
  expect(other).toContain('Forbidden import "vue-mention"')
})

test('a Lab version still can’t leave its scope or reach other prototypes', () => {
  const problems = sourceProblems(
    version(
      '<script>import x from "../../ben/demo/data"</script><style>:global(body) { color: red }</style>',
    ),
    file,
    policy,
  ).join('\n')
  expect(problems).toContain('Forbidden import')
  expect(problems).toContain('may not escape their scope')
})

test('a new version’s relative imports become the app paths they meant', () => {
  const source = `<script>
import UserBadge from '../Generic/UserBadge.vue'
import Part from './Part.vue'
export { x } from "../../utils/x"
const Lazy = defineAsyncComponent(() => import('../Generic/Lazy.vue'))
import 'vue'
import away from '../../../outside.vue'
</script>`
  expect(appRelativeImports(source, 'components/CommunityFeed/PostCard.vue'))
    .toBe(`<script>
import UserBadge from '~/components/Generic/UserBadge.vue'
import Part from '~/components/CommunityFeed/Part.vue'
export { x } from "~/utils/x"
const Lazy = defineAsyncComponent(() => import('~/components/Generic/Lazy.vue'))
import 'vue'
import away from '../../../outside.vue'
</script>`)
})
