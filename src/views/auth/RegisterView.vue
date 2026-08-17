<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { authApi } from '@/api/authApi'

const router = useRouter()
const form = reactive({ username: '', email: '', phone: '', password: '', confirmPassword: '' })
const isSubmitting = ref(false)
const errorMessage = ref('')

const register = async () => {
  errorMessage.value = ''
  if (form.password !== form.confirmPassword) {
    errorMessage.value = '兩次輸入的密碼不一致。'
    return
  }
  isSubmitting.value = true
  try {
    await authApi.register({ username: form.username, email: form.email, phone: form.phone, password: form.password })
    router.push('/login')
  } catch (error) {
    errorMessage.value = error.response?.data?.message || '註冊失敗，請檢查輸入資料。'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section class="auth-page ui-auth-page" aria-labelledby="register-title">
    <div class="auth-card">
      <p class="eyebrow">NEW MEMBER</p>
      <h1 id="register-title">建立帳號，<br><span>安心結帳。</span></h1>
      <form @submit.prevent="register">
        <label>帳號<input v-model.trim="form.username" required maxlength="50" autocomplete="username" placeholder="最多 50 個字元"></label>
        <label>Email<input v-model.trim="form.email" required type="email" autocomplete="email" placeholder="name@example.com"></label>
        <label>電話（選填）<input v-model.trim="form.phone" maxlength="20" autocomplete="tel" placeholder="0912345678"></label>
        <label>密碼<input v-model="form.password" required minlength="6" type="password" autocomplete="new-password" placeholder="至少 6 個字元"></label>
        <label>確認密碼<input v-model="form.confirmPassword" required minlength="6" type="password" autocomplete="new-password" placeholder="再次輸入密碼"></label>
        <p v-if="errorMessage" class="error" role="alert">{{ errorMessage }}</p>
        <button :disabled="isSubmitting" type="submit">{{ isSubmitting ? '註冊中…' : '建立會員帳號' }} →</button>
      </form>
      <p class="switch">已經有帳號？<RouterLink to="/login">前往登入</RouterLink></p>
    </div>
  </section>
</template>

<style scoped>
.auth-page{display:grid;min-height:70svh;place-items:center;padding:clamp(40px,7vw,92px) 20px}.auth-card{width:min(100%,560px);padding:clamp(30px,6vw,60px);border-radius:32px;box-shadow:var(--soft-raised)}.eyebrow{margin:0 0 18px;color:var(--soft-accent);font-size:.72rem;font-weight:700;letter-spacing:.12em}h1,p{margin:0}h1{color:var(--soft-text);font-family:var(--soft-display);font-size:clamp(2.5rem,4.7vw,4.5rem);font-weight:800;letter-spacing:-.075em;line-height:1.02}h1 span{color:var(--soft-accent)}form{display:grid;gap:17px;margin-top:34px}label{display:grid;gap:8px;color:var(--soft-text);font-size:.84rem;font-weight:700}input{width:100%;min-height:52px;padding:13px 16px;border:0;border-radius:16px;color:var(--soft-text);background:var(--soft-bg);box-shadow:var(--soft-inset);outline:none}input:focus{box-shadow:var(--soft-inset-deep)}button{min-height:54px;margin-top:8px;border:0;border-radius:16px;color:#fff;background:var(--soft-accent);box-shadow:7px 7px 14px rgb(108 99 255 / .3),-7px -7px 14px rgb(255 255 255 / .35);font-weight:700;cursor:pointer}button:disabled{opacity:.65;cursor:not-allowed}.error{color:#b15a6b;font-size:.88rem;font-weight:700}.switch{margin-top:26px;color:var(--soft-muted);font-size:.9rem;text-align:center}.switch a{color:var(--soft-accent);font-weight:700}
</style>
