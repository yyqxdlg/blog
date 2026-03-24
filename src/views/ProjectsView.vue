<template>
  <section>
    <div class="post-list-head panel compact-panel project-head">
      <div>
        <h1>Project portfolio</h1>
        <p class="post-count">A space for case studies, experiments, and things you have built.</p>
      </div>
    </div>

    <div class="project-grid">
      <ProjectCard v-for="project in projects" :key="project.id" :project="project" />
    </div>
  </section>
</template>

<script setup>
import ProjectCard from '../components/ProjectCard.vue'
import { projects } from '../data/content'
</script>
