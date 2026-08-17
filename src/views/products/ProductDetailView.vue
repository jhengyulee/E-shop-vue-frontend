<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useAuthStore } from '@/stores/auth'
import { productApi } from '@/api/productApi'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()
const authStore = useAuthStore()
const product = ref(null)
const quantity = ref(1)
const isLoading = ref(true)
const errorMessage = ref('')
const cartMessage = ref('')

const fetchProduct = async () => {
  isLoading.value = true
  errorMessage.value = ''

  try {
    product.value = await productApi.getProductById(route.params.id)
  } catch (error) {
    errorMessage.value = '找不到這項商品，或商品資料目前無法載入。'
  } finally {
    isLoading.value = false
  }
}

const decreaseQuantity = () => {
  quantity.value = Math.max(1, quantity.value - 1)
}

const increaseQuantity = () => {
  if (product.value) quantity.value = Math.min(product.value.stock, quantity.value + 1)
}

const addToCart = async () => {
  if (!product.value || product.value.stock <= 0) return

  cartMessage.value = ''
  try {
    await cartStore.addItem(product.value, quantity.value)
    cartMessage.value = authStore.isAuthenticated ? '已加入購物車。' : '已加入訪客購物車。'
  } catch (error) {
    cartMessage.value = error.response?.data?.message || '加入購物車失敗，請稍後再試。'
  }
}

onMounted(fetchProduct)
</script>

<template>
  <section class="product-detail-page ui-page" aria-labelledby="product-title">
    <button type="button" class="back-button" @click="router.push('/products')">
      <span aria-hidden="true">←</span> 返回商品目錄
    </button>

    <div v-if="isLoading" class="status-panel" role="status">
      <div class="loading-orb" aria-hidden="true" />
      <p>正在準備商品資訊…</p>
    </div>

    <div v-else-if="errorMessage" class="status-panel" role="alert">
      <div class="status-icon" aria-hidden="true">!</div>
      <p>{{ errorMessage }}</p>
      <button type="button" class="back-button" @click="router.push('/products')">回到商品目錄</button>
    </div>

    <article v-else-if="product" class="detail-layout">
      <div class="product-visual">
        <img v-if="product.imageUrl" :src="product.imageUrl" :alt="product.name" class="detail-image">
        <span v-else class="placeholder-mark" aria-hidden="true">e</span>
        <p class="visual-label">SELECTED<br>OBJECT</p>
      </div>

      <div class="detail-content">
        <p class="eyebrow">{{ product.categoryName || '精選商品' }}</p>
        <h1 id="product-title">{{ product.name }}</h1>
        <p class="price">NT$ {{ product.price }}</p>
        <p class="description">{{ product.description || '這項商品正在等待你帶回日常使用。' }}</p>

        <div class="stock-row">
          <span class="stock-dot" :class="{ 'is-empty': product.stock <= 0 }" aria-hidden="true" />
          <span>{{ product.stock > 0 ? `尚有 ${product.stock} 件庫存` : '目前缺貨中' }}</span>
        </div>

        <div class="purchase-panel">
          <div class="quantity-control" aria-label="商品數量">
            <button type="button" :disabled="quantity <= 1" aria-label="減少數量" @click="decreaseQuantity">−</button>
            <output>{{ quantity }}</output>
            <button type="button" :disabled="quantity >= product.stock" aria-label="增加數量"
              @click="increaseQuantity">+</button>
          </div>
          <button type="button" class="add-button" :disabled="product.stock <= 0" @click="addToCart">
            {{ product.stock > 0 ? '加入購物車' : '暫時缺貨' }} <span aria-hidden="true">→</span>
          </button>
        </div>
        <p v-if="cartMessage" class="cart-message" role="status">{{ cartMessage }}</p>
      </div>
    </article>
  </section>
</template>

<style scoped>
.product-detail-page {
  max-width: 1280px;
  min-height: 70svh;
  margin: 0 auto;
  padding: clamp(34px, 6vw, 76px) clamp(20px, 4vw, 56px) 0;
}

.back-button {
  display: inline-flex;
  min-height: 48px;
  align-items: center;
  gap: 10px;
  padding: 12px 18px;
  border: 0;
  border-radius: 16px;
  color: var(--soft-text);
  background: var(--soft-bg);
  box-shadow: var(--soft-raised-small);
  font-weight: 700;
  cursor: pointer;
  transition: transform 300ms ease-out, box-shadow 300ms ease-out;
}

.back-button:hover {
  box-shadow: var(--soft-raised-hover);
  transform: translateY(-1px);
}

.back-button:active {
  box-shadow: var(--soft-inset);
  transform: translateY(1px);
}

.detail-layout {
  display: grid;
  grid-template-columns: minmax(300px, 1fr) minmax(320px, 0.9fr);
  gap: clamp(40px, 7vw, 100px);
  align-items: center;
  margin-top: clamp(36px, 5vw, 64px);
}

.product-visual {
  position: relative;
  display: grid;
  min-height: 500px;
  place-items: center;
  overflow: hidden;
  border-radius: 32px;
  box-shadow: var(--soft-inset-deep);
}

.detail-image {
  width: 78%;
  height: 78%;
  object-fit: contain;
}

.placeholder-mark {
  display: grid;
  width: clamp(120px, 18vw, 190px);
  aspect-ratio: 1;
  place-items: center;
  border-radius: 32px;
  color: white;
  background: var(--soft-accent);
  box-shadow: 12px 12px 22px rgb(108 99 255 / 0.28), -12px -12px 22px rgb(255 255 255 / 0.38);
  font-family: var(--soft-display);
  font-size: clamp(3.4rem, 6vw, 5.8rem);
  font-weight: 800;
}

.visual-label {
  position: absolute;
  right: 28px;
  bottom: 26px;
  margin: 0;
  color: var(--soft-muted);
  font-family: var(--soft-display);
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  line-height: 1.3;
}

.eyebrow {
  margin: 0 0 18px;
  color: var(--soft-accent);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.1em;
}

h1,
p {
  margin: 0;
}

h1 {
  color: var(--soft-text);
  font-family: var(--soft-display);
  font-size: clamp(2.7rem, 5.2vw, 5.8rem);
  font-weight: 800;
  letter-spacing: -0.075em;
  line-height: 1.02;
}

.price {
  margin-top: 24px;
  color: var(--soft-accent);
  font-family: var(--soft-display);
  font-size: clamp(1.5rem, 2.4vw, 2rem);
  font-weight: 800;
}

.description {
  max-width: 470px;
  margin-top: 28px;
  color: var(--soft-muted);
  font-size: 1.04rem;
  font-weight: 500;
  line-height: 1.75;
}

.stock-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 26px;
  padding: 12px 16px;
  border-radius: 14px;
  color: var(--soft-muted);
  box-shadow: var(--soft-inset);
  font-size: 0.86rem;
  font-weight: 700;
}

.stock-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--soft-success);
  box-shadow: 0 0 0 4px rgb(56 178 172 / 0.12);
}

.stock-dot.is-empty {
  background: #b15a6b;
  box-shadow: 0 0 0 4px rgb(177 90 107 / 0.12);
}

.purchase-panel {
  display: grid;
  grid-template-columns: auto minmax(180px, 1fr);
  gap: 18px;
  margin-top: 34px;
}

.quantity-control {
  display: grid;
  grid-template-columns: 48px 52px 48px;
  min-height: 54px;
  align-items: center;
  border-radius: 16px;
  box-shadow: var(--soft-inset);
}

.quantity-control button {
  width: 48px;
  height: 48px;
  border: 0;
  border-radius: 14px;
  color: var(--soft-accent);
  background: transparent;
  font-size: 1.3rem;
  font-weight: 700;
  cursor: pointer;
}

.quantity-control button:hover:not(:disabled) {
  box-shadow: var(--soft-raised-small);
}

.quantity-control button:disabled {
  color: #a0a8b3;
  cursor: not-allowed;
}

.quantity-control output {
  color: var(--soft-text);
  font-family: var(--soft-display);
  font-weight: 800;
  text-align: center;
}

.add-button {
  min-height: 54px;
  padding: 14px 22px;
  border: 0;
  border-radius: 16px;
  color: white;
  background: var(--soft-accent);
  box-shadow: 7px 7px 14px rgb(108 99 255 / 0.3), -7px -7px 14px rgb(255 255 255 / 0.36);
  font-weight: 700;
  cursor: pointer;
  transition: transform 300ms ease-out, box-shadow 300ms ease-out;
}

.add-button:hover:not(:disabled) {
  box-shadow: var(--soft-raised-hover);
  transform: translateY(-2px);
}

.add-button:active:not(:disabled) {
  box-shadow: var(--soft-inset);
  transform: translateY(1px);
}

.add-button:disabled {
  opacity: 0.58;
  cursor: not-allowed;
}

.cart-message {
  margin-top: 16px;
  color: var(--soft-success);
  font-weight: 700;
}

.status-panel {
  display: grid;
  min-height: 360px;
  place-items: center;
  align-content: center;
  gap: 20px;
  margin-top: 28px;
  padding: 40px;
  border-radius: 32px;
  color: var(--soft-muted);
  box-shadow: var(--soft-inset-deep);
  text-align: center;
}

.loading-orb,
.status-icon {
  display: grid;
  width: 62px;
  height: 62px;
  place-items: center;
  border-radius: 20px;
  color: var(--soft-accent);
  box-shadow: var(--soft-raised-small);
  font-family: var(--soft-display);
  font-weight: 800;
}

.loading-orb::after {
  width: 24px;
  height: 24px;
  border: 4px solid var(--soft-accent);
  border-top-color: transparent;
  border-radius: 50%;
  content: '';
  animation: spin 850ms linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 760px) {
  .detail-layout {
    grid-template-columns: 1fr;
    gap: 38px;
  }

  .product-visual {
    min-height: 350px;
  }

  .purchase-panel {
    grid-template-columns: 1fr;
  }

  .quantity-control {
    justify-self: start;
  }
}
</style>
