<template>
  <div class="camera-page">
    <div v-if="!capturedImage">
      <div class="video-container">
        <video ref="videoRef" autoplay playsinline class="video"></video>
      </div>
      <button @click="capture" :disabled="!stream" class="btn btn-primary">
        {{ stream ? '拍照' : '正在打开摄像头...' }}
      </button>
      <button @click="pickFile" class="btn">从相册选择</button>
      <input ref="fileInputRef" type="file" accept="image/*" style="display:none" @change="onFileChange" />
    </div>

    <div v-else class="result">
      <img :src="capturedImage" class="result-image" />
      <button @click="download" class="btn btn-primary">保存图片</button>
      <button @click="reset" class="btn">重新拍照</button>
    </div>

    <canvas ref="canvasRef" style="display:none"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const videoRef = ref(null)
const canvasRef = ref(null)
const fileInputRef = ref(null)
const stream = ref(null)
const capturedImage = ref('')

onMounted(async () => {
  try {
    stream.value = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } }
    })
    videoRef.value.srcObject = stream.value
  } catch (err) {
    console.log('摄像头打开失败：', err)
    stream.value = null
  }
})

onBeforeUnmount(() => {
  stopStream()
})

function stopStream() {
  if (stream.value) {
    stream.value.getTracks().forEach(t => t.stop())
    stream.value = null
  }
}

function capture() {
  const video = videoRef.value
  const canvas = canvasRef.value
  canvas.width = video.videoWidth
  canvas.height = video.videoHeight
  const ctx = canvas.getContext('2d')
  ctx.drawImage(video, 0, 0)
  drawWatermark(ctx, canvas.width, canvas.height)
  capturedImage.value = canvas.toDataURL('image/jpeg', 0.9)
  stopStream()
}

function pickFile() {
  fileInputRef.value.click()
}

function onFileChange(e) {
  const file = e.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (ev) => {
    const img = new Image()
    img.onload = () => {
      const canvas = canvasRef.value
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0)
      drawWatermark(ctx, canvas.width, canvas.height)
      capturedImage.value = canvas.toDataURL('image/jpeg', 0.9)
    }
    img.src = ev.target.result
  }
  reader.readAsDataURL(file)
}

function drawWatermark(ctx, width, height) {
  const fontSize = Math.max(14, Math.floor(width / 25))
  const now = new Date()
  const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  const labelStr = 'mini-program-watermark'

  ctx.font = `${fontSize}px sans-serif`
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)'
  ctx.textAlign = 'right'

  const padding = fontSize
  const x = width - padding
  const y = height - padding

  ctx.fillText(timeStr, x, y - fontSize * 1.4)
  ctx.fillText(labelStr, x, y)
}

function download() {
  const a = document.createElement('a')
  a.href = capturedImage.value
  a.download = `watermark_${Date.now()}.jpg`
  a.click()
}

function reset() {
  capturedImage.value = ''
  onMounted(async () => {
    try {
      stream.value = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } }
      })
      videoRef.value.srcObject = stream.value
    } catch (err) {
      stream.value = null
    }
  })
  // Re-open camera
  navigator.mediaDevices.getUserMedia({
    video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } }
  }).then(s => {
    stream.value = s
    videoRef.value.srcObject = s
  }).catch(() => {
    stream.value = null
  })
}
</script>

<style scoped>
.camera-page {
  padding: 20px;
  max-width: 600px;
  margin: 0 auto;
}

.video-container {
  width: 100%;
  margin-bottom: 16px;
}

.video {
  width: 100%;
  border-radius: 8px;
  background: #000;
}

.btn {
  display: block;
  width: 100%;
  padding: 12px;
  margin-top: 10px;
  font-size: 16px;
  border: 1px solid #ddd;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
}

.btn-primary {
  background: #07c160;
  color: #fff;
  border-color: #07c160;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.result-image {
  width: 100%;
  border-radius: 8px;
}
</style>
