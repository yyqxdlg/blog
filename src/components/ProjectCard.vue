<template>
  <article class="panel project-card">
    <div class="project-cover">
      <span class="project-badge">{{ project.category }}</span>
      <div class="project-year">{{ project.year }}</div>
    </div>

    <div class="project-body">
      <h3>{{ project.title }}</h3>
      <p class="post-excerpt">{{ project.summary }}</p>

      <div class="card-tags">
        <span v-for="item in project.stack" :key="item" class="mini-tag">{{ item }}</span>
      </div>

      <div class="project-actions">
        <RouterLink class="button ghost" :to="`/projects/${project.slug}`">View project</RouterLink>
      </div>
    </div>
  </article>
</template>

<script setup>
defineProps({
  project: { type: Object, required: true }
})
</script>
