# vue-am-editor

> 基于 `@aomao/engine` 构建的 Vue 3 富文本编辑器，体验插件化编辑器的魅力。

---

## 写在前面

最近在做一个知识管理类的项目，需要一个功能强大且可扩展的富文本编辑器。调研了一圈，最终选择了 **AM Editor**（奥秘编辑器）。它是一款开源的、插件化的富文本编辑器，核心引擎（`@aomao/engine`）只提供基础能力，而加粗、标题、表格、图片等一切功能都通过**插件**来扩展，这种设计让编辑器非常灵活。

本文记录如何在 Vue 3 项目中集成 AM Editor 及其生态插件。

---

## 技术栈

| 依赖 | 说明 |
| --- | --- |
| `vue@3` | 前端框架 |
| `@aomao/engine` | AM Editor 核心引擎 |
| `@aomao/toolbar-vue` | Vue 3 版工具栏组件 |
| `@aomao/plugin-*` | 30+ 功能插件 |
| `ant-design-vue` | UI 组件库 |
| `typescript` | 类型支持 |

---

## 安装

### 1. 安装核心依赖

```bash
npm install @aomao/engine @aomao/toolbar-vue
```

### 2. 安装功能插件

AM Editor 的功能全部以插件的形式提供，按需安装即可：

```bash
# 基础格式
npm install @aomao/plugin-bold @aomao/plugin-italic @aomao/plugin-underline
npm install @aomao/plugin-strikethrough @aomao/plugin-code @aomao/plugin-mark
npm install @aomao/plugin-sub @aomao/plugin-sup

# 段落与标题
npm install @aomao/plugin-heading @aomao/plugin-alignment @aomao/plugin-indent
npm install @aomao/plugin-line-height @aomao/plugin-fontfamily @aomao/plugin-fontsize
npm install @aomao/plugin-fontcolor @aomao/plugin-backcolor

# 列表与任务
npm install @aomao/plugin-orderedlist @aomao/plugin-unorderedlist
npm install @aomao/plugin-tasklist

# 插入元素
npm install @aomao/plugin-link-vue @aomao/plugin-hr @aomao/plugin-quote
npm install @aomao/plugin-table @aomao/plugin-codeblock-vue
npm install @aomao/plugin-image @aomao/plugin-video @aomao/plugin-file
npm install @aomao/plugin-math @aomao/plugin-mention @aomao/plugin-status

# 编辑工具
npm install @aomao/plugin-undo @aomao/plugin-redo
npm install @aomao/plugin-selectall @aomao/plugin-removeformat
npm install @aomao/plugin-paintformat

# 标记高亮
npm install @aomao/plugin-mark-range
```

> **小贴士**：`@aomao/plugin-link-vue` 和 `@aomao/plugin-codeblock-vue` 是 Vue 组件版插件，如果项目中不使用 Vue，可以用不带 `-vue` 后缀的版本。

---

## 快速上手

### 1. 创建编辑器组件

```vue
<template>
  <div ref="container"></div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref, onUnmounted } from 'vue'
import Engine from '@aomao/engine'

export default defineComponent({
  setup() {
    const container = ref<HTMLElement | null>(null)
    const engine = ref<Engine | null>(null)

    onMounted(() => {
      if (!container.value) return

      engine.value = new Engine(container.value, {
        plugins: [],
        cards: [],
        config: {},
      })

      engine.value.setValue('<strong>Hello</strong>, AM Editor!')
    })

    onUnmounted(() => {
      engine.value?.destroy()
    })

    return { container }
  },
})
</script>
```

### 2. 集成工具栏

```vue
<template>
  <div>
    <am-toolbar v-if="engine" :engine="engine" :items="items" />
    <div ref="container"></div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref, onUnmounted } from 'vue'
import Engine from '@aomao/engine'
import AmToolbar from '@aomao/toolbar-vue'

export default defineComponent({
  components: { AmToolbar },
  setup() {
    const container = ref<HTMLElement | null>(null)
    const engine = ref<Engine | null>(null)
    const items = [
      ['undo', 'redo'],
      ['bold', 'italic', 'underline'],
      ['heading', 'fontsize'],
    ]

    onMounted(() => {
      if (!container.value) return
      engine.value = new Engine(container.value, {
        plugins: [],
        cards: [],
        config: {},
      })
    })

    onUnmounted(() => {
      engine.value?.destroy()
    })

    return { container, engine, items }
  },
})
</script>
```

---

## 插件配置详解

### 插件注册

插件分为两种：**普通插件**（Plugin）和**卡片插件**（Card），需要在实例化引擎时分别传入：

```ts
import Engine from '@aomao/engine'
import Bold from '@aomao/plugin-bold'
import Image, { ImageComponent, ImageUploader } from '@aomao/plugin-image'
import Table, { TableComponent } from '@aomao/plugin-table'

const engine = new Engine(container, {
  plugins: [
    Bold,       // 普通插件
    Image,      // 普通插件
    ImageUploader, // 普通插件
  ],
  cards: [
    ImageComponent, // 卡片组件
    TableComponent, // 卡片组件
  ],
  config: {
    // 插件配置
    [Image.pluginName]: {
      onBeforeRender: (status: string, url: string) => url,
    },
  },
})
```

> **插件 vs 卡片**：普通插件提供命令和快捷键（如加粗、斜体），卡片插件是富交互的"块级"元素（如图片、表格、代码块）。

### 常用插件配置

```ts
const config = {
  // 图片上传
  ['image-uploader']: {
    file: { action: '/api/upload/image' },
    remote: { action: '/api/upload/image' },
  },

  // 文件上传
  ['file-uploader']: {
    action: '/api/upload/file',
  },

  // 视频上传
  ['video-uploader']: {
    action: '/api/upload/video',
    limitSize: 1024 * 1024 * 50, // 50MB
  },

  // LaTeX 数学公式
  ['math']: {
    action: '/api/latex',
    parse: (res: any) => {
      if (res.success) return { result: true, data: res.svg }
      return { result: false }
    },
  },

  // Markdown 快捷输入
  [Italic.pluginName]: {
    markdown: '*', // 默认为 _，改为 *
  },
}
```

---

## 项目结构

```
src/
├── components/
│   └── Editor/
│       ├── Main.vue       # 编辑器主体，集成所有插件和工具栏
│       ├── config.ts      # 插件注册与配置中心
│       ├── Loading.vue    # 加载中占位组件
│       └── Mention.vue    # @提及弹窗组件
├── plugins/
│   └── test/              # 自定义插件示例
├── views/
│   └── Home.vue           # 主页面，演示各种 API 调用
├── utils/
│   └── index.ts           # 工具函数
├── App.vue
└── main.ts
```

---

## 自定义插件

AM Editor 的插件系统非常开放，你可以编写自己的插件。以下是一个简单的示例：

```ts
import { Plugin, PluginOptions } from '@aomao/engine'

export interface TestOptions extends PluginOptions {
  hotkey?: string
}

export default class TestPlugin extends Plugin<TestOptions> {
  // 插件名称
  static get pluginName() {
    return 'test'
  }

  // 插件初始化
  init() {
    this.editor.on('test:event', () => {
      console.log('Test plugin event triggered')
    })
  }

  // 执行方法
  execute() {
    this.editor.insert('Hello from Test Plugin!')
  }

  // 查询状态
  queryState() {
    return {}
  }

  // 快捷键
  hotkey() {
    return this.options.hotkey || ''
  }

  // 销毁
  destroy() {
    this.editor.off('test:event')
  }
}
```

---

## 踩坑记录

### 1. 工具栏 z-index 问题

卡片最大化时工具栏被遮挡，需要动态调整层级：

```ts
engine.on('card:maximize', () => {
  $('.editor-toolbar').css('z-index', '9999').css('top', '55px')
})
engine.on('card:minimize', () => {
  $('.editor-toolbar').css('z-index', '').css('top', '')
})
```

### 2. 首行缩进

在粘贴或设置值后，自动为首行增加缩进：

```ts
engine.on('afterSetValue', addIndent)
engine.on('paste:after', addIndent)
```

### 3. 获取编辑器内容

```ts
// 获取编辑器的 JSON 值（推荐，保留完整结构）
const jsonValue = engine.getJsonValue()

// 获取 HTML
const html = engine.getHtml()

// 获取纯文本
const text = engine.getText()

// 监听变化
engine.on('change', () => {
  console.log('内容已更新')
})
```

---

## 参考链接

- [AM Editor 官方文档](https://editor.yanmao.cc/)
- [@aomao/engine GitHub](https://github.com/yanmao-cc/am-editor)
- [Vue 3 官方文档](https://vuejs.org/)

---

## 总结

AM Editor 的插件化架构非常优雅，核心引擎只做最基础的事情，所有功能通过插件按需加载。这种设计带来的好处是：

- **包体积可控**：只用安装需要的插件
- **易于扩展**：自定义插件和官方插件无差别
- **框架无关**：核心引擎不依赖任何 UI 框架，Vue / React 版本只是工具栏的封装

如果你正在为项目选择富文本编辑器，AM Editor 值得一试。