<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { authApi } from '@/api/authApi'
import { useCartStore } from '@/stores/cart'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const isMenuOpen = ref(false)
const isMemberMenuOpen = ref(false)
const cartStore = useCartStore()
const authStore = useAuthStore()
const closeMenu = () => { isMenuOpen.value = false }
const closeMemberMenu = () => { isMemberMenuOpen.value = false }

const logout = async () => {
  try {
    await authApi.logout()
  } finally {
    authStore.clearUser()
    cartStore.useGuestCart()
    closeMemberMenu()
    closeMenu()
    router.push('/')
  }
}

// 重新整理頁面時，從後端 Session 還原導覽列的登入狀態。
onMounted(async () => {
  await authStore.loadCurrentUser()
  if (authStore.isAuthenticated) {
    await cartStore.loadMemberCart()
  } else {
    cartStore.useGuestCart()
  }
})
</script>

<template>
  <div class="site-shell">
    <a class="skip-link" href="#main-content">跳至主要內容</a>

    <header class="site-header">
      <RouterLink class="brand" to="/" aria-label="eShop 首頁" @click="closeMenu">
        <span class="brand-mark">e</span>
        <span>eShop</span>
      </RouterLink>

      <nav class="desktop-nav" aria-label="主要導覽">
        <RouterLink to="/">首頁</RouterLink>
        <RouterLink to="/products">商品目錄</RouterLink>
        <RouterLink to="/products">精選商品</RouterLink>
      </nav>

      <div class="account-actions" aria-label="會員操作">
        <template v-if="authStore.isAuthenticated">
          <div class="member-menu" :class="{ 'is-open': isMemberMenuOpen }">
            <button
              class="member-icon"
              type="button"
              :aria-expanded="isMemberMenuOpen"
              aria-controls="member-menu-panel"
              :title="`${authStore.user.username}，已登入`"
              @click="isMemberMenuOpen = !isMemberMenuOpen"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="8" r="3.5" />
                <path d="M4.5 20c.8-4 3.2-6 7.5-6s6.7 2 7.5 6" />
              </svg>
              <span class="sr-only">開啟會員選單</span>
            </button>
            <div id="member-menu-panel" class="member-panel">
              <p class="member-name">{{ authStore.user.username }}</p>
              <p class="member-role">{{ authStore.user.role }}</p>
              <RouterLink to="/member" @click="closeMemberMenu">會員中心</RouterLink>
              <button type="button" @click="logout">登出</button>
            </div>
          </div>
        </template>
        <template v-else>
          <RouterLink to="/login">登入</RouterLink>
          <RouterLink to="/register">註冊</RouterLink>
        </template>
      </div>

      <RouterLink class="cart-link" to="/cart" aria-label="前往購物車">
        <span aria-hidden="true">🛍</span>
        <b>{{ cartStore.itemCount }}</b>
      </RouterLink>

      <button
        class="menu-button"
        type="button"
        :aria-expanded="isMenuOpen"
        aria-controls="mobile-menu"
        @click="isMenuOpen = !isMenuOpen"
      >
        <span>{{ isMenuOpen ? '✕' : '☰' }}</span>
        <span class="sr-only">{{ isMenuOpen ? '關閉選單' : '開啟選單' }}</span>
      </button>

      <nav v-show="isMenuOpen" id="mobile-menu" class="mobile-nav" aria-label="行動版主要導覽">
        <RouterLink to="/" @click="closeMenu">首頁</RouterLink>
        <RouterLink to="/products" @click="closeMenu">商品目錄</RouterLink>
        <RouterLink to="/products" @click="closeMenu">精選商品</RouterLink>
        <template v-if="authStore.isAuthenticated">
          <span class="mobile-member">已登入：{{ authStore.user.username }}</span>
          <RouterLink to="/member" @click="closeMenu">會員中心</RouterLink>
          <button class="mobile-logout" type="button" @click="logout">登出</button>
        </template>
        <template v-else>
          <RouterLink to="/login" @click="closeMenu">登入</RouterLink>
          <RouterLink to="/register" @click="closeMenu">註冊</RouterLink>
        </template>
      </nav>
    </header>

    <main id="main-content"><RouterView /></main>

    <footer class="site-footer">
      <span>© 2026 eShop</span>
      <span>CALM COMMERCE</span>
    </footer>
  </div>
</template>

<style scoped>
.site-shell {
  width: min(100%, 1440px);
  min-height: 100svh;
  margin: 0 auto;
}

.skip-link {
  position: fixed;
  top: 16px;
  left: 16px;
  z-index: 20;
  padding: 12px 18px;
  border-radius: 16px;
  color: white;
  background: var(--soft-accent);
  box-shadow: var(--soft-raised-small);
  font-weight: 700;
  text-decoration: none;
  transform: translateY(-160%);
}

.skip-link:focus { transform: translateY(0); }

.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: grid;
  grid-template-columns: auto 1fr auto auto;
  align-items: center;
  gap: 24px;
  min-height: 84px;
  padding: 16px clamp(20px, 4vw, 56px);
  background: rgb(224 229 236 / 0.88);
  backdrop-filter: blur(12px);
}

.brand, .cart-link, .menu-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 52px;
  min-height: 52px;
  border: 0;
  border-radius: 16px;
  color: var(--soft-text);
  background: var(--soft-bg);
  box-shadow: var(--soft-raised-small);
  font-family: var(--soft-display);
  font-weight: 800;
  text-decoration: none;
  transition: transform 300ms ease-out, box-shadow 300ms ease-out, color 300ms ease-out, background 300ms ease-out;
}

.brand { gap: 10px; padding: 0 18px 0 10px; font-size: 1.05rem; }
.brand-mark { display: grid; width: 34px; height: 34px; place-items: center; border-radius: 12px; color: white; background: var(--soft-accent); }

.desktop-nav { display: flex; justify-content: center; gap: 10px; }
.desktop-nav a, .mobile-nav a {
  min-height: 44px;
  padding: 12px 16px;
  border-radius: 14px;
  color: var(--soft-muted);
  font-weight: 700;
  text-decoration: none;
  transition: color 300ms ease-out, box-shadow 300ms ease-out;
}

.desktop-nav a:hover, .desktop-nav a.router-link-active, .mobile-nav a.router-link-active {
  color: var(--soft-accent);
  box-shadow: var(--soft-inset);
}

.account-actions { display: flex; gap: 8px; }
.account-actions a {
  display: inline-grid;
  min-height: 44px;
  place-items: center;
  padding: 10px 13px;
  border-radius: 14px;
  color: var(--soft-muted);
  box-shadow: var(--soft-raised-small);
  font-size: 0.78rem;
  font-weight: 700;
  text-decoration: none;
}
.account-actions a:last-child { color: white; background: var(--soft-accent); box-shadow: 5px 5px 10px rgb(108 99 255 / .28), -5px -5px 10px rgb(255 255 255 / .35); }
.member-icon {
  display: inline-grid;
  width: 52px;
  min-height: 52px;
  place-items: center;
  border: 0;
  border-radius: 16px;
  color: var(--soft-accent);
  background: var(--soft-bg);
  box-shadow: var(--soft-inset);
  cursor: pointer;
}
.member-icon svg { width: 25px; height: 25px; fill: none; stroke: currentColor; stroke-linecap: round; stroke-width: 1.8; }
.member-menu { position: relative; }
.member-panel {
  position: absolute;
  top: calc(100% + 14px);
  right: 0;
  display: grid;
  width: 220px;
  gap: 8px;
  padding: 18px;
  border-radius: 20px;
  color: var(--soft-text);
  background: var(--soft-bg);
  box-shadow: var(--soft-raised);
  opacity: 0;
  pointer-events: none;
  transform: translateY(-6px);
  transition: opacity 200ms ease-out, transform 200ms ease-out;
}
.member-menu:hover .member-panel, .member-menu:focus-within .member-panel, .member-menu.is-open .member-panel { opacity: 1; pointer-events: auto; transform: translateY(0); }
.member-name,.member-role { margin: 0; }.member-name{font-weight:800}.member-role{margin-bottom:6px;color:var(--soft-muted);font-size:.72rem;font-weight:700;letter-spacing:.08em}.member-panel a,.member-panel button{min-height:44px;padding:11px 12px;border:0;border-radius:13px;color:var(--soft-text);background:transparent;font:inherit;font-size:.84rem;font-weight:700;text-align:left;text-decoration:none;cursor:pointer}.member-panel a:hover,.member-panel button:hover{color:var(--soft-accent);box-shadow:var(--soft-inset)}

.cart-link { gap: 8px; padding: 0 16px; }
.cart-link span { font-size: 1.1rem; }
.cart-link b { color: var(--soft-accent); }
.menu-button { display: none; cursor: pointer; font-size: 1.4rem; }

.brand:hover, .cart-link:hover, .menu-button:hover {
  box-shadow: var(--soft-raised-hover);
  transform: translateY(-1px);
}
.brand:active, .cart-link:active, .menu-button:active { box-shadow: var(--soft-inset); transform: translateY(1px); }

.mobile-nav { display: none; }
.mobile-member { min-height: 44px; padding: 12px 16px; border-radius: 14px; color: var(--soft-accent); box-shadow: var(--soft-inset); font-size: .85rem; font-weight: 700; text-align: center; }
.mobile-logout{min-height:44px;border:0;border-radius:14px;color:var(--soft-text);background:transparent;font:inherit;font-weight:700;cursor:pointer}.mobile-logout:hover{color:var(--soft-accent);box-shadow:var(--soft-inset)}
.site-footer {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin: 48px clamp(20px, 4vw, 56px) 28px;
  padding: 24px 30px;
  border-radius: 24px;
  color: var(--soft-muted);
  box-shadow: var(--soft-raised-small);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }

@media (max-width: 760px) {
  .site-header { grid-template-columns: 1fr auto auto; gap: 12px; min-height: 76px; padding-inline: 20px; }
  .desktop-nav { display: none; }
  .account-actions { display: none; }
  .menu-button { display: inline-flex; }
  .mobile-nav {
    position: absolute;
    top: calc(100% + 10px);
    right: 20px;
    left: 20px;
    display: grid;
    gap: 8px;
    padding: 16px;
    border-radius: 24px;
    background: var(--soft-bg);
    box-shadow: var(--soft-raised);
  }
  .mobile-nav a { display: grid; place-items: center; }
  .site-footer { flex-direction: column; margin-inline: 20px; padding: 22px; }
}
</style>
