// Copies app files into `studios/` unchanged, at the copy's revision, with every file they import, and lists the
// packages they need. Files already in the copy are left as they are.
//
// From the checkout's root:
//   node src/systems/endless-studios/skills/bring-app-component/scripts/copy-from-app.mjs [--dry-run] components/Generic/Tabs.vue ...
// STUDIO_APP is the local clone of Endless-Game-Making-Studio/studio (default C:/Vaults/Endless Access/apps/studio);
// the revision is the `revision` at the top of studios/README.md.
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const SYSTEM = path.resolve('src/systems/endless-studios')
const COPY = path.join(SYSTEM, 'studios')
const APP = process.env.STUDIO_APP ?? 'C:/Vaults/Endless Access/apps/studio'
const REV = fs.readFileSync(path.join(COPY, 'README.md'), 'utf8').match(/^revision:\s*(\S+)/m)[1]
const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const wanted = args.filter((a) => a !== '--dry-run')

// Specifiers the system already answers with a stand-in (`app.aliases` in system.ts).
const aliased = new Set(
  [...fs.readFileSync(path.join(SYSTEM, 'system.ts'), 'utf8').matchAll(/^\s*'?([^':\s]+)'?:\s*'runtime\//gm)].map((m) => m[1]),
)
const declared = JSON.parse(fs.readFileSync(path.join(SYSTEM, 'package.json'), 'utf8'))
const packages = new Set(Object.keys({ ...declared.dependencies, ...declared.peerDependencies }))

const show = (file) => {
  try {
    return execFileSync('git', ['-C', APP, 'show', `${REV}:frontend/app/${file}`], { stdio: ['ignore', 'pipe', 'ignore'] })
  } catch {
    return null
  }
}

const resolve = (spec, from) => {
  let base
  if (spec.startsWith('~/') || spec.startsWith('@/')) base = spec.slice(2)
  else if (spec.startsWith('.')) base = path.posix.normalize(path.posix.join(path.posix.dirname(from), spec))
  else return null
  base = base.split('?')[0]
  // TypeScript's ESM style names a .ts file with .js, which Vite resolves.
  const stem = base.replace(/\.js$/, '')
  for (const candidate of [base, `${base}.ts`, `${base}.js`, `${base}.vue`, `${base}/index.ts`, `${base}/index.js`, `${stem}.ts`])
    if (show(candidate)) return candidate
  return { missing: base }
}

const todo = [...wanted]
const seen = new Set()
const copied = []
const present = []
const needed = new Map()
const unresolved = []
while (todo.length) {
  const file = todo.pop()
  if (seen.has(file)) continue
  seen.add(file)
  const bytes = show(file)
  if (!bytes) {
    unresolved.push(`${file} (not in the app at ${REV})`)
    continue
  }
  const dest = path.join(COPY, file)
  if (fs.existsSync(dest)) present.push(file)
  else {
    if (!dryRun) {
      fs.mkdirSync(path.dirname(dest), { recursive: true })
      fs.writeFileSync(dest, bytes)
    }
    copied.push(file)
  }
  if (!/\.(vue|ts|js)$/.test(file)) continue
  const text = bytes.toString('utf8')
  const specs = [
    // Studio's import check reads `import type` too, so a type-only package still needs a stand-in.
    ...[...text.matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)].map((m) => m[1]),
    ...[...text.matchAll(/src=["'](~\/assets\/[^"']+)["']/g)].map((m) => m[1]),
  ]
  for (const spec of specs) {
    if (aliased.has(spec)) continue
    const target = resolve(spec, file)
    if (target === null) {
      const name = spec.startsWith('@') ? spec.split('/').slice(0, 2).join('/') : spec.split('/')[0]
      if (!['vue', 'nuxt', '#app', '#imports'].includes(name) && !packages.has(name))
        needed.set(name, [...(needed.get(name) ?? []), file])
    } else if (typeof target === 'object') unresolved.push(`${spec} in ${file}`)
    else todo.push(target)
  }
}

console.log(`Revision ${REV}${dryRun ? ' (dry run: nothing written)' : ''}`)
console.log(`Copied (${copied.length}):`, ...copied.map((f) => `\n  ${f}`))
console.log(`Already in the copy (${present.length}):`, ...present.map((f) => `\n  ${f}`))
if (needed.size)
  console.log('Packages the system lacks:', ...[...needed].map(([name, files]) => `\n  ${name} (${[...new Set(files)].join(', ')})`))
if (unresolved.length) console.log('Unresolved:', ...unresolved.map((u) => `\n  ${u}`))
