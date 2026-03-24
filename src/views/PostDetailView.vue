<template>
  <section v-if="post">
    <RouterLink class="back-link" to="/posts">← 返回文章列表</RouterLink>

    <div class="reading-layout">
      <article class="post-content">
        <span class="tag">{{ post.category }}</span>
        <h1>{{ post.title }}</h1>
        <div class="post-meta">{{ formatDate(post.date) }}</div>

        <div class="post-body">
          <section
            v-for="section in post.sections"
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

      <PostToc :sections="post.sections" />
    </div>
  </section>

  <section v-else class="empty-state">
    <h1>文章不存在</h1>
    <p>你访问的文章没有找到，可能是 slug 改了，或者文章还没写进去。</p>
    <RouterLink class="button primary" to="/posts">返回文章列表</RouterLink>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PostToc from '../components/PostToc.vue'
import { getPostBySlug } from '../data/posts'

const route = useRoute()

const post = computed(() => getPostBySlug(route.params.slug))

function formatDate(value) {
  const date = new Date(value)
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date)
}
</script>
