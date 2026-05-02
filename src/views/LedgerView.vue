<template>
  <section class="ledger-layout">
    <article class="panel ledger-editor">
      <div class="post-list-head">
        <div>
          <h1>Local private capture</h1>
          <p class="post-count">This saves only in the current browser. Replace it with Supabase when you are ready.</p>
        </div>
      </div>

      <form class="ledger-form" @submit.prevent="saveEntry">
        <label>
          <span>Title</span>
          <input v-model.trim="draft.title" type="text" placeholder="Today’s finance log" />
        </label>

        <label>
          <span>Type</span>
          <select v-model="draft.entryType">
            <option value="money-log">Money log</option>
            <option value="private-diary">Private diary</option>
          </select>
        </label>

        <label>
          <span>Content</span>
          <textarea v-model.trim="draft.content" rows="12" placeholder="Write here..." />
        </label>

        <div class="hero-actions">
          <button class="button primary" type="submit">Save in this browser</button>
          <button class="button ghost" type="button" @click="exportEntries">Export JSON</button>
        </div>
      </form>
    </article>

    <aside class="panel ledger-history">
      <div class="overview-head">
        <h2>Saved entries</h2>
        <button class="button ghost" type="button" @click="clearAll">Clear all</button>
      </div>

      <div v-if="entries.length" class="stack-list compact-stack">
        <article v-for="entry in entries" :key="entry.id" class="stack-item">
          <span class="tag">{{ entry.entryType }}</span>
          <h3>{{ entry.title }}</h3>
          <p>{{ entry.content }}</p>
          <div class="post-meta">{{ formatDate(entry.createdAt) }}</div>
        </article>
      </div>

      <div v-else class="empty-mini">
        No local entries yet.
      </div>
    </aside>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { formatDate } from '../lib/format'

const STORAGE_KEY = 'private-ledger-local-v1'

const draft = reactive({
  title: '',
  entryType: 'money-log',
  content: ''
})

const entries = ref(loadEntries())

function loadEntries() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function persist() {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.value))
}

function saveEntry() {
  if (!draft.title || !draft.content) return

  entries.value.unshift({
    id: crypto.randomUUID(),
    title: draft.title,
    entryType: draft.entryType,
    content: draft.content,
    createdAt: new Date().toISOString()
  })
  persist()
  draft.title = ''
  draft.entryType = 'money-log'
  draft.content = ''
}

function exportEntries() {
  const blob = new Blob([JSON.stringify(entries.value, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'private-ledger-export.json'
  link.click()
  URL.revokeObjectURL(url)
}

function clearAll() {
  entries.value = []
  persist()
}
</script>
