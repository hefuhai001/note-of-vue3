// vite.config.ts
import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import {createSvgIconsPlugin} from 'vite-plugin-svg-icons'
import path from 'path'

export default defineConfig({
    plugins: [
        vue(),
        createSvgIconsPlugin({
            iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
            symbolId: 'icon-[name]',

            // 关键配置：使用 SVGO 自动处理 fill 属性
            svgoOptions: {
                plugins: [
                    {
                        name: 'removeAttrs',
                        params: {
                            // 移除 fill 属性（除了 none）
                            attrs: ['fill'],
                        },
                    },
                    // 或者使用以下配置将 fill 替换为 currentColor
                    // {
                    //   name: 'addAttributesToSVGElement',
                    //   params: {
                    //     attributes: [{ fill: 'currentColor' }],
                    //   },
                    // },
                ],
            },
        }),
    ],
})