<template>
  <aside class="toc-card toc-sticky">
    <div class="sidebar-title">本页目录</div>
    <div class="toc-list">
      <a v-for="section in sections" :key="section.anchor" class="toc-link" :href="`#${section.anchor}`">
        {{ section.heading }}
      </a>
    </div>
  </aside>
</template>

<script setup>
defineProps({
  sections: {
    type: Array,
    default: () => []
  }
})
</script>
