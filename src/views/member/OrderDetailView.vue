<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { orderApi } from '@/api/orderApi'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const order = ref(null)
const errorMessage = ref('')
const formatAmount = (amount) => `NT$ ${Number(amount).toLocaleString('zh-TW')}`
const formatDate = (date) => new Intl.DateTimeFormat('zh-TW', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(date))
const statusText = (status) => ({ pending: '待付款', paid: '已付款', cancelled: '已取消', shipped: '已出貨', completed: '已完成' }[String(status).toLowerCase()] || status)

const loadOrder = async () => {
  try {
    order.value = await orderApi.getOrder(route.params.id)
  } catch (error) {
    if (error.response?.status === 401) {
      authStore.clearUser()
      router.replace('/login')
      return
    }
    errorMessage.value = error.response?.status === 404 ? '找不到這筆訂單。' : '訂單資料暫時無法載入。'
  }
}

onMounted(loadOrder)
</script>

<template>
  <section class="detail-page ui-page" aria-labelledby="detail-title">
    <RouterLink class="back-link ui-back-link" to="/member/orders">← 返回我的訂單</RouterLink>
    <p v-if="errorMessage" class="error" role="alert">{{ errorMessage }}</p>
    <p v-else-if="!order" class="loading">正在載入訂單詳情…</p>
    <template v-else>
      <header class="detail-heading"><div><p class="eyebrow">ORDER #{{ order.id }}</p><h1 id="detail-title">訂單詳情</h1><p>{{ formatDate(order.orderDate) }}</p></div><b>{{ statusText(order.status) }}</b></header>
      <div class="detail-grid"><article class="items-card"><h2>訂購商品</h2><div v-for="item in order.items" :key="item.productId" class="item-row"><div><b>{{ item.productName }}</b><span>數量 {{ item.quantity }}</span></div><strong>{{ formatAmount(item.subtotal) }}</strong></div><div class="total-row"><span>訂單總額</span><strong>{{ formatAmount(order.totalAmount) }}</strong></div></article><aside class="info-card"><h2>訂單資訊</h2><dl><div><dt>付款方式</dt><dd>{{ order.paymentMethod }}</dd></div><div><dt>付款狀態</dt><dd>{{ statusText(order.status) }}</dd></div></dl></aside></div>
    </template>
  </section>
</template>

<style scoped>
.detail-page{width:min(100%,1040px);margin:0 auto;padding:clamp(42px,8vw,96px) clamp(20px,4vw,56px)}.back-link{display:inline-grid;min-height:46px;place-items:center;padding:0 16px;border-radius:14px;color:var(--soft-text);box-shadow:var(--soft-raised-small);font-size:.84rem;font-weight:800;text-decoration:none}.detail-heading{display:flex;justify-content:space-between;align-items:end;gap:24px;margin-top:36px}.detail-heading p,.detail-heading h1{margin:0}.eyebrow{color:var(--soft-accent);font-size:.72rem;font-weight:800;letter-spacing:.13em}.detail-heading h1{margin-top:12px;color:var(--soft-text);font-family:var(--soft-display);font-size:clamp(3rem,7vw,6rem);letter-spacing:-.08em;line-height:1}.detail-heading>div>p:last-child{margin-top:18px;color:var(--soft-muted)}.detail-heading>b{padding:9px 13px;border-radius:12px;color:var(--soft-accent);box-shadow:var(--soft-inset);font-size:.82rem}.detail-grid{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(250px,.6fr);gap:24px;margin-top:42px}.items-card,.info-card{padding:30px;border-radius:28px;box-shadow:var(--soft-raised)}h2{margin:0;color:var(--soft-text);font-family:var(--soft-display);font-size:1.5rem}.item-row{display:flex;justify-content:space-between;gap:16px;padding:22px 0;border-bottom:1px solid rgb(61 72 82 / .12)}.item-row b,.item-row span{display:block}.item-row b{color:var(--soft-text)}.item-row span{margin-top:6px;color:var(--soft-muted);font-size:.84rem}.item-row strong,.total-row strong{color:var(--soft-text)}.total-row{display:flex;justify-content:space-between;gap:16px;padding-top:23px;color:var(--soft-muted);font-weight:700}.total-row strong{font-size:1.2rem}dl{display:grid;gap:16px;margin:24px 0 0}dl div{display:grid;gap:7px;padding:15px 16px;border-radius:15px;box-shadow:var(--soft-inset)}dt{color:var(--soft-muted);font-size:.8rem;font-weight:700}dd{margin:0;color:var(--soft-text);font-weight:800}.loading,.error{margin-top:38px;font-weight:700}.loading{color:var(--soft-muted)}.error{color:#b15a6b}@media(max-width:700px){.detail-heading{align-items:start;flex-direction:column}.detail-grid{grid-template-columns:1fr}}@media(max-width:440px){.item-row{flex-direction:column}}
</style>
