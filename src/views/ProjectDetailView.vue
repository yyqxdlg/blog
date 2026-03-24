<template>
  <section v-if="project">
    <RouterLink class="back-link" to="/projects">← Back to projects</RouterLink>

    <div class="reading-layout">
      <article class="post-content">
        <div class="detail-top">
          <span class="tag">{{ project.category }}</span>
          <div class="card-tags">
            <span v-for="item in project.stack" :key="item" class="mini-tag">{{ item }}</span>
          </div>
        </div>
        <h1>{{ project.title }}</h1>
        <div class="post-meta">{{ project.year }} case study</div>
        <p class="project-intro">{{ project.summary }}</p>

        <div class="project-link-row">
          <a class="button ghost" :href="project.links.github" target="_blank" rel="noreferrer">GitHub</a>
          <a class="button ghost" :href="project.links.demo" target="_blank" rel="noreferrer">Live demo</a>
        </div>

        <div class="post-body">
          <section
            v-for="section in project.sections"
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

      <TableOfContents :sections="project.sections" />
    </div>
  </section>

  <section v-else class="empty-state">
    <h1>Project not found</h1>
    <p>The project you opened does not exist yet. Add it in the data file and the page will appear automatically.</p>
    <RouterLink class="button primary" to="/projects">Back to projects</RouterLink>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import TableOfContents from '../components/TableOfContents.vue'
import { getProjectBySlug } from '../data/content'

const route = useRoute()
const project = computed(() => getProjectBySlug(route.params.slug))
</script>
