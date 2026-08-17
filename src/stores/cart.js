import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { cartApi } from '@/api/cartApi'

const storageKey = 'eshop-guest-cart'

const loadItems = () => {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || []
  } catch {
    return []
  }
}

export const useCartStore = defineStore('cart', () => {
  // 訪客使用 localStorage；登入會員則以後端購物車為唯一資料來源。
  const items = ref(loadItems())
  const isMemberCart = ref(false)
  const itemCount = computed(() => items.value.length)
  const totalQuantity = computed(() => items.value.reduce((total, item) => total + item.quantity, 0))
  const totalAmount = computed(() => items.value.reduce((total, item) => total + item.unitPrice * item.quantity, 0))

  const persistGuestCart = () => localStorage.setItem(storageKey, JSON.stringify(items.value))

  const applyServerCart = (cart) => {
    items.value = cart.items.map((item) => ({
      id: item.id,
      productId: item.productId,
      productName: item.productName,
      imageUrl: item.imageUrl,
      unitPrice: Number(item.unitPrice),
      stock: item.stock,
      quantity: item.quantity
    }))
  }

  const loadMemberCart = async () => {
    const cart = await cartApi.getCart()
    isMemberCart.value = true
    applyServerCart(cart)
  }

  const useGuestCart = () => {
    isMemberCart.value = false
    items.value = loadItems()
  }

  // 僅在登入成功當下合併一次；成功後移除訪客資料，避免下次登入重複加入。
  const mergeGuestCart = async () => {
    const guestItems = loadItems()
    for (const item of guestItems) {
      await cartApi.addItem(item.productId, item.quantity)
    }
    localStorage.removeItem(storageKey)
    await loadMemberCart()
  }

  const addItem = async (product, quantity = 1) => {
    if (isMemberCart.value) {
      applyServerCart(await cartApi.addItem(product.id, quantity))
      return
    }

    const existing = items.value.find((item) => item.productId === product.id)
    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, existing.stock)
    } else {
      items.value.push({
        productId: product.id,
        productName: product.name,
        imageUrl: product.imageUrl,
        unitPrice: Number(product.price),
        stock: product.stock,
        quantity: Math.min(quantity, product.stock)
      })
    }
    persistGuestCart()
  }

  const updateQuantity = async (item, quantity) => {
    const target = items.value.find((entry) => entry.productId === item.productId)
    if (!target) return

    if (isMemberCart.value) {
      applyServerCart(await cartApi.updateItem(target.id, quantity))
      return
    }

    target.quantity = Math.max(1, Math.min(quantity, target.stock))
    persistGuestCart()
  }

  const removeItem = async (item) => {
    if (isMemberCart.value) {
      applyServerCart(await cartApi.removeItem(item.id))
      return
    }
    items.value = items.value.filter((entry) => entry.productId !== item.productId)
    persistGuestCart()
  }

  const clearGuestCart = () => {
    items.value = []
    persistGuestCart()
  }

  const clearCart = async () => {
    if (isMemberCart.value) {
      for (const item of [...items.value]) {
        await cartApi.removeItem(item.id)
      }
      items.value = []
      return
    }
    clearGuestCart()
  }

  return {
    items, isMemberCart, itemCount, totalQuantity, totalAmount,
    loadMemberCart, useGuestCart, mergeGuestCart,
    addItem, updateQuantity, removeItem, clearCart
  }
})
