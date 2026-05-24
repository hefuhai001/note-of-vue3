<template>
  <view></view>
</template>

<script>
export default {
  data() {
    return {
      scanData: {},
      isScanning: false
    }
  },
  onLoad(data) {
    console.log('scan.vue 接收参数:', data)
    this.scanData = data
  },
  onShow() {
    if (!this.isScanning) {
      this.isScanning = true
      this.startScan()
    }
  },
  methods: {
    startScan() {
      uni.scanCode({
        scanType: ['qrCode', 'barCode'],
        onlyFromCamera: false,
        success: (res) => {
          console.log('扫码成功：', res.result)
          this.handleScanSuccess(res.result)
        },
        fail: (err) => {
          console.log('扫码失败：', err)
          this.handleScanFail(err.errMsg || 'scan_failed')
        }
      })
    },
    handleScanSuccess(result) {
      const mainUrl = 'http://localhost:5174'
      const callBackData = decodeURIComponent(this.scanData.callBackData || '/')
      const targetUrl = mainUrl + callBackData + '?scan_result=' + encodeURIComponent(result) + '&t=' + Date.now()
      console.log('扫码成功，跳转URL：', targetUrl)
      
      const pages = getCurrentPages()
      const indexPage = pages.find(p => p.route === 'pages/index/index')
      if (indexPage) {
        indexPage.$vm.showUrl = targetUrl
      }
      uni.navigateBack({
        delta: 1
      })
    },
    handleScanFail(errorMsg) {
      const mainUrl = 'http://localhost:5174'
      const callbackUrl = decodeURIComponent(this.scanData.callbackUrl || mainUrl)
      const separator = callbackUrl.includes('?') ? '&' : '?'
      const targetUrl = `${callbackUrl}${separator}scan_error=${encodeURIComponent(errorMsg)}&t=${Date.now()}`
      console.log('扫码失败，跳转URL：', targetUrl)
      
      const pages = getCurrentPages()
      const indexPage = pages.find(p => p.route === 'pages/index/index')
      if (indexPage) {
        indexPage.$vm.showUrl = targetUrl
      }
      uni.navigateBack({
        delta: 1
      })
    }
  }
}
</script>