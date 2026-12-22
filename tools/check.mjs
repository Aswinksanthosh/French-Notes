#!/usr/bin/env node
// Checks the whole site in a few seconds. Run it before you push:   node tools/check.mjs
// GitHub also runs it by itself on every push (.github/workflows/check.yml) and emails you if it fails.
// Plain Node, no packages, nothing is changed or sent anywhere: it only reads the files.
//
// What it checks:
//  1. every script (inline in the pages, and the .js files) has valid syntax
//  2. ids are unique in each page
//  3. the chapter order (`classOrder`), the menu links and the lesson sections agree
//  4. <div> tags open and close in balance
//  5. local links, scripts, images and the app manifest point at files that exist (links like #name need that id)
//  6. the offline worker's PRECACHE list only names files that exist
//  7. files loaded from other sites carry a version number in their address (pinned)
//  8. no secret-looking text (private keys, tokens). The Firebase web key is public by design and allowed in two files.

import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (f) => readFileSync(join(ROOT, f), 'utf8')

function trackedFiles() {
  try {
    return execFileSync('git', ['ls-files', '-z'], { cwd: ROOT, encoding: 'utf8' }).split('\0').filter(Boolean)
  } catch {
    const walk = (dir) =>
      readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap((e) =>
        e.name === '.git' || e.name === 'node_modules' ? [] : e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name).replace(/\\/g, '/')],
      )
    return walk('.')
  }
}
const FILES = trackedFiles()
const HTML = FILES.filter((f) => f.endsWith('.html'))
const JS = FILES.filter((f) => /\.m?js$/.test(f))
const BINARY = /\.(png|jpe?g|gif|ico|webp|woff2?|pdf|zip|mp3|mp4)$/i

const stripComments = (s) => s.replace(/<!--[\s\S]*?-->/g, '')
const scriptsOf = (s) => [...stripComments(s).matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].map((m) => ({ attrs: m[1], code: m[2] }))
/** The page without comments, scripts and styles: only real markup is left. */
const markup = (s) => stripComments(s).replace(/<script\b[\s\S]*?<\/script>/gi, '<script></script>').replace(/<style\b[\s\S]*?<\/style>/gi, '<style></style>')
const idsOf = (s) => [...markup(s).matchAll(/\sid\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1])

const problems = []
let okCount = 0
let total = 0
function section(name, fn) {
  total++
  const before = problems.length
  try {
    fn()
  } catch (err) {
    problems.push(`${name}: the check itself crashed (${err.message})`)
  }
  const bad = problems.length - before
  console.log(`${bad ? 'FAIL' : 'ok  '} ${name}${bad ? `  (${bad} problem${bad > 1 ? 's' : ''})` : ''}`)
  if (!bad) okCount++
}

// ---- 1. scripts parse -------------------------------------------------------------------------------------------
section('scripts have valid syntax', () => {
  const dir = mkdtempSync(join(tmpdir(), 'site-check-'))
  const firstError = (code) => {
    let msg = ''
    for (const ext of ['.js', '.mjs']) {
      const file = join(dir, 'script' + ext)
      writeFileSync(file, code)
      try {
        execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' })
        return '' // valid as a classic script or as a module
      } catch (err) {
        const out = String(err.stderr || err.message)
        msg ||= out.split('\n').find((l) => /Error/.test(l)) || out.split('\n')[0]
      }
    }
    return msg
  }
  try {
    for (const f of HTML) {
      scriptsOf(read(f)).forEach(({ attrs, code }, i) => {
        if (/\bsrc\s*=/.test(attrs) || !code.trim()) return
        const type = /\btype\s*=\s*["']?([^"'\s>]+)/i.exec(attrs)?.[1]
        if (type && !/^(module|text\/javascript|application\/javascript)$/i.test(type)) return // data blocks, templates
        const e = firstError(code)
        if (e) problems.push(`${f}: inline script number ${i + 1} does not parse (${e.slice(0, 120)})`)
      })
    }
    for (const f of JS) {
      const e = firstError(read(f))
      if (e) problems.push(`${f}: does not parse (${e.slice(0, 120)})`)
    }
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

// ---- 2. ids unique ----------------------------------------------------------------------------------------------
section('ids are unique in each page', () => {
  for (const f of HTML) {
    const count = new Map()
    for (const id of idsOf(read(f))) count.set(id, (count.get(id) || 0) + 1)
    for (const [id, n] of count) if (n > 1) problems.push(`${f}: the id "${id}" is used ${n} times`)
  }
})

// ---- 3. chapter order -------------------------------------------------------------------------------------------
section('chapter order = menu order = lesson sections (index.html)', () => {
  const page = stripComments(read('index.html'))
  const m = /const classOrder = \[([^\]]*)\]/.exec(page)
  if (!m) return void problems.push('index.html: cannot find "const classOrder = [...]"')
  const order = (m[1].match(/\d+/g) || []).map(Number)
  const start = page.indexOf('<nav id="toc"')
  const end = page.indexOf('</nav>', start)
  if (start < 0 || end < 0) return void problems.push('index.html: cannot find <nav id="toc"> ... </nav>')
  const menu = [...page.slice(start, end).matchAll(/goToClass\((\d+)\)/g)].map((x) => Number(x[1]))
  const dup = order.filter((n, i) => order.indexOf(n) !== i)
  if (dup.length) problems.push(`index.html: classOrder lists these twice: ${[...new Set(dup)].join(', ')}`)
  if (order.length !== menu.length || order.some((n, i) => n !== menu[i])) {
    const i = order.findIndex((n, k) => n !== menu[k])
    problems.push(`index.html: classOrder (${order.length} chapters) and the menu (${menu.length} links) differ${i >= 0 ? `, first at position ${i + 1}: ${order[i]} vs ${menu[i]}` : ''}`)
  }
  const sections = new Set(idsOf(read('index.html')).map((id) => /^class(\d+)$/.exec(id)).filter(Boolean).map((x) => Number(x[1])))
  const noSection = order.filter((n) => !sections.has(n))
  const noOrder = [...sections].filter((n) => !order.includes(n))
  if (noSection.length) problems.push(`index.html: in classOrder but no id="class${noSection[0]}" section: ${noSection.join(', ')}`)
  if (noOrder.length) problems.push(`index.html: a lesson section exists but is not in classOrder: ${noOrder.join(', ')}`)
})

// ---- 4. div balance ---------------------------------------------------------------------------------------------
section('<div> tags open and close in balance', () => {
  for (const f of HTML) {
    let depth = 0
    for (const m of markup(read(f)).matchAll(/<(\/?)div\b[^>]*>/gi)) {
      depth += m[1] ? -1 : 1
      if (depth < 0) {
        problems.push(`${f}: a </div> closes something that was never opened`)
        depth = 0
        break
      }
    }
    if (depth > 0) problems.push(`${f}: ${depth} <div> tag${depth > 1 ? 's are' : ' is'} never closed`)
  }
})

// ---- 5. local links and files -----------------------------------------------------------------------------------
section('local links, scripts, images and the manifest point at real things', () => {
  const inside = (p) => p === ROOT || p.startsWith(ROOT + sep)
  for (const f of HTML) {
    const page = read(f)
    const ids = new Set(idsOf(page))
    const base = dirname(f)
    const noInline = stripComments(page).replace(/<script\b(?![^>]*\bsrc\s*=)[\s\S]*?<\/script>/gi, '').replace(/<style\b[\s\S]*?<\/style>/gi, '')
    for (const m of noInline.matchAll(/\s(?:href|src)\s*=\s*["']([^"']*)["']/gi)) {
      const url = m[1].trim()
      if (!url || /^(https?:|mailto:|tel:|javascript:|data:|blob:|sms:|\/\/)/i.test(url)) continue
      if (url.startsWith('#')) {
        const frag = url.slice(1)
        if (frag && frag !== 'top' && !ids.has(frag)) problems.push(`${f}: the link "${url}" points at an id that does not exist`)
        continue
      }
      const path = decodeURI(url.split('#')[0].split('?')[0])
      if (!path) continue
      const target = resolve(ROOT, base, path)
      if (!inside(target) || !existsSync(target)) problems.push(`${f}: "${url}" points at a file that does not exist`)
    }
  }
  if (existsSync(join(ROOT, 'manifest.webmanifest'))) {
    const man = JSON.parse(read('manifest.webmanifest'))
    for (const icon of man.icons || []) if (!existsSync(join(ROOT, icon.src))) problems.push(`manifest.webmanifest: icon "${icon.src}" does not exist`)
    if (man.start_url && !existsSync(join(ROOT, man.start_url.split('?')[0].split('#')[0]))) problems.push(`manifest.webmanifest: start_url "${man.start_url}" does not exist`)
  }
})

// ---- 6. offline worker file list --------------------------------------------------------------------------------
section('the offline worker only lists files that exist', () => {
  if (!existsSync(join(ROOT, 'service-worker.js'))) return
  const m = /const PRECACHE = \[([\s\S]*?)\]/.exec(read('service-worker.js'))
  if (!m) return void problems.push('service-worker.js: cannot find "const PRECACHE = [...]"')
  for (const x of m[1].matchAll(/['"]([^'"]+)['"]/g)) if (!existsSync(join(ROOT, x[1]))) problems.push(`service-worker.js: PRECACHE names "${x[1]}", which does not exist`)
})

// ---- 7. outside files pinned ------------------------------------------------------------------------------------
section('files loaded from other sites carry a version number', () => {
  for (const f of [...HTML, ...JS]) {
    if (f.startsWith('tools/')) continue
    for (const m of read(f).matchAll(/https?:\/\/[^\s"'`)<>]+?\.(?:m?js|css|woff2?)(?=[\s"'`)<>?#]|$)/gi)) {
      if (!/\d+\.\d+\.\d+/.test(m[0]) && !/@\d/.test(m[0])) problems.push(`${f}: ${m[0]} has no version number in its address (pin it or keep a local copy)`)
    }
  }
})

// ---- 8. secrets -------------------------------------------------------------------------------------------------
section('no secret-looking text', () => {
  const patterns = [
    ['a private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
    ['a GitHub token', /\bgh[pousr]_[A-Za-z0-9]{30,}/],
    ['an AWS access key', /\bAKIA[0-9A-Z]{16}\b/],
    ['a Slack token', /\bxox[baprs]-[A-Za-z0-9-]{10,}/],
    ['a secret key (sk-...)', /\bsk-[A-Za-z0-9_-]{20,}/],
  ]
  const firebaseKey = /\bAIza[0-9A-Za-z_-]{35}\b/
  const firebaseKeyAllowedIn = new Set(['cloud-sync.js', 'private.html']) // public by design; firestore.rules is the real protection
  for (const f of FILES) {
    if (BINARY.test(f) || f === 'tools/check.mjs') continue
    const text = read(f)
    for (const [what, re] of patterns) if (re.test(text)) problems.push(`${f}: looks like it contains ${what}`)
    if (firebaseKey.test(text) && !firebaseKeyAllowedIn.has(f)) problems.push(`${f}: contains a Google/Firebase key (only ${[...firebaseKeyAllowedIn].join(' and ')} may)`)
  }
})

console.log(`\n${okCount} of ${total} checks passed.`)
if (problems.length) {
  console.log('\nProblems:')
  for (const p of problems) console.log(' - ' + p)
  process.exit(1)
}
