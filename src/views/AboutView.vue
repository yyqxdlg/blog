<template>
  <section class="about-card">
    <h1>How to use this version</h1>
    <p>
      Public writing now lives in <code>src/content/public</code>. Open the repo in Obsidian, create Markdown files, and
      use frontmatter to describe the entry type, linked projects, and topic tags.
    </p>

    <div class="checklist-block">
      <h2>Folder plan</h2>
      <ul>
        <li><code>src/content/public/projects</code> for project overview pages</li>
        <li><code>src/content/public/notes</code> for learning notes and technical docs</li>
        <li><code>src/content/public/logs</code> for project logs, meeting notes, and quick notes</li>
      </ul>
    </div>

    <div class="checklist-block">
      <h2>Recommended frontmatter</h2>
      <pre><code>---
title: Character animation pipeline
author: You
slug: character-animation-pipeline
date: 2026-04-21
type: technical-note
category: Game Dev
relatedProjects:
  - game-design
tags:
  - animation
  - unity
  - workflow
excerpt: Short one-line summary.
---</code></pre>
    </div>

    <div class="checklist-block">
      <h2>Type meanings</h2>
      <ul>
        <li><code>topic-note</code> for learning notes or concept summaries</li>
        <li><code>technical-note</code> for process docs, implementation notes, or setup guides</li>
        <li><code>meeting-note</code> for project meetings and discussions</li>
        <li><code>project-log</code> for progress updates in a project timeline</li>
        <li><code>quick-note</code> for short ideas and reflections</li>
      </ul>
    </div>

    <div class="checklist-block">
      <h2>What stays out of Git</h2>
      <p>
        Private finance logs and diary entries should stay outside the public build. Keep those in Supabase later, or in a
        separate private local vault today.
      </p>
      <p>
        The hidden utility route <code>/#/ledger-room</code> in this starter still saves only to this browser so you can
        capture a private draft today without publishing it.
      </p>
    </div>
  </section>
</template>
