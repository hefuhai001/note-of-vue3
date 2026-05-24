<template>
  <div style="padding: 20px; max-width: 600px; margin: 0 auto;">
    <h1>关于我们</h1>
    <p>这是一个基于 Vue 3 和 uni-app 的混合项目。</p>
    <p>支持的功能：</p>
    <ul>
      <li>Vue 3 + Vite 开发</li>
      <li>uni-app 跨平台支持</li>
      <li>vue-router 路由管理</li>
      <li>扫码登录功能</li>
    </ul>
    <div style="margin-top: 20px;">
      <router-link to="/" style="color: #42b883; text-decoration: none;">
        返回首页
      </router-link>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
h1 {
  color: #42b883;
  margin-bottom: 20px;
}

ul {
  margin: 15px 0;
  padding-left: 20px;
}

li {
  margin: 8px 0;
}
</style>