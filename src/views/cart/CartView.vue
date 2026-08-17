<script setup>
import { computed, ref } from 'vue'
import { useCartStore } from '@/stores/cart'
import { useAuthStore } from '@/stores/auth'

const cartStore = useCartStore()
const authStore = useAuthStore()
const items = computed(() => cartStore.items)
const itemCount = computed(() => cartStore.itemCount)
const totalAmount = computed(() => cartStore.totalAmount)
const cartError = ref('')

const updateQuantity = async (item, quantity) => {
  cartError.value = ''
  try { await cartStore.updateQuantity(item, quantity) } catch (error) { cartError.value = error.response?.data?.message || '數量更新失敗。' }
}
const removeItem = async (item) => {
  cartError.value = ''
  try { await cartStore.removeItem(item) } catch (error) { cartError.value = error.response?.data?.message || '移除商品失敗。' }
}
const clearCart = async () => {
  cartError.value = ''
  try { await cartStore.clearCart() } catch (error) { cartError.value = error.response?.data?.message || '清空購物車失敗。' }
}
</script>

<template>
  <section class="cart-page ui-page" aria-labelledby="cart-title">
    <header class="cart-header">
      <div><p class="eyebrow">YOUR SELECTION</p><h1 id="cart-title">購物車，<br><span>慢慢確認。</span></h1></div>
      <div class="count-well"><strong>{{ itemCount }}</strong><span>ITEM TYPES<br>IN BAG</span></div>
    </header>

    <div v-if="items.length === 0" class="status-panel"><b>○</b><p>購物車目前是空的。</p><RouterLink class="soft-button" to="/products">瀏覽商品</RouterLink></div>

    <div v-else class="cart-layout">
      <div class="cart-items">
        <article v-for="item in items" :key="item.productId" class="cart-item">
          <div class="image-well"><img v-if="item.imageUrl" :src="item.imageUrl" :alt="item.productName"><span v-else>e</span></div>
          <div class="item-info"><p>ITEM {{ String(item.productId).padStart(2, '0') }}</p><h2>{{ item.productName }}</h2><strong>NT$ {{ item.unitPrice }}</strong></div>
          <div class="item-actions"><div class="quantity-control"><button :disabled="item.quantity <= 1" aria-label="減少數量" @click="updateQuantity(item, item.quantity - 1)">−</button><output>{{ item.quantity }}</output><button :disabled="item.quantity >= item.stock" aria-label="增加數量" @click="updateQuantity(item, item.quantity + 1)">+</button></div><button class="remove-button" @click="removeItem(item)">移除</button></div>
          <strong class="subtotal">NT$ {{ item.unitPrice * item.quantity }}</strong>
        </article>
      </div>
      <aside class="summary-card"><p class="eyebrow">ORDER SUMMARY</p><div><span>商品小計</span><strong>NT$ {{ totalAmount }}</strong></div><div><span>運費</span><strong>結帳時計算</strong></div><div class="summary-total"><span>預計總額</span><strong>NT$ {{ totalAmount }}</strong></div><RouterLink v-if="!authStore.isAuthenticated" class="checkout-button" to="/login">登入後結帳 →</RouterLink><button v-else class="checkout-button" type="button" disabled>前往結帳 →</button><button class="clear-button" type="button" @click="clearCart">清空購物車</button><p v-if="cartError" class="cart-error" role="alert">{{ cartError }}</p><p class="summary-note">{{ authStore.isAuthenticated ? '會員購物車已與帳號同步。' : '訪客可保留購物車；結帳時才需要登入。' }}</p></aside>
    </div>
  </section>
</template>

<style scoped>
.cart-page{max-width:1280px;min-height:70svh;margin:auto;padding:clamp(40px,7vw,92px) clamp(20px,4vw,56px) 0}.cart-header{display:flex;align-items:flex-end;justify-content:space-between;gap:30px;margin-bottom:clamp(42px,6vw,72px)}.eyebrow{margin:0 0 18px;color:var(--soft-accent);font-size:.72rem;font-weight:700;letter-spacing:.12em}h1,h2,p{margin:0}h1,h2{color:var(--soft-text);font-family:var(--soft-display)}h1{font-size:clamp(3rem,6.2vw,6.8rem);font-weight:800;letter-spacing:-.075em;line-height:1}h1 span{color:var(--soft-accent)}.count-well{display:flex;align-items:center;gap:14px;min-width:155px;padding:16px 20px;border-radius:20px;box-shadow:var(--soft-inset)}.count-well strong{color:var(--soft-accent);font-family:var(--soft-display);font-size:2rem}.count-well span{color:var(--soft-muted);font-size:.65rem;font-weight:700;letter-spacing:.08em}.cart-layout{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(280px,.6fr);gap:clamp(28px,5vw,64px);align-items:start}.cart-items{display:grid;gap:22px}.cart-item{display:grid;grid-template-columns:108px minmax(0,1fr) auto auto;gap:22px;align-items:center;padding:18px;border-radius:28px;box-shadow:var(--soft-raised)}.image-well{display:grid;width:108px;height:108px;place-items:center;overflow:hidden;border-radius:20px;box-shadow:var(--soft-inset-deep)}.image-well img{width:100%;height:100%;object-fit:contain}.image-well span{display:grid;width:52px;height:52px;place-items:center;border-radius:16px;color:#fff;background:var(--soft-accent);font-family:var(--soft-display);font-size:1.5rem;font-weight:800}.item-info p{color:var(--soft-muted);font-size:.67rem;font-weight:700;letter-spacing:.08em}.item-info h2{margin-top:7px;font-size:1.15rem}.item-info strong{display:block;margin-top:12px;color:var(--soft-accent);font-size:.95rem}.item-actions{display:grid;justify-items:end;gap:11px}.quantity-control{display:grid;grid-template-columns:40px 38px 40px;align-items:center;border-radius:14px;box-shadow:var(--soft-inset)}.quantity-control button{width:40px;height:40px;border:0;border-radius:12px;color:var(--soft-accent);background:transparent;font-size:1.15rem;font-weight:700;cursor:pointer}.quantity-control button:disabled{color:#a0a8b3;cursor:not-allowed}.quantity-control output{text-align:center;font-weight:800}.remove-button{border:0;color:var(--soft-muted);background:transparent;font-size:.76rem;font-weight:700;text-decoration:underline;cursor:pointer}.subtotal{white-space:nowrap}.summary-card{position:sticky;top:108px;padding:30px;border-radius:32px;box-shadow:var(--soft-raised)}.summary-card>div{display:flex;justify-content:space-between;gap:14px;margin-top:20px;color:var(--soft-muted);font-size:.92rem}.summary-card .summary-total{margin-top:28px;padding-top:24px;border-top:1px solid rgb(107 114 128 / .2);color:var(--soft-text);font-family:var(--soft-display);font-weight:800}.summary-total strong{color:var(--soft-accent);font-size:1.18rem}.checkout-button,.soft-button{display:inline-flex;min-height:52px;align-items:center;justify-content:center;gap:20px;margin-top:30px;padding:14px 18px;border:0;border-radius:16px;color:#fff;background:var(--soft-accent);box-shadow:7px 7px 14px rgb(108 99 255 / .3),-7px -7px 14px rgb(255 255 255 / .35);font-weight:700;text-decoration:none;cursor:pointer}.summary-note{margin-top:14px;color:var(--soft-muted);font-size:.76rem;text-align:center}.status-panel{display:grid;min-height:330px;place-items:center;align-content:center;gap:20px;padding:40px;border-radius:32px;color:var(--soft-muted);box-shadow:var(--soft-inset-deep);text-align:center}.status-panel>b{display:grid;width:62px;height:62px;place-items:center;border-radius:20px;color:var(--soft-accent);box-shadow:var(--soft-raised-small);font-size:1.2rem}.checkout-message{margin-top:22px;color:var(--soft-accent);font-weight:700;text-align:center}@media(max-width:900px){.cart-layout{grid-template-columns:1fr}.summary-card{position:static}}@media(max-width:640px){.cart-header{align-items:flex-start;flex-direction:column}.cart-item{grid-template-columns:80px 1fr;gap:16px}.image-well{width:80px;height:80px}.item-actions{grid-column:1/2;justify-items:start}.subtotal{grid-column:2/3;grid-row:2;justify-self:end;align-self:end}}
.clear-button{width:100%;min-height:44px;margin-top:14px;border:0;border-radius:14px;color:var(--soft-muted);background:transparent;box-shadow:var(--soft-inset);font-weight:700;cursor:pointer}
.checkout-button:disabled{opacity:.58;cursor:not-allowed}
.cart-error{margin-top:14px;color:#b15a6b;font-size:.8rem;font-weight:700;text-align:center}
</style>
