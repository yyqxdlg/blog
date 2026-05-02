<template>
  <section>
    <div class="hero hero-home">
      <div>
        <span class="eyebrow">Obsidian → Git → Blog</span>
        <h1>One project can hold docs, logs, meetings, and learning notes</h1>
        <p>
          Public writing lives in Markdown. Each entry can belong to multiple projects, multiple topic tags, and one
          content type, so your blog works like a lightweight knowledge base instead of a flat post list.
        </p>

        <div class="hero-actions">
          <RouterLink class="button primary" to="/notes">Open writing</RouterLink>
          <RouterLink class="button ghost" to="/projects">View projects</RouterLink>
        </div>
      </div>

      <aside class="hero-side hero-side-grid">
        <div class="stat-card">
          <strong>{{ entries.length }}</strong>
          <span>Public entries</span>
        </div>
        <div class="stat-card">
          <strong>{{ projects.length }}</strong>
          <span>Projects</span>
        </div>
        <div class="stat-card">
          <strong>{{ noteCategories.length }}</strong>
          <span>Topics</span>
        </div>
        <div class="stat-card">
          <strong>{{ linkedEntryCount }}</strong>
          <span>Project-linked notes</span>
        </div>
      </aside>
    </div>

    <div class="section-head">
      <h2>How this version is organized</h2>
      <p>Every public Markdown file now has three useful dimensions: type, related projects, and topic tags.</p>
    </div>

    <div class="home-overview home-three">
      <section class="panel overview-main">
        <div class="overview-head">
          <h3>Latest writing</h3>
          <RouterLink class="text-link" to="/notes">All writing</RouterLink>
        </div>
        <div class="stack-list">
          <article v-for="entry in latestEntries" :key="entry.slug" class="stack-item">
            <div class="card-tags">
              <span class="tag">{{ getTypeLabel(entry.type) }}</span>
              <span v-if="entry.relatedProjects.length" class="mini-tag">{{ entry.relatedProjects.length }} project link<span v-if="entry.relatedProjects.length > 1">s</span></span>
            </div>
            <h3>{{ entry.title }}</h3>
            <p>{{ entry.excerpt }}</p>
            <div class="card-tags">
              <span v-for="topic in entry.topics.slice(0, 4)" :key="topic" class="mini-tag">#{{ topic }}</span>
            </div>
            <RouterLink class="text-link" :to="`/notes/${entry.slug}`">Read entry →</RouterLink>
          </article>
        </div>
      </section>

      <section class="panel overview-side">
        <div class="overview-head">
          <h3>Featured projects</h3>
          <RouterLink class="text-link" to="/projects">All projects</RouterLink>
        </div>
        <div class="stack-list compact-stack">
          <article v-for="project in featuredProjects" :key="project.slug" class="stack-item compact-item">
            <span class="tag">{{ project.category }}</span>
            <h3>{{ project.title }}</h3>
            <p>{{ project.excerpt }}</p>
            <div class="project-metrics">
              <span class="mini-tag">{{ project.relatedEntryCount }} linked entries</span>
              <span class="mini-tag">{{ project.projectLogCount }} logs</span>
            </div>
            <RouterLink class="text-link" :to="`/projects/${project.slug}`">View project →</RouterLink>
          </article>
        </div>
      </section>

      <section class="panel overview-side">
        <div class="overview-head">
          <h3>Topics</h3>
          <RouterLink class="text-link" to="/categories">Open topics</RouterLink>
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
import { computed } from 'vue'
import { entries, featuredProjects, getTypeLabel, noteCategories, projects } from '../data/content'
import { toHash } from '../lib/format'

const latestEntries = computed(() => entries.slice(0, 5))
const linkedEntryCount = computed(() => entries.filter((item) => item.relatedProjects.length).length)
</script>
