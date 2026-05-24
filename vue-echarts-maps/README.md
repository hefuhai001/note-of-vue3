# 🗺️ Vue 3 + ECharts 地图可视化探索

> 用 Vue 3 和 ECharts 搭建酷炫的地图数据可视化应用，从中国地图到省市地图，一网打尽！

---

## 📖 项目简介

这是一个基于 **Vue 3 + TypeScript + Vite** 构建的地图可视化演示项目。通过整合 ECharts 地图库，实现了中国省级地图以及江西省地图的多风格、多交互展示，包含散点图、飞线图、涟漪特效等丰富的可视化效果。

### 项目预览

- **中国地图** — 展示省级行政区域，带有涟漪散点特效和飞机航线动画
- **江西地图（多版本）** — 同一省份的不同视觉风格探索，包括：基础地图、散点标注、飞线连接、热力效果等

---

## 🛠️ 三方库一览

| 库名 | 版本 | 用途 |
|------|------|------|
| **Vue 3** | ^3.3.4 | 前端框架（Composition API） |
| **ECharts** | ^5.4.3 | 图表与地图可视化核心库 |
| **Pinia** | ^2.1.7 | 状态管理 |
| **Vue Router** | ^4.2.5 | 路由管理 |
| **Vite** | ^4.4.11 | 构建工具 |
| **Sass** | ^1.69.5 | CSS 预处理器 |
| **TypeScript** | ~5.2.0 | 类型安全 |
| **Vue TSC** | ^1.8.19 | Vue 类型检查 |

---

## 🚀 安装与运行

### 环境要求

- Node.js >= 18
- npm / yarn / pnpm

### 1️⃣ 克隆项目

```bash
git clone <repository-url>
cd vue-echarts-maps
```

### 2️⃣ 安装依赖

```bash
# 使用 npm
npm install

# 或使用 yarn
yarn

# 或使用 pnpm
pnpm install
```

以上命令会根据 `package.json` 自动安装所有依赖，包括 Vue 3、ECharts、Pinia、Vue Router 等三方库。

### 3️⃣ 启动开发服务器

```bash
npm run dev
```

默认会在 `http://localhost:5173` 启动开发服务器，热更新即刻生效。

### 4️⃣ 构建生产版本

```bash
npm run build
```

构建产物输出到 `dist/` 目录，可直接部署到静态服务器。

---

## 📦 三方库详解：安装与使用

### 🎯 ECharts — 地图可视化的核心

ECharts 是 Apache 开源的 JavaScript 可视化库，内置丰富的图表类型和地图支持。

#### 安装

```bash
npm install echarts
```

#### 在 Vue 3 中引入

```typescript
import * as echarts from 'echarts';
```

#### 加载地图数据

ECharts 从 v5 开始不再内置地图数据，需要自行加载 GeoJSON。本项目将地图数据放在 `src/assets/` 目录下：

```typescript
import china from '@/assets/china.json';     // 中国地图 GeoJSON
import jiangxi from '@/assets/jiangxi.json'; // 江西地图 GeoJSON
```

#### 注册地图

在使用前必须先注册地图数据：

```typescript
echarts.registerMap('china', china as any);
echarts.registerMap('jiangxi', jiangxi as any);
```

#### 初始化图表

```typescript
import { ref, onMounted, getCurrentInstance } from 'vue';
import * as echarts from 'echarts';

const chartsRef = ref(null);

onMounted(() => {
  const charts = echarts.init(chartsRef.value);
  // 配置 option 并渲染
  charts.setOption(option);
});
```

模板中需要绑定 DOM 容器：

```vue
<template>
  <div ref="chartsRef" style="width: 1200px; height: 100vh;"></div>
</template>
```

#### 核心配置项说明

```typescript
const option = {
  backgroundColor: '#0E2152',    // 深蓝背景
  geo: {                         // 地理坐标系
    map: 'china',                // 已注册的地图名称
    label: {
      normal: { show: true, textStyle: { color: '#fff' } },
      emphasis: { textStyle: { color: '#fff' } },
    },
    itemStyle: {
      normal: {
        borderColor: '#5089EC',  // 边界线颜色
        areaColor: {             // 径向渐变填充
          type: 'radial',
          x: 0.5, y: 0.5, r: 0.8,
          colorStops: [
            { offset: 0, color: 'rgba(0, 102, 154, 0)' },
            { offset: 1, color: 'rgba(0, 102, 154, .4)' },
          ],
        },
      },
      emphasis: { areaColor: '#2386AD' },  //  hover 高亮
    },
  },
  series: [
    {
      type: 'effectScatter',     // 涟漪散点图
      coordinateSystem: 'geo',
      data: [
        { name: '广东', value: [113.266887, 23.133306] },
      ],
    },
    {
      type: 'lines',             // 飞线图
      coordinateSystem: 'geo',
      data: [
        { coords: [[116.407387, 39.904179], [113.266887, 23.133306]] },
      ],
    },
  ],
};
```

> 💡 **小贴士**：地图 GeoJSON 数据可以从 [DataV.GeoAtlas](https://datav.aliyun.com/portal/school/atlas/area_selector) 或 [echarts-china-counties-js](https://github.com/echarts-maps/echarts-china-counties-js) 获取省市县各级数据。

---

### 🖼️ Vue 3 — 响应式框架

#### Composition API 风格

本项目统一使用 Vue 3 的 `<script setup>` 语法，代码更简洁：

```vue
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import * as echarts from 'echarts';

const chartsRef = ref<HTMLDivElement>();

onMounted(() => {
  const chart = echarts.init(chartsRef.value!);
  chart.setOption({ /* ... */ });
});
</script>
```

#### 生命周期管理

注意在组件卸载时销毁 ECharts 实例，避免内存泄漏：

```typescript
import { onBeforeUnmount } from 'vue';

let chartInstance: echarts.ECharts | null = null;

onMounted(() => {
  chartInstance = echarts.init(chartsRef.value!);
});

onBeforeUnmount(() => {
  chartInstance?.dispose();
});
```

---

### 🔀 Vue Router — 页面路由

```typescript
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/about', name: 'about', component: () => import('../views/AboutView.vue') },
  ],
});
```

路由在 `main.ts` 中注册：

```typescript
import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.mount('#app');
```

---

### 🏪 Pinia — 状态管理

Pinia 是 Vue 3 官方推荐的状态管理库，比 Vuex 更轻量、对 TypeScript 支持更好。

```typescript
// stores/counter.ts
import { defineStore } from 'pinia';

export const useCounterStore = defineStore('counter', {
  state: () => ({ count: 0 }),
  actions: {
    increment() { this.count++; },
  },
});
```

---

## 🗂️ 项目结构速览

```
vue-echarts-maps/
├── src/
│   ├── assets/
│   │   ├── china.json           # 中国地图 GeoJSON 数据
│   │   └── jiangxi.json         # 江西地图 GeoJSON 数据
│   ├── components/
│   │   ├── ChinaMap.vue         # 中国地图（散点 + 飞线）
│   │   ├── JiangxiMap.vue       # 江西地图 v1
│   │   ├── JiangxiMap2.vue      # 江西地图 v2
│   │   ├── JiangxiMap3.vue      # 江西地图 v3
│   │   ├── JiangxiMap4.vue      # 江西地图 v4
│   │   ├── JiangxiMap5.vue      # 江西地图 v5
│   │   └── JiangxiMap6.vue      # 江西地图 v6
│   ├── router/
│   │   └── index.ts             # 路由配置
│   ├── stores/
│   │   └── counter.ts           # Pinia 状态管理
│   ├── views/
│   │   ├── HomeView.vue         # 首页（展示所有地图组件）
│   │   └── AboutView.vue        # 关于页（锚点滚动示例）
│   ├── App.vue                  # 根组件
│   └── main.ts                  # 应用入口
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## ✨ 核心功能展示

### 中国地图 — 涟漪散点 + 飞机飞线

[ChinaMap.vue](src/components/ChinaMap.vue) 展示了：
- 使用 `effectScatter` 系列实现带涟漪特效的散点
- 使用 `lines` 系列实现城市间的飞线动画
- 自定义飞机 SVG 路径作为飞线符号
- 深蓝色科技感地图配色

### 江西地图 — 多版本视觉探索

从 `JiangxiMap.vue` 到 `JiangxiMap6.vue`，逐步变化了：
- 地图配色方案
- 散点数据密度和分布
- 飞线路径和动画效果
- 交互反馈（点击事件、hover 高亮）

---

## 🔧 常用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm run preview` | 预览构建产物 |
| `npm run type-check` | TypeScript 类型检查 |

---

## 📚 参考资源

- [ECharts 官方文档](https://echarts.apache.org/zh/option.html)
- [ECharts 地图数据](https://github.com/echarts-maps/echarts-china-counties-js)
- [DataV.GeoAtlas 地理工具](https://datav.aliyun.com/portal/school/atlas/area_selector)
- [Vue 3 官方文档](https://vuejs.org/)
- [Vite 官方文档](https://vitejs.dev/)

---

> **总结**：本项目展示了如何在 Vue 3 项目中集成 ECharts 实现丰富的地图可视化。通过 GeoJSON 数据加载、地图注册、图表配置等步骤，可以轻松构建出中国地图到省市级别的数据展示应用。希望这个 Demo 能给你的数据可视化项目带来灵感！