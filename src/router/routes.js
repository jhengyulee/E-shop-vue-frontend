export const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/home/HomeView.vue'),
    meta: { title: '首頁' }
  },
  {
    path: '/products',
    name: 'products',
    component: () => import('@/views/products/ProductListView.vue'),
    meta: { title: '商品目錄' }
  },
  {
    path: '/product/:id',
    name: 'product-detail',
    component: () => import('@/views/products/ProductDetailView.vue'),
    meta: { title: '商品詳情' }
  },
  {
    path: '/cart',
    name: 'cart',
    component: () => import('@/views/cart/CartView.vue'),
    meta: { title: '購物車' }
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/auth/LoginView.vue'),
    meta: { title: '登入' }
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/auth/RegisterView.vue'),
    meta: { title: '註冊' }
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('@/views/member/ProfileView.vue'),
    meta: { title: '會員資料' }
  },
  {
    path: '/member',
    name: 'member',
    component: () => import('@/views/member/MemberView.vue'),
    meta: { title: '會員中心' }
  },
  {
    path: '/member/password',
    name: 'change-password',
    component: () => import('@/views/member/ChangePasswordView.vue'),
    meta: { title: '修改密碼' }
  },
  {
    path: '/member/addresses',
    name: 'addresses',
    component: () => import('@/views/member/AddressView.vue'),
    meta: { title: '收件地址' }
  },
  {
    path: '/member/orders',
    name: 'orders',
    component: () => import('@/views/member/OrderListView.vue'),
    meta: { title: '我的訂單' }
  },
  {
    path: '/member/orders/:id',
    name: 'order-detail',
    component: () => import('@/views/member/OrderDetailView.vue'),
    meta: { title: '訂單詳情' }
  }
]
