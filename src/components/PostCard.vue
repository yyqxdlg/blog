<template>
  <article class="post-card">
    <span class="tag">{{ post.category }}</span>
    <h3>{{ post.title }}</h3>
    <div class="post-meta">{{ formatDate(post.date) }}</div>
    <p class="post-excerpt">{{ post.excerpt }}</p>
    <RouterLink class="button ghost" :to="`/posts/${post.slug}`">阅读文章</RouterLink>
  </article>
</template>

<script setup>
const props = defineProps({
  post: {
    type: Object,
    required: true
  }
})

function formatDate(value) {
  const date = new Date(value)
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date)
}
</script>
