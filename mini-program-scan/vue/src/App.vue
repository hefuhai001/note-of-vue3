<template>
  <div style="min-height: 100vh;">
    <nav style="padding: 20px; background: #f8f8f8; border-bottom: 1px solid #ddd;">
      <div style="max-width: 800px; margin: 0 auto;">
        <router-link to="/" style="margin-right: 20px; color: #333; text-decoration: none; font-weight: bold;">
          首页
        </router-link>
        <router-link to="/about" style="color: #333; text-decoration: none; font-weight: bold;">
          关于
        </router-link>
      </div>
    </nav>
    <main style="padding: 20px;">
      <router-view />
    </main>
  </div>
</template>

<script setup>
</script>

<style scoped>

</style>
