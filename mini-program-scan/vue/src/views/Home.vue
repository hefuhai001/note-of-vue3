<template>
  <div style="padding: 20px; text-align: center;">
    <div v-if="!scanResult">
      <button @click="handleScan" :disabled="isLoading" style="padding: 12px 24px; font-size: 16px;">
        {{ isLoading ? '扫码中...' : '扫码' }}
      </button>
    </div>
    <div v-else>
      <h3>扫码结果</h3>
      <p style="word-break: break-all; background: #f5f5f5; padding: 10px; margin: 10px 0;">{{ scanResult }}</p>
      <button @click="scanResult = ''" style="padding: 10px 20px; background: #1890ff; color: white; border: none;">
        重新扫码
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const scanResult = ref('')
const isLoading = ref(false)

const handleScan = () => {
  isLoading.value = true
  if (typeof wx !== 'undefined' && wx.miniProgram) {
    wx.miniProgram.navigateTo({
      url: `/pages/scan/scan?callBackData=${encodeURIComponent('/')}&callbackUrl=${encodeURIComponent(window.location.href)}`
    })
  } else {
    setTimeout(() => {
      scanResult.value = 'MOCK_' + Date.now()
      isLoading.value = false
    }, 1000)
  }
}

onMounted(() => {
  const params = new URLSearchParams(window.location.search)
  const result = params.get('scan_result')
  const error = params.get('scan_error')
  
  if (result) {
    scanResult.value = decodeURIComponent(result)
    isLoading.value = false
    history.replaceState({}, '', location.pathname)
  } else if (error) {
    alert('扫码失败：' + decodeURIComponent(error))
    isLoading.value = false
    history.replaceState({}, '', location.pathname)
  }
})
</script>
