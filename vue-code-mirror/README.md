# Vue CodeMirror 6 通用代码编辑器组件

> 基于 CodeMirror 6 和 Vue 3 二次封装的高性能通用代码编辑器组件，支持多语言语法高亮、主题切换、只读模式等丰富特性。

---

## 目录

- [Vue CodeMirror 6 通用代码编辑器组件](#vue-codemirror-6-通用代码编辑器组件)
  - [目录](#目录)
  - [CodeMirror 是什么？](#codemirror-是什么)
  - [项目搭建](#项目搭建)
    - [环境准备](#环境准备)
    - [初始化项目](#初始化项目)
  - [安装 CodeMirror](#安装-codemirror)
    - [核心库](#核心库)
    - [语言包](#语言包)
    - [主题包](#主题包)
  - [组件设计思路](#组件设计思路)
  - [组件使用指南](#组件使用指南)
    - [基础用法](#基础用法)
    - [v-model 双向绑定](#v-model-双向绑定)
    - [切换语言](#切换语言)
    - [切换主题](#切换主题)
    - [只读模式](#只读模式)
    - [完整 Props 列表](#完整-props-列表)
  - [支持的语言一览](#支持的语言一览)
  - [项目运行](#项目运行)
  - [目录结构](#目录结构)

---

## CodeMirror 是什么？

[CodeMirror](https://codemirror.net/) 是一个用 JavaScript 编写的通用代码编辑器组件，广泛应用于 IDE、在线代码编辑平台、技术博客等场景。目前最新的 **CodeMirror 6** 版本是一次彻底的重写，相比旧版有诸多优势：

- **模块化架构** — 按需加载，不会引入不必要的依赖
- **TypeScript 原生支持** — 完整的类型定义
- **高性能** — 虚拟渲染机制，即使编辑大文件也流畅自如
- **丰富的语言包** — 官方维护了大量语言的语法高亮和补全支持
- **可扩展性强** — 通过扩展机制可以轻松定制编辑器的任何行为

GitHub 地址：<https://github.com/codemirror/codemirror.next>

---

## 项目搭建

### 环境准备

确保已安装 **Node.js 20+** 和 npm：

```bash
node --version
npm --version
```

### 初始化项目

本项目基于 Vite 8 + Vue 3 初始化：

```bash
npm create vite@latest vue-code-mirror -- --template vue
```

安装基础依赖：

```bash
cd vue-code-mirror
npm install
```

---

## 安装 CodeMirror

### 核心库

首先安装 CodeMirror 6 的核心包，`codemirror` 是一个元包，集成了 `basicSetup`（包含行号、历史记录、快捷键、选中高亮等基础功能）：

```bash
npm install codemirror
```

核心库包含了以下功能模块（由 `basicSetup` 一键启用）：

| 模块 | 功能 |
|------|------|
| `line-numbers` | 行号显示 |
| `highlight-active-line` | 当前行高亮 |
| `history` | 撤销/重做 |
| `fold-gutter` | 代码折叠 |
| `indent-on-input` | 智能缩进 |
| `bracket-matching` | 括号匹配 |
| `close-brackets` | 自动闭合括号 |
| `autocompletion` | 自动补全 |
| ` rectangular-selection ` | 矩形选择（Alt+拖拽） |
| `keymap` | 基础快捷键（Ctrl+S、Ctrl+Z 等） |

### 语言包

CodeMirror 6 的语言包是独立分发的，按需安装即可。本项目支持 14 种常见语言：

```bash
# JavaScript / TypeScript / JSX
npm install @codemirror/lang-javascript

# JSON
npm install @codemirror/lang-json

# Python
npm install @codemirror/lang-python

# Java
npm install @codemirror/lang-java

# C / C++
npm install @codemirror/lang-cpp

# HTML / CSS
npm install @codemirror/lang-html
npm install @codemirror/lang-css

# XML
npm install @codemirror/lang-xml

# SQL
npm install @codemirror/lang-sql

# Markdown
npm install @codemirror/lang-markdown
```

一条命令安装所有语言包：

```bash
npm install codemirror @codemirror/lang-javascript @codemirror/lang-json @codemirror/lang-python @codemirror/lang-java @codemirror/lang-cpp @codemirror/lang-html @codemirror/lang-css @codemirror/lang-xml @codemirror/lang-sql @codemirror/lang-markdown @codemirror/theme-one-dark
```

### 主题包

CodeMirror 默认提供浅色主题，如果需要深色主题，可以安装官方推荐的 One Dark 主题：

```bash
npm install @codemirror/theme-one-dark
```

---

## 组件设计思路

封装组件的核心目标是：**让在 Vue 中使用 CodeMirror 变得像使用普通输入框一样简单**。

设计要点：

1. **v-model 支持** — 通过 `modelValue` prop 和 `update:modelValue` emit 实现双向绑定
2. **语言映射** — 建立语言名称到语言扩展函数的映射表，支持别名（如 `c` → `@codemirror/lang-cpp`，`ts` → `@codemirror/lang-javascript`）
3. **响应式更新** — 使用 `watch` 监听 props 变化，当语言、主题等变化时重建编辑器实例
4. **生命周期管理** — 在 `onMounted` 中初始化编辑器，在 `onBeforeUnmount` 中销毁，避免内存泄漏
5. **文档同步** — 通过 `EditorView.updateListener` 监听内容变化并同步到父组件

组件核心架构图：

```
┌─────────────────────────────────────┐
│       父组件 (App.vue)               │
│  ┌───────────────────────────────┐  │
│  │  <CodeMirrorEditor            │  │
│  │    v-model="code"             │  │
│  │    language="python"          │  │
│  │    theme="dark"               │  │
│  │  />                           │  │
│  └──────────┬────────────────────┘  │
└─────────────┼────────────────────────┘
              │
              ▼
┌─────────────────────────────────────┐
│   CodeMirrorEditor.vue              │
│  ┌───────────────────────────────┐  │
│  │  Props → Extensions 构建      │  │
│  │  ┌─── language → lang()     │  │
│  │  ├─── theme → oneDark       │  │
│  │  ├─── readonly → editable() │  │
│  │  └─── ...                   │  │
│  │  ┌───────────────────────┐  │  │
│  │  │  EditorView           │  │  │
│  │  │  (CodeMirror 实例)     │  │  │
│  │  └───────────────────────┘  │  │
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
```

---

## 组件使用指南

### 基础用法

```vue
<template>
  <CodeMirrorEditor
    v-model="code"
    language="javascript"
    theme="light"
    height="400px"
  />
</template>

<script setup>
import { ref } from 'vue'
import CodeMirrorEditor from '@/components/CodeMirrorEditor.vue'

const code = ref(`console.log("Hello, CodeMirror!");`)
</script>
```

### v-model 双向绑定

组件完全支持 `v-model` 指令，编辑器的内容变化会自动同步到父组件的变量中：

```vue
<template>
  <div>
    <CodeMirrorEditor v-model="code" language="python" />
    <pre>{{ code }}</pre>
  </div>
</template>
```

### 切换语言

通过修改 `language` prop 即可动态切换语言，组件会自动重建编辑器并应用新的语法高亮规则：

```vue
<template>
  <select v-model="lang">
    <option value="js">JavaScript</option>
    <option value="python">Python</option>
    <option value="java">Java</option>
    <option value="cpp">C++</option>
  </select>

  <CodeMirrorEditor v-model="code" :language="lang" />
</template>

<script setup>
import { ref } from 'vue'
import CodeMirrorEditor from '@/components/CodeMirrorEditor.vue'

const lang = ref('js')
const code = ref('')
</script>
```

### 切换主题

支持 `light`（浅色，默认）和 `dark`（深色，One Dark 主题）两种模式：

```vue
<template>
  <button @click="theme = theme === 'light' ? 'dark' : 'light'">
    切换主题
  </button>

  <CodeMirrorEditor
    v-model="code"
    :theme="theme"
  />
</template>
```

### 只读模式

设置 `readonly` 为 `true` 即可将编辑器切换为只读状态，适合用于代码展示场景：

```vue
<CodeMirrorEditor
  v-model="code"
  language="python"
  :readonly="true"
/>
```

### 完整 Props 列表

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `modelValue` | `string` | `''` | 编辑器内容（v-model） |
| `language` | `string` | `'javascript'` | 语言，支持 `js`、`ts`、`python`、`java`、`c`、`cpp`、`json`、`html`、`css`、`xml`、`sql`、`markdown`、`go` |
| `theme` | `string` | `'light'` | 主题：`'light'` 或 `'dark'` |
| `readonly` | `boolean` | `false` | 是否只读 |
| `placeholder` | `string` | `''` | 占位文本 |
| `height` | `string` | `'400px'` | 编辑器高度 |
| `tabSize` | `number` | `2` | Tab 缩进大小 |

---

## 支持的语言一览

| 语言 | prop 值 | 实际语言包 |
|------|---------|-----------|
| JavaScript | `js` | `@codemirror/lang-javascript` |
| TypeScript | `ts` | `@codemirror/lang-javascript` |
| JSX (React) | `jsx` | `@codemirror/lang-javascript` |
| TSX | `tsx` | `@codemirror/lang-javascript` |
| JSON | `json` | `@codemirror/lang-json` |
| Python | `python` | `@codemirror/lang-python` |
| Java | `java` | `@codemirror/lang-java` |
| C | `c` | `@codemirror/lang-cpp` |
| C++ | `cpp` | `@codemirror/lang-cpp` |
| Go | `go` | 无官方包，纯文本展示 |
| HTML | `html` | `@codemirror/lang-html` |
| CSS | `css` | `@codemirror/lang-css` |
| XML | `xml` | `@codemirror/lang-xml` |
| SQL | `sql` | `@codemirror/lang-sql` |
| Markdown | `markdown` / `md` | `@codemirror/lang-markdown` |

> **提示**：如果需要扩展更多语言，在 `languageMap` 中添加映射即可。CodeMirror 官方还提供了 `@codemirror/lang-php`、`@codemirror/lang-rust`、`@codemirror/lang-sass` 等更多语言包。

---

## 项目运行

```bash
# 开发模式（热更新）
npm run dev

# 生产构建
npm run build

# 预览构建结果
npm run preview
```

开发服务器默认运行在 `http://localhost:5173`（如果 5173 被占用会自动切换到下一个可用端口）。

---

## 目录结构

```
vue-code-mirror/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   └── main.css              # 全局样式
│   ├── components/
│   │   └── CodeMirrorEditor.vue   # 通用代码编辑器组件
│   ├── App.vue                    # 演示页面
│   └── main.js                    # 应用入口
├── index.html
├── package.json
├── vite.config.js
└── README.md
```