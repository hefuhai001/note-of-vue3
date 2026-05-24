# Mini Program Watermark

基于 **Vue 3 + uni-app + Vite** 的微信小程序项目，采用小程序 `web-view` 嵌入 H5 页面的混合架构。支持扫码和拍照添加水印两大功能，其中拍照水印功能在小程序端和 H5 端各自独立实现了一套。

## 功能概览

| 功能 | 小程序端 | H5 端 | 说明 |
|------|---------|-------|------|
| 扫码 | ✅ | ✅（触发小程序扫码） | H5 通过 `wx.miniProgram` 桥接小程序原生扫码能力 |
| 拍照加水印 | ✅ | ✅ | 两端各自独立实现，不依赖彼此 |

## 项目架构

```
mini-program-watermark/
├── mini-program/          # uni-app 小程序端
│   ├── src/
│   │   ├── pages/
│   │   │   ├── index/     # 首页 - 通过 web-view 加载 H5 页面
│   │   │   ├── scan/      # 扫码页 - 调用微信扫码并回传结果
│   │   │   └── camera/    # 拍照水印页 - 调用相机 + Canvas 水印 + 保存相册
│   │   ├── App.vue
│   │   ├── main.js
│   │   ├── manifest.json  # uni-app 配置（appid 等）
│   │   └── pages.json     # 页面路由 & tabBar 配置
│   ├── dist/              # 构建产物
│   └── package.json
├── vue/                   # Vue 3 H5 端
│   ├── src/
│   │   ├── views/
│   │   │   ├── Home.vue   # 首页 - 触发扫码 & 展示结果
│   │   │   ├── Camera.vue # 拍照水印页 - 浏览器摄像头 + Canvas 水印 + 下载
│   │   │   └── About.vue  # 关于页
│   │   ├── router/        # vue-router 路由配置
│   │   ├── App.vue
│   │   └── main.js
│   └── package.json
└── README.md
```

## 核心流程

### 扫码流程

1. 小程序首页通过 `web-view` 组件加载 H5 页面（运行在 `localhost:5174`）
2. H5 页面点击扫码按钮，通过 `wx.miniProgram.navigateTo` 跳转到小程序扫码页
3. 扫码页调用 `uni.scanCode` 发起微信扫码
4. 扫码成功后，通过修改首页 `web-view` 的 `src` 参数将结果回传给 H5 页面
5. H5 页面从 URL 参数中解析扫码结果并展示

### 拍照水印流程

两端各自独立实现，互不依赖：

**小程序端**（tabBar「拍照水印」入口）：
1. 通过 tabBar 切换到拍照水印页
2. 调用 `uni.chooseMedia` 打开系统相机拍照
3. 使用 Canvas（兼容新版 Canvas 2D 和旧版 API）在图片右下角绘制半透明水印（时间 + 项目名）
4. 生成带水印的图片，调用 `uni.saveImageToPhotosAlbum` 保存到相册

**H5 端**（导航栏「拍照水印」入口）：
1. 通过 `navigator.mediaDevices.getUserMedia` 调用浏览器摄像头实时预览
2. 点击拍照后使用 Canvas 绘制原图 + 水印文字
3. 生成带水印的图片，通过 `<a>` 标签触发下载保存
4. 额外支持从相册选择图片添加水印

> 在小程序 web-view 环境下，H5 导航栏会自动隐藏「拍照水印」入口，避免与 tabBar 重复。

## 快速开始

### 环境要求

- Node.js `^20.19.0` 或 `>=22.12.0`
- 微信开发者工具

### 安装依赖

```bash
# 小程序端
cd mini-program && npm install

# H5 端
cd vue && npm install
```

### 开发运行

```bash
# 1. 启动 H5 开发服务器
cd vue && npm run dev

# 2. 启动小程序开发构建（新终端）
cd mini-program && npm run dev:mp-weixin
```

然后用微信开发者工具打开 `mini-program/dist/dev/mp-weixin` 目录即可预览。

### 构建

```bash
# 构建 H5
cd vue && npm run build

# 构建小程序
cd mini-program && npm run build:mp-weixin
```

## 技术栈

| 模块 | 技术 |
|------|------|
| 小程序框架 | uni-app (Vue 3) |
| H5 框架 | Vue 3 + vue-router |
| 构建工具 | Vite |
| 样式 | Sass |
| 扫码通信 | web-view URL 参数传递 |
| 水印绘制 | Canvas API |
