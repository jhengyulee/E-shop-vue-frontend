<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { productApi } from '@/api/productApi'

const products = ref([])
const route = useRoute()
const router = useRouter()
const categories = ref([])
const totalProducts = ref(0)
const totalPages = ref(0)
const isLoading = ref(true)
const errorMessage = ref('')
const selectedCategoryId = computed(() => String(route.query.categoryId || ''))
const currentPage = computed(() => Math.max(0, Number(route.query.page || 0)))
const pageNumbers = computed(() => Array.from({ length: totalPages.value }, (_, index) => index))

const fetchCategories = async () => {
    try {
        categories.value = await productApi.getCategories()
    } catch (error) {
        categories.value = []
    }
}

const selectCategory = (categoryId = '') => {
    router.push({
        path: '/products',
        query: categoryId ? { categoryId, page: 0 } : { page: 0 }
    })
}

const goToPage = (page) => {
    if (page < 0 || page >= totalPages.value || page === currentPage.value) return
    router.push({
        path: '/products',
        query: {
            ...(selectedCategoryId.value ? { categoryId: selectedCategoryId.value } : {}),
            page
        }
    })
}

// 後端回傳分頁物件；目前一次顯示最多十二項商品。
const fetchProducts = async () => {
    isLoading.value = true
    errorMessage.value = ''

    try {
        const pageData = await productApi.getProducts({
            page: currentPage.value,
            size: 9,
            categoryId: route.query.categoryId || undefined
        })
        products.value = pageData.content
        totalProducts.value = pageData.totalElements
        totalPages.value = pageData.totalPages
    } catch (error) {
        errorMessage.value = '商品目前無法載入，請確認後端服務是否啟動。'
    } finally {
        isLoading.value = false
    }
}

watch(() => [route.query.categoryId, route.query.page], fetchProducts, { immediate: true })
onMounted(fetchCategories)
</script>

<template>
    <section class="product-page ui-page" aria-labelledby="products-title">
        <header class="catalogue-header">
            <div>
                <p class="eyebrow">PRODUCT CATALOGUE</p>
                <h1 id="products-title">慢慢選，<br><span>剛好適合。</span></h1>
            </div>
            <div class="catalogue-count" aria-label="商品總數">
                <strong>{{ totalProducts }}</strong>
                <span>ITEMS<br>SELECTED</span>
            </div>
        </header>

        <nav class="category-filter" aria-label="商品分類篩選">
            <button
                type="button"
                :class="{ active: !selectedCategoryId }"
                @click="selectCategory()"
            >
                全部商品
            </button>
            <button
                v-for="category in categories"
                :key="category.id"
                type="button"
                :class="{ active: selectedCategoryId === String(category.id) }"
                @click="selectCategory(category.id)"
            >
                {{ category.name }}
            </button>
        </nav>

        <div v-if="isLoading" class="status-panel" role="status">
            <div class="loading-orb" aria-hidden="true" />
            <p>正在準備商品目錄…</p>
        </div>

        <div v-else-if="errorMessage" class="status-panel error" role="alert">
            <div class="status-icon" aria-hidden="true">!</div>
            <p>{{ errorMessage }}</p>
            <button type="button" class="retry-button" @click="fetchProducts">重新載入</button>
        </div>

        <div v-else-if="products.length === 0" class="status-panel">
            <div class="status-icon" aria-hidden="true">○</div>
            <p>目前尚未有可瀏覽的商品。</p>
        </div>

        <div v-else class="product-grid">
            <RouterLink v-for="item in products" :key="item.id" class="product-card" :to="`/product/${item.id}`"
                :aria-label="`查看商品：${item.name}`">
                <div class="image-well">
                    <img v-if="item.imageUrl" :src="item.imageUrl" :alt="item.name" class="product-image">
                    <span v-else class="placeholder-mark" aria-hidden="true">e</span>
                </div>

                <div class="product-info">
                    <p class="category">{{ item.categoryName || '精選商品' }}</p>
                    <h2>{{ item.name }}</h2>
                    <div class="product-bottom">
                        <strong>NT$ {{ item.price }}</strong>
                        <span class="view-detail">查看 <b aria-hidden="true">→</b></span>
                    </div>
                </div>
            </RouterLink>
        </div>

        <nav v-if="totalPages > 1" class="pagination" aria-label="商品頁碼">
            <button type="button" :disabled="currentPage === 0" @click="goToPage(currentPage - 1)">← 上一頁</button>
            <button
                v-for="page in pageNumbers"
                :key="page"
                type="button"
                :class="{ active: page === currentPage }"
                :aria-current="page === currentPage ? 'page' : undefined"
                @click="goToPage(page)"
            >
                {{ page + 1 }}
            </button>
            <button type="button" :disabled="currentPage === totalPages - 1" @click="goToPage(currentPage + 1)">下一頁 →</button>
        </nav>
    </section>
</template>

<style scoped>
.product-page {
    max-width: 1280px;
    min-height: 70svh;
    margin: 0 auto;
    padding: clamp(40px, 7vw, 92px) clamp(20px, 4vw, 56px) 0;
}

.catalogue-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 32px;
    margin-bottom: clamp(46px, 6vw, 74px);
}

.eyebrow {
    margin: 0 0 18px;
    color: var(--soft-accent);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.12em;
}

h1,
h2,
p {
    margin: 0;
}

h1,
h2 {
    color: var(--soft-text);
    font-family: var(--soft-display);
}

h1 {
    font-size: clamp(3rem, 6.2vw, 6.8rem);
    font-weight: 800;
    letter-spacing: -0.075em;
    line-height: 1;
}

h1 span {
    color: var(--soft-accent);
}

.catalogue-count {
    display: flex;
    align-items: center;
    gap: 14px;
    min-width: 158px;
    padding: 16px 20px;
    border-radius: 20px;
    box-shadow: var(--soft-inset);
}

.catalogue-count strong {
    color: var(--soft-accent);
    font-family: var(--soft-display);
    font-size: 2rem;
    line-height: 1;
}

.catalogue-count span {
    color: var(--soft-muted);
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    line-height: 1.35;
}

.category-filter {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: clamp(34px, 5vw, 56px);
}

.category-filter button {
    min-height: 44px;
    padding: 10px 18px;
    border: 0;
    border-radius: 14px;
    color: var(--soft-muted);
    background: var(--soft-bg);
    box-shadow: var(--soft-raised-small);
    font-weight: 700;
    cursor: pointer;
    transition: transform 300ms ease-out, box-shadow 300ms ease-out, color 300ms ease-out;
}

.category-filter button:hover {
    transform: translateY(-1px);
    box-shadow: var(--soft-raised-hover);
}

.category-filter button.active {
    color: white;
    background: var(--soft-accent);
    box-shadow: 6px 6px 12px rgb(108 99 255 / 0.28), -6px -6px 12px rgb(255 255 255 / 0.35);
}

.product-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(20px, 3vw, 34px);
}

.product-card {
    display: flex;
    min-width: 0;
    flex-direction: column;
    padding: 20px;
    border-radius: 32px;
    box-shadow: var(--soft-raised);
    color: inherit;
    text-decoration: none;
    transition: transform 300ms ease-out, box-shadow 300ms ease-out;
}

.product-card:hover {
    box-shadow: var(--soft-raised-hover);
    transform: translateY(-4px);
}

.product-card:active {
    box-shadow: var(--soft-inset);
    transform: translateY(1px);
}

.image-well {
    display: grid;
    min-height: 220px;
    place-items: center;
    overflow: hidden;
    border-radius: 24px;
    box-shadow: var(--soft-inset-deep);
}

.product-image {
    width: 100%;
    height: 220px;
    object-fit: contain;
}

.placeholder-mark {
    display: grid;
    width: 78px;
    height: 78px;
    place-items: center;
    border-radius: 24px;
    color: white;
    background: var(--soft-accent);
    box-shadow: 7px 7px 14px rgb(108 99 255 / 0.3), -7px -7px 14px rgb(255 255 255 / 0.35);
    font-family: var(--soft-display);
    font-size: 2rem;
    font-weight: 800;
}

.product-info {
    padding: 22px 6px 6px;
}

.category {
    color: var(--soft-muted);
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
}

.product-info h2 {
    min-height: 2.55em;
    margin-top: 9px;
    font-size: 1.32rem;
    font-weight: 800;
    letter-spacing: -0.04em;
    line-height: 1.27;
}

.product-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-top: 20px;
}

.product-bottom strong {
    color: var(--soft-accent);
    font-size: 1.05rem;
}

.view-detail {
    color: var(--soft-muted);
    font-size: 0.78rem;
    font-weight: 700;
}

.view-detail b {
    display: inline-block;
    margin-left: 6px;
    color: var(--soft-accent);
    font-size: 1rem;
    transition: transform 300ms ease-out;
}

.product-card:hover .view-detail b {
    transform: translateX(5px);
}

.pagination {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    margin-top: clamp(42px, 6vw, 70px);
}

.pagination button {
    min-width: 44px;
    min-height: 44px;
    padding: 10px 14px;
    border: 0;
    border-radius: 14px;
    color: var(--soft-muted);
    background: var(--soft-bg);
    box-shadow: var(--soft-raised-small);
    font-weight: 700;
    cursor: pointer;
}

.pagination button.active {
    color: white;
    background: var(--soft-accent);
}

.pagination button:disabled {
    opacity: 0.45;
    cursor: not-allowed;
}

.status-panel {
    display: grid;
    min-height: 320px;
    place-items: center;
    align-content: center;
    gap: 20px;
    padding: 40px;
    border-radius: 32px;
    box-shadow: var(--soft-inset-deep);
    color: var(--soft-muted);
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

.status-panel p {
    font-weight: 500;
}

.retry-button {
    min-height: 48px;
    padding: 12px 20px;
    border: 0;
    border-radius: 16px;
    color: white;
    background: var(--soft-accent);
    box-shadow: 6px 6px 12px rgb(108 99 255 / 0.28), -6px -6px 12px rgb(255 255 255 / 0.35);
    font-weight: 700;
    cursor: pointer;
}

.retry-button:active {
    box-shadow: var(--soft-inset);
}

@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}

@media (max-width: 900px) {
    .product-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (max-width: 600px) {
    .catalogue-header {
        align-items: flex-start;
        flex-direction: column;
    }

    .catalogue-count {
        min-width: 146px;
    }

    .product-grid {
        grid-template-columns: 1fr;
    }

    .product-card {
        padding: 18px;
    }

    .image-well {
        min-height: 190px;
    }
}
</style>
