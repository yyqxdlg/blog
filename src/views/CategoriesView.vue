<template>
  <section>
    <div class="post-list-head panel compact-panel">
      <div>
        <h1>Categories</h1>
        <p class="post-count">Group your notes by topic so readers can follow your learning over time.</p>
      </div>
    </div>

    <div class="category-sections">
      <section
        v-for="category in groupedCategories"
        :id="toHash(category.name)"
        :key="category.name"
        class="panel category-panel"
      >
        <div class="category-panel-head">
          <div>
            <h2>{{ category.name }}</h2>
            <p class="post-count">{{ category.items.length }} notes</p>
          </div>
          <RouterLink class="button ghost" to="/notes">Open note library</RouterLink>
        </div>

        <div class="category-note-list">
          <article v-for="note in category.items" :key="note.slug" class="category-note-item">
            <div>
              <h3>{{ note.title }}</h3>
              <p class="post-excerpt">{{ note.excerpt }}</p>
            </div>
            <RouterLink class="text-link" :to="`/notes/${note.slug}`">Read note →</RouterLink>
          </article>
        </div>
      </section>
    </div>
  </section>
</template>

<script setup>
import { noteCategories, notes } from '../data/content'

const groupedCategories = noteCategories.map((category) => ({
  ...category,
  items: notes.filter((note) => note.category === category.name)
}))

function toHash(value) {
  return value.toLowerCase().replace(/\s+/g, '-')
}
</script>
