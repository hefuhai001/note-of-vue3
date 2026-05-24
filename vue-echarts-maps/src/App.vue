<template>
  <RouterView />
</template>

<script setup lang="ts">
import { RouterView } from "vue-router";
</script>

<style>
/* html,
body {
  width: 100vw;
  height: 100vh;
  overflow-x: hidden;
} */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Poppins", sans-serif;
}

/* ::-webkit-scrollbar {
  隐藏滚轮
  display: none;
} */
</style>
