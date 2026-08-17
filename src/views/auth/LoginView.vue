<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { authApi } from '@/api/authApi'
import { useCartStore } from '@/stores/cart'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const cartStore = useCartStore()
const authStore = useAuthStore()
const form = reactive({ username: '', password: '' })
const isSubmitting = ref(false)
const errorMessage = ref('')

const login = async () => {
  errorMessage.value = ''
  isSubmitting.value = true
  try {
    // 帳密驗證成功後，先完成登入流程；購物車同步不應阻擋使用者登入。
    const user = await authApi.login(form)
    authStore.setUser(user)
  } catch (error) {
    errorMessage.value = error.response?.data?.message || '登入失敗，請確認帳號與密碼。'
    isSubmitting.value = false
    return
  }

  try {
    // 同步成功後清除訪客資料，往後改由後端購物車提供資料。
    await cartStore.mergeGuestCart()
  } catch (error) {
    console.warn('訪客購物車同步失敗：', error)
    // 即使同步個別商品失敗，仍切換至會員的後端購物車。
    await cartStore.loadMemberCart()
  } finally {
    isSubmitting.value = false
  }

  router.push('/cart')
}
</script>

<template>
  <section class="auth-page ui-auth-page" aria-labelledby="login-title">
    <div class="auth-card">
      <p class="eyebrow">WELCOME BACK</p>
      <h1 id="login-title">登入後，<br><span>繼續選擇。</span></h1>
      <p class="intro">你的訪客購物車會在登入後同步到會員帳號。</p>
      <form @submit.prevent="login">
        <label>帳號<input v-model.trim="form.username" required autocomplete="username" placeholder="輸入帳號"></label>
        <label>密碼<input v-model="form.password" required type="password" autocomplete="current-password" placeholder="輸入密碼"></label>
        <p v-if="errorMessage" class="error" role="alert">{{ errorMessage }}</p>
        <button :disabled="isSubmitting" type="submit">{{ isSubmitting ? '登入中…' : '登入並繼續結帳' }} →</button>
      </form>
      <p class="switch">還沒有帳號？<RouterLink to="/register">建立會員帳號</RouterLink></p>
    </div>
  </section>
</template>

<style scoped>
.auth-page{display:grid;min-height:70svh;place-items:center;padding:clamp(40px,7vw,92px) 20px}.auth-card{width:min(100%,520px);padding:clamp(30px,6vw,60px);border-radius:32px;box-shadow:var(--soft-raised)}.eyebrow{margin:0 0 18px;color:var(--soft-accent);font-size:.72rem;font-weight:700;letter-spacing:.12em}h1,p{margin:0}h1{color:var(--soft-text);font-family:var(--soft-display);font-size:clamp(2.7rem,5vw,4.8rem);font-weight:800;letter-spacing:-.075em;line-height:1.02}h1 span{color:var(--soft-accent)}.intro{margin-top:23px;color:var(--soft-muted);line-height:1.7}form{display:grid;gap:20px;margin-top:34px}label{display:grid;gap:9px;color:var(--soft-text);font-size:.86rem;font-weight:700}input{width:100%;min-height:54px;padding:14px 16px;border:0;border-radius:16px;color:var(--soft-text);background:var(--soft-bg);box-shadow:var(--soft-inset);outline:none}input:focus{box-shadow:var(--soft-inset-deep)}button{min-height:54px;margin-top:6px;border:0;border-radius:16px;color:#fff;background:var(--soft-accent);box-shadow:7px 7px 14px rgb(108 99 255 / .3),-7px -7px 14px rgb(255 255 255 / .35);font-weight:700;cursor:pointer}button:disabled{opacity:.65;cursor:not-allowed}.error{color:#b15a6b;font-size:.88rem;font-weight:700}.switch{margin-top:26px;color:var(--soft-muted);font-size:.9rem;text-align:center}.switch a{color:var(--soft-accent);font-weight:700}
</style>
