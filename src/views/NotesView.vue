<template>
  <section class="library-layout">
    <CategorySidebar
      v-model="selectedTopic"
      :categories="noteCategories"
      :total="entries.length"
      title="Topics"
      all-label="All topics"
    />

    <div>
      <div class="post-list-head panel compact-panel">
        <div>
          <h1>Writing library</h1>
          <p class="post-count">
            Filter by topic tags and content type. A single entry can appear under multiple projects and still stay linked
            to learning themes like animation, AI, or Unity.
          </p>
        </div>
      </div>

      <TypeTabs v-model="selectedType" :items="entryTypes" />

      <div v-if="selectedType !== 'project-log'" class="post-list-stack">
        <article v-for="entry in filteredEntries" :key="entry.slug" class="panel list-post-card">
          <div class="list-post-top">
            <span class="tag">{{ getTypeLabel(entry.type) }}</span>
            <span class="post-meta">{{ formatDate(entry.date) }}</span>
          </div>

          <h2>{{ entry.title }}</h2>
          <p class="post-excerpt">{{ entry.excerpt }}</p>

          <div class="card-tags">
            <span class="mini-tag">{{ entry.category }}</span>
            <span v-for="tag in entry.topics" :key="tag" class="mini-tag">#{{ tag }}</span>
          </div>

          <div class="list-post-foot">
            <span v-if="projectNamesByEntry(entry).length" class="inline-toc">
              Projects: {{ projectNamesByEntry(entry).join(' · ') }}
            </span>
            <RouterLink class="button ghost" :to="`/notes/${entry.slug}`">Read entry</RouterLink>
          </div>
        </article>
      </div>

      <template v-if="selectedType === 'project-log' || (selectedType === 'all' && groupedProjectLogs.length)">
        <div v-if="selectedType === 'all'" class="section-head tight">
          <h2>Project timelines</h2>
          <p>Project logs stay together by project, even when your other notes are filtered by topic.</p>
        </div>

        <div class="timeline-stack">
          <section v-for="group in groupedProjectLogs" :key="group.project.slug" class="panel timeline-group">
            <div class="timeline-group-head">
              <div>
                <span class="tag">{{ group.project.category }}</span>
                <h2>{{ group.project.title }}</h2>
                <p class="post-excerpt">{{ group.project.excerpt }}</p>
              </div>
              <RouterLink class="button ghost" :to="`/projects/${group.project.slug}`">Open project</RouterLink>
            </div>

            <div class="timeline-list">
              <article v-for="entry in group.items" :key="`${group.project.slug}-${entry.slug}`" class="timeline-item">
                <div class="timeline-date">{{ formatDate(entry.date) }}</div>
                <div class="timeline-card">
                  <div class="card-tags">
                    <span class="mini-tag">{{ getTypeLabel(entry.type) }}</span>
                    <span v-for="tag in entry.topics" :key="tag" class="mini-tag">#{{ tag }}</span>
                  </div>
                  <h3>{{ entry.title }}</h3>
                  <p class="post-excerpt">{{ entry.excerpt }}</p>
                  <RouterLink class="text-link" :to="`/notes/${entry.slug}`">Read log →</RouterLink>
                </div>
              </article>
            </div>
          </section>

          <section v-if="!groupedProjectLogs.length" class="empty-state">
            <h2>No project logs in this filter</h2>
            <p>Add a Markdown file with <code>type: project-log</code> and <code>relatedProjects</code> to link it.</p>
          </section>
        </div>
      </template>
    </div>

    <SiteOutline :categories="noteCategories" />
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import CategorySidebar from '../components/CategorySidebar.vue'
import SiteOutline from '../components/SiteOutline.vue'
import TypeTabs from '../components/TypeTabs.vue'
import { entries, entryTypes, getProjectsForEntry, getTypeLabel, noteCategories, projects } from '../data/content'
import { formatDate } from '../lib/format'

const selectedTopic = ref('All')
const selectedType = ref('all')

const baseFilteredEntries = computed(() => {
  return entries.filter((entry) => {
    const topicOk = selectedTopic.value === 'All' || entry.topics.includes(selectedTopic.value)
    const typeOk = selectedType.value === 'all' || entry.type === selectedType.value
    return topicOk && typeOk
  })
})

const filteredEntries = computed(() => {
  return baseFilteredEntries.value.filter((entry) => entry.type !== 'project-log')
})

const groupedProjectLogs = computed(() => {
  const logs = entries.filter((entry) => {
    const topicOk = selectedTopic.value === 'All' || entry.topics.includes(selectedTopic.value)
    return entry.type === 'project-log' && topicOk
  })

  const map = new Map()
  for (const log of logs) {
    for (const projectSlug of log.relatedProjects) {
      if (!map.has(projectSlug)) {
        const project = projects.find((item) => item.slug === projectSlug)
        if (!project) continue
        map.set(projectSlug, { project, items: [] })
      }
      map.get(projectSlug).items.push(log)
    }
  }

  return Array.from(map.values())
    .map((group) => ({
      ...group,
      items: group.items.sort((a, b) => new Date(a.date) - new Date(b.date))
    }))
    .sort((a, b) => a.project.title.localeCompare(b.project.title, 'en'))
})

function projectNamesByEntry(entry) {
  return getProjectsForEntry(entry).map((project) => project.title)
}
</script>
