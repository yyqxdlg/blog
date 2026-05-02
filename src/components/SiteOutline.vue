<template>
  <aside class="toc-card">
    <div class="sidebar-title">Site outline</div>

    <div class="toc-list">
      <RouterLink class="toc-link" to="/">Home</RouterLink>
      <RouterLink class="toc-link" to="/notes">Writing</RouterLink>
      <RouterLink class="toc-link" to="/projects">Projects</RouterLink>
      <RouterLink class="toc-link" to="/categories">Topics</RouterLink>
      <RouterLink class="toc-link" to="/about">Workflow</RouterLink>
    </div>

    <div v-if="categories?.length" class="toc-section">
      <div class="toc-label">Topic snapshot</div>
      <div class="toc-tags">
        <RouterLink
          v-for="item in categories"
          :key="item.name"
          class="mini-tag mini-tag-link"
          :to="`/categories#${toHash(item.name)}`"
        >
          {{ item.name }} · {{ item.count }}
        </RouterLink>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { toHash } from '../lib/format'

defineProps({
  categories: { type: Array, default: () => [] }
})
</script>
