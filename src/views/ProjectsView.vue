<template>
  <section>
    <div class="post-list-head panel compact-panel project-head">
      <div>
        <h1>Projects</h1>
        <p class="post-count">Each project page can hold its own public case study and a time-ordered build log.</p>
      </div>
    </div>

    <div class="project-grid">
      <ProjectCard v-for="project in projects" :key="project.slug" :project="project" />
    </div>
  </section>
</template>

<script setup>
import ProjectCard from '../components/ProjectCard.vue'
import { projects } from '../data/content'
</script>
