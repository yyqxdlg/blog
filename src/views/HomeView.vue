<template>
  <section>
    <div class="hero hero-home">
      <div>
        <span class="eyebrow">Notes + Projects + Categories + TOC</span>
        <h1>A personal site that grows with your learning and your work</h1>
        <p>
          Use this structure as a combined learning blog and portfolio. Publish study notes consistently, show projects
          clearly, and keep long pages easy to browse with table-of-contents navigation.
        </p>

        <div class="hero-actions">
          <RouterLink class="button primary" to="/notes">Browse notes</RouterLink>
          <RouterLink class="button ghost" to="/projects">View projects</RouterLink>
        </div>
      </div>

      <aside class="hero-side hero-side-grid">
        <div class="stat-card">
          <strong>{{ notes.length }}</strong>
          <span>Notes</span>
        </div>
        <div class="stat-card">
          <strong>{{ projects.length }}</strong>
          <span>Projects</span>
        </div>
        <div class="stat-card">
          <strong>{{ noteCategories.length }}</strong>
          <span>Categories</span>
        </div>
        <div class="stat-card">
          <strong>TOC</strong>
          <span>Detail pages</span>
        </div>
      </aside>
    </div>

    <div class="section-head">
      <h2>Start from either direction</h2>
      <p>Readers can explore your latest learning notes first, or jump directly into the projects you want to highlight.</p>
    </div>

    <div class="home-overview home-three">
      <section class="panel overview-main">
        <div class="overview-head">
          <h3>Latest notes</h3>
          <RouterLink class="text-link" to="/notes">All notes</RouterLink>
        </div>
        <div class="stack-list">
          <article v-for="note in latestNotes" :key="note.id" class="stack-item">
            <span class="tag">{{ note.category }}</span>
            <h3>{{ note.title }}</h3>
            <p>{{ note.excerpt }}</p>
            <RouterLink class="text-link" :to="`/notes/${note.slug}`">Read note →</RouterLink>
          </article>
        </div>
      </section>

      <section class="panel overview-side">
        <div class="overview-head">
          <h3>Featured projects</h3>
          <RouterLink class="text-link" to="/projects">All projects</RouterLink>
        </div>
        <div class="stack-list compact-stack">
          <article v-for="project in featuredProjects" :key="project.id" class="stack-item compact-item">
            <span class="tag">{{ project.category }}</span>
            <h3>{{ project.title }}</h3>
            <p>{{ project.summary }}</p>
            <RouterLink class="text-link" :to="`/projects/${project.slug}`">View case study →</RouterLink>
          </article>
        </div>
      </section>

      <section class="panel overview-side">
        <div class="overview-head">
          <h3>Categories</h3>
          <RouterLink class="text-link" to="/categories">Open category page</RouterLink>
        </div>
        <div class="toc-tags">
          <RouterLink
            v-for="item in noteCategories"
            :key="item.name"
            class="mini-tag mini-tag-link"
            :to="`/categories#${toHash(item.name)}`"
          >
            {{ item.name }} · {{ item.count }}
          </RouterLink>
        </div>
      </section>
    </div>
  </section>
</template>

<script setup>
import { featuredProjects, noteCategories, notes, projects } from '../data/content'

const latestNotes = notes.slice(0, 4)

function toHash(value) {
  return value.toLowerCase().replace(/\s+/g, '-')
}
</script>
