// Static documentation generator for XLTab-site.
// Content lives in docs-data.mjs; generated HTML is committed for GitHub Pages.
import { mkdirSync, writeFileSync } from 'fs'
import { execFileSync } from 'child_process'
import { sections, updatedFor } from './docs-data.mjs'

const SITE = 'https://xltab.nimansoftware.com/'
const STORE = 'https://apps.microsoft.com/detail/9N1TDMMXJTDV'
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const topics = sections.flatMap((section) => section.topics.map((topic) => ({ ...topic, sectionId: section.id, sectionTitle: section.title })))
const topicBySlug = new Map(topics.map((topic) => [topic.slug, topic]))

function nav(active, root = '') {
  return `<nav><div class="wrap">
  <a class="brand" href="${root}index.html"><img src="${root}icon.png" alt="" width="28" height="28" />XLTab</a>
  <div class="nav-links" id="navlinks">
    <a href="${root}index.html">Home</a>
    <a href="${root}features.html">Features</a>
    <a href="${root}docs.html"${active ? ' class="on" aria-current="page"' : ''}>Documentation</a>
    <a href="${root}blog.html">Blog</a>
    <a href="${root}release-notes.html">Release notes</a>
    <a href="${root}index.html#faq">FAQ</a>
    <a href="${root}privacy.html">Privacy</a>
  </div>
  <div class="nav-cta">
    <a class="nav-dl" href="${STORE}">Download</a>
    <button class="nav-toggle" aria-label="Menu" aria-expanded="false" aria-controls="navlinks">☰</button>
  </div>
</div></nav>`
}

function footer(root = '') {
  return `<footer><div class="wrap">
  <span>© 2026 XLTab. All rights reserved.</span>
  <span class="flinks"><a href="${root}index.html">Home</a> · <a href="${root}features.html">Features</a> · <a href="${root}docs.html">Documentation</a> · <a href="${root}blog.html">Blog</a> · <a href="${root}release-notes.html">Release notes</a> · <a href="${root}privacy.html">Privacy</a> · <a href="https://github.com/nimansoftware/xltab-site/issues">Support</a></span>
</div></footer>`
}

function head({ title, description, path, root = '' }) {
  const url = SITE + path
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="theme-color" content="#0b0f17" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<link rel="canonical" href="${url}" />
<link rel="icon" type="image/png" sizes="32x32" href="${root}favicon-32.png" />
<link rel="apple-touch-icon" href="${root}apple-touch-icon.png" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:type" content="article" />
<meta property="og:site_name" content="XLTab" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${SITE}assets/og.png" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="${SITE}assets/og.png" />
<link rel="preload" href="${root}assets/inter.woff2" as="font" type="font/woff2" crossorigin />
<script>(function(){try{var t=localStorage.getItem("xltab-theme");if(!t&&window.matchMedia)t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.setAttribute("data-theme",t||"dark")}catch(e){document.documentElement.setAttribute("data-theme","dark")}})();</script>
<link rel="stylesheet" href="${root}assets/site.css?v=20261203-1" />
</head>
<body>
<a class="skip" href="#main">Skip to content</a>`
}

function end(root = '') {
  return `${footer(root)}
<script src="${root}assets/site.js?v=20261212-1"></script>
</body>
</html>
`
}

function typePill(topic) {
  return `<span class="doc-kind">${esc(topic.kind)}</span><span class="doc-minutes">${esc(topic.minutes)}</span>`
}

function docsHome() {
  const cards = sections.map((section) => `
      <section class="docs-section" id="${section.id}">
        <div class="docs-section-head">
          <div><p class="eyebrow">${esc(section.eyebrow)}</p><h2>${esc(section.title)}</h2></div>
          <p>${esc(section.description)}</p>
        </div>
        <div class="docs-card-grid">
          ${section.topics.map((topic) => `<a class="doc-card" href="docs/${topic.slug}.html" data-doc-card data-search="${esc(`${topic.title} ${topic.summary} ${section.title}`.toLowerCase())}">
            <span class="doc-card-meta">${typePill(topic)}</span>
            <b>${esc(topic.title)}</b>
            <span>${esc(topic.summary)}</span>
            <em>Read guide →</em>
          </a>`).join('')}
        </div>
      </section>`).join('')
  const allLinks = topics.map((topic) => `<li><a href="docs/${topic.slug}.html">${esc(topic.title)}</a></li>`).join('')
  return `${head({
    title: 'XLTab Documentation — guides, power tools, search and workbook workflows',
    description: 'Commercial-quality XLTab user documentation: getting started, tabbed workbooks, folder search, workbook diff, spreadsheet power tools, safety behavior and troubleshooting.',
    path: 'docs.html'
  })}
${nav(true)}
<main id="main">
<header class="docs-hero"><div class="wrap">
  <div class="docs-hero-copy">
    <p class="eyebrow">Documentation</p>
    <h1>Learn XLTab by workflow, <span class="grad">not by trial and error.</span></h1>
    <p class="lead">Task-focused guides for searching, comparing, editing and batch-processing spreadsheets — written for the shipping XLTab ${updatedFor} app, with explicit safety behavior and honest limitations.</p>
    <div class="docs-actions">
      <a class="btn btn-pri" href="docs/getting-started.html">Start here</a>
      <a class="btn btn-ghost" href="#power-tools">Power tools</a>
    </div>
  </div>
  <div class="docs-hero-panel" aria-label="Documentation statistics">
    <span>${topics.length} guides</span>
    <span>${sections.length} workflows</span>
    <span>Updated for ${updatedFor}</span>
    <span>Offline product documentation</span>
  </div>
</div></header>
<div class="docs-toolbar"><div class="wrap">
  <label class="docs-filter"><span>Filter guides</span><input type="search" placeholder="Try “combine”, “regex”, “freeze”…" data-doc-filter /></label>
</div></div>
<div class="wrap docs-index">
${cards}
<section class="docs-section docs-all"><div class="docs-section-head"><div><p class="eyebrow">Index</p><h2>Every guide</h2></div><p>Use this compact index when you already know the feature name.</p></div><ul class="docs-link-list">${allLinks}</ul></section>
</div>
</main>
${end()}`
}

function extractHeadings(body) {
  const headings = []
  const re = /<h2 id="([^"]+)">([^<]+)<\/h2>/g
  let match
  while ((match = re.exec(body))) headings.push({ id: match[1], text: match[2] })
  return headings
}

function related(topic) {
  return (topic.related || []).map((slug) => {
    const target = topicBySlug.get(slug)
    return target ? `<a href="${target.slug}.html"><b>${esc(target.title)}</b><span>${esc(target.summary)}</span></a>` : ''
  }).join('')
}

function topicPage(topic) {
  const siblings = sections.find((section) => section.id === topic.sectionId).topics
  const index = siblings.findIndex((item) => item.slug === topic.slug)
  const prev = siblings[index - 1]
  const next = siblings[index + 1]
  const headings = extractHeadings(topic.body)
  const side = sections.map((section) => `<div class="doc-side-group">
    <span>${esc(section.title)}</span>
    ${section.topics.map((item) => `<a class="${item.slug === topic.slug ? 'on' : ''}" href="${item.slug}.html">${esc(item.title)}</a>`).join('')}
  </div>`).join('')
  const toc = headings.length ? `<aside class="doc-toc"><span>On this page</span>${headings.map((h) => `<a href="#${h.id}">${esc(h.text)}</a>`).join('')}</aside>` : ''
  return `${head({
    title: `${topic.title} — XLTab Documentation`,
    description: topic.summary,
    path: `docs/${topic.slug}.html`,
    root: '../'
  })}
${nav(true, '../')}
<main id="main" class="doc-main wrap">
  <div class="doc-layout">
    <aside class="doc-sidebar">
      <a class="doc-back" href="../docs.html">← Documentation home</a>
      ${side}
    </aside>
    <article class="doc-article">
      <script type="application/ld+json">${JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Documentation", "item": SITE + "docs.html" },
          { "@type": "ListItem", "position": 2, "name": topic.sectionTitle, "item": SITE + "docs.html#" + topic.sectionId },
          { "@type": "ListItem", "position": 3, "name": topic.title, "item": SITE + "docs/" + topic.slug + ".html" }
        ]
      })}</script>
      <nav class="doc-breadcrumb" aria-label="Breadcrumb"><a href="../docs.html">Documentation</a><span>/</span><a href="../docs.html#${topic.sectionId}">${esc(topic.sectionTitle)}</a><span>/</span><b>${esc(topic.title)}</b></nav>
      <header class="doc-topic-head">
        <div class="doc-card-meta">${typePill(topic)}<span class="doc-version">Applies to XLTab ${updatedFor}</span></div>
        <h1>${esc(topic.title)}</h1>
        <p class="lead">${esc(topic.summary)}</p>
      </header>
      ${topic.body.trim()}
      ${topic.related?.length ? `<section class="doc-related"><h2>Related guides</h2><div>${related(topic)}</div></section>` : ''}
      <p class="doc-feedback">Spotted an error or an outdated step? <a href="https://github.com/nimansoftware/xltab-site/issues">Report a docs issue</a>.</p>
      <nav class="doc-prevnext" aria-label="More guides in this section">
        ${prev ? `<a href="${prev.slug}.html">← ${esc(prev.title)}</a>` : '<span></span>'}
        ${next ? `<a href="${next.slug}.html">${esc(next.title)} →</a>` : '<span></span>'}
      </nav>
    </article>
    ${toc}
  </div>
</main>
${end('../')}`
}

function sitemap() {
  const today = new Date().toISOString().slice(0, 10)
  const urls = [
    ['', '1.0'],
    ['features.html', '0.8'],
    ['docs.html', '0.9'],
    ['blog.html', '0.7'],
    ['blog/folder-workspace.html', '0.7'],
    ['blog/workbook-tabs.html', '0.7'],
    ['blog/workspace-search.html', '0.7'],
    ['blog/search-open-workbooks.html', '0.7'],
    ['blog/workbook-diff.html', '0.7'],
    ['blog/navigate-workbook.html', '0.7'],
    ['blog/power-tools-craftsmanship.html', '0.7'],
    ['blog/power-tools-batch.html', '0.7'],
    ['blog/nothing-to-redo.html', '0.7'],
    ['blog/why-xltab.html', '0.8'],
    ['release-notes.html', '0.6'],
    ...topics.map((topic) => [`docs/${topic.slug}.html`, '0.7']),
    ['privacy.html', '0.3']
  ]
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([path, priority]) => `  <url><loc>${SITE}${path}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`).join('\n')}
</urlset>
`
}

mkdirSync('docs', { recursive: true })
writeFileSync('docs.html', docsHome())
for (const topic of topics) writeFileSync(`docs/${topic.slug}.html`, topicPage(topic))
writeFileSync('sitemap.xml', sitemap())
console.log(`generated docs.html + ${topics.length} topic pages + sitemap.xml`)
execFileSync('node', ['check-copy.mjs'], { stdio: 'inherit' })
