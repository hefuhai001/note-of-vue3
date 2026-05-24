# 在 Vue 3 + TypeScript 项目中集成 wangEditor 5

## 前言

在后台管理系统或内容创作平台中，富文本编辑器是一个高频使用的组件。**wangEditor** 是一款轻量、开源、功能完善的 Web 富文本编辑器，而 **wangEditor 5** 是其最新版本，采用 TypeScript 重写，对 Vue 3 和 React 都有良好的支持。

本文将以一个 Vue 3 + TypeScript + Vite 项目为例，手把手带你完成 wangEditor 5 的安装、配置与使用。

---

## 项目初始化

本项目基于 Vue 3 + TypeScript + Vite 搭建，默认集成了 Vue Router。

```json
{
  "dependencies": {
    "vue": "^3.4.15",
    "vue-router": "^4.2.5"
  },
  "devDependencies": {
    "typescript": "~5.3.0",
    "vite": "^5.0.11",
    "vue-tsc": "^1.8.27"
  }
}
```

---

## 安装 wangEditor

wangEditor 5 提供了两个核心包：

| 包名 | 说明 |
| --- | --- |
| `@wangeditor/editor` | 编辑器核心包，提供了编辑器引擎和所有内置模块 |
| `@wangeditor/editor-for-vue` | Vue 3 桥接组件，将编辑器封装为 `<Editor>` 和 `<Toolbar>` 组件 |

打开终端，执行以下命令安装：

```bash
npm install @wangeditor/editor @wangeditor/editor-for-vue
```

安装完成后，可以在 `package.json` 中看到：

```json
"dependencies": {
  "@wangeditor/editor": "^5.1.23",
  "@wangeditor/editor-for-vue": "^5.1.12"
}
```

---

## 在组件中使用 wangEditor

### 1. 引入样式

在组件中引入 wangEditor 的样式文件：

```ts
import '@wangeditor/editor/dist/css/style.css';
```

### 2. 注册组件

```ts
import { Editor, Toolbar } from '@wangeditor/editor-for-vue';
```

### 3. 模板结构

```vue
<template>
  <div>
    <Toolbar
      :editor="editorRef"
      :defaultConfig="toolbarConfig"
      :mode="mode"
    />
    <Editor
      :defaultConfig="editorConfig"
      :mode="mode"
      v-model="valueHtml"
      @onCreated="handleCreated"
      @onChange="handleChange"
      @onDestroyed="handleDestroyed"
      @onFocus="handleFocus"
      @onBlur="handleBlur"
      @customAlert="customAlert"
      @customPaste="customPaste"
    />
  </div>
</template>
```

### 4. 核心逻辑

```ts
import { onBeforeUnmount, ref, shallowRef, onMounted } from 'vue';

export default {
  setup() {
    // 编辑器实例必须使用 shallowRef（重要！）
    const editorRef = shallowRef();

    // 编辑器内容
    const valueHtml = ref('<p>hello</p>');

    // 模拟异步加载内容
    onMounted(() => {
      setTimeout(() => {
        valueHtml.value = '<p>模拟 Ajax 异步设置内容</p>';
      }, 1500);
    });

    const toolbarConfig = {};
    const editorConfig = {
      placeholder: '请输入内容...'
    };

    // 组件销毁时销毁编辑器（重要！）
    onBeforeUnmount(() => {
      const editor = editorRef.value;
      if (editor == null) return;
      editor.destroy();
    });

    const handleCreated = (editor) => {
      editorRef.value = editor;
    };

    const handleChange = (editor) => {
      console.log('change:', editor.getHtml());
    };

    const handleDestroyed = (editor) => {
      console.log('destroyed', editor);
    };

    return {
      editorRef,
      mode: 'default',
      valueHtml,
      toolbarConfig,
      editorConfig,
      handleCreated,
      handleChange,
      handleDestroyed
    };
  }
};
```

---

## 注意事项

### shallowRef 的必要性

编辑器实例是一个复杂对象，内部包含大量 DOM 操作和状态。如果用 `ref` 包裹，Vue 会对其进行深度响应式追踪，这会带来严重的性能开销。因此**必须使用 `shallowRef`**。

### 生命周期管理

编辑器在组件卸载时**必须手动销毁**，否则会造成内存泄漏：

```ts
onBeforeUnmount(() => {
  const editor = editorRef.value;
  if (editor == null) return;
  editor.destroy();
});
```

### modes: default vs simple

wangEditor 5 提供两种模式：

| 模式 | 说明 |
| --- | --- |
| `default` | 完整模式，提供全部功能 |
| `simple` | 简洁模式，仅保留基础编辑功能 |

通过 `mode` 属性切换。

---

## 常用功能示例

### 插入文本

```ts
const insertText = () => {
  const editor = editorRef.value;
  if (editor == null) return;
  editor.insertText('hello world');
};
```

### 获取 HTML 内容

```ts
const printHtml = () => {
  const editor = editorRef.value;
  if (editor == null) return;
  console.log(editor.getHtml());
};
```

### 禁用编辑器

```ts
const disable = () => {
  const editor = editorRef.value;
  if (editor == null) return;
  editor.disable();
};
```

### 自定义粘贴行为

```ts
const customPaste = (editor, event, callback) => {
  // 自定义插入内容
  editor.insertText('xxx');

  // 阻止默认粘贴行为
  callback(false);
};
```

---

## 图片上传配置

通过 `editorConfig.MENU_CONF` 配置上传图片：

```ts
const editorConfig = {
  MENU_CONF: {
    uploadImage: {
      server: '/api/upload-image',     // 上传接口地址
      fieldName: 'custom-field-name',   // 文件字段名
      // 其他配置...
    }
  },
  placeholder: '请输入内容...'
};
```

> 注意：不需要修改的配置项可以不写，wangEditor 会自动合并默认配置。

---

## 项目运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

---

## 总结

通过以上步骤，我们成功在 Vue 3 + TypeScript 项目中集成了 wangEditor 5 富文本编辑器。核心要点总结如下：

1. 安装 `@wangeditor/editor` 和 `@wangeditor/editor-for-vue`
2. 导入样式文件
3. 使用 `shallowRef` 管理编辑器实例
4. 组件销毁时调用 `editor.destroy()` 防止内存泄漏
5. 通过 `MENU_CONF` 配置上传等高级功能

wangEditor 5 文档完善、API 简洁，是 Vue 3 项目中集成富文本编辑器的优秀选择。希望本文对你有所帮助！