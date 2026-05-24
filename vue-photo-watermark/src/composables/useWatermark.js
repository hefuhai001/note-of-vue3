import { ref, shallowRef, computed, watch } from 'vue'

export function useWatermark(options = {}) {
  const {
    defaultText = '水印文字',
    defaultFontSize = 24,
    defaultColor = '#ffffff',
    defaultOpacity = 0.3,
    defaultPosition = 'center',
    defaultAngle = -30
  } = options

  const imageSrc = shallowRef(null)
  const imageEl = shallowRef(null)

  const watermarkText = ref(defaultText)
  const fontSize = ref(defaultFontSize)
  const color = ref(defaultColor)
  const opacity = ref(defaultOpacity)
  const position = ref(defaultPosition)
  const angle = ref(defaultAngle)

  const hasImage = computed(() => imageSrc.value !== null)

  function loadImage(file) {
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const img = new Image()
        img.onload = () => {
          imageEl.value = img
          imageSrc.value = e.target.result
          resolve()
        }
        img.src = e.target.result
      }
      reader.readAsDataURL(file)
    })
  }

  function loadImageFromDrop(dataTransfer) {
    const file = dataTransfer.files?.[0]
    if (file && file.type.startsWith('image/')) {
      return loadImage(file)
    }
    return Promise.reject(new Error('请拖入图片文件'))
  }

  function getWatermarkPosition(imgWidth, imgHeight, textWidth, textHeight) {
    const padding = 20
    const positions = {
      'top-left': { x: padding, y: padding + textHeight },
      'top-center': { x: (imgWidth - textWidth) / 2, y: padding + textHeight },
      'top-right': { x: imgWidth - textWidth - padding, y: padding + textHeight },
      'center': { x: (imgWidth - textWidth) / 2, y: (imgHeight + textHeight) / 2 },
      'bottom-left': { x: padding, y: imgHeight - padding },
      'bottom-center': { x: (imgWidth - textWidth) / 2, y: imgHeight - padding },
      'bottom-right': { x: imgWidth - textWidth - padding, y: imgHeight - padding },
      'tile': null
    }
    return positions[position.value] || positions.center
  }

  function renderWatermark(canvas) {
    if (!imageEl.value) return

    const img = imageEl.value
    canvas.width = img.naturalWidth
    canvas.height = img.naturalHeight

    const ctx = canvas.getContext('2d')
    ctx.drawImage(img, 0, 0)

    if (!watermarkText.value.trim()) return

    ctx.globalAlpha = opacity.value
    ctx.fillStyle = color.value
    ctx.font = `${fontSize.value}px sans-serif`
    ctx.textBaseline = 'bottom'

    const textMetrics = ctx.measureText(watermarkText.value)
    const textWidth = textMetrics.width
    const textHeight = fontSize.value

    if (position.value === 'tile') {
      const angleRad = (angle.value * Math.PI) / 180
      ctx.save()
      ctx.translate(canvas.width / 2, canvas.height / 2)
      ctx.rotate(angleRad)

      const diagonal = Math.sqrt(canvas.width ** 2 + canvas.height ** 2)
      const stepX = textWidth + 80
      const stepY = textHeight + 60

      for (let y = -diagonal; y < diagonal; y += stepY) {
        for (let x = -diagonal; x < diagonal; x += stepX) {
          ctx.fillText(watermarkText.value, x, y)
        }
      }
      ctx.restore()
    } else {
      const pos = getWatermarkPosition(canvas.width, canvas.height, textWidth, textHeight)
      const angleRad = (angle.value * Math.PI) / 180
      ctx.save()
      ctx.translate(pos.x + textWidth / 2, pos.y - textHeight / 2)
      ctx.rotate(angleRad)
      ctx.fillText(watermarkText.value, -textWidth / 2, textHeight / 2)
      ctx.restore()
    }

    ctx.globalAlpha = 1
  }

  function download(fileName = 'watermarked-image.png') {
    const canvas = document.createElement('canvas')
    renderWatermark(canvas)
    const link = document.createElement('a')
    link.download = fileName
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  function reset() {
    imageSrc.value = null
    imageEl.value = null
  }

  return {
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
  }
}
