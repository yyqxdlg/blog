<template>
  <section v-if="project">
    <RouterLink class="back-link" to="/projects">← Back to projects</RouterLink>

    <div class="reading-layout">
      <article class="post-content">
        <div class="detail-top">
          <span class="tag">{{ project.category }}</span>
          <div class="card-tags">
            <span v-for="item in project.stack" :key="item" class="mini-tag">{{ item }}</span>
            <span v-for="topic in project.relatedTopics.slice(0, 5)" :key="topic" class="mini-tag">#{{ topic }}</span>
          </div>
        </div>

        <h1>{{ project.title }}</h1>
        <div class="post-meta">{{ project.year }} project</div>
        <p class="project-intro">{{ project.excerpt }}</p>

        <div class="project-metrics summary-row">
          <span class="mini-tag">{{ project.relatedEntryCount }} linked entries</span>
          <span class="mini-tag">{{ project.projectLogCount }} logs</span>
          <span class="mini-tag">{{ project.technicalCount }} tech docs</span>
          <span class="mini-tag">{{ project.meetingCount }} meetings</span>
        </div>

        <div class="project-link-row">
          <a v-if="project.links.github" class="button ghost" :href="project.links.github" target="_blank" rel="noreferrer">GitHub</a>
          <a v-if="project.links.demo" class="button ghost" :href="project.links.demo" target="_blank" rel="noreferrer">Live demo</a>
        </div>

        <div class="post-body markdown-body" v-html="project.html" />

        <section v-if="relatedGroups.length" class="timeline-panel">
          <div class="section-head tight">
            <h2>Related writing by type</h2>
            <p>Any public entry with <code>relatedProjects: [{{ project.slug }}]</code> appears here automatically.</p>
          </div>

          <div class="type-group-stack">
            <section v-for="group in relatedGroups" :key="group.type" class="panel compact-panel inner-panel">
              <div class="overview-head">
                <div>
                  <h3>{{ group.label }}</h3>
                  <p class="post-count">{{ group.items.length }} entries</p>
                </div>
              </div>

              <div class="stack-list compact-stack">
                <article v-for="entry in group.items" :key="entry.slug" class="stack-item">
                  <div class="list-post-top">
                    <span class="tag">{{ formatDate(entry.date) }}</span>
                    <div class="card-tags">
                      <span v-for="topic in entry.topics" :key="topic" class="mini-tag">#{{ topic }}</span>
                    </div>
                  </div>
                  <h3>{{ entry.title }}</h3>
                  <p>{{ entry.excerpt }}</p>
                  <RouterLink class="text-link" :to="`/notes/${entry.slug}`">Read entry →</RouterLink>
                </article>
              </div>
            </section>
          </div>
        </section>

        <section v-if="timeline.length" class="timeline-panel">
          <div class="section-head tight">
            <h2>Chronological timeline</h2>
            <p>This keeps meetings, technical docs, logs, and learning notes in one ordered project trail.</p>
          </div>

          <div class="timeline-list">
            <article v-for="entry in timeline" :key="entry.slug" class="timeline-item">
              <div class="timeline-date">{{ formatDate(entry.date) }}</div>
              <div class="timeline-card">
                <div class="card-tags">
                  <span class="mini-tag">{{ getTypeLabel(entry.type) }}</span>
                  <span v-for="topic in entry.topics" :key="topic" class="mini-tag">#{{ topic }}</span>
                </div>
                <h3>{{ entry.title }}</h3>
                <p class="post-excerpt">{{ entry.excerpt }}</p>
                <RouterLink class="text-link" :to="`/notes/${entry.slug}`">Read entry →</RouterLink>
              </div>
            </article>
          </div>
        </section>
      </article>

      <TableOfContents :sections="project.sections" />
    </div>
  </section>

  <section v-else class="empty-state">
    <h1>Project not found</h1>
    <p>Create a Markdown file inside <code>src/content/public/projects</code> with matching frontmatter.</p>
    <RouterLink class="button primary" to="/projects">Back to projects</RouterLink>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import TableOfContents from '../components/TableOfContents.vue'
import { getProjectBySlug, getProjectEntriesByProjectSlug, getProjectEntriesGroupedByType, getTypeLabel } from '../data/content'
import { formatDate } from '../lib/format'

const route = useRoute()
const project = computed(() => getProjectBySlug(route.params.slug))
const timeline = computed(() => getProjectEntriesByProjectSlug(route.params.slug))
const relatedGroups = computed(() => getProjectEntriesGroupedByType(route.params.slug))
</script>
