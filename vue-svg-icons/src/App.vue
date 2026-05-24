<!-- App.vue -->
<template>
  <div class="demo-container">
    <h1>🎨 Vite SVG Icons 动态演示</h1>

    <!-- 基础使用 -->
    <section class="demo-section">
      <h2>基础用法</h2>
      <div class="icon-row">
        <SvgIcon name='deadline' :size="32" color="#409eff"/>
        <SvgIcon name='download' :size="32" color="#67c23a"/>
        <SvgIcon name='extend' :size="32" color="#e6a23c"/>
        <SvgIcon name='goback' :size="32" color="#f56c6c"/>
      </div>
    </section>


    <!-- 动态列表渲染 -->
    <section class="demo-section">
      <h2>动态列表（v-for）</h2>
      <div class="icon-grid">
        <div
            v-for="item in menuItems"
            :key="item.name"
            class="icon-card"
            :class="{ active: activeItem === item.name }"
            @click="activeItem = item.name"
        >
          <SvgIcon
              :name="item.icon"
              :size="28"
              :color="activeItem === item.name ? '#409eff' : '#666'"
          />
          <span class="icon-label">{{ item.label }}</span>
        </div>
      </div>
    </section>

    <!-- 加载状态 -->
    <section class="demo-section">
      <h2>加载动画</h2>
      <div class="loading-demo">
        <SvgIcon name="share" :size="40" spin color="#409eff"/>
        <span>加载中...</span>
      </div>
    </section>

    <!-- 主题切换 -->
    <section class="demo-section">
      <h2>主题色切换</h2>
      <div class="theme-switcher">
        <button
            v-for="theme in themes"
            :key="theme.color"
            :style="{ background: theme.color }"
            class="theme-btn"
            @click="currentTheme = theme.color"
        >
          <SvgIcon
              v-if="currentTheme === theme.color"
              name="check"
              :size="16"
              color="white"
          />
        </button>
      </div>
      <div class="theme-preview" :style="{ color: currentTheme }">
        <SvgIcon name="download" :size="64" :color="currentTheme"/>
        <p>当前主题色</p>
      </div>
    </section>

    <!-- 动态切换 -->
    <section class="demo-section">
      <h2>动态切换（带控制面板）</h2>
      <DynamicIcon
          initial-icon="download"
          :size="48"
          show-controls
          clickable
          @click="handleIconClick"
          @change="handleIconChange"
          ref="dynamicIconRef"
      />
    </section>

    <!-- 程序化控制 -->
    <section class="demo-section">
      <h2>程序化控制</h2>
      <div class="control-panel">
        <button @click="dynamicIconRef?.setIcon('extend')">切换为爱心</button>
        <button @click="dynamicIconRef?.setIcon('layout')">切换为星星</button>
        <button @click="dynamicIconRef?.setColor('#ff6b6b')">变红</button>
        <button @click="dynamicIconRef?.setColor('#4ecdc4')">变青</button>
        <button @click="dynamicIconRef?.toggleSpin()">切换旋转</button>
      </div>
    </section>

  </div>
</template>

<script setup lang="ts">
import {ref} from 'vue'
import SvgIcon from './components/SvgIcon.vue'
import DynamicIcon from './components/DynamicIcon.vue'

const dynamicIconRef = ref<InstanceType<typeof DynamicIcon>>()

const activeItem = ref('home')
const currentTheme = ref('#409eff')

const menuItems = [
  {name: 'deadline', icon: 'deadline', label: '首页'},
  {name: 'download', icon: 'download', label: '用户'},
  {name: 'extend', icon: 'extend', label: '设置'},
  {name: 'goback', icon: 'goback', label: '收藏'},
  {name: 'hint', icon: 'hint', label: '搜索'},
  {name: 'layout', icon: 'layout', label: '通知'},
]

const themes = [
  {name: 'blue', color: '#409eff'},
  {name: 'green', color: '#67c23a'},
  {name: 'orange', color: '#e6a23c'},
  {name: 'red', color: '#f56c6c'},
  {name: 'purple', color: '#9b59b6'},
]

const handleIconClick = (icon: string) => {
  console.log('点击了图标:', icon)
}

const handleIconChange = (icon: string) => {
  console.log('图标切换为:', icon)
}
</script>

<style scoped>
.demo-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 40px;
}

.demo-section {
  margin-bottom: 40px;
  padding: 24px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

h2 {
  margin-top: 0;
  color: #666;
  font-size: 18px;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 2px solid #eee;
}

.icon-row {
  display: flex;
  gap: 24px;
  align-items: center;
  justify-content: center;
}

.icon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 16px;
}

.icon-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  border: 2px solid transparent;
}

.icon-card:hover {
  background: #f5f7fa;
}

.icon-card.active {
  background: #ecf5ff;
  border-color: #409eff;
}

.icon-label {
  font-size: 14px;
  color: #666;
}

.loading-demo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: #666;
}

.theme-switcher {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-bottom: 20px;
}

.theme-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 3px solid transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.theme-btn:hover {
  transform: scale(1.1);
}

.theme-btn:has(.svg-icon) {
  border-color: #333;
}

.theme-preview {
  text-align: center;
  padding: 20px;
  border-radius: 8px;
  background: #f5f7fa;
  transition: all 0.3s;
}

.control-panel {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
}

.control-panel button {
  padding: 8px 16px;
  border: 1px solid #dcdfe6;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
}

.control-panel button:hover {
  background: #409eff;
  color: white;
  border-color: #409eff;
}
</style>