<script setup>
import { ref, computed, watch, useTemplateRef } from 'vue'
import { useWatermark } from '@/composables/useWatermark'

const {
  imageSrc,
  hasImage,
  watermarkText,
  fontSize,
  color,
  opacity,
  position,
  angle,
  loadImage,
  loadImageFromDrop,
  renderWatermark,
  download,
  reset
} = useWatermark()

const canvasRef = useTemplateRef('watermarkCanvas')
const fileInputRef = useTemplateRef('fileInput')
const isDragOver = ref(false)

const positionOptions = [
  { label: '左上', value: 'top-left' },
  { label: '上方居中', value: 'top-center' },
  { label: '右上', value: 'top-right' },
  { label: '居中', value: 'center' },
  { label: '左下', value: 'bottom-left' },
  { label: '下方居中', value: 'bottom-center' },
  { label: '右下', value: 'bottom-right' },
  { label: '平铺', value: 'tile' }
]

const previewDataUrl = ref(null)

function updatePreview() {
  if (!hasImage.value) {
    previewDataUrl.value = null
    return
  }
  const canvas = document.createElement('canvas')
  renderWatermark(canvas)
  previewDataUrl.value = canvas.toDataURL('image/png')
}

watch([watermarkText, fontSize, color, opacity, position, angle, imageSrc], () => {
  updatePreview()
})

function handleFileChange(e) {
  const file = e.target.files?.[0]
  if (file) {
    loadImage(file).then(() => updatePreview())
  }
}

function handleDrop(e) {
  e.preventDefault()
  isDragOver.value = false
  loadImageFromDrop(e.dataTransfer).then(() => updatePreview())
}

function handleDragOver(e) {
  e.preventDefault()
  isDragOver.value = true
}

function handleDragLeave() {
  isDragOver.value = false
}

function handleDownload() {
  download()
}

function handleReset() {
  reset()
  previewDataUrl.value = null
  if (fileInputRef.value) {
    fileInputRef.value.value = ''
  }
}

function triggerUpload() {
  fileInputRef.value?.click()
}
</script>

<template>
  <div class="photo-watermark">
    <h1 class="title">图片水印工具</h1>

    <div class="main-layout">
      <!-- 左侧：图片预览区 -->
      <div class="preview-section">
        <div
          class="upload-area"
          :class="{ 'drag-over': isDragOver, 'has-image': hasImage }"
          @drop="handleDrop"
          @dragover="handleDragOver"
          @dragleave="handleDragLeave"
          @click="triggerUpload"
        >
          <template v-if="!hasImage">
            <div class="upload-placeholder">
              <svg class="upload-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              <p>点击或拖拽图片到此处上传</p>
              <p class="hint">支持 JPG、PNG 等常见图片格式</p>
            </div>
          </template>
          <template v-else>
            <img :src="previewDataUrl || imageSrc" alt="预览" class="preview-image" />
          </template>
        </div>
        <input
          ref="fileInput"
          type="file"
          accept="image/*"
          class="file-input"
          @change="handleFileChange"
        />
      </div>

      <!-- 右侧：水印配置区 -->
      <div class="config-section">
        <div class="config-group">
          <label class="config-label">水印文字</label>
          <input v-model="watermarkText" type="text" class="config-input" placeholder="请输入水印文字" />
        </div>

        <div class="config-group">
          <label class="config-label">字体大小: {{ fontSize }}px</label>
          <input v-model.number="fontSize" type="range" min="12" max="120" step="1" class="config-range" />
        </div>

        <div class="config-group">
          <label class="config-label">水印颜色</label>
          <div class="color-picker-wrapper">
            <input v-model="color" type="color" class="config-color" />
            <span class="color-value">{{ color }}</span>
          </div>
        </div>

        <div class="config-group">
          <label class="config-label">透明度: {{ (opacity * 100).toFixed(0) }}%</label>
          <input v-model.number="opacity" type="range" min="0.05" max="1" step="0.05" class="config-range" />
        </div>

        <div class="config-group">
          <label class="config-label">旋转角度: {{ angle }}°</label>
          <input v-model.number="angle" type="range" min="-90" max="90" step="1" class="config-range" />
        </div>

        <div class="config-group">
          <label class="config-label">水印位置</label>
          <div class="position-grid">
            <button
              v-for="opt in positionOptions"
              :key="opt.value"
              class="position-btn"
              :class="{ active: position === opt.value }"
              @click="position = opt.value"
            >
              {{ opt.label }}
            </button>
          </div>
        </div>

        <div class="action-buttons">
          <button class="btn btn-primary" :disabled="!hasImage" @click="handleDownload">
            下载水印图片
          </button>
          <button class="btn btn-secondary" :disabled="!hasImage" @click="handleReset">
            重新上传
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.photo-watermark {
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px;
}

.title {
  text-align: center;
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 24px;
  color: #1a1a2e;
}

.main-layout {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

.preview-section {
  flex: 1;
  min-width: 0;
}

.upload-area {
  border: 2px dashed #d0d0d0;
  border-radius: 12px;
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  background: #fafafa;
  overflow: hidden;
}

.upload-area:hover {
  border-color: #4361ee;
  background: #f0f3ff;
}

.upload-area.drag-over {
  border-color: #4361ee;
  background: #e8ecff;
}

.upload-area.has-image {
  border-style: solid;
  border-color: #e0e0e0;
  cursor: default;
}

.upload-placeholder {
  text-align: center;
  color: #888;
}

.upload-icon {
  width: 48px;
  height: 48px;
  margin-bottom: 12px;
  color: #aaa;
}

.upload-placeholder p {
  margin: 4px 0;
}

.hint {
  font-size: 13px;
  color: #bbb;
}

.preview-image {
  max-width: 100%;
  max-height: 500px;
  object-fit: contain;
}

.file-input {
  display: none;
}

.config-section {
  width: 300px;
  flex-shrink: 0;
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #eee;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.config-group {
  margin-bottom: 16px;
}

.config-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 6px;
  color: #333;
}

.config-input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.config-input:focus {
  border-color: #4361ee;
}

.config-range {
  width: 100%;
  accent-color: #4361ee;
}

.color-picker-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
}

.config-color {
  width: 36px;
  height: 36px;
  border: 1px solid #ddd;
  border-radius: 8px;
  cursor: pointer;
  padding: 2px;
}

.color-value {
  font-size: 13px;
  color: #666;
  font-family: monospace;
}

.position-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}

.position-btn {
  padding: 6px 4px;
  font-size: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
  transition: all 0.15s;
  color: #555;
}

.position-btn:hover {
  border-color: #4361ee;
  color: #4361ee;
}

.position-btn.active {
  background: #4361ee;
  color: #fff;
  border-color: #4361ee;
}

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 20px;
}

.btn {
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-primary {
  background: #4361ee;
  color: #fff;
}

.btn-primary:hover:not(:disabled) {
  background: #3a56d4;
}

.btn-secondary {
  background: #f0f0f0;
  color: #555;
}

.btn-secondary:hover:not(:disabled) {
  background: #e0e0e0;
}

@media (max-width: 768px) {
  .main-layout {
    flex-direction: column;
  }

  .config-section {
    width: 100%;
  }
}
</style>
