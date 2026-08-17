<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { addressApi } from '@/api/addressApi'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const addresses = ref([])
const isLoading = ref(true)
const isSubmitting = ref(false)
const editingId = ref(null)
const isFormOpen = ref(false)
const message = ref('')
const errorMessage = ref('')
const form = reactive({ recipientName: '', phone: '', address: '', isDefault: false })

const resetForm = () => {
  editingId.value = null
  Object.assign(form, { recipientName: '', phone: '', address: '', isDefault: addresses.value.length === 0 })
}

const handleUnauthorized = (error) => {
  if (error.response?.status !== 401) return false
  authStore.clearUser()
  router.replace('/login')
  return true
}

const loadAddresses = async () => {
  isLoading.value = true
  errorMessage.value = ''
  try {
    addresses.value = await addressApi.getAddresses()
  } catch (error) {
    if (!handleUnauthorized(error)) errorMessage.value = '地址資料暫時無法載入，請稍後再試。'
  } finally {
    isLoading.value = false
  }
}

const openCreate = () => {
  resetForm()
  isFormOpen.value = true
  message.value = ''
  errorMessage.value = ''
}

const openEdit = (item) => {
  editingId.value = item.id
  Object.assign(form, {
    recipientName: item.recipientName,
    phone: item.phone,
    address: item.address,
    isDefault: item.isDefault
  })
  isFormOpen.value = true
  message.value = ''
  errorMessage.value = ''
}

const closeForm = () => {
  isFormOpen.value = false
  resetForm()
}

const saveAddress = async () => {
  message.value = ''
  errorMessage.value = ''
  isSubmitting.value = true
  try {
    const data = { ...form }
    if (editingId.value) {
      await addressApi.updateAddress(editingId.value, data)
      message.value = '收件地址已更新。'
    } else {
      await addressApi.createAddress(data)
      message.value = '收件地址已新增。'
    }
    closeForm()
    await loadAddresses()
  } catch (error) {
    if (!handleUnauthorized(error)) errorMessage.value = error.response?.data?.message || '儲存失敗，請確認欄位內容。'
  } finally {
    isSubmitting.value = false
  }
}

const setDefault = async (item) => {
  if (item.isDefault) return
  message.value = ''
  errorMessage.value = ''
  try {
    await addressApi.updateAddress(item.id, { ...item, isDefault: true })
    message.value = '已設為預設收件地址。'
    await loadAddresses()
  } catch (error) {
    if (!handleUnauthorized(error)) errorMessage.value = '設定預設地址失敗，請稍後再試。'
  }
}

const removeAddress = async (item) => {
  if (!window.confirm(`確定刪除「${item.recipientName}」的收件地址嗎？`)) return
  message.value = ''
  errorMessage.value = ''
  try {
    await addressApi.deleteAddress(item.id)
    message.value = '收件地址已刪除。'
    await loadAddresses()
  } catch (error) {
    if (!handleUnauthorized(error)) errorMessage.value = '刪除失敗，請稍後再試。'
  }
}

onMounted(loadAddresses)
</script>

<template>
  <section class="address-page ui-page" aria-labelledby="address-title">
    <header class="address-heading">
      <div>
        <p class="eyebrow">DELIVERY ADDRESSES</p>
        <h1 id="address-title">收件地址</h1>
        <p>儲存常用地址，結帳時可以快速選擇。</p>
      </div>
      <div class="heading-actions">
        <RouterLink class="back-button ui-back-link" to="/member">← 會員中心</RouterLink>
        <button class="add-button" type="button" @click="openCreate">新增地址 ＋</button>
      </div>
    </header>

    <p v-if="message" class="message" role="status">{{ message }}</p>
    <p v-if="errorMessage" class="error" role="alert">{{ errorMessage }}</p>
    <p v-if="isLoading" class="loading">正在載入收件地址…</p>

    <div v-else-if="addresses.length" class="address-list">
      <article v-for="item in addresses" :key="item.id" class="address-card" :class="{ 'is-default': item.isDefault }">
        <div class="address-card__top">
          <div><b>{{ item.recipientName }}</b><span>{{ item.phone }}</span></div>
          <span v-if="item.isDefault" class="default-tag">預設地址</span>
        </div>
        <p>{{ item.address }}</p>
        <div class="address-card__actions">
          <button v-if="!item.isDefault" type="button" @click="setDefault(item)">設為預設</button>
          <button type="button" @click="openEdit(item)">編輯</button>
          <button type="button" @click="removeAddress(item)">刪除</button>
        </div>
      </article>
    </div>
    <div v-else class="empty-state">
      <p>尚未建立收件地址。</p>
      <button type="button" @click="openCreate">新增第一筆地址</button>
    </div>

    <div v-if="isFormOpen" class="dialog-backdrop" @click.self="closeForm">
      <form class="address-form" @submit.prevent="saveAddress">
        <div class="form-heading"><h2>{{ editingId ? '編輯地址' : '新增地址' }}</h2><button type="button" aria-label="關閉" @click="closeForm">✕</button></div>
        <label>收件人姓名<input v-model.trim="form.recipientName" required maxlength="100" autocomplete="name"></label>
        <label>聯絡電話<input v-model.trim="form.phone" required maxlength="20" autocomplete="tel"></label>
        <label>完整地址<textarea v-model.trim="form.address" required maxlength="500" rows="3" autocomplete="street-address"></textarea></label>
        <label class="default-check"><input v-model="form.isDefault" type="checkbox">設為預設收件地址</label>
        <button class="save-button" :disabled="isSubmitting" type="submit">{{ isSubmitting ? '儲存中…' : '儲存地址' }} →</button>
      </form>
    </div>
  </section>
</template>

<style scoped>
.address-page{width:min(100%,1040px);margin:0 auto;padding:clamp(42px,8vw,96px) clamp(20px,4vw,56px)}.address-heading{display:flex;justify-content:space-between;align-items:end;gap:24px}.eyebrow,.address-heading h1,.address-heading p{margin:0}.eyebrow{color:var(--soft-accent);font-size:.72rem;font-weight:800;letter-spacing:.13em}.address-heading h1{margin-top:12px;color:var(--soft-text);font-family:var(--soft-display);font-size:clamp(3rem,7vw,6rem);letter-spacing:-.08em;line-height:1}.address-heading>div>p:last-child{margin-top:18px;color:var(--soft-muted);line-height:1.7}.heading-actions{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.add-button,.back-button,.empty-state button,.save-button{min-height:52px;padding:0 20px;border:0;border-radius:16px;color:#fff;background:var(--soft-accent);box-shadow:7px 7px 14px rgb(108 99 255 / .3),-7px -7px 14px rgb(255 255 255 / .35);font:inherit;font-size:.88rem;font-weight:800;cursor:pointer}.back-button{display:inline-grid;place-items:center;color:var(--soft-text);background:var(--soft-bg);box-shadow:var(--soft-raised-small);text-decoration:none}.message,.error,.loading{margin:30px 0 0;font-weight:700}.message{color:#287e71}.error{color:#b15a6b}.loading{color:var(--soft-muted)}.address-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;margin-top:38px}.address-card{display:grid;gap:20px;padding:28px;border-radius:28px;box-shadow:var(--soft-raised)}.address-card.is-default{box-shadow:var(--soft-raised),inset 0 0 0 2px var(--soft-accent)}.address-card__top{display:flex;justify-content:space-between;gap:16px}.address-card__top b,.address-card__top span{display:block}.address-card__top b{color:var(--soft-text);font-size:1.1rem}.address-card__top span:not(.default-tag){margin-top:5px;color:var(--soft-muted);font-size:.85rem}.default-tag{height:max-content;padding:6px 9px;border-radius:10px;color:var(--soft-accent);box-shadow:var(--soft-inset);font-size:.72rem;font-weight:800}.address-card p{min-height:3em;margin:0;color:var(--soft-text);line-height:1.65}.address-card__actions{display:flex;gap:9px;flex-wrap:wrap}.address-card__actions button{min-height:40px;padding:8px 11px;border:0;border-radius:12px;color:var(--soft-muted);background:var(--soft-bg);box-shadow:var(--soft-raised-small);font:inherit;font-size:.78rem;font-weight:700;cursor:pointer}.address-card__actions button:hover{color:var(--soft-accent);box-shadow:var(--soft-inset)}.empty-state{display:grid;justify-items:center;gap:18px;margin-top:42px;padding:58px 24px;border-radius:30px;color:var(--soft-muted);box-shadow:var(--soft-inset)}.empty-state p{margin:0;font-weight:700}.dialog-backdrop{position:fixed;inset:0;z-index:30;display:grid;place-items:center;padding:20px;background:rgb(61 72 82 / .18)}.address-form{display:grid;width:min(100%,540px);gap:18px;padding:32px;border-radius:30px;color:var(--soft-text);background:var(--soft-bg);box-shadow:var(--soft-raised)}.form-heading{display:flex;justify-content:space-between;align-items:center}.form-heading h2{margin:0;font-family:var(--soft-display);font-size:1.8rem;letter-spacing:-.05em}.form-heading button{display:grid;width:42px;height:42px;place-items:center;border:0;border-radius:14px;color:var(--soft-muted);background:var(--soft-bg);box-shadow:var(--soft-raised-small);font:inherit;cursor:pointer}label{display:grid;gap:8px;font-size:.84rem;font-weight:700}input:not([type='checkbox']),textarea{width:100%;padding:13px 16px;border:0;border-radius:16px;color:var(--soft-text);background:var(--soft-bg);box-shadow:var(--soft-inset);font:inherit;outline:none}input:not([type='checkbox']){min-height:52px}textarea{resize:vertical}input:focus,textarea:focus{box-shadow:var(--soft-inset-deep)}.default-check{display:flex;align-items:center;gap:10px;color:var(--soft-muted)}.default-check input{width:18px;height:18px;accent-color:var(--soft-accent)}.save-button{margin-top:6px}.save-button:disabled{opacity:.65;cursor:not-allowed}@media(max-width:700px){.address-heading{align-items:start;flex-direction:column}.heading-actions{width:100%;display:grid;grid-template-columns:1fr 1fr}.add-button,.back-button{width:100%}.address-list{grid-template-columns:1fr}}@media(max-width:420px){.heading-actions{grid-template-columns:1fr}.address-card__top{flex-direction:column}.address-form{padding:26px 22px}}
</style>
