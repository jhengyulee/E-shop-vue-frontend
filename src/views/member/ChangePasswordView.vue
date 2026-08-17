<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { authApi } from '@/api/authApi'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const form = reactive({ currentPassword: '', newPassword: '', confirmPassword: '' })
const isSubmitting = ref(false)
const message = ref('')
const errorMessage = ref('')

const changePassword = async () => {
  message.value = ''
  errorMessage.value = ''

  if (form.newPassword.length < 6) {
    errorMessage.value = '新密碼至少需要 6 個字元。'
    return
  }
  if (form.newPassword !== form.confirmPassword) {
    errorMessage.value = '兩次輸入的新密碼不一致。'
    return
  }

  isSubmitting.value = true
  try {
    await authApi.changePassword({
      currentPassword: form.currentPassword,
      newPassword: form.newPassword
    })
    form.currentPassword = ''
    form.newPassword = ''
    form.confirmPassword = ''
    message.value = '密碼已更新。'
  } catch (error) {
    if (error.response?.status === 401) {
      authStore.clearUser()
      router.replace('/login')
      return
    }
    errorMessage.value = error.response?.data?.message || '密碼更新失敗，請確認目前密碼。'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section class="password-page ui-auth-page" aria-labelledby="password-title">
    <form class="password-card" @submit.prevent="changePassword">
      <p class="eyebrow">SECURITY SETTINGS</p>
      <h1 id="password-title">修改密碼</h1>
      <p class="intro">為了帳號安全，請先驗證你的目前密碼。</p>

      <label>目前密碼<input v-model="form.currentPassword" required type="password" autocomplete="current-password"></label>
      <label>新密碼<input v-model="form.newPassword" required type="password" minlength="6" maxlength="100" autocomplete="new-password" placeholder="至少 6 個字元"></label>
      <label>確認新密碼<input v-model="form.confirmPassword" required type="password" minlength="6" maxlength="100" autocomplete="new-password"></label>

      <p v-if="message" class="message" role="status">{{ message }}</p>
      <p v-if="errorMessage" class="error" role="alert">{{ errorMessage }}</p>
      <button :disabled="isSubmitting" type="submit">{{ isSubmitting ? '更新中…' : '更新密碼' }} →</button>
      <RouterLink class="back-link ui-back-link" to="/member">← 返回會員中心</RouterLink>
    </form>
  </section>
</template>

<style scoped>
.password-page{display:grid;min-height:70svh;place-items:center;padding:clamp(40px,7vw,92px) 20px}.password-card{display:grid;width:min(100%,560px);gap:18px;padding:clamp(30px,6vw,60px);border-radius:32px;box-shadow:var(--soft-raised)}.eyebrow,.intro,h1,p{margin:0}.eyebrow{color:var(--soft-accent);font-size:.72rem;font-weight:700;letter-spacing:.12em}h1{color:var(--soft-text);font-family:var(--soft-display);font-size:clamp(2.7rem,5vw,4.6rem);letter-spacing:-.075em;line-height:1}.intro{margin-bottom:12px;color:var(--soft-muted);line-height:1.7}label{display:grid;gap:8px;color:var(--soft-text);font-size:.84rem;font-weight:700}input{width:100%;min-height:52px;padding:13px 16px;border:0;border-radius:16px;color:var(--soft-text);background:var(--soft-bg);box-shadow:var(--soft-inset);outline:none}input:focus{box-shadow:var(--soft-inset-deep)}.message{color:#287e71;font-size:.9rem;font-weight:700}.error{color:#b15a6b;font-size:.9rem;font-weight:700}button{min-height:54px;margin-top:8px;border:0;border-radius:16px;color:#fff;background:var(--soft-accent);box-shadow:7px 7px 14px rgb(108 99 255 / .3),-7px -7px 14px rgb(255 255 255 / .35);font-weight:700;cursor:pointer}button:disabled{opacity:.65;cursor:not-allowed}.back-link{margin-top:5px;color:var(--soft-muted);font-size:.86rem;font-weight:700;text-align:center;text-decoration:none}.back-link:hover{color:var(--soft-accent)}
</style>
