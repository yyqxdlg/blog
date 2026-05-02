<template>
  <div class="site-shell">
    <header class="site-header">
      <div class="container nav-wrap">
        <RouterLink class="brand" to="/">Your Learning Space</RouterLink>

        <nav class="nav">
          <RouterLink to="/">Home</RouterLink>
          <RouterLink to="/notes">Writing</RouterLink>
          <RouterLink to="/projects">Projects</RouterLink>
          <RouterLink to="/categories">Topics</RouterLink>
          <RouterLink to="/about">Workflow</RouterLink>
        </nav>
      </div>
    </header>

    <main class="container page-main">
      <RouterView />
    </main>

    <footer class="site-footer">
      <div class="container footer-inner">
        <p>© {{ year }} Your Learning Space</p>
        <p>Public writing in Markdown, private notes outside the public build.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
const year = new Date().getFullYear()
</script>
