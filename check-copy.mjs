import { readdirSync, readFileSync } from 'fs'
import { join } from 'path'

const implementationTerms = [
  ['Electron', 'application framework implementation detail'],
  ['Univer', 'spreadsheet engine implementation detail'],
  ['SheetJS', 'spreadsheet library implementation detail'],
  ['CDP', 'debugging protocol implementation detail'],
  ['ffmpeg', 'recording implementation detail'],
  ['store injection', 'test implementation detail'],
  ['test API', 'test implementation detail'],
  ['main process', 'application architecture implementation detail'],
  ['renderer', 'application architecture implementation detail'],
  ['snapshot pipeline', 'internal data-loading implementation detail'],
  ['materializ', 'internal data-loading implementation detail'],
  ['lazy mounting', 'internal rendering implementation detail'],
  ['lazy-mount', 'internal rendering implementation detail'],
  ['debugging port', 'test implementation detail'],
  ['snapshotRef', 'internal state implementation detail'],
  ['github.com/XLTab/', 'stale pre-migration GitHub organization link'],
  ['workspace search', 'outdated Search across files terminology'],
  ['inactive endpoint', 'internal state wording'],
  ['inactive workbook', 'internal state wording'],
  ['worker thread', 'concurrency implementation detail'],
  ['app shell', 'application architecture implementation detail'],
  ['application shell', 'application architecture implementation detail'],
  ['state machine', 'application architecture implementation detail'],
  ['architecture', 'application architecture implementation detail'],
  ['view state', 'internal state wording'],
  ['interface state', 'internal state wording'],
  ['search state', 'internal state wording'],
  ['diff engine', 'internal comparison implementation wording'],
  ['cache validates', 'internal cache implementation wording'],
  ['clipboard behavior', 'implementation-centric clipboard wording'],
  ['in-memory', 'memory implementation detail'],
  ['modified time', 'file-cache implementation detail'],
  ['stale snapshot', 'file-cache implementation detail'],
  ['spreadsheet command', 'command implementation detail'],
  ['workbook shell', 'application architecture implementation detail'],
  ['keeps its own state', 'internal state implementation detail'],
  ['enumerat', 'technical scanning jargon'],
]

const files = []
function addDir(dir, pattern) {
  for (const name of readdirSync(dir)) {
    if (pattern.test(name)) files.push(join(dir, name))
  }
}
addDir('.', /^[^.]+\.html$/)
addDir('blog', /\.html$/)
addDir('docs', /\.html$/)
addDir('docs-content', /\.mjs$/)

const failures = []
for (const file of files) {
  const text = readFileSync(file, 'utf8')
  const lines = text.split('\n')
  for (const [term, reason] of implementationTerms) {
    const needle = term.toLowerCase()
    lines.forEach((line, index) => {
      if (line.toLowerCase().includes(needle)) {
        failures.push({ file, line: index + 1, term, reason, excerpt: line.trim().slice(0, 180) })
      }
    })
  }
}

if (failures.length) {
  console.error('Customer-facing copy contains implementation-internal wording:')
  for (const failure of failures) {
    console.error(`${failure.file}:${failure.line} — ${failure.term} (${failure.reason})`)
    console.error(`  ${failure.excerpt}`)
  }
  process.exit(1)
}
console.log(`copy validation passed across ${files.length} files`)
