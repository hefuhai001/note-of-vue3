# Vue Markdown Editor — 用 @kangc/v-md-editor 打造你的专属 Markdown 编辑器

> 还在为项目中缺少一个好用的 Markdown 编辑器而烦恼？今天给大家安利一款 Vue 3 生态中非常优秀的 Markdown 编辑器组件 —— `@kangc/v-md-editor`，开箱即用，支持主题定制、代码高亮，甚至还能作为 Markdown 阅读器使用！

---

## 目录

- [什么是 @kangc/v-md-editor？](#什么是-kangcv-md-editor)
- [安装](#安装)
- [快速开始](#快速开始)
- [基础用法](#基础用法)
- [主题与代码高亮](#主题与代码高亮)
- [打字机效果](#打字机效果)
- [项目运行](#项目运行)
- [参考资料](#参考资料)

---

## 什么是 @kangc/v-md-editor？

`@kangc/v-md-editor` 是一个基于 Vue 3 的 Markdown 编辑器组件，它提供了：

- 所见即所得的 Markdown 编辑体验
- 丰富的主题系统（内置 vuepress、github 等主题）
- 支持 Prism.js 代码高亮
- 轻量级，易于集成
- 支持作为纯展示组件（阅读模式）

---

## 安装

首先，创建一个 Vue 3 项目（如果你还没有的话）：

```bash
npm create vite@latest my-markdown-app -- --template vue
cd my-markdown-app
```

然后安装 `@kangc/v-md-editor` 及其依赖：

```bash
npm install @kangc/v-md-editor
```

代码高亮需要额外安装 `prismjs`：

```bash
npm install prismjs
```

---

## 快速开始

安装完成后，在 `main.js` 中全局注册组件：

```js
import { createApp } from 'vue'
import App from './App.vue'
import VueMarkdownEditor from '@kangc/v-md-editor'
import '@kangc/v-md-editor/lib/style/base-editor.css'
import vuepressTheme from '@kangc/v-md-editor/lib/theme/vuepress.js'
import '@kangc/v-md-editor/lib/theme/style/vuepress.css'
import Prism from 'prismjs'

VueMarkdownEditor.use(vuepressTheme, { Prism })

createApp(App).use(VueMarkdownEditor).mount('#app')
```

关键点说明：

| 步骤 | 说明 |
|------|------|
| 引入组件 | `VueMarkdownEditor` 是编辑器核心 |
| 引入样式 | `base-editor.css` 为基础样式，主题样式需单独导入 |
| 注册主题 | 通过 `.use()` 方法注册主题，并传入 `Prism` 实现代码高亮 |
| 全局挂载 | 通过 `app.use()` 全局注册组件 |

---

## 基础用法

在 Vue 组件中使用 `v-md-editor` 标签即可：

```vue
<template>
  <div>
    <v-md-editor v-model="text" height="400px"></v-md-editor>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const text = ref('# Hello, Markdown!\n\n开始写点什么吧...')
</script>
```

### 组件属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `v-model` | `string` | — | 绑定的 Markdown 文本内容 |
| `height` | `string` | `100%` | 编辑器高度 |
| `disabled` | `boolean` | `false` | 是否禁用编辑 |
| `default-show-toc` | `boolean` | `false` | 是否默认显示目录 |

---

## 主题与代码高亮

### 内置主题

目前 `@kangc/v-md-editor` 内置了两套主题：

1. **vuepress 主题** — 风格与 VuePress 文档一致，简洁清爽
2. **github 主题** — 风格与 GitHub 一致，适合技术写作

切换主题只需要更换引入的 theme 文件即可：

```js
// VuePress 主题
import vuepressTheme from '@kangc/v-md-editor/lib/theme/vuepress.js'
import '@kangc/v-md-editor/lib/theme/style/vuepress.css'

// GitHub 主题
import githubTheme from '@kangc/v-md-editor/lib/theme/github.js'
import '@kangc/v-md-editor/lib/theme/style/github.css'
```

### 代码高亮

`@kangc/v-md-editor` 本身不内置代码高亮引擎，需要通过主题的 `Prism` 参数传入。`Prism.js` 支持 200+ 编程语言的语法高亮，可以通过动态导入按需加载：

```js
import Prism from 'prismjs'
// 按需加载需要的语言
import 'prismjs/components/prism-javascript'
import 'prismjs/components/prism-python'
import 'prismjs/components/prism-bash'
```

---

## 打字机效果

这个 Demo 里还实现了一个有趣的打字机效果 —— 让 Markdown 内容像打字一样逐字显示：

```vue
<script setup>
import { nextTick, onMounted, ref } from 'vue'

const temp = ref('这里是你的 Markdown 内容...')
const text = ref('')

onMounted(() => {
  let i = 0
  const type = () => {
    if (i < 100) {
      const start = 20 * i
      const end = (i + 1) * 20
      text.value += temp.value.slice(start, end)
      i++
      nextTick(() => {
        setTimeout(type, 100)
      })
    }
  }
  type()
})
</script>
```

原理很简单：按固定间隔截取源文本的子串，逐步追加到绑定的 `text` 变量中，借助 `v-model` 的双向绑定实现逐字渲染。

---

## 项目运行

```bash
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

## 参考资料

- [@kangc/v-md-editor 官方文档](https://code-farmer-i.github.io/vue-markdown-editor/)
- [Prism.js 官网](https://prismjs.com/)
- [Vite 官方文档](https://vite.dev/)
- [Vue 3 官方文档](https://vuejs.org/)

---

*Happy Coding! 🚀*