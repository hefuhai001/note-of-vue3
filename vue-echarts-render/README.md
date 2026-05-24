# Vue 3 + ECharts：数据可视化的优雅实践

## 前言

在后台管理系统或数据看板中，图表展示几乎是标配需求。而 **ECharts** 作为业界最流行的数据可视化库，功能强大、生态完善，与 Vue 3 结合使用能带来非常流畅的开发体验。

本文基于 [vue-echarts](https://github.com/ecomfe/vue-echarts) 这个官方推荐的封装库，带你从安装到上手，快速在 Vue 3 项目中集成 ECharts。

---

## 安装第三方库

本项目核心依赖三个包：

```bash
npm install echarts vue-echarts @styils/vue
```

| 包名 | 用途 |
|------|------|
| `echarts` | 百度开源的数据可视化图表库，提供丰富的图表类型 |
| `vue-echarts` | ECharts 的 Vue 3 封装组件，提供声明式的图表使用方式 |
| `@styils/vue` | CSS-in-JS 方案，用于在 Vue 3 中编写动态样式（可选） |

> **提示**：`vue-echarts` 目前版本 `^6.6.0` 已经完全支持 Vue 3 + Composition API。

---

## 快速上手

### 1. 全局注册（可选）

如果想在所有组件中直接使用 `<v-chart>`，可以在 `main.ts` 中全局注册：

```ts
import { createApp } from 'vue'
import App from './App.vue'
import VChart from 'vue-echarts'
import 'echarts'

const app = createApp(App)
app.component('VChart', VChart)
app.mount('#app')
```

本项目中采用**按需引入**的方式，在每个组件内单独注册。

---

### 2. 基础折线图

[Echarts_01.vue](src/components/Echarts_01.vue) 展示了一个最简折线图：

```vue
<template>
  <v-chart class="chart" :option="option" />
</template>

<script setup>
import { ref } from "vue"

const option = ref({
  xAxis: {
    type: 'category',
    data: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
  },
  yAxis: {
    type: 'value'
  },
  series: [
    {
      data: [110, 66, 98, 56, 35, 251, 121],
      type: 'line'
    }
  ]
})
</script>

<style scoped>
.chart { height: 400px; }
</style>
```

核心要点：
- `v-chart` 组件接收 `option` 属性，和原生 ECharts 配置完全一致
- `option` 使用 `ref` 包裹，数据变更时会自动触发图表更新
- 图表容器需要显式设置高度（否则会渲染成 0px）

---

### 3. 响应式数据驱动

[Echarts_02.vue](src/components/Echarts_02.vue) 展示了如何用响应式数据驱动图表：

```vue
<script setup>
import { ref } from "vue"

const data = ref([
  { value: 110, name: 'A' },
  { value: 210, name: 'B' },
  // ...
])

const option = ref({
  xAxis: {
    type: 'category',
    data: data.value.map(d => d.name),
  },
  series: [
    {
      data: data.value.map(d => d.value),
      type: 'line'
    }
  ]
})
</script>
```

---

### 4. 动态更新 + computed

[Echarts_03.vue](src/components/Echarts_03.vue) 利用 `computed` 实现每秒自动刷新数据：

```vue
<script setup>
import { computed, ref } from "vue"

const data = ref([/* ... */])

// 每秒随机更新数据
setInterval(() => {
  data.value = data.value.map(item => ({
    ...item,
    value: Math.random() * 100,
  }))
}, 1000)

// computed 自动追踪 data 变化，驱动图表重绘
const option = computed(() => ({
  xAxis: {
    data: data.value.map(d => d.name),
  },
  series: [
    {
      data: data.value.map(d => d.value),
      type: 'line'
    }
  ]
}))
</script>
```

> **关键区别**：`Echarts_02` 用 `ref` 存 option，数据变化后需手动更新 option；`Echarts_03` 用 `computed` 自动推导 option，适合实时数据场景。

---

### 5. 饼图示例

[Echarts_xxx.vue](src/components/Echarts_xxx.vue) 使用了 Options API + provide/inject 的方式：

```vue
<script>
import VChart, { THEME_KEY } from "vue-echarts"
import { ref, defineComponent } from "vue"

export default defineComponent({
  components: { VChart },
  provide: { [THEME_KEY]: "white" },
  setup() {
    const option = ref({
      title: { text: "流量来源", left: "center" },
      tooltip: { trigger: "item" },
      series: [{
        type: "pie",
        data: [
          { value: 335, name: "Direct" },
          { value: 1548, name: "Search Engines" },
        ]
      }]
    })
    return { option }
  }
})
</script>
```

通过 `THEME_KEY` 可以注入主题，支持 `"light"` / `"dark"` / 自定义主题。

---

## 周边工具：@styils/vue

项目中的 [showMsg.js](src/components/showMsg.js) 演示了如何用 `@styils/vue` 编写 CSS-in-JS 弹窗组件：

```js
import { styled } from "@styils/vue"

const DivModal = styled("div", {
  position: "fixed",
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,.4)",
})
```

这种方式将样式与逻辑放在同一文件，适合小型弹窗或工具类组件。

---

## 踩坑记录

1. **容器高度**：`v-chart` 必须设置显式高度，否则图表不可见
2. **option 响应性**：如果用 `ref` 存 option，修改嵌套属性后需重新赋值才能触发更新；用 `computed` 没有此问题
3. **按需引入**：使用 `vue-echarts` 时记得同时安装 `echarts`，两者是独立的包

---

## 总结

通过 `vue-echarts` 在 Vue 3 中使用 ECharts，开发体验非常丝滑：

- 声明式的 `v-chart` 组件，像写普通标签一样写图表
- 天然支持 Vue 的响应式系统，数据变了图表自动更新
- 可以自由结合 Composition API 或 Options API

如果你正在寻找 Vue 3 项目中的图表方案，`echarts + vue-echarts` 是一个经过大量验证的可靠选择。

---

## 项目启动

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```