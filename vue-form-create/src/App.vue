<!-- <template>
  <use-demo></use-demo>
  <use-base></use-base>
</template>

<script setup>
import UseBase from './components/UseBase.vue';
import UseDemo from './components/UseDemo.vue';
</script> -->


<template>
    <fc-designer ref="designer" height="98vh" />
</template>

<script setup>
    import { ref } from 'vue';
    // 可以在此处获取设计器实例或进行其他操作
    const designer = ref(null);
</script>