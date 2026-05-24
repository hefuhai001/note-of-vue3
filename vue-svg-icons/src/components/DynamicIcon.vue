<!-- components/DynamicIcon.vue -->
<template>
  <div class="dynamic-icon-wrapper">
    <SvgIcon
        :name="currentIcon"
        :size="size"
        :color="currentColor"
        :spin="spin"
        @click="handleClick"
        :class="{ 'cursor-pointer': clickable }"
    />

    <!-- 动态切换演示 -->
    <div v-if="showControls" class="icon-controls">
      <select v-model="currentIcon" class="icon-select">
        <option v-for="icon in availableIcons" :key="icon" :value="icon">
          {{ icon }}
        </option>
      </select>

      <input
          type="color"
          v-model="currentColor"
          class="color-picker"
          title="选择颜色"
      />

      <button @click="spin = !spin" :class="['btn', { active: spin }]">
        {{ spin ? '停止' : '旋转' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import {ref} from 'vue'
import SvgIcon from './SvgIcon.vue'

// 自动获取所有可用图标（开发时可用，生产环境建议硬编码）
const availableIcons = ref([
  'deadline',
  'download',
  'extend',
  'goback',
  'hint',
  'layout',
  'link',
  'menu',
  'redirect',
  'share',
])

interface Props {
  initialIcon?: string
  size?: number | string
  color?: string
  showControls?: boolean
  clickable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  initialIcon: 'home',
  size: 24,
  color: '#333',
  showControls: false,
  clickable: false,
})

const currentIcon = ref(props.initialIcon)
const currentColor = ref(props.color)
const spin = ref(false)

const emit = defineEmits<{
  (e: 'click', icon: string): void
  (e: 'change', icon: string): void
}>()

const handleClick = () => {
  if (props.clickable) {
    emit('click', currentIcon.value)
  }
}

// 暴露方法供父组件调用
defineExpose({
  setIcon: (name: string) => {
    currentIcon.value = name
    emit('change', name)
  },
  setColor: (color: string) => {
    currentColor.value = color
  },
  toggleSpin: () => {
    spin.value = !spin.value
  }
})
</script>

<style scoped>
.dynamic-icon-wrapper {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.cursor-pointer {
  cursor: pointer;
}

.icon-controls {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 12px;
  background: #f5f5f5;
  border-radius: 8px;
  margin-top: 8px;
}

.icon-select {
  padding: 6px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  background: white;
  cursor: pointer;
  font-size: 14px;
}

.color-picker {
  width: 40px;
  height: 32px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn {
  padding: 6px 12px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.btn:hover {
  background: #e0e0e0;
}

.btn.active {
  background: #007bff;
  color: white;
  border-color: #007bff;
}
</style>