import { createApp } from 'vue'
import App from './App.vue'

// Element Plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

// Form-Create
import FcDesigner from '@form-create/designer';

const app = createApp(App)

app.use(ElementPlus)
app.use(FcDesigner.formCreate);
app.use(FcDesigner);

app.mount('#app')