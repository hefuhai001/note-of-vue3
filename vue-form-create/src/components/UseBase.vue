<template>
  <div class="app-container">
    <header class="app-header">
      <h1>🚀 Form-Create 动态表单演示</h1>
      <p>基于 Vue 3 + Element Plus + Form-Create</p>
    </header>

    <main class="main-content">
      <!-- 左侧：表单配置 -->
      <section class="config-panel">
        <h3>📋 表单配置 (JSON)</h3>
        <div class="json-editor">
          <pre>{{ JSON.stringify(formConfig, null, 2) }}</pre>
        </div>
        
        <div class="actions">
          <el-button type="primary" @click="addInput">➕ 添加输入框</el-button>
          <el-button type="success" @click="addSelect">➕ 添加下拉选择</el-button>
          <el-button type="warning" @click="addDate">➕ 添加日期选择</el-button>
          <el-button type="danger" @click="resetForm">🔄 重置</el-button>
        </div>
      </section>

      <!-- 右侧：动态表单 -->
      <section class="form-panel">
        <h3>📝 生成的表单</h3>
        
        <form-create
          v-model="formData"
          :rule="formConfig"
          :option="formOption"
          @submit="onSubmit"
        />
        
        <div class="form-data-preview">
          <h4>表单数据：</h4>
          <pre>{{ JSON.stringify(formData, null, 2) }}</pre>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

// 表单数据
const formData = ref({})

// 表单全局配置
const formOption = reactive({
  form: {
    labelPosition: 'right',
    labelWidth: '100px',
    size: 'default'
  },
  submitBtn: {
    show: true,
    text: '提交表单',
    type: 'primary'
  },
  resetBtn: {
    show: true,
    text: '重置'
  }
})

// 表单规则配置（核心）
const formConfig = ref([
  {
    type: 'input',
    field: 'username',
    title: '用户名',
    value: '',
    props: {
      placeholder: '请输入用户名'
    },
    validate: [
      { required: true, message: '用户名不能为空', trigger: 'blur' },
      { min: 3, max: 20, message: '长度在 3 到 20 个字符', trigger: 'blur' }
    ]
  },
  {
    type: 'input',
    field: 'email',
    title: '邮箱',
    props: {
      placeholder: '请输入邮箱'
    },
    validate: [
      { required: true, message: '请输入邮箱地址', trigger: 'blur' },
      { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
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
  },
  {
    type: 'checkbox',
    field: 'hobbies',
    title: '兴趣爱好',
    value: [],
    options: [
      { label: '阅读', value: 'reading' },
      { label: '运动', value: 'sports' },
      { label: '音乐', value: 'music' },
      { label: '旅行', value: 'travel' }
    ]
  }
])

// 添加输入框
const addInput = () => {
  const timestamp = Date.now()
  formConfig.value.push({
    type: 'input',
    field: `field_${timestamp}`,
    title: `字段 ${formConfig.value.length + 1}`,
    props: {
      placeholder: '请输入内容'
    }
  })
  ElMessage.success('已添加输入框')
}

// 添加下拉选择
const addSelect = () => {
  const timestamp = Date.now()
  formConfig.value.push({
    type: 'select',
    field: `select_${timestamp}`,
    title: '下拉选择',
    value: '',
    options: [
      { label: '选项 1', value: '1' },
      { label: '选项 2', value: '2' },
      { label: '选项 3', value: '3' }
    ],
    props: {
      placeholder: '请选择'
    }
  })
  ElMessage.success('已添加下拉选择')
}

// 添加日期选择
const addDate = () => {
  const timestamp = Date.now()
  formConfig.value.push({
    type: 'datePicker',
    field: `date_${timestamp}`,
    title: '日期',
    props: {
      type: 'date',
      placeholder: '选择日期',
      format: 'YYYY-MM-DD',
      valueFormat: 'YYYY-MM-DD'
    }
  })
  ElMessage.success('已添加日期选择')
}

// 重置表单
const resetForm = () => {
  formConfig.value = formConfig.value.slice(0, 4)
  formData.value = {}
  ElMessage.info('表单已重置')
}

// 提交处理
const onSubmit = (formData) => {
  console.log('表单提交数据：', formData)
  ElMessage.success('提交成功！请查看控制台')
}
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.app-header {
  text-align: center;
  color: white;
  margin-bottom: 30px;
}

.app-header h1 {
  font-size: 2.5rem;
  margin-bottom: 10px;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
}

.main-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  max-width: 1400px;
  margin: 0 auto;
}

.config-panel,
.form-panel {
  background: white;
  border-radius: 16px;
  padding: 25px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
}

.config-panel h3,
.form-panel h3 {
  color: #333;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #eee;
}

.json-editor {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 15px;
  height: 300px;
  overflow: auto;
  margin-bottom: 20px;
}

.json-editor pre {
  margin: 0;
  font-family: 'Courier New', monospace;
  font-size: 12px;
  line-height: 1.6;
  color: #2c3e50;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.form-data-preview {
  margin-top: 30px;
  padding: 20px;
  background: #f0f9ff;
  border-radius: 8px;
  border-left: 4px solid #1890ff;
}

.form-data-preview h4 {
  color: #1890ff;
  margin-bottom: 10px;
}

.form-data-preview pre {
  background: white;
  padding: 15px;
  border-radius: 6px;
  font-size: 12px;
  overflow-x: auto;
}

@media (max-width: 968px) {
  .main-content {
    grid-template-columns: 1fr;
  }
}
</style>