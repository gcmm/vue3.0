import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import './assets/main.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue';
import { setupRouter } from './router';
import { createPinia } from "pinia";

// import { setupStore } from '@/store';
const app = createApp(App)
app.use(ElementPlus)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
app.use(router)

const pinia = createPinia();
async function setupApp() {
  // 挂载vuex状态管理
  app.use(pinia);
  // 挂载路由
  await setupRouter(app);
  app.mount('#app');
}
setupApp();
