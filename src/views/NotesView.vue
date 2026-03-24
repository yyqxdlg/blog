<template>
  <section class="library-layout">
    <CategorySidebar v-model="selectedCategory" :categories="noteCategories" :total="notes.length" />

    <div>
      <div class="post-list-head panel compact-panel">
        <div>
          <h1>Notes library</h1>
          <p class="post-count">
            {{
              selectedCategory === 'All'
                ? `Showing ${notes.length} notes`
                : `${selectedCategory} · ${filteredNotes.length} notes`
            }}
          </p>
        </div>
      </div>

      <div class="post-list-stack">
        <article v-for="note in filteredNotes" :key="note.id" class="panel list-post-card">
          <div class="list-post-top">
            <span class="tag">{{ note.category }}</span>
            <span class="post-meta">{{ formatDate(note.date) }}</span>
          </div>

          <h2>{{ note.title }}</h2>
          <p class="post-excerpt">{{ note.excerpt }}</p>

          <div class="card-tags">
            <span v-for="tag in note.tags" :key="tag" class="mini-tag">#{{ tag }}</span>
          </div>

          <div class="list-post-foot">
            <span class="inline-toc">Sections: {{ note.sections.map((item) => item.heading).join(' / ') }}</span>
            <RouterLink class="button ghost" :to="`/notes/${note.slug}`">Read note</RouterLink>
          </div>
        </article>
      </div>
    </div>

    <SiteOutline :categories="noteCategories" />
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import CategorySidebar from '../components/CategorySidebar.vue'
import SiteOutline from '../components/SiteOutline.vue'
import { noteCategories, notes } from '../data/content'

const selectedCategory = ref('All')

const filteredNotes = computed(() => {
  if (selectedCategory.value === 'All') {
    return notes
  }

  return notes.filter((note) => note.category === selectedCategory.value)
})

function formatDate(value) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(value))
}
</script>
