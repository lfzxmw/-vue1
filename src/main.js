import { createApp } from 'vue'
import App from './App.vue'
import '@/assets/less/index.less'
import router from './router' // 引入路由
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

// 引入element-plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

// createApp(App).mount('#app')
const app = createApp(App)
app.use(router)
app.use(ElementPlus)
app.mount('#app')

// 引入element-plus图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}