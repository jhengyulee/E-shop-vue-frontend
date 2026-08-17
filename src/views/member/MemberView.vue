<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { authApi } from '@/api/authApi'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const profile = ref(null)
const errorMessage = ref('')

const loadProfile = async () => {
  try {
    profile.value = await authApi.getProfile()
  } catch (error) {
    if (error.response?.status === 401) {
      authStore.clearUser()
      router.replace('/login')
      return
    }
    errorMessage.value = '會員資料暫時無法載入，請稍後再試。'
  }
}

onMounted(loadProfile)
</script>

<template>
  <section class="member-page ui-page" aria-labelledby="member-title">
    <div class="member-heading">
      <p class="eyebrow">MEMBER CENTER</p>
      <h1 id="member-title">你好，<span>{{ profile?.username || '會員' }}</span></h1>
      <p>在這裡管理你的帳號與購物資料。</p>
    </div>

    <p v-if="errorMessage" class="error" role="alert">{{ errorMessage }}</p>
    <div v-else-if="profile" class="member-grid">
      <article class="profile-card">
        <div class="avatar" aria-hidden="true">{{ profile.username.slice(0, 1).toUpperCase() }}</div>
        <div>
          <p class="member-name">{{ profile.username }}</p>
          <p class="member-role">{{ profile.role }}</p>
        </div>
        <dl>
          <div><dt>會員編號</dt><dd>#{{ profile.userId }}</dd></div>
          <div><dt>Email</dt><dd>{{ profile.email }}</dd></div>
          <div><dt>聯絡電話</dt><dd>{{ profile.phone || '尚未設定' }}</dd></div>
        </dl>
      </article>

      <nav class="member-actions" aria-label="會員中心功能">
        <RouterLink to="/profile">
          <span class="action-number">01</span>
          <span><b>基本資料</b><small>更新 Email 與聯絡電話</small></span>
          <i aria-hidden="true">→</i>
        </RouterLink>
        <RouterLink to="/member/password">
          <span class="action-number">02</span>
          <span><b>修改密碼</b><small>更新帳號登入密碼</small></span>
          <i aria-hidden="true">→</i>
        </RouterLink>
        <RouterLink to="/member/addresses">
          <span class="action-number">03</span>
          <span><b>收件地址</b><small>管理常用收件資訊</small></span>
          <i aria-hidden="true">→</i>
        </RouterLink>
        <RouterLink to="/member/orders">
          <span class="action-number">04</span>
          <span><b>我的訂單</b><small>查看訂單與商品明細</small></span>
          <i aria-hidden="true">→</i>
        </RouterLink>
      </nav>
    </div>
    <p v-else class="loading">正在載入會員資料…</p>
  </section>
</template>

<style scoped>
.member-page{width:min(100%,1120px);margin:0 auto;padding:clamp(42px,8vw,96px) clamp(20px,4vw,56px)}.member-heading{max-width:660px}.eyebrow,.member-heading h1,.member-heading p{margin:0}.eyebrow{color:var(--soft-accent);font-size:.72rem;font-weight:800;letter-spacing:.13em}.member-heading h1{margin-top:12px;color:var(--soft-text);font-family:var(--soft-display);font-size:clamp(3rem,7vw,6rem);font-weight:800;letter-spacing:-.08em;line-height:1}.member-heading h1 span{color:var(--soft-accent)}.member-heading>p:last-child{margin-top:20px;color:var(--soft-muted);line-height:1.7}.member-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(270px,.65fr);gap:clamp(26px,5vw,56px);margin-top:54px}.profile-card,.member-actions{padding:clamp(26px,4vw,42px);border-radius:32px;box-shadow:var(--soft-raised)}.profile-card{display:grid;grid-template-columns:auto 1fr;gap:20px}.avatar{display:grid;width:68px;height:68px;place-items:center;border-radius:22px;color:white;background:var(--soft-accent);box-shadow:7px 7px 14px rgb(108 99 255 / .28),-7px -7px 14px rgb(255 255 255 / .35);font-family:var(--soft-display);font-size:1.8rem;font-weight:800}.member-name,.member-role{margin:0}.member-name{padding-top:8px;color:var(--soft-text);font-size:1.25rem;font-weight:800}.member-role{margin-top:4px;color:var(--soft-muted);font-size:.76rem;font-weight:800;letter-spacing:.08em}dl{grid-column:1/-1;display:grid;gap:13px;margin:16px 0 0}dl div{display:flex;justify-content:space-between;gap:20px;padding:16px 18px;border-radius:16px;box-shadow:var(--soft-inset)}dt{color:var(--soft-muted);font-size:.82rem;font-weight:700}dd{margin:0;color:var(--soft-text);font-size:.9rem;font-weight:800;overflow-wrap:anywhere}.member-actions{display:grid;align-content:start;padding:14px}.member-actions a{display:grid;grid-template-columns:auto 1fr auto;gap:16px;align-items:center;min-height:112px;padding:20px;border-radius:22px;color:var(--soft-text);text-decoration:none;transition:transform 300ms ease-out,box-shadow 300ms ease-out}.member-actions a:hover{transform:translateY(-1px);box-shadow:var(--soft-raised-small)}.action-number{display:grid;width:40px;height:40px;place-items:center;border-radius:14px;color:var(--soft-accent);box-shadow:var(--soft-inset);font-size:.78rem;font-weight:800}.member-actions b,.member-actions small{display:block}.member-actions b{font-size:1rem}.member-actions small{margin-top:6px;color:var(--soft-muted);font-size:.78rem;line-height:1.4}.member-actions i{color:var(--soft-accent);font-size:1.3rem;font-style:normal}.loading,.error{margin-top:46px;color:var(--soft-muted);font-weight:700}.error{color:#b15a6b}@media(max-width:760px){.member-grid{grid-template-columns:1fr;margin-top:38px}}@media(max-width:460px){dl div{display:grid;gap:6px}}
</style>
