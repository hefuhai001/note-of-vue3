# 🖥️ Vue Screen Full — 全屏切换功能实现

> 使用 [`screenfull`](https://github.com/sindresorhus/screenfull.js) 库在 Vue 3 中轻松实现全屏切换功能，适配所有现代浏览器。

---

## 📦 关于 screenfull

[screenfull](https://github.com/sindresorhus/screenfull.js) 是一个轻量级的 JavaScript 库，它封装了浏览器原生的 Fullscreen API，提供了统一、简洁的跨浏览器全屏操作接口。无需关心不同浏览器之间的 API 差异，`screenfull` 帮你搞定一切。

### 特性

- 跨浏览器兼容，抹平 API 差异
- 支持 `toggle`、`request`、`exit` 等常用操作
- 支持 `change` 事件监听全屏状态变化
- 提供 `isFullscreen`、`isEnabled` 等状态属性
- 支持 TypeScript
- 仅 **2 KB** 左右（gzip 后更小）

---

## ⚙️ 安装

在项目根目录下运行以下命令：

```bash
npm install screenfull
```

安装完成后，在需要使用的组件中导入即可：

```js
import screenfull from 'screenfull';
```

---

## 🚀 快速上手

### 基础用法

以下是一个完整的 Vue 3 组件示例，实现了点击按钮切换全屏的功能：

```vue
<template>
  <button @click="toggleFullscreen">
    {{ isFullscreen ? '退出全屏' : '进入全屏' }}
  </button>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import screenfull from 'screenfull';

const isFullscreen = ref(false);

const change = () => {
  isFullscreen.value = screenfull.isFullscreen;
};

const toggleFullscreen = () => {
  if (screenfull.isEnabled) {
    screenfull.toggle();
    isFullscreen.value = screenfull.isFullscreen;
  }
};

onMounted(() => {
  screenfull.on('change', change);
});

onUnmounted(() => {
  screenfull.off('change', change);
});
</script>
```

### 核心逻辑说明

| 步骤 | 说明 |
|------|------|
| `onMounted` | 组件挂载时，通过 `screenfull.on('change', change)` 注册全屏状态变化的监听器 |
| `toggleFullscreen` | 点击按钮时，先检查 `screenfull.isEnabled` 是否支持全屏，然后调用 `toggle()` 切换 |
| `onUnmounted` | 组件卸载前，通过 `screenfull.off('change', change)` 移除监听器，防止内存泄漏 |

---

## 📖 API 参考

| API | 类型 | 说明 |
|-----|------|------|
| `screenfull.isEnabled` | `boolean` | 当前环境是否支持全屏 API |
| `screenfull.isFullscreen` | `boolean` | 当前是否为全屏状态 |
| `screenfull.request(element?)` | `Promise<void>` | 请求进入全屏，可指定元素（默认 `document.documentElement`） |
| `screenfull.exit()` | `Promise<void>` | 退出全屏 |
| `screenfull.toggle(element?)` | `Promise<void>` | 切换全屏状态 |
| `screenfull.on(event, handler)` | `void` | 监听事件（`change` / `error`） |
| `screenfull.off(event, handler)` | `void` | 移除事件监听 |
| `screenfull.element` | `Element \| null` | 当前全屏显示的元素 |

---

## 🧪 运行项目

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

---

## 📚 参考链接

- [screenfull GitHub 仓库](https://github.com/sindresorhus/screenfull.js)
- [MDN Fullscreen API](https://developer.mozilla.org/en-US/docs/Web/API/Fullscreen_API)
- [Vue 3 官方文档](https://vuejs.org/)