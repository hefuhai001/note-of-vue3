# 🎨 Vue 动态表单生成器 — form-create 实战指南

> 还在手写一个个表单？试试 **form-create**，通过 JSON 配置就能动态生成复杂的表单页面，搭配 Element Plus，效率和维护性直接拉满。

## 📖 前言

在日常开发中，表单是最常见的需求之一。但传统的手写表单方式存在几个痛点：

- **重复劳动**：每个表单都要写模板、校验、数据绑定
- **维护困难**：字段一多，模板和逻辑混杂在一起
- **动态需求**：根据用户角色或业务状态动态展示不同字段，实现起来很麻烦

而 `form-create` 正是为了解决这些问题而生——**通过 JSON 配置驱动表单生成**，让表单开发变得像写配置文件一样简单。

---

## 📦 什么是 form-create？

[form-create](https://github.com/xaboy/form-create) 是一个基于 Vue 3 的动态表单生成器，具有以下特点：

| 特性 | 说明 |
|------|------|
| 🚀 **JSON 驱动** | 通过 JSON 配置即可生成完整表单 |
| 🧩 **组件丰富** | 支持 input、select、datePicker、radio、checkbox 等 20+ 组件 |
| ✅ **内置校验** | 支持 Element Plus 校验规则，无需额外代码 |
| 🔗 **联动控制** | 支持字段之间的联动显示/隐藏 |
| 🎨 **可视化设计** | 提供 `@form-create/designer` 可视化拖拽设计器 |
| 📦 **按需加载** | 支持按需引入，减小打包体积 |

---

## 🔧 安装

### 1. 基础依赖

```bash
# Vue 3 项目（如果还没有）
npm create vite@latest my-form-app -- --template vue
cd my-form-app

# 安装 Element Plus
npm install element-plus

# 安装 form-create 核心库
npm install @form-create/element-ui
```

### 2. 安装可视化设计器（可选）

如果需要可视化拖拽设计表单，额外安装设计器：

```bash
npm install @form-create/designer
```

### 3. 本项目依赖一览

```json
{
  "dependencies": {
    "vue": "^3.5.25",
    "element-plus": "^2.5.0",
    "@form-create/element-ui": "^3.2.38",
    "@form-create/designer": "^3.4.0"
  }
}
```

---

## 🚀 快速上手

### 1️⃣ 注册插件

在 `main.js` 中注册 Element Plus 和 form-create：

```js
import { createApp } from 'vue'
import App from './App.vue'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

import FcDesigner from '@form-create/designer'

const app = createApp(App)

app.use(ElementPlus)
app.use(FcDesigner.formCreate)  // 注册 form-create 核心
app.use(FcDesigner)             // 注册设计器组件

app.mount('#app')
```

> 💡 `@form-create/designer` 内部包含了核心库，所以只需安装这一个包即可同时使用 `form-create` 和 `fc-designer`。

### 2️⃣ 基础用法 — 用 JSON 生成表单

```vue
<template>
  <form-create
    v-model="formData"
    :rule="rules"
    :option="options"
    @submit="onSubmit"
  />
</template>

<script setup>
import { ref, reactive } from 'vue'

const formData = ref({})

const rules = ref([
  {
    type: 'input',
    field: 'username',
    title: '用户名',
    value: '',
    props: { placeholder: '请输入用户名' },
    validate: [
      { required: true, message: '用户名不能为空', trigger: 'blur' }
    ]
  },
  {
    type: 'radio',
    field: 'gender',
    title: '性别',
    value: 'male',
    options: [
      { label: '男', value: 'male' },
      { label: '女', value: 'female' }
    ]
  }
])

const options = reactive({
  form: { labelPosition: 'right', labelWidth: '100px' },
  submitBtn: { show: true, text: '提交', type: 'primary' },
  resetBtn: { show: true, text: '重置' }
})

const onSubmit = (data) => {
  console.log('提交数据：', data)
}
</script>
```

### 3️⃣ 核心概念解析

form-create 的核心是三个配置项：

| 参数 | 类型 | 说明 |
|------|------|------|
| `v-model` | `object` | 表单数据双向绑定 |
| `:rule` | `array` | **表单字段规则**，定义有哪些字段、什么类型、校验规则 |
| `:option` | `object` | **表单全局配置**，如布局、按钮样式等 |

#### rule 配置项详解

```js
{
  type: 'input',       // 组件类型：input / select / datePicker / radio / checkbox / switch / textarea / inputNumber 等
  field: 'username',   // 字段名，对应表单数据的 key
  title: '用户名',      // 标签文本
  value: '',           // 默认值
  props: {             // 传递给组件的 props，如 placeholder、min、max 等
    placeholder: '请输入'
  },
  validate: [          // 校验规则，与 Element Plus 规则一致
    { required: true, message: '必填', trigger: 'blur' }
  ],
  options: [           // select / radio / checkbox 的选项
    { label: '选项1', value: '1' }
  ],
  control: [           // 联动规则（详见高级用法）
    { handle: (val) => val === 'a', rule: [...] }
  ]
}
```

---

## 🧠 进阶用法

### 🔄 字段联动

根据某个字段的值，动态显示/隐藏其他字段：

```js
{
  type: 'select',
  field: 'category',
  title: '分类',
  value: 'electronics',
  options: [
    { label: '电子产品', value: 'electronics' },
    { label: '服装', value: 'clothing' }
  ],
  control: [
    {
      handle: (val) => val === 'electronics',
      rule: [
        {
          type: 'input',
          field: 'brand',
          title: '品牌',
          props: { placeholder: '如：Apple, Samsung' }
        }
      ]
    },
    {
      handle: (val) => val === 'clothing',
      rule: [
        {
          type: 'input',
          field: 'size',
          title: '尺码',
          props: { placeholder: '如：M, L, XL' }
        }
      ]
    }
  ]
}
```

### 🧩 封装通用动态表单组件

在实际项目中，更推荐将 form-create 封装成一个通用组件：

```vue
<!-- DynamicForm.vue -->
<template>
  <form-create
    v-model="internalValue"
    :rule="rules"
    :option="mergedOptions"
    @submit="handleSubmit"
    @change="handleChange"
  />
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: Object,
  rules: { type: Array, required: true },
  options: { type: Object, default: () => ({}) }
})

const emit = defineEmits(['update:modelValue', 'submit', 'change'])

const internalValue = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

const mergedOptions = computed(() => ({
  form: { labelPosition: 'right', labelWidth: '120px', ...props.options.form },
  submitBtn: { show: true, text: '提交', type: 'primary', ...props.options.submitBtn },
  resetBtn: { show: true, text: '重置', ...props.options.resetBtn }
}))

const handleSubmit = (formData) => emit('submit', formData)
const handleChange = (field, value) => emit('change', field, value, internalValue.value)
</script>
```

使用方式：

```vue
<DynamicForm v-model="formData" :rules="rules" :options="options" @submit="onSubmit" />
```

### 🎨 可视化设计器

`@form-create/designer` 提供了拖拽式的可视化设计界面，无需写代码即可生成表单配置：

```vue
<template>
  <fc-designer ref="designer" height="98vh" />
</template>

<script setup>
import { ref } from 'vue'
const designer = ref(null)
</script>
```

设计器导出的 JSON 配置可以直接用在 `form-create` 组件中，实现 **设计 + 渲染分离**。

---

## 📁 项目结构

```
vue-form-create/
├── src/
│   ├── components/
│   │   ├── DynamicForm.vue      # 封装的通用动态表单组件
│   │   ├── UseBase.vue          # form-create 基础用法演示
│   │   └── UseDemo.vue          # 进阶用法（联动、封装组件）演示
│   ├── App.vue                  # 入口组件（fc-designer 设计器）
│   ├── main.js                  # 应用入口，注册插件
│   └── style.css                # 全局样式
├── index.html
├── package.json
└── vite.config.js
```

---

## 📚 API 速查

### form-create 组件 Props

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `v-model` | `object` | `{}` | 表单数据 |
| `rule` | `array` | `[]` | 表单生成规则 |
| `option` | `object` | `{}` | 表单配置项 |

### form-create 组件 Events

| Event | 参数 | 说明 |
|-------|------|------|
| `submit` | `(formData)` | 点击提交按钮时触发 |
| `change` | `(field, value)` | 字段值变化时触发 |

### 支持的组件类型

| type | 对应 Element Plus 组件 |
|------|----------------------|
| `input` | el-input |
| `textarea` | el-input (textarea) |
| `number` / `inputNumber` | el-input-number |
| `select` | el-select |
| `radio` | el-radio-group |
| `checkbox` | el-checkbox-group |
| `switch` | el-switch |
| `datePicker` | el-date-picker |
| `timePicker` | el-time-picker |
| `rate` | el-rate |
| `slider` | el-slider |
| `upload` | el-upload |

---

## 🎯 总结

form-create 的核心优势在于：

1. **JSON 配置即表单** — 学习成本低，维护成本更低
2. **与 Element Plus 深度集成** — 校验、样式、组件全部开箱即用
3. **支持可视化设计** — 非开发人员也能配置表单
4. **灵活可扩展** — 支持自定义组件、联动、封装复用

如果你还在为表单开发而烦恼，不妨试试 form-create，说不定会有惊喜 🎉

---

## 🔗 相关链接

- [form-create 官方文档](http://www.form-create.com/)
- [form-create GitHub](https://github.com/xaboy/form-create)
- [Element Plus 官方文档](https://element-plus.org/)
- [Vue 3 官方文档](https://vuejs.org/)