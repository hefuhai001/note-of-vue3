# 🎯 Vue 3 学习项目大合集

> 一个包含 **27 个** Vue 3 实战项目的学习仓库，涵盖 Vue 3 生态的方方面面 —— 从基础入门到高级集成，从 UI 组件到工程化工具，一应俱全。

每个项目都是一个独立的 Vue 3 + Vite 应用，配有详细的学习笔记（README），适合 Vue 初学者进阶和开发者查阅参考。

---

## 📋 项目总览

| # | 项目 | 分类 | 核心内容 |
|---|------|------|----------|
| 1 | [vue-on-pinia](./vue-on-pinia) | 状态管理 | Pinia 入门 + `pinia-plugin-persistedstate` 持久化 |
| 2 | [vue-event-bus](./vue-event-bus) | 组件通信 | `mitt` 事件总线，跨组件解耦通信 |
| 3 | [vue-form-create](./vue-form-create) | 表单 | `form-create` JSON 驱动动态表单生成器 |
| 4 | [vue-csv2-xlsx](./vue-csv2-xlsx) | 文件处理 | SheetJS (`xlsx`) CSV / Excel 格式转换 |
| 5 | [vue-on-xlsx](./vue-on-xlsx) | 文件处理 | Excel 导出导入功能封装 |
| 6 | [vue-package-zip](./vue-package-zip) | 文件处理 | `JSZip` + `file-saver` ZIP 压缩打包下载 |
| 7 | [vue-binary-base64](./vue-binary-base64) | 网络请求 | Axios 处理二进制图片数据（ArrayBuffer） |
| 8 | [vue-mock-js](./vue-mock-js) | 网络请求 | `Mock.js` API 模拟数据拦截 |
| 9 | [vue-echarts-render](./vue-echarts-render) | 数据可视化 | `vue-echarts` ECharts 图表渲染集成 |
| 10 | [vue-echarts-maps](./vue-echarts-maps) | 数据可视化 | ECharts 中国 / 省市地图可视化（散点、飞线、涟漪） |
| 11 | [vue-draggable-plus](./vue-draggable-plus) | UI 交互 | `vue-draggable-plus` 拖拽排序（组件 / 指令 / 函数） |
| 12 | [vue-screen-full](./vue-screen-full) | UI 交互 | `screenfull` 浏览器全屏切换 |
| 13 | [vue-scale-box](./vue-scale-box) | UI 交互 | `vue3-scale-box` 大屏缩放适配 |
| 14 | [vue-ele-theme](./vue-ele-theme) | UI 组件 | Element Plus 暗黑 / 亮色主题一键切换 |
| 15 | [vue-svg-icons](./vue-svg-icons) | UI 组件 | `vite-plugin-svg-icons` 动态 SVG 图标自动导入 |
| 16 | [vue-tailwindcss-js](./vue-tailwindcss-js) | CSS 框架 | TailwindCSS + Vue 3 原子化 CSS（JS 版） |
| 17 | [vue-tailwindcss-ts](./vue-tailwindcss-ts) | CSS 框架 | TailwindCSS + Vue 3 原子化 CSS（TS 版） |
| 18 | [vue-am-editor](./vue-am-editor) | 富文本编辑器 | `@aomao/engine` 插件化富文本编辑器（AM Editor） |
| 19 | [vue-wangeditor](./vue-wangeditor) | 富文本编辑器 | `wangEditor 5` Vue 3 + TypeScript 集成 |
| 20 | [vue-am-markdown](./vue-am-markdown) | 富文本编辑器 | `@kangc/v-md-editor` Markdown 编辑器（主题 + 代码高亮） |
| 21 | [vue-code-mirror](./vue-code-mirror) | 代码编辑器 | CodeMirror 6 通用代码编辑器组件（多语言 + 主题切换） |
| 22 | [vue-qrcode-render](./vue-qrcode-render) | 工具库 | `vue-qr` / `qrcodejs2` 二维码生成 |
| 23 | [vue-photo-watermark](./vue-photo-watermark) | 工具库 | Canvas 在线图片水印（文字 + 位置 + 透明度） |
| 24 | [vue-music-player](./vue-music-player) | 综合实战 | 音乐播放器（歌词滚动 + Element Plus + Pinia） |
| 25 | [vue-indexdb-sys](./vue-indexdb-sys) | 浏览器存储 | IndexedDB 非关系型数据库封装 |
| 26 | [mini-program-scan](./mini-program-scan) | 小程序 | uni-app 微信小程序扫码 + H5 web-view 混合架构 |
| 27 | [mini-program-watermark](./mini-program-watermark) | 小程序 | uni-app 微信小程序水印（扫码 + 拍照水印） |

---

## 🗂️ 项目分类

### 📦 状态管理 & 组件通信
| 项目 | 说明 |
|------|------|
| [vue-on-pinia](./vue-on-pinia) | Pinia 状态管理 + 持久化 |
| [vue-event-bus](./vue-event-bus) | mitt 事件总线跨组件通信 |

### 📝 表单 & 文件处理
| 项目 | 说明 |
|------|------|
| [vue-form-create](./vue-form-create) | JSON 驱动动态表单 |
| [vue-csv2-xlsx](./vue-csv2-xlsx) | CSV / Excel 互转 |
| [vue-on-xlsx](./vue-on-xlsx) | Excel 导入导出封装 |
| [vue-package-zip](./vue-package-zip) | ZIP 打包下载 |

### 🌐 网络请求 & 数据模拟
| 项目 | 说明 |
|------|------|
| [vue-binary-base64](./vue-binary-base64) | 二进制图片数据处理 |
| [vue-mock-js](./vue-mock-js) | Mock.js 接口模拟 |

### 📊 数据可视化
| 项目 | 说明 |
|------|------|
| [vue-echarts-render](./vue-echarts-render) | ECharts 图表集成 |
| [vue-echarts-maps](./vue-echarts-maps) | ECharts 地图可视化 |

### 🎨 UI 交互 & 组件
| 项目 | 说明 |
|------|------|
| [vue-draggable-plus](./vue-draggable-plus) | 拖拽排序 |
| [vue-screen-full](./vue-screen-full) | 全屏切换 |
| [vue-scale-box](./vue-scale-box) | 大屏缩放适配 |
| [vue-ele-theme](./vue-ele-theme) | Element Plus 主题切换 |
| [vue-svg-icons](./vue-svg-icons) | SVG 图标自动导入 |

### 🎭 CSS 框架
| 项目 | 说明 |
|------|------|
| [vue-tailwindcss-js](./vue-tailwindcss-js) | TailwindCSS JS 版 |
| [vue-tailwindcss-ts](./vue-tailwindcss-ts) | TailwindCSS TS 版 |

### ✏️ 编辑器
| 项目 | 说明 |
|------|------|
| [vue-am-editor](./vue-am-editor) | AM Editor 富文本编辑器 |
| [vue-wangeditor](./vue-wangeditor) | wangEditor 5 富文本编辑器 |
| [vue-am-markdown](./vue-am-markdown) | Markdown 编辑器 |
| [vue-code-mirror](./vue-code-mirror) | CodeMirror 6 代码编辑器 |

### 🛠️ 实用工具
| 项目 | 说明 |
|------|------|
| [vue-qrcode-render](./vue-qrcode-render) | 二维码生成 |
| [vue-photo-watermark](./vue-photo-watermark) | 图片水印工具 |
| [vue-indexdb-sys](./vue-indexdb-sys) | IndexedDB 封装 |

### 🎵 综合实战
| 项目 | 说明 |
|------|------|
| [vue-music-player](./vue-music-player) | 完整音乐播放器应用 |

### 📱 小程序
| 项目 | 说明 |
|------|------|
| [mini-program-scan](./mini-program-scan) | 扫码小程序 |
| [mini-program-watermark](./mini-program-watermark) | 水印小程序 |

---

## 🚀 快速开始

每个项目都是独立的 Vue 3 + Vite 应用，进入对应目录即可启动：

```bash
# 以 vue-music-player 为例
cd vue-music-player
npm install
npm run dev
```

> **注意**：`mini-program-scan` 和 `mini-program-watermark` 为 uni-app 微信小程序项目，需使用 HBuilder X 或微信开发者工具运行。

---

## 🧰 技术栈一览

本合集涉及的主要技术栈：

| 技术 | 用途 |
|------|------|
| **Vue 3** (Composition API) | 前端框架 |
| **Vite** | 构建工具 |
| **TypeScript** | 类型安全 |
| **Pinia** | 状态管理 |
| **Vue Router** | 路由管理 |
| **Element Plus** | UI 组件库 |
| **TailwindCSS** | 原子化 CSS 框架 |
| **ECharts** | 数据可视化 |
| **uni-app** | 跨端小程序开发 |

---

## 📄 许可证

本项目基于 MIT 许可证开源，详见 [LICENSE](./LICENSE) 文件。