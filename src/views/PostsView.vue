<template>
  <section class="library-layout">
    <CategorySidebar v-model="selectedCategory" :categories="categories" :total="posts.length" />

    <div>
      <div class="post-list-head panel compact-panel">
        <div>
          <h1>文章索引</h1>
          <p class="post-count">
            {{ selectedCategory === '全部' ? `当前共 ${posts.length} 篇文章` : `${selectedCategory} · ${filteredPosts.length} 篇` }}
          </p>
        </div>
      </div>

      <div class="post-list-stack">
        <article v-for="post in filteredPosts" :key="post.id" class="panel list-post-card">
          <div class="list-post-top">
            <span class="tag">{{ post.category }}</span>
            <span class="post-meta">{{ formatDate(post.date) }}</span>
          </div>

          <h2>{{ post.title }}</h2>
          <p class="post-excerpt">{{ post.excerpt }}</p>

          <div class="list-post-foot">
            <span class="inline-toc">目录：{{ post.sections.map((item) => item.heading).join(' / ') }}</span>
            <RouterLink class="button ghost" :to="`/posts/${post.slug}`">阅读文章</RouterLink>
          </div>
        </article>
      </div>
    </div>

    <SiteOutline :categories="categories" />
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import CategorySidebar from '../components/CategorySidebar.vue'
import SiteOutline from '../components/SiteOutline.vue'
import { categories, posts } from '../data/posts'

const selectedCategory = ref('全部')

const filteredPosts = computed(() => {
  if (selectedCategory.value === '全部') {
    return posts
  }

  return posts.filter((post) => post.category === selectedCategory.value)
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
