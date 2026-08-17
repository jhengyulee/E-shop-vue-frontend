import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { authApi } from '@/api/authApi'

export const useAuthStore = defineStore('auth', () => {
  // Session 是登入依據；Pinia 只保存前端顯示需要的會員資料。
  const user = ref(null)
  const isAuthenticated = computed(() => user.value !== null)

  const setUser = (userData) => {
    user.value = userData
  }

  const clearUser = () => {
    user.value = null
  }

  const loadCurrentUser = async () => {
    try {
      user.value = await authApi.getCurrentUser()
    } catch {
      // 未登入或 Session 過期時，維持訪客狀態即可。
      user.value = null
    }
  }

  return { user, isAuthenticated, setUser, clearUser, loadCurrentUser }
})
