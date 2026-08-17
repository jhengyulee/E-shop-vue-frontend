<script setup>
import { useCartStore } from '../stores/cart'

// 引入全域 Store
const cartStore = useCartStore()
</script>

<template>
    <header class="navbar">
        <h2>🛍️ 我的 Vue 3 商店</h2>
        <div class="cart-badge">
            🛒 購物車 ({{ cartStore.totalCount }}) | 總計：${{ cartStore.totalPrice }}
        </div>
    </header>
</template>

<style scoped>
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 20px;
    background: #35495e;
    color: white;
    border-radius: 6px;
}

.cart-badge {
    background: #42b883;
    padding: 6px 12px;
    border-radius: 20px;
    font-weight: bold;
}
</style>