<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { authApi } from '@/api/authApi'

const router = useRouter()
const profile = reactive({ username: '', email: '', phone: '', role: '' })
const isLoading = ref(true)
const isSubmitting = ref(false)
const message = ref('')
const errorMessage = ref('')

const loadProfile = async () => {
  try {
    Object.assign(profile, await authApi.getProfile())
  } catch {
    router.replace('/login')
  } finally {
    isLoading.value = false
  }
}

const saveProfile = async () => {
  message.value = ''
  errorMessage.value = ''
  isSubmitting.value = true
  try {
    const updatedProfile = await authApi.updateProfile({ email: profile.email, phone: profile.phone })
    Object.assign(profile, updatedProfile)
    message.value = '會員資料已更新。'
  } catch (error) {
    errorMessage.value = error.response?.data?.message || '更新失敗，請稍後再試。'
  } finally {
    isSubmitting.value = false
  }
}

onMounted(loadProfile)
</script>

<template>
  <section class="profile-page ui-auth-page" aria-labelledby="profile-title">
    <div v-if="isLoading" class="profile-card loading">資料載入中…</div>
    <form v-else class="profile-card" @submit.prevent="saveProfile">
      <p class="eyebrow">MEMBER CENTER</p>
      <h1 id="profile-title">會員中心</h1>
      <p class="intro">查看帳號資訊並管理聯絡資料。</p>

      <label>帳號<input :value="profile.username" readonly aria-readonly="true"></label>
      <label>Email<input v-model.trim="profile.email" required type="email" autocomplete="email"></label>
      <label>電話<input v-model.trim="profile.phone" maxlength="20" autocomplete="tel" placeholder="0912345678"></label>
      <p v-if="message" class="message" role="status">{{ message }}</p>
      <p v-if="errorMessage" class="error" role="alert">{{ errorMessage }}</p>
      <button :disabled="isSubmitting" type="submit">{{ isSubmitting ? '儲存中…' : '儲存變更' }} →</button>
    </form>
  </section>
</template>

<style scoped>
.profile-page{display:grid;min-height:70svh;place-items:center;padding:clamp(40px,7vw,92px) 20px}.profile-card{display:grid;width:min(100%,560px);gap:18px;padding:clamp(30px,6vw,60px);border-radius:32px;box-shadow:var(--soft-raised)}.loading{place-items:center;color:var(--soft-muted);font-weight:700}.eyebrow,.intro,h1,p{margin:0}.eyebrow{color:var(--soft-accent);font-size:.72rem;font-weight:700;letter-spacing:.12em}h1{color:var(--soft-text);font-family:var(--soft-display);font-size:clamp(2.7rem,5vw,4.6rem);letter-spacing:-.075em;line-height:1} .intro{margin-bottom:12px;color:var(--soft-muted)}label{display:grid;gap:8px;color:var(--soft-text);font-size:.84rem;font-weight:700}input{width:100%;min-height:52px;padding:13px 16px;border:0;border-radius:16px;color:var(--soft-text);background:var(--soft-bg);box-shadow:var(--soft-inset);outline:none}input:focus{box-shadow:var(--soft-inset-deep)}input[readonly]{color:var(--soft-muted);cursor:not-allowed}.message{color:#287e71;font-size:.9rem;font-weight:700}.error{color:#b15a6b;font-size:.9rem;font-weight:700}button{min-height:54px;margin-top:8px;border:0;border-radius:16px;color:#fff;background:var(--soft-accent);box-shadow:7px 7px 14px rgb(108 99 255 / .3),-7px -7px 14px rgb(255 255 255 / .35);font-weight:700;cursor:pointer}button:disabled{opacity:.65;cursor:not-allowed}
</style>
