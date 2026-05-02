import { toHash } from '../lib/format'

const markdownFiles = import.meta.glob('../content/public/**/*.md', {
  eager: true,
  query: '?raw',
  import: 'default'
})

const ENTRY_TYPE_DEFINITIONS = [
  { value: 'topic-note', label: 'Topic note' },
  { value: 'technical-note', label: 'Technical doc' },
  { value: 'meeting-note', label: 'Meeting note' },
  { value: 'project-log', label: 'Project log' },
  { value: 'quick-note', label: 'Quick note' }
]

const ENTRY_TYPE_ORDER = ENTRY_TYPE_DEFINITIONS.map((item) => item.value)

export const entryTypes = [
  { value: 'all', label: 'All writing' },
  ...ENTRY_TYPE_DEFINITIONS
]

function parseScalar(raw) {
  const value = raw.trim()

  if (!value.length) return ''
  if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
    return value.slice(1, -1)
  }
  if (value === 'true') return true
  if (value === 'false') return false
  if (/^-?\d+(\.\d+)?$/.test(value)) return Number(value)
  if (value.startsWith('[') && value.endsWith(']')) {
    return value
      .slice(1, -1)
      .split(',')
      .map((item) => parseScalar(item))
      .filter(Boolean)
  }
  return value
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) {
    return { data: {}, content: raw.trim() }
  }

  const [, block, content] = match
  const lines = block.split(/\r?\n/)
  const data = {}
  let currentKey = null

  for (const line of lines) {
    if (!line.trim()) continue

    const listMatch = line.match(/^\s*-\s+(.*)$/)
    if (listMatch && currentKey) {
      if (!Array.isArray(data[currentKey])) data[currentKey] = []
      data[currentKey].push(parseScalar(listMatch[1]))
      continue
    }

    const pairMatch = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    if (pairMatch) {
      const [, key, value] = pairMatch
      currentKey = key
      data[key] = value === '' ? [] : parseScalar(value)
      continue
    }

    currentKey = null
  }

  return { data, content: content.trim() }
}

function normalizeStringArray(value) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean)
  }
  if (typeof value === 'string') {
    const trimmed = value.trim()
    return trimmed ? [trimmed] : []
  }
  return []
}

function uniqueStrings(values) {
  return Array.from(new Set(values.map((item) => String(item).trim()).filter(Boolean)))
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function renderInline(text) {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>')
}

function flushParagraph(buffer, html) {
  if (!buffer.length) return
  html.push(`<p>${renderInline(buffer.join(' '))}</p>`)
  buffer.length = 0
}

function flushList(items, html) {
  if (!items.length) return
  html.push(`<ul>${items.map((item) => `<li>${renderInline(item)}</li>`).join('')}</ul>`)
  items.length = 0
}

function markdownToHtml(markdown) {
  const lines = markdown.split(/\r?\n/)
  const html = []
  const paragraph = []
  const listItems = []
  const codeLines = []
  let inCode = false

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      flushParagraph(paragraph, html)
      flushList(listItems, html)

      if (inCode) {
        html.push(`<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`)
        codeLines.length = 0
        inCode = false
      } else {
        inCode = true
      }
      continue
    }

    if (inCode) {
      codeLines.push(line)
      continue
    }

    const headingMatch = line.match(/^(#{1,3})\s+(.*)$/)
    if (headingMatch) {
      flushParagraph(paragraph, html)
      flushList(listItems, html)
      const level = headingMatch[1].length
      const text = headingMatch[2].trim()
      const anchor = toHash(text)
      html.push(`<h${level} id="${anchor}">${renderInline(text)}</h${level}>`)
      continue
    }

    const listMatch = line.match(/^\s*-\s+(.*)$/)
    if (listMatch) {
      flushParagraph(paragraph, html)
      listItems.push(listMatch[1].trim())
      continue
    }

    if (!line.trim()) {
      flushParagraph(paragraph, html)
      flushList(listItems, html)
      continue
    }

    paragraph.push(line.trim())
  }

  flushParagraph(paragraph, html)
  flushList(listItems, html)

  if (codeLines.length) {
    html.push(`<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`)
  }

  return html.join('')
}

function stripMarkdown(markdown) {
  return markdown
    .replace(/^---[\s\S]*?---/, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[[^\]]+\]\(([^)]+)\)/g, ' ')
    .replace(/[#>*`_-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function extractSections(markdown) {
  const sections = markdown
    .split(/\r?\n/)
    .map((line) => line.match(/^##\s+(.*)$/))
    .filter(Boolean)
    .map((match) => ({ heading: match[1].trim(), anchor: toHash(match[1].trim()) }))

  return sections.length ? sections : [{ heading: 'Overview', anchor: 'overview' }]
}

function getTopics(data, tags) {
  if (tags.length) return tags
  const fallback = data.category || 'General'
  return uniqueStrings([fallback])
}

function parseDocument(path, raw) {
  const { data, content } = parseFrontmatter(raw)
  const kind = path.includes('/projects/') ? 'project' : 'entry'
  const sections = extractSections(content)
  const base = {
    ...data,
    slug: data.slug || toHash(data.title || path.split('/').pop().replace('.md', '')),
    content,
    html: markdownToHtml(content),
    sections,
    excerpt: data.excerpt || stripMarkdown(content).slice(0, 180),
    sourcePath: path
  }

  if (kind === 'project') {
    const projectTags = uniqueStrings(normalizeStringArray(data.tags))

    return {
      ...base,
      kind,
      type: 'project',
      year: String(data.year || new Date().getFullYear()),
      category: data.category || 'Project',
      stack: uniqueStrings(normalizeStringArray(data.stack)),
      tags: projectTags,
      topics: getTopics(data, projectTags),
      featured: Boolean(data.featured),
      links: {
        github: data.github || '',
        demo: data.demo || ''
      }
    }
  }

  const tags = uniqueStrings(normalizeStringArray(data.tags))
  const relatedProjects = uniqueStrings([
    ...normalizeStringArray(data.relatedProjects),
    ...normalizeStringArray(data.relatedProject)
  ])

  return {
    ...base,
    kind,
    type: ENTRY_TYPE_ORDER.includes(data.type) ? data.type : 'topic-note',
    date: data.date || '2026-04-21',
    category: data.category || 'General',
    tags,
    topics: getTopics(data, tags),
    relatedProjects,
    primaryProjectSlug: relatedProjects[0] || '',
    visibility: data.visibility || 'public',
    featured: Boolean(data.featured)
  }
}

const documents = Object.entries(markdownFiles).map(([path, raw]) => parseDocument(path, raw))

const projectsBase = documents.filter((item) => item.kind === 'project')
const entriesBase = documents
  .filter((item) => item.kind === 'entry' && item.visibility !== 'private')
  .sort((a, b) => new Date(b.date) - new Date(a.date))

const relatedEntriesMap = new Map(projectsBase.map((project) => [project.slug, []]))
for (const entry of entriesBase) {
  for (const projectSlug of entry.relatedProjects) {
    if (!relatedEntriesMap.has(projectSlug)) {
      relatedEntriesMap.set(projectSlug, [])
    }
    relatedEntriesMap.get(projectSlug).push(entry)
  }
}

export const projects = projectsBase
  .map((project) => {
    const relatedEntries = (relatedEntriesMap.get(project.slug) || [])
      .slice()
      .sort((a, b) => new Date(a.date) - new Date(b.date))

    return {
      ...project,
      relatedEntryCount: relatedEntries.length,
      projectLogCount: relatedEntries.filter((item) => item.type === 'project-log').length,
      meetingCount: relatedEntries.filter((item) => item.type === 'meeting-note').length,
      technicalCount: relatedEntries.filter((item) => item.type === 'technical-note').length,
      relatedTopics: uniqueStrings(relatedEntries.flatMap((item) => item.topics))
    }
  })
  .sort((a, b) => String(b.year).localeCompare(String(a.year)))

export const entries = entriesBase
export const featuredProjects = projects.filter((project) => project.featured)

const topicMap = new Map()
for (const entry of entries) {
  for (const topic of entry.topics) {
    if (!topicMap.has(topic)) topicMap.set(topic, [])
    topicMap.get(topic).push(entry)
  }
}

export const topicGroups = Array.from(topicMap.entries())
  .map(([name, items]) => ({
    name,
    count: items.length,
    items: items.slice().sort((a, b) => new Date(b.date) - new Date(a.date))
  }))
  .sort((a, b) => a.name.localeCompare(b.name, 'en'))

export const noteCategories = topicGroups.map(({ name, count }) => ({ name, count }))

export function getEntryBySlug(slug) {
  return entries.find((entry) => entry.slug === slug)
}

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug)
}

export function getProjectsForEntry(entry) {
  if (!entry?.relatedProjects?.length) return []
  return projects.filter((project) => entry.relatedProjects.includes(project.slug))
}

export function getEntriesByTopic(topic) {
  return (topicMap.get(topic) || []).slice().sort((a, b) => new Date(b.date) - new Date(a.date))
}

export function getProjectEntriesByProjectSlug(projectSlug) {
  return entries
    .filter((entry) => entry.relatedProjects.includes(projectSlug))
    .sort((a, b) => new Date(a.date) - new Date(b.date))
}

export function getProjectEntriesGroupedByType(projectSlug) {
  const grouped = new Map()
  for (const entry of getProjectEntriesByProjectSlug(projectSlug)) {
    if (!grouped.has(entry.type)) grouped.set(entry.type, [])
    grouped.get(entry.type).push(entry)
  }

  return Array.from(grouped.entries())
    .map(([type, items]) => ({
      type,
      label: getTypeLabel(type),
      items: items.slice().sort((a, b) => new Date(b.date) - new Date(a.date))
    }))
    .sort((a, b) => ENTRY_TYPE_ORDER.indexOf(a.type) - ENTRY_TYPE_ORDER.indexOf(b.type))
}

export function getAdjacentProjectLog(currentSlug) {
  const current = getEntryBySlug(currentSlug)
  if (!current || current.type !== 'project-log' || !current.primaryProjectSlug) {
    return { previous: null, next: null }
  }

  const logs = getProjectEntriesByProjectSlug(current.primaryProjectSlug).filter((item) => item.type === 'project-log')
  const index = logs.findIndex((item) => item.slug === currentSlug)

  return {
    previous: index > 0 ? logs[index - 1] : null,
    next: index >= 0 && index < logs.length - 1 ? logs[index + 1] : null
  }
}

export function getTypeLabel(value) {
  return entryTypes.find((item) => item.value === value)?.label || value
}
