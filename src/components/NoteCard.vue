<template>
  <article class="post-card note-card">
    <div class="card-top">
      <span class="tag">{{ note.category }}</span>
      <span class="post-meta">{{ formatDate(note.date) }}</span>
    </div>
    <h3>{{ note.title }}</h3>
    <p class="post-excerpt">{{ note.excerpt }}</p>
    <div class="card-tags">
      <span v-for="tag in note.tags" :key="tag" class="mini-tag">#{{ tag }}</span>
    </div>
    <RouterLink class="button ghost" :to="`/notes/${note.slug}`">Read note</RouterLink>
  </article>
</template>

<script setup>
defineProps({
  note: { type: Object, required: true }
})

function formatDate(value) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  }).format(new Date(value))
}
</script>
