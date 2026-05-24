# 🎵 Vue Music Player

> 一个基于 Vue 3 + TypeScript 构建的优雅音乐播放器，带你感受歌词滚动与自定义音频播放的乐趣。

![](./Snipaste_2024-12-31_11-44-08.png)
---

## 📖 项目简介

这是一个使用 Vue 3 生态全家桶开发的音乐播放器项目，包含完整的音频播放控制、歌词滚动高亮、音量调节等功能。项目采用 Vite 作为构建工具，Element Plus 提供 UI 组件支持，搭配 Pinia 进行状态管理，适合 Vue 初学者学习参考。

---

## 🛠️ 技术栈一览

| 技术 | 用途 | 版本 |
|------|------|------|
| **Vue 3** | 前端框架（Composition API） | ^3.4.29 |
| **Vue Router 4** | 页面路由 | ^4.3.3 |
| **Pinia** | 状态管理 | ^2.1.7 |
| **Element Plus** | UI 组件库 | ^2.8.1 |
| **Vite** | 构建工具 | ^5.3.1 |
| **TypeScript** | 类型检查 | ~5.4.0 |

---

## 📦 第三方库的安装与配置

### 1️⃣ Vue 3 + Vite 项目初始化

```bash
npm create vite@latest vue-music-player -- --template vue-ts
cd vue-music-player
npm install
```

### 2️⃣ Vue Router 4 — 路由管理

**安装：**

```bash
npm install vue-router@4
```

**配置：** 在 `src/router/index.ts` 中定义路由，使用 `createRouter` + `createWebHistory` 创建路由实例。

```ts
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/about', name: 'about', component: () => import('../views/AboutView.vue') }
  ]
})
```

在 `main.ts` 中注册：

```ts
import router from './router'
app.use(router)
```

### 3️⃣ Pinia — 状态管理

**安装：**

```bash
npm install pinia
```

**配置：**

```ts
import { createPinia } from 'pinia'
app.use(createPinia())
```

**使用示例：** `src/stores/counter.ts`

```ts
import { defineStore } from 'pinia'
export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  function increment() { count.value++ }
  return { count, increment }
})
```

### 4️⃣ Element Plus — UI 组件库

**安装：**

```bash
npm install element-plus
```

**完整引入：** 在 `main.ts` 中全局注册。

```ts
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

app.use(ElementPlus, { size: 'large' })
```

**项目中使用的组件：**

- `el-slider` — 音频进度条 & 音量滑块（支持水平/垂直方向）
- `el-row` / `el-col` — 页面栅格布局
- `el-image` — 封面图片展示

> **小技巧：** Element Plus 的 `el-slider` 非常适合做音频播放器的进度条，通过 `v-model` 双向绑定进度值，配合 `@input` / `@change` 事件控制音频播放位置。

### 5️⃣ Vite — 构建工具

Vite 已集成在项目模板中，无需额外安装。只需在 `vite.config.ts` 中配置路径别名：

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) }
  }
})
```

### 6️⃣ TypeScript 类型支持

开发依赖中已包含：

```bash
npm install -D typescript vue-tsc @tsconfig/node20 @vue/tsconfig
```

通过 `vue-tsc --build --force` 进行类型检查，确保代码健壮性。

---

## 🎮 核心功能演示

### 音频播放器 `AudioPlayer.vue`

- 自定义播放/暂停按钮
- 进度条拖拽跳转（使用 `el-slider`）
- 音量控制（垂直滑块）
- 时间格式化显示

### 歌词滚动 `Mu-Player.vue`

- 解析 LRC 歌词格式（`[mm:ss.xx]歌词内容`）
- 根据当前播放时间自动高亮对应歌词
- 播放/暂停控制

---

## 🚀 本地运行

```bash
# 克隆项目
git clone <repo-url>
cd vue-music-player

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

---

## 📁 项目结构

```
vue-music-player/
├── src/
│   ├── assets/          # 静态资源（音频、图片、CSS、歌词数据）
│   ├── components/      # 组件
│   │   ├── AudioPlayer.vue   # 音频播放器组件
│   │   ├── Mu-Player.vue     # 歌词播放器组件
│   │   └── TheWelcome.vue    # 欢迎页组件
│   ├── router/          # 路由配置
│   ├── stores/          # Pinia 状态管理
│   ├── views/           # 页面视图
│   ├── App.vue          # 根组件
│   └── main.ts          # 入口文件
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## 📝 写在最后

这个项目是 Vue 3 生态入门的一个很好的实践案例，涵盖了：

- ✅ Composition API 的使用
- ✅ 第三方 UI 库 Element Plus 的集成
- ✅ 路由与状态管理
- ✅ TypeScript 类型支持
- ✅ 原生 Audio API 的封装

如果你也正在学习 Vue 3，不妨 Clone 下来跑一跑，动手修改一些功能，相信会有不少收获！