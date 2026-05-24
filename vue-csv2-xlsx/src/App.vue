<template>
  <div class="p-8">
    <!-- Pinia Store 使用示例 -->
    <div class="mb-8 p-4 border rounded-lg bg-gray-50">
      <h2 class="text-xl font-bold mb-4">Pinia Store 持久化示例</h2>
      
      <!-- 用户信息显示 -->
      <div v-if="userStore.isLoggedIn" class="mb-4">
        <h3 class="text-lg font-semibold">用户信息</h3>
        <p>姓名: {{ userStore.name }}</p>
        <p>邮箱: {{ userStore.email }}</p>
        <p>登录次数: {{ userStore.loginCount }}</p>
        <p>最后登录: {{ userStore.lastLogin ? new Date(userStore.lastLogin).toLocaleString() : '从未登录' }}</p>
        
        <!-- 偏好设置 -->
        <div class="mt-4">
          <h4 class="font-semibold">偏好设置</h4>
          <p>主题: {{ userStore.preferences.theme }}</p>
          <p>语言: {{ userStore.preferences.language }}</p>
          <p>通知: {{ userStore.preferences.notifications ? '开启' : '关闭' }}</p>
        </div>
        
        <button @click="logout" class="mt-2 px-4 py-2 bg-red-500 text-white rounded">
          退出登录
        </button>
      </div>
      
      <!-- 登录表单 -->
      <div v-else class="mb-4">
        <h3 class="text-lg font-semibold mb-2">登录</h3>
        <input v-model="loginForm.name" placeholder="姓名" class="border p-2 rounded mb-2 w-full" />
        <input v-model="loginForm.email" placeholder="邮箱" class="border p-2 rounded mb-2 w-full" />
        <button @click="login" class="px-4 py-2 bg-blue-500 text-white rounded w-full">
          登录
        </button>
      </div>
      
      <!-- 偏好设置修改 -->
      <div class="mt-4">
        <h4 class="font-semibold mb-2">修改偏好设置</h4>
        <select v-model="preferencesForm.theme" class="border p-2 rounded mb-2 w-full">
          <option value="light">浅色主题</option>
          <option value="dark">深色主题</option>
        </select>
        <select v-model="preferencesForm.language" class="border p-2 rounded mb-2 w-full">
          <option value="zh-CN">中文</option>
          <option value="en-US">English</option>
        </select>
        <label class="flex items-center mb-2">
          <input type="checkbox" v-model="preferencesForm.notifications" class="mr-2" />
          启用通知
        </label>
        <button @click="updatePreferences" class="px-4 py-2 bg-green-500 text-white rounded w-full">
          更新偏好设置
        </button>
      </div>
    </div>

    <!-- 原始功能 -->
    <div class="p-4 border rounded-lg">
      <h2 class="text-xl font-bold mb-4">文件下载功能</h2>
      <DownloadButton :url="currentUrl" button-text="下载文件" />
    </div>
  </div>
</template>

<script setup>
import DownloadButton from './components/DownloadButton.vue'
import { useUserStore } from './stores/user'
import { ref, reactive } from 'vue'

const userStore = useUserStore()

const csvUrl = 'https://s3.xsmartanalysis.com/results/4b1657c9-5da1-46ad-8809-9bb5ca586f4c/%E7%BB%93%E6%9E%9C%E4%BF%9D%E5%AD%98%E8%A1%A8.csv'
const excelUrl = 'https://s3.xsmartanalysis.com/projects/1_%E5%BF%83%E8%84%8F%E7%97%85_20260401014305/new_result.xlsx'
const currentUrl = ref('https://s3.xsmartanalysis.com/results/4b1657c9-5da1-46ad-8809-9bb5ca586f4c/%E7%BB%93%E6%9E%9C%E4%BF%9D%E5%AD%98%E8%A1%A8.csv')

const loginForm = reactive({
  name: '',
  email: ''
})

const preferencesForm = reactive({
  theme: userStore.preferences.theme,
  language: userStore.preferences.language,
  notifications: userStore.preferences.notifications
})

const login = () => {
  if (loginForm.name && loginForm.email) {
    userStore.login(loginForm)
    loginForm.name = ''
    loginForm.email = ''
  }
}

const logout = () => {
  userStore.logout()
}

const updatePreferences = () => {
  userStore.updatePreferences(preferencesForm)
}
</script>
