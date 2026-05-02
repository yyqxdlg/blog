<template>
  <aside class="sidebar-card">
    <div class="sidebar-title">{{ title }}</div>
    <div class="sidebar-group">
      <button
        class="sidebar-link"
        :class="{ active: modelValue === 'All' }"
        @click="$emit('update:modelValue', 'All')"
      >
        <span>{{ allLabel }}</span>
        <span class="sidebar-count">{{ total }}</span>
      </button>

      <button
        v-for="item in categories"
        :key="item.name"
        class="sidebar-link"
        :class="{ active: modelValue === item.name }"
        @click="$emit('update:modelValue', item.name)"
      >
        <span>{{ item.name }}</span>
        <span class="sidebar-count">{{ item.count }}</span>
      </button>
    </div>
  </aside>
</template>

<script setup>
defineProps({
  categories: { type: Array, required: true },
  modelValue: { type: String, required: true },
  total: { type: Number, required: true },
  title: { type: String, default: 'Topics' },
  allLabel: { type: String, default: 'All topics' }
})

defineEmits(['update:modelValue'])
</script>
