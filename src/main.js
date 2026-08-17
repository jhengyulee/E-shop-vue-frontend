import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './style.css'

const app = createApp(App)

// 先註冊全域狀態，再註冊頁面路由。
app.use(createPinia())
app.use(router)

app.mount('#app')
