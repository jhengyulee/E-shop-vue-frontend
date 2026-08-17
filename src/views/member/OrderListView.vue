<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { orderApi } from '@/api/orderApi'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const orders = ref([])
const currentPage = ref(0)
const totalPages = ref(0)
const isLoading = ref(true)
const errorMessage = ref('')

const formatAmount = (amount) => `NT$ ${Number(amount).toLocaleString('zh-TW')}`
const formatDate = (date) => new Intl.DateTimeFormat('zh-TW', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(date))
const statusText = (status) => ({ pending: '待付款', paid: '已付款', cancelled: '已取消', shipped: '已出貨', completed: '已完成' }[String(status).toLowerCase()] || status)

const loadOrders = async (page = 0) => {
  isLoading.value = true
  errorMessage.value = ''
  try {
    const result = await orderApi.getOrders({ page, size: 10 })
    orders.value = result.content
    currentPage.value = result.page
    totalPages.value = result.totalPages
  } catch (error) {
    if (error.response?.status === 401) {
      authStore.clearUser()
      router.replace('/login')
      return
    }
    errorMessage.value = '訂單資料暫時無法載入，請稍後再試。'
  } finally {
    isLoading.value = false
  }
}

onMounted(loadOrders)
</script>

<template>
  <section class="orders-page ui-page" aria-labelledby="orders-title">
    <header>
      <p class="eyebrow">ORDER HISTORY</p>
      <h1 id="orders-title">我的訂單</h1>
      <p>查看每筆訂單的商品與付款狀態。</p>
      <RouterLink class="back-link ui-back-link" to="/member">← 會員中心</RouterLink>
    </header>

    <p v-if="errorMessage" class="error" role="alert">{{ errorMessage }}</p>
    <p v-else-if="isLoading" class="loading">正在載入訂單…</p>
    <div v-else-if="orders.length" class="order-list">
      <RouterLink v-for="order in orders" :key="order.id" class="order-card" :to="`/member/orders/${order.id}`">
        <div class="order-card__head">
          <span>ORDER #{{ order.id }}</span>
          <b>{{ statusText(order.status) }}</b>
        </div>
        <p>{{ formatDate(order.orderDate) }}</p>
        <div class="order-card__body"><span>{{ order.items.length }} 項商品・{{ order.paymentMethod }}</span><strong>{{ formatAmount(order.totalAmount) }}</strong></div>
        <small>查看訂單詳情 →</small>
      </RouterLink>
    </div>
    <div v-else class="empty-state"><p>目前還沒有訂單紀錄。</p><RouterLink to="/products">開始選購商品 →</RouterLink></div>

    <nav v-if="totalPages > 1" class="pagination" aria-label="訂單分頁">
      <button :disabled="currentPage === 0" type="button" @click="loadOrders(currentPage - 1)">← 上一頁</button>
      <span>{{ currentPage + 1 }} / {{ totalPages }}</span>
      <button :disabled="currentPage === totalPages - 1" type="button" @click="loadOrders(currentPage + 1)">下一頁 →</button>
    </nav>
  </section>
</template>

<style scoped>
.orders-page{width:min(100%,1040px);margin:0 auto;padding:clamp(42px,8vw,96px) clamp(20px,4vw,56px)}header p,header h1{margin:0}.eyebrow{color:var(--soft-accent);font-size:.72rem;font-weight:800;letter-spacing:.13em}h1{margin-top:12px!important;color:var(--soft-text);font-family:var(--soft-display);font-size:clamp(3rem,7vw,6rem);letter-spacing:-.08em;line-height:1}header>p:last-of-type{margin-top:18px;color:var(--soft-muted);line-height:1.7}.back-link{display:inline-grid;min-height:46px;place-items:center;margin-top:26px;padding:0 16px;border-radius:14px;color:var(--soft-text);box-shadow:var(--soft-raised-small);font-size:.84rem;font-weight:800;text-decoration:none}.order-list{display:grid;gap:18px;margin-top:40px}.order-card{display:grid;gap:13px;padding:26px 28px;border-radius:26px;color:var(--soft-text);box-shadow:var(--soft-raised);text-decoration:none;transition:transform 300ms ease-out,box-shadow 300ms ease-out}.order-card:hover{transform:translateY(-2px);box-shadow:var(--soft-raised-hover)}.order-card__head,.order-card__body{display:flex;justify-content:space-between;gap:18px;align-items:center}.order-card__head span{font-size:.78rem;font-weight:800;letter-spacing:.08em}.order-card__head b{padding:6px 10px;border-radius:10px;color:var(--soft-accent);box-shadow:var(--soft-inset);font-size:.76rem}.order-card>p{margin:0;color:var(--soft-muted);font-size:.85rem}.order-card__body{padding-top:12px;border-top:1px solid rgb(61 72 82 / .12);font-size:.86rem}.order-card__body span{color:var(--soft-muted)}.order-card__body strong{font-size:1.08rem}.order-card small{color:var(--soft-accent);font-weight:800}.loading,.error{margin-top:40px;font-weight:700}.loading{color:var(--soft-muted)}.error{color:#b15a6b}.empty-state{display:grid;justify-items:center;gap:18px;margin-top:40px;padding:58px 24px;border-radius:30px;color:var(--soft-muted);box-shadow:var(--soft-inset)}.empty-state p{margin:0;font-weight:700}.empty-state a{color:var(--soft-accent);font-weight:800;text-decoration:none}.pagination{display:flex;justify-content:center;align-items:center;gap:18px;margin-top:32px}.pagination button{min-height:44px;padding:0 14px;border:0;border-radius:14px;color:var(--soft-text);background:var(--soft-bg);box-shadow:var(--soft-raised-small);font:inherit;font-size:.82rem;font-weight:800;cursor:pointer}.pagination button:disabled{opacity:.45;cursor:not-allowed}.pagination span{color:var(--soft-muted);font-size:.82rem;font-weight:800}@media(max-width:520px){.order-card{padding:23px}.order-card__head,.order-card__body{align-items:start;flex-direction:column;gap:8px}.pagination{gap:10px}}
</style>
