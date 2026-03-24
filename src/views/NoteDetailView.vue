<template>
  <section v-if="note">
    <RouterLink class="back-link" to="/notes">← Back to notes</RouterLink>

    <div class="reading-layout">
      <article class="post-content">
        <div class="detail-top">
          <span class="tag">{{ note.category }}</span>
          <div class="card-tags">
            <span v-for="tag in note.tags" :key="tag" class="mini-tag">#{{ tag }}</span>
          </div>
        </div>
        <h1>{{ note.title }}</h1>
        <div class="post-meta">{{ formatDate(note.date) }}</div>

        <div class="post-body">
          <section
            v-for="section in note.sections"
            :id="section.anchor"
            :key="section.anchor"
            class="article-section"
          >
            <h2>{{ section.heading }}</h2>
            <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>

            <ul v-if="section.list?.length">
              <li v-for="item in section.list" :key="item">{{ item }}</li>
            </ul>
          </section>
        </div>
      </article>

      <TableOfContents :sections="note.sections" />
    </div>
  </section>

  <section v-else class="empty-state">
    <h1>Note not found</h1>
    <p>The note you opened does not exist yet. Update the slug or add the content in the data file.</p>
    <RouterLink class="button primary" to="/notes">Back to notes</RouterLink>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import TableOfContents from '../components/TableOfContents.vue'
import { getNoteBySlug } from '../data/content'

const route = useRoute()
const note = computed(() => getNoteBySlug(route.params.slug))

function formatDate(value) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(value))
}
</script>
