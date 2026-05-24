<template>
  <view class="camera-page">
    <button type="primary" @click="takePhoto" :disabled="isProcessing">
      {{ isProcessing ? '处理中...' : '拍照加水印' }}
    </button>

    <view v-if="watermarkImage" class="result">
      <image :src="watermarkImage" mode="widthFix" class="result-image" />
      <button type="primary" @click="saveImage" class="save-btn">保存到相册</button>
    </view>

    <canvas
      canvas-id="watermarkCanvas"
      :style="{ width: canvasWidth + 'px', height: canvasHeight + 'px', position: 'fixed', left: '-9999px' }"
    />
  </view>
</template>

<script>
export default {
  data() {
    return {
      isProcessing: false,
      watermarkImage: '',
      canvasWidth: 300,
      canvasHeight: 400
    }
  },
  methods: {
    takePhoto() {
      uni.chooseMedia({
        count: 1,
        mediaType: ['image'],
        sourceType: ['camera'],
        success: (res) => {
          const tempFilePath = res.tempFiles[0].tempFilePath
          this.addWatermark(tempFilePath)
        },
        fail: (err) => {
          console.log('拍照失败：', err)
        }
      })
    },

    addWatermark(imagePath) {
      this.isProcessing = true
      const query = uni.createSelectorQuery().in(this)
      query.select('#watermarkCanvas').fields({ node: true, size: true }).exec((res) => {
        if (!res[0]) {
          this.addWatermarkFallback(imagePath)
          return
        }
        const canvas = res[0].node
        const ctx = canvas.getContext('2d')

        uni.getImageInfo({
          src: imagePath,
          success: (info) => {
            const dpr = uni.getSystemInfoSync().pixelRatio
            this.canvasWidth = info.width
            this.canvasHeight = info.height
            canvas.width = info.width * dpr
            canvas.height = info.height * dpr
            ctx.scale(dpr, dpr)

            const img = canvas.createImage()
            img.onload = () => {
              ctx.drawImage(img, 0, 0, info.width, info.height)
              this.drawWatermarkText(ctx, info.width, info.height)
              setTimeout(() => {
                uni.canvasToTempFilePath({
                  canvas,
                  success: (result) => {
                    this.watermarkImage = result.tempFilePath
                    this.isProcessing = false
                  },
                  fail: () => {
                    this.isProcessing = false
                  }
                })
              }, 300)
            }
            img.src = imagePath
          },
          fail: () => {
            this.isProcessing = false
          }
        })
      })
    },

    addWatermarkFallback(imagePath) {
      const ctx = uni.createCanvasContext('watermarkCanvas', this)
      uni.getImageInfo({
        src: imagePath,
        success: (info) => {
          this.canvasWidth = info.width
          this.canvasHeight = info.height
          ctx.drawImage(imagePath, 0, 0, info.width, info.height)
          this.drawWatermarkTextOld(ctx, info.width, info.height)
          ctx.draw(false, () => {
            setTimeout(() => {
              uni.canvasToTempFilePath({
                canvasId: 'watermarkCanvas',
                success: (result) => {
                  this.watermarkImage = result.tempFilePath
                  this.isProcessing = false
                },
                fail: () => {
                  this.isProcessing = false
                }
              })
            }, 300)
          })
        },
        fail: () => {
          this.isProcessing = false
        }
      })
    },

    drawWatermarkText(ctx, width, height) {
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
    },

    drawWatermarkTextOld(ctx, width, height) {
      const fontSize = Math.max(14, Math.floor(width / 25))
      const now = new Date()
      const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
      const labelStr = 'mini-program-watermark'

      ctx.setFontSize(fontSize)
      ctx.setFillStyle('rgba(255, 255, 255, 0.7)')
      ctx.setTextAlign('right')

      const padding = fontSize
      const x = width - padding
      const y = height - padding

      ctx.fillText(timeStr, x, y - fontSize * 1.4)
      ctx.fillText(labelStr, x, y)
    },

    saveImage() {
      uni.saveImageToPhotosAlbum({
        filePath: this.watermarkImage,
        success: () => {
          uni.showToast({ title: '已保存', icon: 'success' })
        },
        fail: (err) => {
          if (err.errMsg.includes('auth deny')) {
            uni.showModal({
              title: '提示',
              content: '需要相册权限才能保存，是否前往设置开启？',
              success: (res) => {
                if (res.confirm) {
                  uni.openSetting()
                }
              }
            })
          }
        }
      })
    }
  }
}
</script>

<style>
.camera-page {
  padding: 40rpx;
}

.result {
  margin-top: 40rpx;
}

.result-image {
  width: 100%;
}

.save-btn {
  margin-top: 30rpx;
}
</style>
