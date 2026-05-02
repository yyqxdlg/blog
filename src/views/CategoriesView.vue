<template>
  <section>
    <div class="post-list-head panel compact-panel">
      <div>
        <h1>Topics</h1>
        <p class="post-count">Topic pages are now driven by tags, so one entry can belong to several learning themes at once.</p>
      </div>
    </div>

    <div class="category-sections">
      <section
        v-for="topic in topicGroups"
        :id="toHash(topic.name)"
        :key="topic.name"
        class="panel category-panel"
      >
        <div class="category-panel-head">
          <div>
            <h2>{{ topic.name }}</h2>
            <p class="post-count">{{ topic.items.length }} entries</p>
          </div>
          <RouterLink class="button ghost" to="/notes">Open writing library</RouterLink>
        </div>

        <div class="category-note-list">
          <article v-for="entry in topic.items" :key="entry.slug" class="category-note-item">
            <div class="timeline-date">{{ formatDate(entry.date) }}</div>
            <div>
              <div class="card-tags">
                <span class="mini-tag">{{ getTypeLabel(entry.type) }}</span>
                <span v-for="projectName in projectNames(entry)" :key="projectName" class="mini-tag">{{ projectName }}</span>
              </div>
              <h3>{{ entry.title }}</h3>
              <p class="post-excerpt">{{ entry.excerpt }}</p>
              <RouterLink class="text-link" :to="`/notes/${entry.slug}`">Read entry →</RouterLink>
            </div>
          </article>
        </div>
      </section>
    </div>
  </section>
</template>

<script setup>
import { getProjectsForEntry, getTypeLabel, topicGroups } from '../data/content'
import { formatDate, toHash } from '../lib/format'

function projectNames(entry) {
  return getProjectsForEntry(entry).map((project) => project.title)
}
</script>
