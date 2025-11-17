<script setup>
import { computed } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { useRouter } from 'vue-router'
import AppHeader from '../../components/AppHeader.vue'
import AppFooter from '../../components/AppFooter.vue'
import { getAssetUrl } from '../../utils/assets'

const auth = useAuthStore()
const router = useRouter()

const isAuthenticated = computed(() => auth.isAuthenticated)

const logout = () => {
  auth.logout()
  router.push('/')
}

// Asset URLs
const bgImg1Src = getAssetUrl('3b647ba86b93a6f6ad4d4e23cbca320ddd9bae05.png')
const bgImg2Src = getAssetUrl('9ff92377ed91b288fee44b24989c7670ee2d50be.png')
const bgImg4Src = getAssetUrl('a4aa778fcd58ceecc24b6d085754fb0170db27d0.png')
const bgImg5Src = getAssetUrl('15f47f71f80b6474e00a66edd9fef321a837f795.png')
const bookPromoSrc = getAssetUrl('4816d2ebbaf9ddf9ad6a1e1f99f7b9bfb15fada7.png')
</script>

<template>
  <div class="page-container">
    <AppHeader :is-authenticated="isAuthenticated" :user="auth.user" @logout="logout" />

    <section id="hero" class="hero-section">
      <div class="hero-background">
        <img :src="bgImg1Src" alt="Library background" class="bg-img-1" />
        <img :src="bgImg2Src" alt="Color overlay" class="bg-img-2" />
        <img :src="bgImg2Src" alt="Color overlay" class="bg-img-3" />
        <img :src="bgImg4Src" alt="Decorative element" class="bg-img-4" />
        <img :src="bgImg5Src" alt="Decorative element" class="bg-img-5" />
      </div>

      <div class="hero-content-wrapper">
        <img :src="bookPromoSrc" alt="Qomus Saku book" class="book-promo-img" />
        <div class="hero-text-card">
          <h1 class="hero-title byzan-pedia-title">
            <span class="part1">Byzan</span><span class="part2">Pedia</span>
          </h1>
          <p class="hero-subtitle">Penerbit Buku</p>
          <p class="hero-author">By Byzan Education</p>
          <router-link to="#" class="btn btn-dark">Cek Sekarang</router-link>
        </div>
      </div>
    </section>

    <AppFooter :is-authenticated="isAuthenticated" :user="auth.user" @logout="logout" />
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Comfortaa:wght@600&display=swap');

:root {
  --color-primary: #009444;
  --color-secondary: #64fb5f;
  --color-text-light: #ffffff;
  --color-text-dark: #000000;
  --color-bg-dark: #121212;
  --font-main: 'Montserrat', sans-serif;
  --font-secondary: 'Comfortaa', sans-serif;
}

* {
  box-sizing: border-box;
}

.page-container {
  max-width: 100%;
  margin: 0 auto;
  position: relative;
  overflow: hidden;
  background-color: #ffffff;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 24px;
  border-radius: 5px;
  font-weight: 600;
  font-size: 18px;
  cursor: pointer;
  border: none;
  text-align: center;
  text-decoration: none;
  font-family: var(--font-main);
  transition: opacity 0.2s;
}

.btn:hover {
  opacity: 0.8;
}

.btn-green {
  background-color: var(--color-primary);
  color: var(--color-text-light);
}

.btn-white {
  background-color: var(--color-text-light);
  color: var(--color-text-dark);
}

.btn-dark {
  background-color: var(--color-text-dark);
  color: var(--color-text-light);
  border-radius: 18.6px;
  padding: 8px 38px;
  font-size: 17.8px;
}

/* Hero Section */
.hero-section {
  position: relative;
  height: 878px;
  margin-top: 0px;
  overflow: hidden;
}

.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}

.hero-background img {
  position: absolute;
  pointer-events: none;
  user-select: none;
}

.bg-img-1 {
  top: -5px;
  left: 0;
  width: 1455px;
  height: 1011px;
}

.bg-img-2 {
  top: 605px;
  left: -631px;
  width: 1316px;
  height: 892px;
}

.bg-img-3 {
  top: 0;
  left: 988px;
  width: 698px;
  height: 596px;
  transform: scale(0.53, 0.67);
  transform-origin: top left;
}

.bg-img-4 {
  top: 596px;
  left: 37px;
  width: 290px;
  height: 231px;
}

.bg-img-5 {
  top: 728px;
  left: 765px;
  width: 120px;
  height: 108px;
  transform: rotate(21.27deg);
}

.hero-content-wrapper {
  position: relative;
  z-index: 2;
  height: 100%;
}

.book-promo-img {
  position: absolute;
  top: 211px;
  left: 164px;
  width: 438px;
  height: 351px;
}

.hero-text-card {
  position: absolute;
  top: 310px;
  left: 593px;
  width: 565px;
  height: 299px;
  background: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(3px);
  box-shadow: 0px 4px 4px rgba(255, 255, 255, 0.25);
  border-radius: 0px 54px 54px 54px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  text-align: center;
  color: var(--color-text-light);
}

.hero-title {
  font-size: 69.85px;
  line-height: 1.2;
  margin: 0;
  font-family: var(--font-main);
}

.byzan-pedia-title .part1 {
  font-weight: 800;
}

.byzan-pedia-title .part2 {
  font-weight: 500;
}

.hero-subtitle {
  font-size: 57px;
  font-weight: 700;
  color: var(--color-secondary);
  margin: -10px 0 10px;
  font-family: var(--font-main);
}

.hero-author {
  font-size: 35px;
  font-weight: 700;
  margin: 0 0 20px;
  font-family: var(--font-main);
}

@media (max-width: 1200px) {
  .page-container {
    padding-left: 15px;
    padding-right: 15px;
  }

  .hero-text-card {
    left: auto;
    right: 5%;
    width: 450px;
  }

  .book-promo-img {
    left: 5%;
    width: 350px;
    height: auto;
  }
}

@media (max-width: 768px) {
  .btn {
    font-size: 16px;
    padding: 6px 18px;
  }

  .hero-section {
    height: auto;
    padding-bottom: 50px;
    margin-top: 60px;
  }

  .hero-content-wrapper {
    position: static;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }

  .book-promo-img {
    position: static;
    width: 60%;
    max-width: 300px;
    margin-top: 20px;
  }

  .hero-text-card {
    position: static;
    width: 90%;
    height: auto;
    padding: 20px;
  }

  .hero-title {
    font-size: 48px;
  }

  .hero-subtitle {
    font-size: 36px;
  }

  .hero-author {
    font-size: 24px;
  }
}
</style>

