import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes'

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

// 每次切換頁面時同步更新瀏覽器分頁標題。
router.beforeEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} | eShop` : 'eShop'
  return true
})

export default router
