<template>
  <div>
    <Echarts_xxx></Echarts_xxx>
    <Echarts_01></Echarts_01>
    <Echarts_02></Echarts_02>
    <Echarts_03></Echarts_03>
  </div>
</template>

<script setup lang="ts">
import Echarts_xxx from "@/components/Echarts_xxx.vue";
import Echarts_01 from "@/components/Echarts_01.vue";
import Echarts_02 from "@/components/Echarts_02.vue";
import Echarts_03 from "@/components/Echarts_03.vue";

//@ts-ignore
import showMsg from '@/components/showMsg';

const clickHandle = () => {
  showMsg('我是弹出框,点击确认隐藏', (close) => {
    console.log('点击了确认')
    close();
  });
}

</script>

<style scoped></style>
