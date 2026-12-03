// Opens each component's Lab Playground and reports whether it starts filled: `ok`, or the flags
// `codeOnly` (a prop only code can set), `blank` (nothing shows), `error` (it couldn't render),
// plus every `[Endless Studios]` gap and console error. Takes a screenshot of each stage.
//
// From the checkout's root, with its dev server running:
//   BASE=http://localhost:3000 node src/systems/endless-studios/skills/bring-app-component/scripts/check-playgrounds.mjs <slug>...
// With no slug it checks every component the Lab lists. Results and screenshots go to OUT
// (default `.scratch/playgrounds/`), which is gitignored.
import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'

const BASE = process.env.BASE ?? 'http://localhost:3000'
const SYS = process.env.SYS ?? '8x5spen6xtvp96a9'
const OUT = path.resolve(process.env.OUT ?? '.scratch/playgrounds')
fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } })
let slugs = process.argv.slice(2)
if (!slugs.length) {
  await page.goto(`${BASE}/lab/${SYS}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(3000)
  slugs = await page.evaluate((sys) => {
    const set = new Set()
    for (const a of document.querySelectorAll(`a[href*="/lab/${sys}/"]`)) {
      const m = a.getAttribute('href').match(new RegExp(`/lab/${sys}/([^/?#]+)`))
      if (m) set.add(m[1])
    }
    return [...set]
  }, SYS)
}

const results = []
for (const slug of slugs) {
  const logs = []
  const onConsole = (m) => {
    const t = m.text()
    if ((m.type() === 'error' && !t.includes('[vite]')) || t.includes('[Endless Studios]'))
      logs.push(`${m.type()}: ${t.slice(0, 300)}`)
  }
  const onError = (e) => logs.push(`pageerror: ${e.message.slice(0, 300)}`)
  page.on('console', onConsole)
  page.on('pageerror', onError)
  await page.goto(`${BASE}/lab/${SYS}/${slug}/playground`, { waitUntil: 'domcontentloaded' })
  let info
  // A folder added a moment ago can take ~30 s to compile, so wait for the stage rather than a fixed time.
  for (let i = 0; i < 40; i++) {
    await page.waitForTimeout(1000)
    info = await page.evaluate(() => {
      const text = document.body?.innerText ?? ''
      const notes = {
        error: text.includes('couldn’t render'),
        blank: text.includes('Nothing shows with these values'),
        codeOnly: text.match(/Playground can’t start[^\n]*/)?.[0] ?? false,
        loading: text.includes('Loading component…'),
      }
      let frameText = null
      let visible = null
      try {
        const body = document.querySelector('iframe')?.contentDocument?.body
        frameText = body?.innerText?.trim().slice(0, 300) ?? null
        visible = [...(body?.querySelectorAll('*') ?? [])].filter((e) => {
          const r = e.getBoundingClientRect()
          return r.width > 4 && r.height > 4
        }).length
      } catch {}
      return { notes, frameText, visible }
    })
    if (i >= 4 && !info.notes.loading && (info.visible || info.notes.codeOnly || info.notes.error)) break
  }
  page.off('console', onConsole)
  page.off('pageerror', onError)
  await page.screenshot({ path: path.join(OUT, `${slug}.png`) })
  const r = { slug, ...info, logs: [...new Set(logs)].slice(0, 8) }
  results.push(r)
  const flags = Object.entries(r.notes).filter(([, v]) => v).map(([k]) => k)
  if (!r.visible && !flags.length) flags.push('empty')
  console.log(
    slug,
    flags.join(',') || 'ok',
    '|',
    (r.frameText ?? '').replace(/\s+/g, ' ').slice(0, 70),
    r.logs.length ? `| ${r.logs.length} log(s)` : '',
  )
}
fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(results, null, 2))
await browser.close()
