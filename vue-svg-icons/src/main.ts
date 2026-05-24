// main.ts
import { createApp } from 'vue'
import App from './App.vue'

// 引入虚拟模块，注册所有图标
import 'virtual:svg-icons-register'

createApp(App).mount('#app')