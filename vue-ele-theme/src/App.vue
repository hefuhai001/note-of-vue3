<template>
  <div class="app-container">
    <!-- 主题切换按钮 -->
    <div class="theme-toggle">
      <ThemeToggle />
    </div>

    <!-- 示例内容 -->
    <div class="demo-content">
      <el-card>
        <template #header>
          <div class="card-header">
            <span>Element Plus 暗黑主题示例</span>
          </div>
        </template>

        <el-button type="primary">主要按钮</el-button>
        <el-button type="success">成功按钮</el-button>
        <el-button type="warning">警告按钮</el-button>
        <el-button type="danger">危险按钮</el-button>

        <el-divider />

        <el-alert title="这是一个提示" type="info" show-icon />

        <el-divider />

        <el-select v-model="selectedValue" placeholder="请选择">
          <el-option label="选项1" value="1" />
          <el-option label="选项2" value="2" />
          <el-option label="选项3" value="3" />
        </el-select>

        <el-divider />

        <el-table :data="tableData" style="width: 100%">
          <el-table-column prop="date" label="日期" width="180" />
          <el-table-column prop="name" label="姓名" width="180" />
          <el-table-column prop="address" label="地址" />
        </el-table>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ThemeToggle from './components/ThemeToggle.vue'

const selectedValue = ref('')
const tableData = ref([
  {
    date: '2024-01-01',
    name: '张三',
    address: '上海市普陀区金沙江路 1518 弄'
  },
  {
    date: '2024-01-02',
    name: '李四',
    address: '上海市普陀区金沙江路 1517 弄'
  },
  {
    date: '2024-01-03',
    name: '王五',
    address: '上海市普陀区金沙江路 1519 弄'
  }
])
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  padding: 20px;
}

.theme-toggle {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
}

.demo-content {
  max-width: 1200px;
  margin: 60px auto 0;
}
</style>