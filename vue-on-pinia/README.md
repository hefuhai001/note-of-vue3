# Vue 3 + Pinia 状态管理实战

## 写在前面

这是一篇关于 Vue 3 状态管理库 **Pinia** 的学习笔记。Pinia 是 Vue 官方推荐的状态管理方案，相比于 Vuex，它的 API 更加简洁，对 TypeScript 支持更好，而且与 Vue 3 的组合式 API 完美融合。

本文会带你从零搭建一个 Pinia 项目，并引入一个非常实用的三方库 —— `pinia-plugin-persistedstate`，让你的 Store 状态自动持久化到 `localStorage`。

---

## 一、Pinia 是什么？

Pinia（发音同 "peen-ya"）是 Vue 的轻量级状态管理库，核心特性：

- **极简 API**：告别 mutation，只有 state、getter、action
- **完整的 TypeScript 支持**：类型推断开箱即用
- **支持组合式 API 和选项式 API**：两种写法任你选择
- **模块化设计**：每个 Store 独立定义，无需 modules 嵌套
- **支持 Vue 2 和 Vue 3**：向下兼容

---

## 二、快速开始

### 2.1 安装 Pinia

```bash
npm install pinia
```

### 2.2 在项目中注册

在 `main.js` 中创建 Pinia 实例并挂载到 Vue 应用：

```js
// src/main.js
import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.mount('#app')
```

### 2.3 定义一个 Store

Pinia 使用 `defineStore` 来定义状态仓库，第一个参数是唯一标识（ID），第二个参数是配置对象：

```js
// src/store/useUserStore.js
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    username: 'Guest',
    email: '',
  }),
  actions: {
    setUsername(newUsername) {
      this.username = newUsername
    },
    setEmail(newEmail) {
      this.email = newEmail
    },
  },
})
```

### 2.4 在组件中使用

有三种方式在组件中使用 Pinia Store：

**方式一：直接绑定（静态视图）**

```vue
<script setup>
import { useUserStore } from '../store/useUserStore'
const user = useUserStore()
</script>
```

这种方式数据是响应式的，但如果直接解构会丢失响应性。

**方式二：配合 ref 使用**

```vue
<script setup>
import { useUserStore } from '../store/useUserStore'
import { ref } from 'vue'

const userStore = useUserStore()
const user = ref({
  username: userStore.username,
  email: userStore.email,
})
</script>
```

通过 `ref` 创建本地副本，再手动同步回 Store。

**方式三：配合 computed 使用（推荐）**

```vue
<script setup>
import { useUserStore } from '../store/useUserStore'
import { computed } from 'vue'

const userStore = useUserStore()

const username = computed({
  get: () => userStore.username,
  set: (val) => userStore.setUsername(val),
})

const email = computed({
  get: () => userStore.email,
  set: (val) => userStore.setEmail(val),
})
</script>
```

这种方式实现了真正的双向绑定，推荐在实际项目中使用。

---

## 三、引入三方库：pinia-plugin-persistedstate

实际项目中，我们通常希望页面刷新后状态依然保留。这时候就需要持久化插件 —— `pinia-plugin-persistedstate`。

### 3.1 安装

```bash
npm install pinia-plugin-persistedstate@3
```

> **兼容性说明**：`pinia-plugin-persistedstate` 的最新 v4 版本要求 `pinia >= 3.0.0`。如果你的项目仍在使用 `pinia 2.x`（当前项目的版本），请安装 `@3` 版本。

### 3.2 注册插件

在 `main.js` 中引入并注册：

```js
import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

const app = createApp(App)
const pinia = createPinia()

pinia.use(piniaPluginPersistedstate)

app.use(pinia)
app.mount('#app')
```

### 3.3 在 Store 中启用持久化

在 Store 配置中添加 `persist` 选项即可：

```js
// src/store/useUserStore.js
export const useUserStore = defineStore('user', {
  state: () => ({
    username: 'Guest',
    email: '',
  }),
  actions: {
    setUsername(newUsername) {
      this.username = newUsername
    },
    setEmail(newEmail) {
      this.email = newEmail
    },
  },
  persist: {
    key: 'user-store',     // localStorage 中存储的 key
    storage: localStorage,  // 存储方式：localStorage / sessionStorage
  },
})
```

配置说明：

| 选项 | 说明 | 默认值 |
|------|------|--------|
| `key` | 存储到 localStorage 时的键名 | Store 的 ID |
| `storage` | 存储方式 | `localStorage` |
| `paths` | 指定需要持久化的字段（不传则持久化全部） | `undefined` |

### 3.4 效果验证

启动项目后在页面中输入用户名和邮箱，然后刷新浏览器。你会发现输入的内容没有丢失 —— 这就是持久化插件的功劳！打开浏览器开发者工具的 `Application` → `Local Storage`，可以看到一条 `user-store` 的记录。

---

## 四、更多三方库推荐

掌握了 Pinia 持久化之后，你还可以尝试这些流行的 Pinia 生态库：

| 库名 | 用途 | 安装命令 |
|------|------|----------|
| `pinia-plugin-persistedstate` | 状态持久化 | `npm i pinia-plugin-persistedstate@3` |
| `@pinia/nuxt` | Nuxt 集成 | `npm i @pinia/nuxt` |
| `pinia-orm` | 类 ORM 的状态管理 | `npm i pinia-orm` |
| `pinia-shared-state` | 跨标签页/窗口共享状态 | `npm i pinia-shared-state` |

---

## 五、总结

- Pinia 是现代 Vue 应用的状态管理首选方案，API 简洁、类型友好
- 通过 `defineStore` 定义 Store，在组件中通过 `useXxxStore()` 使用
- 推荐使用 `computed` 双向绑定方式操作 Store
- 借助 `pinia-plugin-persistedstate` 可以轻松实现状态持久化
- 安装三方库时注意版本兼容性，遇到依赖冲突时可以尝试指定主版本号

---

## 项目结构

```
vue-on-pinia/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── StaticView.vue       # 直接绑定的方式
│   │   ├── RefView.vue          # ref 方式
│   │   └── ComputedView.vue     # computed 方式（推荐）
│   ├── store/
│   │   └── useUserStore.js      # Pinia Store（已启用持久化）
│   ├── App.vue
│   └── main.js                  # 入口（已注册持久化插件）
├── index.html
├── package.json
└── vite.config.js
```