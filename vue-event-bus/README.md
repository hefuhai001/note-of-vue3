# Vue 3 事件总线：用 `mitt` 优雅地解决跨组件通信

## 前言

在 Vue 2 时代，我们习惯了 `new Vue()` 来创建事件总线，组件之间通过 `$on`、`$emit`、`$off` 来发布和订阅消息，方便又直观。然而到了 Vue 3，**`$on`、`$off`、`$once` 等方法被移除了**，Vue 实例不再是一个事件发射器。

> 为什么 Vue 3 要移除内置事件总线？
>
> 官方认为跨组件通信应优先使用 `provide/inject` 或 Vuex/Pinia 等状态管理方案，事件总线容易导致代码难以维护。但在某些场景下——比如**兄弟组件通信**、**跨层级通知**、**非父子组件解耦通信**——事件总线仍然是简洁高效的解决方案。

于是，我们需要引入一个**第三方库**来替代 Vue 2 中内置的事件总线能力。今天的主角就是——**`mitt`**。

---

## 什么是 mitt？

`mitt` 是由 **Jason Miller**（Preact 作者、Google 工程师）开发的**超轻量级事件发射器**库。

| 特性 | 说明 |
|------|------|
| **大小** | 仅 **200 bytes**（gzip 后） |
| **依赖** | **零依赖** |
| **API** | 仅有 `on`、`off`、`emit`、`all` 四个接口 |
| **TypeScript** | 原生支持，类型安全 |
| **兼容性** | 支持 ES5+、所有现代浏览器、Node.js 8+ |

```bash
# 每周下载量超过 9900 万次
# 被 3400+ 个项目依赖
```

正因为 **极致轻量** 且 **功能完备**，`mitt` 已成为 Vue 3 社区实现事件总线的事实标准。

---

## 安装 mitt

在项目根目录下执行：

```bash
npm install mitt
```

安装完成后，在 `package.json` 中你可以看到：

```json
{
  "dependencies": {
    "mitt": "^3.0.1",
    "vue": "^3.5.13"
  }
}
```

就是这么简单，一个 200 字节的库就集成进来了。

---

## 创建事件总线

在 `src/utils/` 目录下新建 `event-bus.js`：

```javascript
// src/utils/event-bus.js
import mitt from 'mitt'

// 创建 mitt 实例
const emitter = mitt()

export default emitter
```

**就这三行代码，事件总线就建好了。** 对比 Vue 2 时代的 `new Vue()`，`mitt` 的方式更纯粹、更轻量。

---

## 在组件中使用

### 发布事件（Emit）

```vue
<!-- src/components/EmitView.vue -->
<template>
  <button @click="emitEvent">发射事件</button>
</template>

<script setup>
import emitter from '../utils/event-bus.js'

const emitEvent = () => {
  emitter.emit('my-event', '这是来自组件A的消息')
}
</script>
```

### 订阅事件（On）

```vue
<!-- src/components/ListenView.vue -->
<template>
  <div>
    <h2>事件消息：{{ message }}</h2>
  </div>
</template>

<script setup>
import { ref, onUnmounted } from 'vue'
import emitter from '../utils/event-bus.js'

const message = ref('')

const handler = (msg) => {
  message.value = msg
}

// 订阅事件
emitter.on('my-event', handler)

// 组件卸载时取消订阅，防止内存泄漏
onUnmounted(() => {
  emitter.off('my-event', handler)
})
</script>
```

### 核心 API 一览

| 方法 | 说明 |
|------|------|
| `emitter.on(type, handler)` | 监听事件 |
| `emitter.off(type, handler)` | 移除指定监听器 |
| `emitter.emit(type, data)` | 触发事件 |
| `emitter.all` | 获取所有事件与监听器的 Map |

### 通配符监听

`mitt` 支持使用 `*` 来监听所有事件，这在调试或日志记录时非常有用：

```javascript
emitter.on('*', (type, data) => {
  console.log(`事件 [${type}] 被触发，数据:`, data)
})
```

---

## 为什么不直接用自定义 EventBus？

你可能注意到了，这个项目中 `src/utils/event-bus.js` 已经有一个自定义实现：

```javascript
import { reactive, readonly } from 'vue'

const state = reactive(new Map())

function emit(event, payload) {
  (state.get(event) || []).forEach((callback) => callback(payload))
}

function on(event, callback) {
  if (!state.has(event)) {
    state.set(event, [])
  }
  state.get(event).push(callback)
  return () => off(event, callback)
}

function off(event, callback) {
  const callbacks = state.get(event)
  if (callbacks) {
    callbacks.splice(callbacks.indexOf(callback), 1)
  }
}
```

自己实现 EventBus 确实可以工作，但引入 `mitt` 这样的第三方库有**明显的优势**：

| 对比维度 | 自定义 EventBus | mitt |
|---------|---------------|------|
| **代码量** | 需要自己维护约 40 行代码 | 只需 1 行引入 |
| **可靠性** | 需自行处理边界情况 | 经过数亿次下载验证 |
| **TypeScript 支持** | 需手动定义类型 | 原生泛型支持 |
| **通配符监听** | 需额外实现 | 原生支持 `*` |
| **性能** | 取决于实现质量 | 使用 Map 结构，O(1) 查找 |
| **测试覆盖** | 需自行编写 | 社区充分验证 |
| **维护成本** | 需自己跟进 | 由 Preact 作者持续维护 |

> **结论**：除非有特殊需求，否则在 Vue 3 项目中推荐直接使用 `mitt` 而非自行实现。

---

## 进阶用法

### 与 Pinia 结合

```javascript
// stores/notification.js
import { defineStore } from 'pinia'
import emitter from '@/utils/event-bus'

export const useNotificationStore = defineStore('notification', () => {
  const messages = ref([])

  // 在 store 中监听全局事件
  emitter.on('notification:show', (msg) => {
    messages.value.push(msg)
  })

  function notify(msg) {
    emitter.emit('notification:show', msg)
  }

  return { messages, notify }
})
```

### 命名空间约定

事件多了以后，建议使用命名空间来组织：

```javascript
emitter.emit('user:login', { userId: 1 })
emitter.emit('user:logout', { userId: 1 })
emitter.emit('cart:add', { productId: 100 })
emitter.emit('cart:remove', { productId: 100 })
```

这样可以避免事件名冲突，也让代码语义更清晰。

---

## 总结

- Vue 3 移除了内置的 `$on` / `$off`，**事件总线不再是框架的一部分**
- `mitt` 是 **200 bytes**、零依赖、高可靠的事件发射器，是 Vue 3 事件总线的最佳选择
- 安装：`npm install mitt`
- 使用：创建 emitter 实例 → `on()` 订阅 → `emit()` 发布 → `off()` 清理
- 相比自定义实现，`mitt` 更可靠、更高效、更省心

---

## 参考资源

- [mitt GitHub 仓库](https://github.com/developit/mitt)
- [mitt npm 包](https://www.npmjs.com/package/mitt)
- [Vue 3 官方文档](https://vuejs.org/)