# CSV / Excel 转换工具

> 一个基于 Vue 3 的 CSV ↔ XLSX 文件格式转换工具，支持文件下载、格式转换、用户偏好持久化等功能。

---

## 写在前面

在日常开发中，我们经常需要处理表格数据——CSV 和 Excel 是最常见的两种格式。Node.js 生态中有很多优秀的第三方库可以帮助我们轻松处理这些文件格式，这个项目就是一次集中的技术实践。

本文将带你了解如何在 Vue 3 + Vite 项目中集成和使用的几个核心第三方库：

- [SheetJS (xlsx)](https://sheetjs.com/) — 解析和生成 Excel/CSV 文件
- [Pinia](https://pinia.vuejs.org/) — Vue 状态管理
- [pinia-plugin-persistedstate](https://prazdevs.github.io/pinia-plugin-persistedstate/) — Pinia 状态持久化
- [Tailwind CSS](https://tailwindcss.com/) — 原子化 CSS 框架

---

## 技术栈一览

| 库 | 版本 | 用途 |
|---|---|---|
| Vue 3 | ^3.5.30 | 前端 UI 框架 |
| Vite | ^8.0.1 | 构建工具 |
| xlsx | ^0.18.5 | CSV / Excel 文件解析与生成 |
| Pinia | ^3.0.4 | 状态管理 |
| pinia-plugin-persistedstate | ^4.7.1 | Pinia 状态持久化 |
| Tailwind CSS | CDN | 原子化 CSS 样式 |

---

## 一、Vite — 下一代构建工具

### 安装

```bash
npm create vite@latest . -- --template vue
npm install
```

Vite 使用原生 ES 模块，开发服务器秒启，热更新极快。配置文件 [vite.config.js](vite.config.js) 非常简洁：

```js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
})
```

只需要注册 `@vitejs/plugin-vue` 插件即可支持 Vue 单文件组件（SFC）。

---

## 二、Vue 3 — 渐进式前端框架

### 安装

```bash
npm install vue@^3
```

Vue 3 引入了 Composition API，让我们可以用更灵活的方式组织组件逻辑。以 [App.vue](src/App.vue) 为例，我们使用 `<script setup>` 语法：

```vue
<script setup>
import DownloadButton from './components/DownloadButton.vue'
import { useUserStore } from './stores/user'
import { ref, reactive } from 'vue'

const userStore = useUserStore()
// ...
</script>
```

`<script setup>` 是 Vue 3 的语法糖，省去了 `export default` 的样板代码，导入的变量和组件可以直接在模板中使用。

---

## 三、Pinia — 状态管理

Pinia 是 Vue 3 官方推荐的状态管理库，相比 Vuex 更加轻量、类型友好。

### 安装

```bash
npm install pinia
```

### 注册插件

在 [main.js](src/main.js) 中注册：

```js
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

const pinia = createPinia()
createApp(App).use(pinia).mount('#app')
```

### 定义 Store

来看看 [stores/user.js](src/stores/user.js) 中的 Store 定义：

```js
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    name: '',
    email: '',
    preferences: {
      theme: 'light',
      language: 'zh-CN',
      notifications: true
    },
    lastLogin: null,
    loginCount: 0
  }),

  getters: {
    isLoggedIn: (state) => !!state.name,
    userInfo: (state) => ({
      name: state.name,
      email: state.email,
      lastLogin: state.lastLogin,
      loginCount: state.loginCount
    })
  },

  actions: {
    login(userData) { /* ... */ },
    logout() { /* ... */ },
    updatePreferences(newPreferences) { /* ... */ }
  }
})
```

Pinia 的 Store 由三部分组成：
- **state** — 状态数据源
- **getters** — 计算属性，类似 Vue 的 computed
- **actions** — 修改状态的方法，支持异步

### 在组件中使用

```vue
<script setup>
import { useUserStore } from './stores/user'

const userStore = useUserStore()

// 直接读取状态
console.log(userStore.name)

// 调用 action
userStore.login({ name: '张三', email: 'zhangsan@example.com' })

// 使用 getter
console.log(userStore.isLoggedIn)
</script>
```

---

## 四、pinia-plugin-persistedstate — 状态持久化

这个插件可以让 Pinia 的状态自动保存到 `localStorage` 或 `sessionStorage`，刷新页面后状态依然保留。

### 安装

```bash
npm install pinia-plugin-persistedstate
```

### 注册插件

在 [main.js](src/main.js) 中：

```js
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import App from './App.vue'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

createApp(App).use(pinia).mount('#app')
```

### 配置持久化

在 Store 中添加 `persist` 配置即可开启持久化：

```js
export const useUserStore = defineStore('user', {
  // state, getters, actions ...
  persist: {
    key: 'user-store',           // localStorage 中的存储键名
    storage: localStorage,       // 存储方式：localStorage / sessionStorage
    paths: ['name', 'email', 'preferences', 'lastLogin', 'loginCount'] // 指定持久化的字段
  }
})
```

配置说明：
- **key** — 存储在 localStorage 中的键名，默认为 Store 的 id
- **storage** — 存储引擎，可选 `localStorage` 或 `sessionStorage`
- **paths** — 指定需要持久化的字段路径，不指定则持久化整个 state

效果：用户登录后刷新页面，登录状态和偏好设置不会丢失。

---

## 五、SheetJS (xlsx) — Excel 文件处理

[xlsx](https://sheetjs.com/) 是一个功能强大的 JavaScript 库，可以读取和写入 Excel、CSV 等多种电子表格格式。

### 安装

```bash
npm install xlsx
```

### 在组件中使用

项目中，[DownloadButton.vue](src/components/DownloadButton.vue) 使用 xlsx 实现了 CSV ↔ XLSX 的格式转换。

#### 导入库

```js
import * as XLSX from 'xlsx'
```

#### 解析 CSV 并转换为 XLSX

```js
// 1. 获取 CSV 文本数据
const csvText = await blob.text()

// 2. 使用 xlsx 解析 CSV 文本为工作簿
const workbook = XLSX.read(csvText, { type: 'string' })

// 3. 获取第一个工作表
const sheetName = workbook.SheetNames[0]
const worksheet = workbook.Sheets[sheetName]

// 4. 生成 XLSX 二进制数据
const xlsxData = XLSX.write(workbook, {
  bookType: 'xlsx',
  type: 'array'
})

// 5. 创建 Blob 并下载
const xlsxBlob = new Blob([xlsxData], {
  type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
})
const url = URL.createObjectURL(xlsxBlob)
// 触发下载 ...
```

#### 解析 XLSX 并转换为 CSV

```js
// 1. 读取 XLSX 文件的 ArrayBuffer
const arrayBuffer = await blob.arrayBuffer()

// 2. 使用 xlsx 解析为工作簿
const workbook = XLSX.read(arrayBuffer, { type: 'array' })

// 3. 转换为 CSV 格式
const csvData = XLSX.utils.sheet_to_csv(workbook.Sheets[workbook.SheetNames[0]])

// 4. 创建 Blob 并下载
const csvBlob = new Blob(['\uFEFF' + csvData], { type: 'text/csv;charset=utf-8;' })
const url = URL.createObjectURL(csvBlob)
// 触发下载 ...
```

> **注意**：在 CSV 文件开头添加 `\uFEFF`（BOM）可以确保 Excel 正确识别 UTF-8 编码的中文内容。

### xlsx 常用 API 速览

| API | 说明 |
|---|---|
| `XLSX.read(data, opts)` | 解析文件数据为工作簿对象 |
| `XLSX.write(workbook, opts)` | 将工作簿对象输出为指定格式的二进制数据 |
| `XLSX.utils.sheet_to_csv(worksheet)` | 将工作表转换为 CSV 文本 |
| `XLSX.utils.sheet_to_json(worksheet)` | 将工作表转换为 JSON 数组 |
| `XLSX.utils.json_to_sheet(data)` | 将 JSON 数组转换为工作表 |
| `XLSX.utils.aoa_to_sheet(data)` | 将二维数组转换为工作表 |

---

## 六、Tailwind CSS — 原子化 CSS

Tailwind CSS 提供了大量的实用工具类，让我们无需编写自定义 CSS 就能快速构建界面。

### 引入方式

本项目使用 CDN 方式引入，在 [index.html](index.html) 中添加：

```html
<script src="https://cdn.tailwindcss.com"></script>
```

当然，生产项目更推荐安装为依赖：

```bash
npm install -D tailwindcss @tailwindcss/vite
```

### 使用示例

```html
<button class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg 
               transition duration-200 ease-in-out transform hover:scale-[1.02] 
               disabled:opacity-50 disabled:cursor-not-allowed">
  下载文件
</button>
```

Tailwind 的类名直观明了，从背景色、文字颜色、内边距到悬停动画，一行 class 即可搞定。

---

## 项目运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

---

## 功能预览

- **格式转换** — 下载时可在 CSV 和 XLSX 格式间自由切换
- **状态持久化** — 用户登录状态和偏好设置自动保存，刷新不丢失
- **响应式 UI** — 基于 Tailwind CSS 构建的现代化界面

---

## 结语

这个项目虽小，但集中展示了 Vue 3 生态中几个非常实用的第三方库。通过这些库的组合使用，我们能够快速搭建一个功能完整的工具型应用。

希望本文对你了解这些库的安装和使用有所帮助。如果有任何问题，欢迎交流探讨！