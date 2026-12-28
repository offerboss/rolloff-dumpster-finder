#!/usr/bin/env node
// Writes content/sitemap-lastmod.ts: the last real content change for each page,
// taken from git history. app/sitemap.ts reads it; a page with no entry gets no <lastmod>.
//
// Run after committing content changes, then commit the regenerated file:
//   npm run sitemap:lastmod
//
// Sources per page (latest commit that touched any of them):
// - City pages (/locations/<slug>):    that city's entry in content/locations.ts
// - Articles (/resources/<slug>):      that post's entry in content/blog-posts.ts
// - Texas region pages:                the region route, region data and copy, and the Texas listings
// - Provider state pages:              the page file and that state's listings in content/providers.ts
// - Other static pages:                their page.tsx (plus the data files listed in EXTRAS)
// Shared templates and layout changes are not counted as content changes.

import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

const ROOT = process.cwd()
const OUT = 'content/sitemap-lastmod.ts'

function git(args) {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim()
}

if (git(['rev-parse', '--is-shallow-repository']) === 'true') {
  console.error('Shallow clone: run `git fetch --unshallow` first so dates come from full history.')
  process.exit(1)
}

const read = (f) => readFileSync(join(ROOT, f), 'utf8').split('\n')

function fileDate(file) {
  return git(['log', '-1', '--format=%cI', '--', file]) || null
}

function rangeDate(file, start, end) {
  const out = git(['log', `-L${start},${end}:${file}`, '--format=%cI', '--no-patch'])
  return out.split('\n')[0] || null
}

// Top-level array entries: "  {" ... "  }," with a 4-space-indented slug line inside.
function entryRanges(file) {
  const lines = read(file)
  const ranges = new Map()
  lines.forEach((line, i) => {
    const m = line.match(/^ {4}slug: ['"]([a-z0-9-]+)['"],?\s*$/)
    if (!m) return
    let s = i
    while (s > 0 && lines[s] !== '  {') s--
    let e = i
    while (e < lines.length - 1 && !/^ {2}\},?\s*$/.test(lines[e])) e++
    ranges.set(m[1], [s + 1, e + 1])
  })
  return ranges
}

// "export const <name>: Provider[] = [" ... "]"
function providerBlock(name) {
  const lines = read('content/providers.ts')
  const s = lines.findIndex((l) => l.startsWith(`export const ${name}: Provider[] = [`))
  if (s < 0) throw new Error(`No provider block ${name}`)
  let e = s + 1
  while (e < lines.length && lines[e] !== ']') e++
  return ['content/providers.ts', s + 1, e + 1]
}

function latest(dates) {
  const valid = dates.filter(Boolean)
  if (valid.length === 0) return null
  return valid.reduce((a, b) => (new Date(a) >= new Date(b) ? a : b))
}

const STATES = ['colorado', 'arizona', 'utah', 'oklahoma', 'wyoming', 'texas']
const stateBlock = Object.fromEntries(STATES.map((s) => [s, providerBlock(`${s}Providers`)]))
const blockDate = ([f, s, e]) => rangeDate(f, s, e)

// Data files (or provider blocks) that a static page renders, beyond its own page.tsx.
const EXTRAS = {
  '/providers': STATES.map((s) => stateBlock[s]),
  '/providers/texas': ['content/texas-regions.ts'],
  '/locations/texas': ['content/texas-regions.ts'],
}
for (const s of STATES) (EXTRAS[`/providers/${s}`] ??= []).push(stateBlock[s])

const result = {}

// Static pages
function walk(dir) {
  for (const name of readdirSync(join(ROOT, dir))) {
    const p = join(dir, name)
    if (statSync(join(ROOT, p)).isDirectory()) {
      if (!name.startsWith('[')) walk(p)
    } else if (name === 'page.tsx') {
      const route = '/' + relative('app', dir).split(sep).join('/')
      const path = route === '/' ? '/' : route.replace(/\/$/, '')
      const sources = [fileDate(p)]
      for (const x of EXTRAS[path] ?? []) sources.push(Array.isArray(x) ? blockDate(x) : fileDate(x))
      result[path] = latest(sources)
    }
  }
}
walk('app')

// City pages and articles
for (const [slug, [s, e]] of entryRanges('content/locations.ts')) {
  result[`/locations/${slug}`] = rangeDate('content/locations.ts', s, e)
}
for (const [slug, [s, e]] of entryRanges('content/blog-posts.ts')) {
  if (!existsSync(join(ROOT, 'app/resources', slug, 'page.tsx'))) {
    result[`/resources/${slug}`] = rangeDate('content/blog-posts.ts', s, e)
  }
}

// Texas regional pages
const regionSources = [
  fileDate('app/locations/texas/[region]/page.tsx'),
  fileDate('content/texas-regions.ts'),
  fileDate('content/texas-region-pages.ts'),
  blockDate(stateBlock.texas),
]
const regionDate = latest(regionSources)
for (const line of read('content/texas-regions.ts')) {
  const m = line.match(/^ {4}slug: '([a-z0-9-]+)',$/)
  if (m) result[`/locations/texas/${m[1]}`] = regionDate
}

const entries = Object.entries(result)
  .filter(([, d]) => d)
  .sort(([a], [b]) => a.localeCompare(b))

const body = entries.map(([k, v]) => `  '${k}': '${v}',`).join('\n')
writeFileSync(
  join(ROOT, OUT),
  `// Generated by lib/generate-sitemap-lastmod.mjs from git history. Do not edit by hand.
// Last real content change per page path; pages not listed get no <lastmod>.

export const SITEMAP_LASTMOD: Record<string, string> = {
${body}
}
`,
)
console.log(`Wrote ${entries.length} dates to ${OUT}`)
