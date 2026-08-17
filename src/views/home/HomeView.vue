<script setup>
import { onMounted, ref } from 'vue'
import { productApi } from '@/api/productApi'

const categories = ref([])

const fetchCategories = async () => {
  try {
    categories.value = await productApi.getCategories()
  } catch (error) {
    // 分類區載入失敗時不影響首頁其他內容。
    categories.value = []
  }
}

onMounted(fetchCategories)
</script>

<template>
  <div class="home-page ui-page">
    <section class="hero-section" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow">ESHOP · A QUIETER WAY TO SHOP</p>
        <h1 id="hero-title">生活，<br><span>剛剛好。</span></h1>
        <p class="hero-description">
          精心挑選日常所需，用舒服的節奏發現適合你的商品。
        </p>
        <RouterLink class="primary-button" to="/products">
          開始探索 <span aria-hidden="true">→</span>
        </RouterLink>
      </div>

      <div class="hero-visual" aria-hidden="true">
        <div class="orb orb-large">
          <div class="orb-middle">
            <div class="orb-small">e</div>
          </div>
        </div>
        <p>CALM<br>CHOICE</p>
      </div>
    </section>

    <section class="benefits-section" aria-labelledby="benefits-title">
      <div class="section-heading">
        <p class="eyebrow">WHY ESHOP</p>
        <h2 id="benefits-title">簡單、安心、<br><span>剛好適合。</span></h2>
      </div>

      <div class="benefit-list">
        <article class="benefit-card">
          <div class="icon-well">01</div>
          <h3>精選商品</h3>
          <p>把選擇留給真正需要的事物，讓每一次購物更有效率。</p>
        </article>
        <article class="benefit-card">
          <div class="icon-well">02</div>
          <h3>安心結帳</h3>
          <p>清楚掌握訂單與付款資訊，從購物袋到完成訂購都很直覺。</p>
        </article>
        <article class="benefit-card">
          <div class="icon-well success">03</div>
          <h3>日常送達</h3>
          <p>從 3C、生活用品到服飾配件，補足每一個平凡卻重要的日常。</p>
        </article>
      </div>
    </section>

    <section class="catalogue-section" aria-labelledby="catalogue-title">
      <div class="catalogue-copy">
        <p class="eyebrow">THE CATALOGUE</p>
        <h2 id="catalogue-title">找到讓生活<br><span>更順手的物件。</span></h2>
        <p>在我們的商品目錄中，從容地選擇下一件你會喜歡的商品。</p>
        <RouterLink class="secondary-button" to="/products">瀏覽所有商品 <span aria-hidden="true">→</span></RouterLink>
      </div>
      <div class="product-surface">
        <div class="surface-inner">
          <RouterLink
            v-for="(category, index) in categories"
            :key="category.id"
            class="mini-card"
            :to="{ path: '/products', query: { categoryId: category.id } }"
          >
            <span>{{ String(index + 1).padStart(2, '0') }}</span>
            <b>{{ category.name }}</b>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  max-width: 1280px;
  margin: 0 auto;
  padding: clamp(28px, 5vw, 72px) clamp(20px, 4vw, 56px) 0;
}

.hero-section,
.benefits-section,
.catalogue-section {
  display: grid;
  gap: clamp(36px, 6vw, 88px);
}

.hero-section {
  grid-template-columns: minmax(0, 1.05fr) minmax(300px, 0.95fr);
  align-items: center;
  min-height: min(610px, calc(100svh - 84px));
  padding-block: 20px;
}

.hero-copy {
  padding: clamp(22px, 4vw, 50px);
}

.eyebrow {
  margin: 0 0 22px;
  color: var(--soft-accent);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
}

h1,
h2,
h3,
p {
  margin: 0;
}

h1,
h2,
h3 {
  font-family: var(--soft-display);
  color: var(--soft-text);
}

h1 {
  max-width: 650px;
  font-size: clamp(3.5rem, 7.5vw, 7.5rem);
  font-weight: 800;
  letter-spacing: -0.075em;
  line-height: 1.01;
}

h1 span,
h2 span {
  color: var(--soft-accent);
}

.hero-description {
  max-width: 400px;
  margin-top: 28px;
  color: var(--soft-muted);
  font-size: clamp(1rem, 1.4vw, 1.15rem);
  font-weight: 500;
  line-height: 1.75;
}

.primary-button,
.secondary-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  min-height: 54px;
  margin-top: 34px;
  padding: 14px 22px;
  border-radius: 16px;
  font-weight: 700;
  text-decoration: none;
  transition: transform 300ms ease-out, box-shadow 300ms ease-out, background 300ms ease-out;
}

.primary-button {
  color: white;
  background: var(--soft-accent);
  box-shadow: 7px 7px 14px rgb(108 99 255 / 0.32), -7px -7px 14px rgb(255 255 255 / 0.35);
}

.primary-button:hover,
.secondary-button:hover {
  transform: translateY(-2px);
  box-shadow: var(--soft-raised-hover);
}

.primary-button:active,
.secondary-button:active {
  transform: translateY(1px);
  box-shadow: var(--soft-inset);
}

.hero-visual {
  position: relative;
  display: grid;
  min-height: 480px;
  place-items: center;
  overflow: hidden;
  border-radius: 32px;
  box-shadow: var(--soft-inset-deep);
}

.hero-visual>p {
  position: absolute;
  right: 12%;
  bottom: 12%;
  color: var(--soft-muted);
  font-family: var(--soft-display);
  font-size: clamp(1.2rem, 2vw, 1.8rem);
  font-weight: 800;
  letter-spacing: -0.06em;
  line-height: 0.9;
}

.orb {
  display: grid;
  place-items: center;
  border-radius: 50%;
  transition: transform 500ms ease-out;
}

.orb-large {
  width: min(30vw, 350px);
  aspect-ratio: 1;
  box-shadow: var(--soft-raised);
  animation: soft-float 3s ease-in-out infinite;
}

.orb-middle {
  display: grid;
  width: 70%;
  aspect-ratio: 1;
  place-items: center;
  border-radius: 50%;
  box-shadow: var(--soft-inset-deep);
}

.orb-small {
  display: grid;
  width: 54%;
  aspect-ratio: 1;
  place-items: center;
  border-radius: 50%;
  color: white;
  background: var(--soft-accent);
  box-shadow: 7px 7px 14px rgb(108 99 255 / 0.3), -7px -7px 14px rgb(255 255 255 / 0.35);
  font-family: var(--soft-display);
  font-size: 2rem;
  font-weight: 800;
}

.hero-visual:hover .orb-large {
  transform: scale(1.04) rotate(10deg);
}

.benefits-section {
  grid-template-columns: minmax(230px, 0.72fr) minmax(0, 1.28fr);
  align-items: start;
  margin-top: clamp(80px, 12vw, 160px);
}

.section-heading {
  position: sticky;
  top: 110px;
  padding: 30px;
  border-radius: 32px;
  box-shadow: var(--soft-raised);
}

h2 {
  font-size: clamp(2.35rem, 4.4vw, 4.75rem);
  font-weight: 800;
  letter-spacing: -0.065em;
  line-height: 1.04;
}

.benefit-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.benefit-card {
  min-height: 300px;
  padding: 30px;
  border-radius: 32px;
  box-shadow: var(--soft-raised);
  transition: transform 300ms ease-out, box-shadow 300ms ease-out;
}

.benefit-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--soft-raised-hover);
}

.icon-well {
  display: grid;
  width: 58px;
  height: 58px;
  place-items: center;
  border-radius: 18px;
  color: var(--soft-accent);
  box-shadow: var(--soft-inset-deep);
  font-family: var(--soft-display);
  font-size: 0.8rem;
  font-weight: 800;
}

.icon-well.success {
  color: var(--soft-success);
}

.benefit-card h3 {
  margin-top: 34px;
  font-size: 1.25rem;
  font-weight: 800;
}

.benefit-card p {
  margin-top: 14px;
  color: var(--soft-muted);
  font-size: 0.96rem;
  line-height: 1.7;
}

.catalogue-section {
  grid-template-columns: minmax(0, 0.95fr) minmax(300px, 1.05fr);
  align-items: stretch;
  margin-top: clamp(80px, 12vw, 160px);
}

.catalogue-copy,
.product-surface {
  padding: clamp(30px, 5vw, 64px);
  border-radius: 32px;
}

.catalogue-copy {
  box-shadow: var(--soft-raised);
}

.catalogue-copy>p:not(.eyebrow) {
  max-width: 400px;
  margin-top: 26px;
  color: var(--soft-muted);
  line-height: 1.75;
}

.secondary-button {
  color: var(--soft-text);
  box-shadow: var(--soft-raised-small);
}

.product-surface {
  display: grid;
  place-items: center;
  box-shadow: var(--soft-inset-deep);
}

.surface-inner {
  display: grid;
  width: min(100%, 370px);
  gap: 16px;
  padding: 22px;
  border-radius: 26px;
  box-shadow: var(--soft-raised);
}

.mini-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 72px;
  padding: 14px 18px;
  border-radius: 16px;
  box-shadow: var(--soft-inset);
  color: inherit;
  text-decoration: none;
  transition: transform 300ms ease-out, box-shadow 300ms ease-out;
}

.mini-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--soft-raised-small);
}

.mini-card span {
  color: var(--soft-accent);
  font-size: 0.8rem;
  font-weight: 700;
}

.mini-card b {
  font-family: var(--soft-display);
  letter-spacing: 0.04em;
}

@media (max-width: 960px) {
  .benefit-list {
    grid-template-columns: 1fr;
  }

  .benefit-card {
    min-height: auto;
  }
}

@media (max-width: 760px) {

  .hero-section,
  .benefits-section,
  .catalogue-section {
    grid-template-columns: 1fr;
    gap: 36px;
  }

  .hero-section {
    min-height: auto;
  }

  .hero-copy {
    padding: 20px 6px;
  }

  .hero-visual {
    min-height: 360px;
  }

  .orb-large {
    width: min(70vw, 290px);
  }

  .benefits-section,
  .catalogue-section {
    margin-top: 80px;
  }

  .section-heading {
    position: static;
  }

  .catalogue-copy,
  .product-surface,
  .section-heading,
  .benefit-card {
    border-radius: 28px;
  }
}
</style>
