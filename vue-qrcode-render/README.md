# Vue QR Code 渲染 —— 三款二维码库的安装与使用指南

## 前言

在 Web 开发中，二维码生成是一个常见需求。无论是分享链接、展示支付码，还是传递信息，二维码都扮演着重要角色。

本文将以 Vue 3 + TypeScript + Vite 项目为例，介绍三款常用的二维码库：

- **vue-qr** — Vue 组件式二维码库，支持 Logo、颜色定制
- **qrcodejs2** — 轻量级的 JavaScript 二维码生成库
- **qrcodejs2-fix** — qrcodejs2 的修复补丁版

## 项目环境

```json
{
  "vue": "^3.4.29",
  "typescript": "~5.4.0",
  "vite": "^5.3.1"
}
```

## 安装

### 1. vue-qr

```bash
npm install vue-qr
```

`vue-qr` 是一款基于 `qrcode.js` 封装的 Vue 组件，支持 Vue 2 和 Vue 3，可自定义二维码颜色、Logo、尺寸等。

> 注意：Vue 3 中使用时需要从 `vue-qr/src/packages/vue-qr.vue` 导入（见下方示例）。

### 2. qrcodejs2

```bash
npm install qrcodejs2
```

`qrcodejs2` 是 `qrcodejs` 的改良版，是一个原生 JavaScript 库，不依赖 UI 框架，通过 DOM 操作生成二维码。

### 3. qrcodejs2-fix

```bash
npm install qrcodejs2-fix
```

`qrcodejs2-fix` 是对 `qrcodejs2` 的修复版本，解决了在某些环境下运行时出现的 `Cannot read properties of undefined (reading '_android')` 等兼容性问题。

## 使用示例

### 方式一：使用 vue-qr（推荐）

`vue-qr` 以组件形式提供，使用最简洁，功能最丰富。

```vue
<template>
  <div>
    <vue-qr :logoSrc="logo" :text="qrCodeUrl" :size="150" />
  </div>
</template>

<script setup lang="ts">
import vueQr from 'vue-qr/src/packages/vue-qr.vue' // Vue 3 + Vite 环境
import logo from "@/assets/logo.png"
import { ref } from "vue"

const qrCodeUrl = ref('https://example.com')
</script>
```

**参数说明：**

| 参数名 | 类型 | 说明 |
|-------|------|------|
| text | string | 二维码内容（链接或文本） |
| size | number | 二维码尺寸（像素） |
| logoSrc | string | 中间 Logo 图片路径 |
| colorDark | string | 前景色（默认 #000） |
| colorLight | string | 背景色（默认 #fff） |

### 方式二：使用 qrcodejs2

`qrcodejs2` 以命令式方式创建二维码，适合需要精细控制的场景。

```vue
<template>
  <div id="qrCodeContainer"></div>
</template>

<script setup lang="ts">
import QRCode from 'qrcodejs2'
import { onMounted } from "vue"

onMounted(() => {
  new QRCode('qrCodeContainer', {
    text: 'https://example.com',
    width: 150,
    height: 150,
    colorDark: '#000000',
    colorLight: '#ffffff',
  })
})
</script>
```

> 注意：`qrcodejs2` 在部分环境中可能报错 `TypeError: Cannot read properties of undefined (reading '_android')`。如果遇到此问题，建议切换为 `qrcodejs2-fix` 或直接使用 `vue-qr`。

## 常见问题

### 1. vue-qr 在 Vite 中报错？

Vue 3 + Vite 环境下，需要从 `vue-qr/src/packages/vue-qr.vue` 导入，而不是直接 `import vueQr from 'vue-qr'`。

```typescript
// ✅ Vue 3 + Vite
import vueQr from 'vue-qr/src/packages/vue-qr.vue'

// ❌ 这行只适用于 Vue 2
// import vueQr from 'vue-qr'
```

### 2. qrcodejs2 报 `_android` 错误？

这是 `qrcodejs2` 的已知兼容性问题。解决方案：

- 方案一：改用 `qrcodejs2-fix`
- 方案二：使用 `vue-qr` 替代

## 总结

| 库名 | 类型 | 优点 | 缺点 |
|------|------|------|------|
| vue-qr | Vue 组件 | 功能丰富、支持 Logo、开箱即用 | 导入路径需要适配版本 |
| qrcodejs2 | JS 库 | 轻量、无框架依赖 | 存在兼容性问题 |
| qrcodejs2-fix | JS 库 | 修复了 qrcodejs2 的 bug | 使用场景有限 |

对于 Vue 3 项目，**推荐直接使用 `vue-qr`**，它提供了最完整的二维码渲染能力和最佳开发体验。如果只需要最基础的二维码生成且不想引入组件库，可以选择 `qrcodejs2-fix`。

## 相关链接

- [vue-qr GitHub](https://github.com/Binaryify/vue-qr)
- [qrcodejs2](https://www.npmjs.com/package/qrcodejs2)