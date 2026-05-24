<!-- components/SvgIcon.vue -->
<template>
  <svg
      :class="['svg-icon', spin && 'svg-icon-spin']"
      :style="iconStyle"
      aria-hidden="true"
  >
    <use :href="symbolId" :fill="color" />
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  // 图标名称（assets/icons 目录下的文件名，不含扩展名）
  name: string
  // 前缀
  prefix?: string
  // 颜色
  color?: string
  // 尺寸
  size?: number | string
  // 是否旋转
  spin?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  prefix: 'icon',
  color: 'currentColor',
  size: 16,
  spin: false,
})

const symbolId = computed(() => `#${props.prefix}-${props.name}`)

const iconStyle = computed(() => {
  const { size } = props
  const s = typeof size === 'number' ? `${size}px` : size
  return {
    width: s,
    height: s,
  }
})
</script>

<style scoped>
.svg-icon {
  display: inline-block;
  overflow: hidden;
  vertical-align: -0.15em;
  fill: currentColor;
  transition: all 0.3s;
}

.svg-icon-spin {
  animation: rotate 1s linear infinite;
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>