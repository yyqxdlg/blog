<template>
  <section v-if="entry">
    <RouterLink class="back-link" to="/notes">← Back to writing</RouterLink>

    <div class="reading-layout">
      <article class="post-content">
        <div class="detail-top">
          <span class="tag">{{ getTypeLabel(entry.type) }}</span>
          <div class="card-tags">
            <span class="mini-tag">{{ entry.category }}</span>
            <span v-for="tag in entry.topics" :key="tag" class="mini-tag">#{{ tag }}</span>
          </div>
        </div>

        <h1>{{ entry.title }}</h1>
        <div class="post-meta">{{ formatDate(entry.date) }}</div>

        <div v-if="relatedProjects.length" class="linked-project panel compact-callout">
          <div>
            <strong>Linked projects</strong>
            <p>{{ relatedProjects.map((project) => project.title).join(' · ') }}</p>
          </div>
          <div class="card-tags">
            <RouterLink
              v-for="project in relatedProjects"
              :key="project.slug"
              class="button ghost"
              :to="`/projects/${project.slug}`"
            >
              Open {{ project.title }}
            </RouterLink>
          </div>
        </div>

        <div class="post-body markdown-body" v-html="entry.html" />

        <div v-if="entry.type === 'project-log'" class="log-nav">
          <RouterLink v-if="adjacent.previous" class="button ghost" :to="`/notes/${adjacent.previous.slug}`">
            ← Previous log
          </RouterLink>
          <RouterLink v-if="adjacent.next" class="button ghost" :to="`/notes/${adjacent.next.slug}`">Next log →</RouterLink>
        </div>
      </article>

      <TableOfContents :sections="entry.sections" />
    </div>
  </section>

  <section v-else class="empty-state">
    <h1>Entry not found</h1>
    <p>Create a Markdown file in <code>src/content/public</code> and add frontmatter with a matching slug.</p>
    <RouterLink class="button primary" to="/notes">Back to writing</RouterLink>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import TableOfContents from '../components/TableOfContents.vue'
import { getAdjacentProjectLog, getEntryBySlug, getProjectsForEntry, getTypeLabel } from '../data/content'
import { formatDate } from '../lib/format'

const route = useRoute()
const entry = computed(() => getEntryBySlug(route.params.slug))
const relatedProjects = computed(() => getProjectsForEntry(entry.value || {}))
const adjacent = computed(() => getAdjacentProjectLog(route.params.slug))
</script>
