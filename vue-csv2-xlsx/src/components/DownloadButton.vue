<template>
    <button @click="showDownloadDialog" :disabled="isLoading || !url"
        class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 ease-in-out transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
        :class="buttonClass" :style="buttonStyle">
        <svg v-if="!isLoading" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        <svg v-else class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
            </path>
        </svg>
        {{ buttonText }}
    </button>

    <!-- 下载格式选择弹窗 -->
    <div v-if="showDialog" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        @click.self="closeDialog">
        <div class="bg-white rounded-xl shadow-2xl max-w-md w-full mx-4 transform transition-all">
            <div class="p-6">
                <h3 class="text-xl font-semibold text-gray-900 mb-3">选择下载格式</h3>
                <p class="text-gray-600 mb-5">
                    原始文件类型：<strong class="text-blue-600">{{ originalFileType.toUpperCase() }}</strong>
                </p>

                <div class="space-y-3 mb-6">
                    <button @click="downloadAs(originalFileType)"
                        class="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition duration-200">
                        下载原始 {{ originalFileType.toUpperCase() }} 文件
                    </button>

                    <button @click="downloadAs(targetFileType)"
                        class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition duration-200">
                        转换为 {{ targetFileType.toUpperCase() }} 格式
                    </button>
                </div>

                <button @click="closeDialog"
                    class="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition duration-200">
                    取消
                </button>
            </div>
        </div>
    </div>

    <div v-if="errorMessage"
        class="fixed bottom-4 right-4 z-50 p-3 bg-red-50 border border-red-200 rounded-lg shadow-lg">
        <p class="text-red-700 text-sm flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            {{ errorMessage }}
        </p>
    </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import * as XLSX from 'xlsx'

// 接收外部传入的 props
const props = defineProps({
    url: {
        type: String,
        required: true,
        validator: (value) => {
            return value && (value.endsWith('.csv') || value.endsWith('.xlsx') || value.endsWith('.xls'))
        }
    },
    buttonText: {
        type: String,
        default: '下载文件'
    },
    buttonClass: {
        type: String,
        default: ''
    },
    buttonStyle: {
        type: Object,
        default: () => ({})
    }
})

// 响应式状态
const isLoading = ref(false)
const errorMessage = ref('')
const showDialog = ref(false)
const originalFileType = ref('') // 'csv' 或 'xlsx'
const targetFileType = ref('') // 转换后的格式
let cachedFileData = null // 缓存文件数据
let cachedFileBlob = null // 缓存原始 Blob
let cachedUrl = null // 缓存 URL，用于检测 URL 变化

// 自动隐藏错误消息
let errorTimeout = null
const showError = (message) => {
    errorMessage.value = message
    if (errorTimeout) clearTimeout(errorTimeout)
    errorTimeout = setTimeout(() => {
        errorMessage.value = ''
    }, 5000)
}

/**
 * 重置缓存（当 URL 改变时）
 */
const resetCache = () => {
    cachedFileData = null
    cachedFileBlob = null
    cachedUrl = null
}

/**
 * 监听 URL 变化，重置缓存
 */
watch(() => props.url, (newUrl, oldUrl) => {
    if (newUrl !== oldUrl) {
        resetCache()
    }
})

/**
 * 获取文件扩展名
 */
const getFileType = (url) => {
    if (!url) return null
    const ext = url.split('.').pop().toLowerCase()
    if (ext === 'csv') return 'csv'
    if (ext === 'xlsx' || ext === 'xls') return 'xlsx'
    return null
}

/**
 * 获取文件数据
 */
const fetchFileData = async () => {
    // 检查 URL 是否变化，如果变化则清除缓存
    if (cachedUrl !== props.url) {
        resetCache()
        cachedUrl = props.url
    }

    if (cachedFileData !== null) {
        return { data: cachedFileData, blob: cachedFileBlob }
    }

    const response = await fetch(props.url)

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const blob = await response.blob()
    const fileType = getFileType(props.url)

    let data = null
    if (fileType === 'csv') {
        data = await blob.text()
    } else if (fileType === 'xlsx') {
        // 读取为 ArrayBuffer
        data = await blob.arrayBuffer()
    }

    cachedFileData = data
    cachedFileBlob = blob

    return { data, blob }
}

/**
 * 将 CSV 文本解析为二维数组
 */
const parseCSV = (csvText) => {
    const rows = []
    const lines = csvText.split(/\r?\n/)
    if (lines.length === 0) return rows

    const parseRow = (line) => {
        const result = []
        let current = ''
        let inQuotes = false
        let i = 0

        while (i < line.length) {
            const char = line[i]
            if (char === '"') {
                if (inQuotes && line[i + 1] === '"') {
                    current += '"'
                    i++
                } else {
                    inQuotes = !inQuotes
                }
            } else if (char === ',' && !inQuotes) {
                result.push(current.trim())
                current = ''
            } else {
                current += char
            }
            i++
        }
        result.push(current.trim())
        return result
    }

    for (const line of lines) {
        if (line.trim() === '') continue
        rows.push(parseRow(line))
    }

    return rows
}

/**
 * 将二维数组转换为 CSV 字符串
 */
const arrayToCSV = (data) => {
    return data.map(row =>
        row.map(cell => {
            // 处理包含逗号或引号的单元格
            if (typeof cell === 'string' && (cell.includes(',') || cell.includes('"'))) {
                return `"${cell.replace(/"/g, '""')}"`
            }
            return cell
        }).join(',')
    ).join('\n')
}

/**
 * 将二维数组转换为 Excel 并下载
 */
const downloadAsExcel = (data, filename) => {
    const worksheet = XLSX.utils.aoa_to_sheet(data)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1')
    XLSX.writeFile(workbook, filename)
}

/**
 * 将 CSV 转换为 Excel
 */
const convertCSVToExcel = async (csvText, filename) => {
    const parsedData = parseCSV(csvText)
    if (parsedData.length === 0) {
        throw new Error('CSV 解析失败，没有有效数据')
    }
    downloadAsExcel(parsedData, filename)
}

/**
 * 将 Excel 转换为 CSV
 */
const convertExcelToCSV = async (arrayBuffer, filename) => {
    // 读取 Excel 文件
    const workbook = XLSX.read(arrayBuffer, { type: 'array' })
    const firstSheet = workbook.Sheets[workbook.SheetNames[0]]
    const data = XLSX.utils.sheet_to_json(firstSheet, { header: 1, defval: '' })

    if (!data || data.length === 0) {
        throw new Error('Excel 解析失败，没有有效数据')
    }

    // 转换为 CSV
    const csvContent = arrayToCSV(data)
    const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' })

    // 下载 CSV
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.href = url
    link.setAttribute('download', filename)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
}

/**
 * 显示下载格式选择弹窗
 */
const showDownloadDialog = async () => {
    if (!props.url) {
        showError('请提供文件 URL')
        return
    }

    try {
        isLoading.value = true
        await fetchFileData()

        // 检测原始文件类型
        const type = getFileType(props.url)
        if (!type) {
            throw new Error('不支持的文件类型，仅支持 .csv 或 .xlsx 文件')
        }

        originalFileType.value = type
        targetFileType.value = type === 'csv' ? 'xlsx' : 'csv'
        showDialog.value = true

    } catch (error) {
        console.error('加载失败:', error)
        showError(`加载失败: ${error.message}`)
    } finally {
        isLoading.value = false
    }
}

/**
 * 下载指定格式的文件
 */
const downloadAs = async (type) => {
    showDialog.value = false
    isLoading.value = true

    try {
        const { data, blob } = await fetchFileData()
        const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-')

        if (type === originalFileType.value) {
            // 下载原始格式
            const originalType = originalFileType.value
            const filename = `${originalType}_${timestamp}.${originalType}`

            if (originalType === 'csv') {
                const downloadBlob = new Blob([data], { type: 'text/csv;charset=utf-8;' })
                const link = document.createElement('a')
                const url = URL.createObjectURL(downloadBlob)
                link.href = url
                link.download = filename
                document.body.appendChild(link)
                link.click()
                document.body.removeChild(link)
                URL.revokeObjectURL(url)
            } else {
                // 下载原始 Excel
                const link = document.createElement('a')
                const url = URL.createObjectURL(blob)
                link.href = url
                link.download = filename
                document.body.appendChild(link)
                link.click()
                document.body.removeChild(link)
                URL.revokeObjectURL(url)
            }

        } else {
            // 转换格式并下载
            const targetType = targetFileType.value
            const filename = `${targetType}_${timestamp}.${targetType}`

            if (originalFileType.value === 'csv' && targetType === 'xlsx') {
                await convertCSVToExcel(data, filename)
            } else if (originalFileType.value === 'xlsx' && targetType === 'csv') {
                await convertExcelToCSV(data, filename)
            }
        }

    } catch (error) {
        console.error('下载失败:', error)
        showError(`下载失败: ${error.message}`)
    } finally {
        isLoading.value = false
    }
}

/**
 * 关闭弹窗
 */
const closeDialog = () => {
    showDialog.value = false
}
</script>