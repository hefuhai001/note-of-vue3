<template>
    <el-switch v-model="isDark" inline-prompt :active-icon="Moon" :inactive-icon="Sunny" @change="toggleTheme" />
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Sunny, Moon } from '@element-plus/icons-vue'

const isDark = ref(false)

// 初始化时读取本地存储的主题设置
onMounted(() => {
    const savedTheme = localStorage.getItem('dark')
    if (savedTheme === 'true') {
        isDark.value = true
        document.documentElement.classList.add('dark')
    }
})

// 切换主题
const toggleTheme = (value) => {
    if (value) {
        document.documentElement.classList.add('dark')
        localStorage.setItem('dark', true)
    } else {
        document.documentElement.classList.remove('dark')
        localStorage.setItem('dark', false)
    }
}
</script>