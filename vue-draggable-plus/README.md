# Vue Draggable Plus —— 让你的列表拖拽如此简单

## 前言

在 Web 开发中，拖拽排序是一个非常常见的需求。无论是任务看板、图片排序、表格列调整，还是文件管理，拖拽交互都能极大地提升用户体验。

然而，在 Vue 3 生态中，一直缺少一个趁手的拖拽排序库。`SortableJS` 官方提供的 Vue 组件长期未更新，与 Vue 3 的响应式系统严重脱节。直到 **vue-draggable-plus** 的出现，这个问题才被完美解决。

---

## 什么是 vue-draggable-plus？

[vue-draggable-plus](https://www.npmjs.com/package/vue-draggable-plus) 是一个基于 SortableJS 封装的开源拖拽排序库，专为 Vue 3 打造，同时也兼容 Vue 2.7+。

与同类库相比，它的最大亮点是：**提供了三种使用方式**——组件方式、函数方式、指令方式，总有一款适合你的项目场景。

> GitHub Stars: 3.9k+ | 周下载量: 100k+ | License: MIT

---

## 解决了什么痛点？

在过去，使用 SortableJS 官方组件时，拖拽列表必须作为组件的直接子元素。这意味着：

- 如果你使用了 Element Plus、Ant Design Vue 等组件库，且组件没有提供根元素插槽，你很难实现拖拽
- 列表结构受到限制，不够灵活

**vue-draggable-plus 的解决方案**：它可以让你在任何元素上使用拖拽列表，通过指定元素的选择器来获取列表根元素，然后将其作为 SortableJS 的容器，彻底解放了你的组件结构。

---

## 安装

使用 npm 安装：

```bash
npm install vue-draggable-plus
```

使用 yarn：

```bash
yarn add vue-draggable-plus
```

使用 pnpm：

```bash
pnpm add vue-draggable-plus
```

安装完成后，即可在项目中引入使用。

---

## 三种使用方式

### 1. 组件方式（推荐）

组件方式是最直观的用法，通过 `v-model` 双向绑定列表数据，开箱即用。

```vue
<template>
  <VueDraggable v-model="list" animation="150" ghostClass="ghost">
    <div v-for="item in list" :key="item.id">
      {{ item.name }}
    </div>
  </VueDraggable>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { VueDraggable } from 'vue-draggable-plus'

const list = ref([
  { name: 'Joao', id: 1 },
  { name: 'Jean', id: 2 },
  { name: 'Johanna', id: 3 },
  { name: 'Juan', id: 4 }
])
</script>
```

### 2. 函数方式

当你需要更精细的控制，或者不想在模板中引入额外组件时，函数方式是你的最佳选择。

```vue
<template>
  <div ref="el">
    <div v-for="item in list" :key="item.id">
      {{ item.name }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useDraggable } from 'vue-draggable-plus'

const el = ref<HTMLElement | null>(null)
const list = ref([
  { name: 'Joao', id: 1 },
  { name: 'Jean', id: 2 },
  { name: 'Johanna', id: 3 },
  { name: 'Juan', id: 4 }
])

const draggable = useDraggable(el, list, {
  animation: 150,
  onStart() {
    console.log('开始拖拽')
  },
  onUpdate() {
    console.log('拖拽更新')
  }
})
</script>
```

`useDraggable` 的返回值包含 `start`、`destroy`、`pause` 等方法，方便你手动控制拖拽行为。

### 3. 指令方式

指令方式最为简洁，如果你喜欢在模板中使用指令，这种方式再合适不过了。

```vue
<template>
  <div v-draggable="[list, { animation: 150 }]">
    <div v-for="item in list" :key="item.id">
      {{ item.name }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { vDraggable } from 'vue-draggable-plus'

const list = ref([
  { name: 'Joao', id: 1 },
  { name: 'Jean', id: 2 },
  { name: 'Johanna', id: 3 },
  { name: 'Juan', id: 4 },
  { name: 'Yuan', id: 5 }
])
</script>
```

---

## 跨列表拖拽

真实项目中，我们经常需要在多个列表之间拖拽元素，比如任务看板。通过 `group` 属性可以轻松实现：

```vue
<template>
  <div class="app">
    <VueDraggable
      v-model="list"
      animation="150"
      ghostClass="ghost"
      class="container"
      group="person"
    >
      <div v-for="item in list" :key="item.id" class="item">
        {{ item.name }}
        <input type="checkbox" v-model="item.checked" />
      </div>
    </VueDraggable>

    <VueDraggable
      v-model="list2"
      animation="150"
      group="person"
      ghostClass="ghost"
      class="container"
      filter=".ignore"
    >
      <div v-for="item in list2" :key="item.id" class="item">
        {{ item.name }}
      </div>
    </VueDraggable>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { VueDraggable } from 'vue-draggable-plus'

const list = ref([
  { name: 'Joao', id: 1, checked: false },
  { name: 'Jean', id: 2, checked: true },
  { name: 'Johanna', id: 3, checked: false },
  { name: 'Juan', id: 4, checked: false },
])

const list2 = ref([
  { name: 'Alice', id: 5 },
  { name: 'Bob', id: 6 },
  { name: 'Charlie', id: 7 },
])
</script>
```

---

## 事件监听

所有以 `on` 开头的事件函数都可以通过 `v-on` 绑定到组件上：

```vue
<template>
  <VueDraggable v-model="list" @start="onStart" @end="onEnd" @update="onUpdate">
    <div v-for="item in list" :key="item.id">{{ item.name }}</div>
  </VueDraggable>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { VueDraggable } from 'vue-draggable-plus'
import type { SortableEvent } from 'sortablejs'

const list = ref([
  { name: 'Joao', id: 1 },
  { name: 'Jean', id: 2 },
  { name: 'Johanna', id: 3 },
  { name: 'Juan', id: 4 },
])

function onStart(event: SortableEvent) {
  console.log('开始拖拽', event)
}

function onEnd(event: SortableEvent) {
  console.log('拖拽结束', event)
}

function onUpdate(event: SortableEvent) {
  console.log('排序更新', event)
}
</script>
```

---

## 配置选项

`vue-draggable-plus` 继承了 SortableJS 的所有配置项，以下是一些常用选项：

| 选项 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `animation` | `number` | `0` | 拖拽动画时长（ms） |
| `ghostClass` | `string` | — | 被拖拽元素占位符的样式类 |
| `chosenClass` | `string` | — | 被选中元素的样式类 |
| `dragClass` | `string` | — | 拖拽中元素的样式类 |
| `group` | `string \| object` | — | 分组名称，相同 group 的列表可以互相拖拽 |
| `sort` | `boolean` | `true` | 是否允许排序 |
| `disabled` | `boolean` | `false` | 是否禁用拖拽 |
| `filter` | `string` | — | 选择器，匹配的元素不可拖拽 |
| `delay` | `number` | `0` | 拖拽延迟（ms） |
| `handle` | `string` | — | 拖拽手柄选择器 |

更多配置项请参考 [SortableJS 官方文档](https://github.com/SortableJS/Sortable)。

---

## 核心优势总结

1. **三种使用方式**：组件、函数、指令，灵活适配不同项目
2. **完美兼容 Vue 3**：基于 Composition API，充分发挥 Vue 3 响应式优势
3. **TypeScript 支持**：内置完整类型定义，开发体验极佳
4. **零依赖样式**：不依赖任何 CSS 框架，开箱即用
5. **移动端友好**：支持触摸事件，移动端完美运行
6. **活跃维护**：社区活跃，持续更新

---

## 结语

`vue-draggable-plus` 是一个功能强大、使用灵活的 Vue 拖拽排序库。无论你是构建简单的列表排序，还是复杂的看板应用，它都能帮你轻松搞定。

如果你还在使用老旧的 `vuedraggable` 或手写拖拽逻辑，是时候试试 `vue-draggable-plus` 了。它会让你的拖拽开发体验提升一个台阶。

---

> **相关链接**
>
> - [GitHub 仓库](https://github.com/Alfred-Skyblue/vue-draggable-plus)
> - [官方文档](https://vue-draggable-plus.pages.dev/)
> - [NPM 包地址](https://www.npmjs.com/package/vue-draggable-plus)
> - [在线示例](https://stackblitz.com/edit/github-b2xatc-qe8qxj?file=src%2FApp.vue)