// utils/iconLoader.ts
/**
 * 动态导入图标（用于异步加载场景）
 */
export const loadIcon = async (name: string): Promise<string> => {
    try {
        // 动态导入单个图标
        const module = await import(`@/assets/icons/${name}.svg?raw`)
        return module.default
    } catch (error) {
        console.error(`Failed to load icon: ${name}`, error)
        return ''
    }
}

/**
 * 获取所有图标名称（基于虚拟模块）
 */
export const getAllIcons = (): string[] => {
    // 通过虚拟模块获取所有图标ID
    const modules = import.meta.glob('@/assets/icons/**/*.svg', {eager: true})
    // @ts-ignore
    return Object.keys(modules).map(path => {
        const match = path.match(/\/([^/]+)\.svg$/)
        return match ? match[1] : ''
    }).filter(Boolean)
}