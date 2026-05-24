// types/svg.d.ts
declare module 'virtual:svg-icons-register' {
    // 虚拟模块，无需实际导出
}

declare module '*.svg?raw' {
    const content: string
    export default content
}

// 图标名称类型提示（可选，用于自动补全）
type IconName =
    | 'deadline'
    | 'download'
    | 'extend'
    | 'goback'
    | 'hint'
    | 'layout'
    | 'link'
    | 'menu'
    | 'redirect'
    | 'share'
