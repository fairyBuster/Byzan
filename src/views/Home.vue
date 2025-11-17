<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import AppFooter from '../components/AppFooter.vue'
import AppHeader from '../components/AppHeader.vue'
import { getAssetUrl } from '../utils/assets'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()

onMounted(() => {
  // Tidak memanggil endpoint /me; UI tidak bergantung pada profil.
})

const isAuthenticated = computed(() => auth.isAuthenticated)
const displayName = computed(() => auth.user?.name || auth.user?.email || '')

const heroBackgroundSrc = getAssetUrl('9c94e32a83719ff8f61468240cd520818cd948cf.png')
const heroGradientSrc = getAssetUrl('1546614f57dbcbddaad5b7f9eda092ce3f610db4.png')
const scrollIndicatorSrc = getAssetUrl('6b67e94644a008c44eb8be2a796f9a04f64046af.png')
const aboutImageSrc = getAssetUrl('d6e9d911e05e4853dfe6b144f93286827d807a75.png')

// Assets untuk Features Section (disamakan dengan about/Index.vue)
const featuresBg1Src = getAssetUrl('a4172cfc499709269cb30af84c815743998b654c.png')
const featuresBg2Src = getAssetUrl('389_106.svg')
const postCardImageSrc = getAssetUrl('54f333db7281a49580cc7f2362aa68664d3460ec.png')
const courseImageSrc = getAssetUrl('5bd5c69c68fe54919744198aea008ec38c5ccf96.png')
const courseOverlaySrc = getAssetUrl('389_27.svg')
const pediaImage1Src = getAssetUrl('54f333db7281a49580cc7f2362aa68664d3460ec.png')
const pediaImage2Src = getAssetUrl('3b647ba86b93a6f6ad4d4e23cbca320ddd9bae05.png')

const productImages = {
  course: getAssetUrl('45f53bfabc85748aba3e23079278b1ae83c9ca3c.png'),
  pedia: getAssetUrl('5bd5c69c68fe54919744198aea008ec38c5ccf96.png'),
  post: getAssetUrl('4211d700a22f97457587d6472900c8916dd31370.png'),
}

const heroBackgroundStyle = computed(() => ({
  '--hero-gradient-image': `url(${heroGradientSrc})`,
}))

const logout = () => {
  auth.logout()
}

// Rotasi otomatis kartu fitur: yang berada di tengah akan berganti
const centerIndex = ref(1) // 0: Post, 1: Course, 2: Pedia (awal: Course di tengah)
const rotateIntervalMs = 6500
let rotateTimer

const isCenter = (i) => centerIndex.value === i
const leftIndex = computed(() => (centerIndex.value + 2) % 3)
const rightIndex = computed(() => (centerIndex.value + 1) % 3)

const positionClasses = (i) => ({
  'card-center': isCenter(i),
  'card-side': !isCenter(i),
  'pos-left': i === leftIndex.value,
  'pos-center': i === centerIndex.value,
  'pos-right': i === rightIndex.value,
})

const titleClass = (i) => (isCenter(i) ? 'card-title-center' : 'card-title-side')
const linkClass = (i) => (isCenter(i) ? 'card-link-center' : 'card-link')

const startAuto = () => {
  stopAuto()
  rotateTimer = setInterval(() => {
    centerIndex.value = (centerIndex.value + 1) % 3
  }, rotateIntervalMs)
}

const stopAuto = () => {
  if (rotateTimer) clearInterval(rotateTimer)
}

const pauseAuto = () => stopAuto()
const resumeAuto = () => startAuto()

const goLeft = () => {
  stopAuto()
  centerIndex.value = (centerIndex.value + 2) % 3
}

const goRight = () => {
  stopAuto()
  centerIndex.value = (centerIndex.value + 1) % 3
}

// Keyboard arrows
const onKeyDown = (e) => {
  if (e.key === 'ArrowLeft') goLeft()
  if (e.key === 'ArrowRight') goRight()
}

// Touch swipe (mobile)
const touchStartX = ref(0)
const onTouchStart = (e) => {
  touchStartX.value = e.changedTouches?.[0]?.clientX || 0
}
const onTouchEnd = (e) => {
  const endX = e.changedTouches?.[0]?.clientX || 0
  const delta = endX - touchStartX.value
  if (Math.abs(delta) > 40) {
    if (delta < 0) goRight()
    else goLeft()
  }
}

onMounted(() => {
  startAuto()
  window.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  stopAuto()
  window.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
  <div class="page-wrapper">
    <AppHeader :is-authenticated="isAuthenticated" :user="auth.user" @logout="logout" />

    <section id="hero" class="hero-section">
      <div class="hero-background" aria-hidden="true" :style="heroBackgroundStyle">
        <img
          :src="heroBackgroundSrc"
          alt="Group of students"
          class="hero-bg-image"
          @error="console.error('Failed to load hero background:', heroBackgroundSrc)"
          @load="console.log('Hero background loaded:', heroBackgroundSrc)"
        />
        <div class="hero-gradient hero-gradient-1"></div>
        <div class="hero-gradient hero-gradient-2"></div>
      </div>
      <div class="hero-content">
        <h1 class="hero-title">
          <span class="line-1">Bersama Kita</span>
          <span class="line-2">Level Up Literasi !</span>
          <span class="line-3">dengan sentuhan digitalisasi</span>
        </h1>
        <p class="hero-description">
          Platform pembelajaran multi-format untuk menaikkan literasi bangsa dengan
          pengalaman digital yang seru dan relevan.
        </p>
        <div class="hero-cta">
          <router-link v-if="!isAuthenticated" to="/register" class="btn btn-primary">Mulai Sekarang</router-link>
          <a href="#products" class="btn btn-secondary">Jelajahi Produk</a>
        </div>
        <p v-if="isAuthenticated" class="hero-subtext">
          Selamat datang kembali, {{ displayName }}
        </p>
      </div>
      <a href="#products" class="scroll-down" aria-label="Scroll to products">
        <img :src="scrollIndicatorSrc" alt="Scroll down arrow" />
      </a>
    </section>

   <section id="features" class="features-section">
      <div class="features-bg">
        <img :src="featuresBg1Src" alt="Abstract background" class="features-bg-img1" />
        <img :src="featuresBg2Src" alt="Grid background" class="features-bg-img2" />
      </div>

      <div class="features-content">
        <h2 class="features-title">Learn, Grow, and Sharing with Us.</h2>

        <div
          class="features-cards"
          @mouseenter="pauseAuto"
          @mouseleave="resumeAuto"
          @touchstart="onTouchStart"
          @touchend="onTouchEnd"
        >
          <div class="card" :class="positionClasses(0)">
            <div class="card-image-wrapper">
              <img :src="postCardImageSrc" alt="Byzan Post Image" class="card-img" />
            </div>
            <h3 :class="titleClass(0)">Byzan Post</h3>
            <router-link to="/byzanpost" :class="linkClass(0)">Click Here For Reading</router-link>
          </div>

          <div class="card" :class="positionClasses(1)">
            <div class="card-image-wrapper-center">
              <div class="merged-image-container">
                <img :src="courseImageSrc" alt="Ilmu Jurumiyah Course" class="card-img-center-main" />
                <img :src="courseOverlaySrc" alt="Image overlay" class="card-img-center-overlay" />
              </div>
              <div class="card-image-text-overlay">
                <span class="free-course-tag">Kursus Gratis!</span>
                <p class="course-title">
                  Ilmu Jurumiyah<br /><span>Metode Mesir</span>
                </p>
              </div>
            </div>
            <h3 :class="titleClass(1)">Byzan Course</h3>
            <router-link to="/course" :class="linkClass(1)">Click Here For Free Course</router-link>
          </div>

          <div class="card" :class="positionClasses(2)">
            <div class="card-image-wrapper">
              <div class="merged-image-container">
                <img
                  :src="pediaImage1Src"
                  alt="Byzan Pedia Image 1"
                  style="position: absolute; top: -5.87px; left: 0.84px; width: 288.05px; height: 192.06px; object-fit: cover;"
                />
                <img
                  :src="pediaImage2Src"
                  alt="Byzan Pedia Image 2"
                  style="position: absolute; top: 10.44px; left: -1.45px; width: 290.15px; height: 201.52px; object-fit: cover;"
                />
              </div>
            </div>
            <h3 :class="titleClass(2)">Byzan Pedia</h3>
            <router-link to="/byzanpedia" :class="linkClass(2)">Click Here For Reading</router-link>
          </div>
          <!-- Kontrol manual -->
          <button class="features-nav prev" @click="goLeft" aria-label="Previous">◄</button>
          <button class="features-nav next" @click="goRight" aria-label="Next">►</button>
        </div>
      </div>
    </section>

    <section id="about" class="about-section">
      <div class="about-media">
        <img :src="aboutImageSrc" alt="Students collaboration" />
      </div>
      <div class="about-content">
        <p class="eyebrow">Tentang Kami</p>
        <h2>Byzan Education adalah gerakan literasi digital</h2>
        <p>
          Kami membangun pengalaman belajar yang hangat dan humanis melalui pendekatan teknologi,
          desain, dan komunitas. Dengan ribuan pelajar aktif serta mitra sekolah di berbagai daerah,
          kami menghadirkan solusi end-to-end untuk peningkatan literasi.
        </p>
        <ul class="about-stats">
          <li>
            <span class="stat-value">120K+</span>
            <span class="stat-label">Pengguna aktif</span>
          </li>
          <li>
            <span class="stat-value">350+</span>
            <span class="stat-label">Sekolah mitra</span>
          </li>
          <li>
            <span class="stat-value">40</span>
            <span class="stat-label">Provinsi terjangkau</span>
          </li>
        </ul>
        <div class="about-actions">
          <a href="#products" class="btn btn-primary">Gabung Komunitas</a>
          <a href="#" class="btn btn-secondary">Download Company Deck</a>
        </div>
      </div>
    </section>


    <AppFooter :is-authenticated="isAuthenticated" :user="auth.user" @logout="logout" />
  </div>
</template>

<style>
.page-wrapper {
  font-family: var(--font-montserrat);
  margin: 0 auto;
  background-color: var(--color-light);
  color: var(--color-text);
  overflow-x: hidden;
  min-height: 100vh;
}

.hero-section {
  height: 873px;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  text-align: center;
  color: var(--color-text);
  margin-top: -79px;
  overflow: hidden;
}

.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.hero-bg-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
  min-width: 100%;
  min-height: 100%;
}

.hero-gradient {
  position: absolute;
  background-image: var(--hero-gradient-image);
  background-size: cover;
}

.hero-gradient-1 {
  width: 2417px;
  height: 2602px;
  top: 37px;
  left: 292px;
  transform: rotate(55.48deg);
}

.hero-gradient-2 {
  width: 1000px;
  height: 1365px;
  top: 72px;
  left: -680px;
  transform: rotate(-97.35deg);
}

.hero-content {
  padding-top: 199px;
  max-width: 780px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  position: relative;
  z-index: 2;
}

.hero-title {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.hero-title .line-1 {
  font-family: var(--font-comic-neue);
  font-weight: 700;
  font-size: 33px;
  text-transform: capitalize;
}

.hero-title .line-2 {
  font-family: var(--font-comfortaa);
  font-weight: 700;
  font-size: 50px;
  text-transform: capitalize;
}

.hero-title .line-3 {
  font-family: var(--font-montserrat);
  font-weight: 600;
  font-size: 18.5px;
  color: var(--color-primary);
}

.hero-description {
  font-size: 18px;
  line-height: 1.6;
  color: #202020;
}

.hero-cta {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.hero-subtext {
  margin-top: 24px;
  font-size: 18px;
  font-weight: 500;
  color: var(--color-dark);
}

.scroll-down {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 50px;
  height: 61px;
  z-index: 1;
}

.scroll-down img {
  width: 100%;
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%,
  20%,
  50%,
  80%,
  100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-20px);
  }
  60% {
    transform: translateY(-10px);
  }
}

@media (max-width: 768px) {
  .hero-section {
    height: 60vh;
  }

  .hero-content {
    padding-top: 150px;
  }

  .hero-title .line-1 {
    font-size: 28px;
  }

  .hero-title .line-2 {
    font-size: 40px;
  }

  .hero-title .line-3 {
    font-size: 16px;
  }

  .hero-cta {
    flex-direction: column;
    width: 100%;
  }
}

.products-section,
.about-section,
.cta-section {
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 24px;
}

.section-heading {
  text-align: center;
  margin-bottom: 48px;
}

.eyebrow {
  font-size: 14px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--color-primary);
  margin-bottom: 12px;
  font-weight: 600;
}

.section-heading h2 {
  font-size: 40px;
  margin-bottom: 16px;
}

.section-subtitle {
  color: #4f4f4f;
  font-size: 18px;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
}

.product-card {
  background-color: #fff;
  border-radius: 24px;
  padding: 32px;
  box-shadow: 0 25px 70px rgba(0, 0, 0, 0.07);
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.product-card img {
  width: 72px;
  height: 72px;
  object-fit: contain;
}

.product-card h3 {
  font-size: 22px;
}

.product-card p {
  flex: 1;
  color: #4f4f4f;
  line-height: 1.6;
}

.product-card .link {
  font-weight: 600;
  color: var(--color-primary);
}

.about-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 48px;
  align-items: center;
}

.about-media img {
  width: 100%;
  border-radius: 40px;
  object-fit: cover;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.12);
}

.about-content h2 {
  font-size: 36px;
  margin-bottom: 16px;
}

.about-content p {
  font-size: 18px;
  line-height: 1.7;
  color: #3c3c3c;
}

.about-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  margin: 32px 0;
  padding: 0;
  list-style: none;
}

.about-stats li {
  flex: 1;
  min-width: 140px;
}

.stat-value {
  display: block;
  font-size: 36px;
  font-weight: 700;
  color: var(--color-primary);
}

.stat-label {
  color: #4f4f4f;
}

.about-actions {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.cta-section {
  padding-bottom: 120px;
}

.cta-card {
  background: linear-gradient(135deg, #009444 0%, #00b45a 100%);
  border-radius: 32px;
  padding: 48px;
  color: #fff;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.cta-card h2 {
  font-size: 32px;
  max-width: 540px;
}

.cta-card .btn-primary {
  background-color: #fff;
  color: #009444;
}

@media (max-width: 600px) {
  .cta-card {
    padding: 32px;
  }
}

/* === Features Section (disamakan dengan about/Index.vue) === */
.features-section {
  position: relative;
  padding-top: 68px;
  padding-bottom: 203px;
  background-color: #0a1e2a;
  overflow: hidden;
}

.features-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.features-bg-img1 {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  height: 1080px;
  max-width: none;
  object-fit: cover;
}

.features-bg-img2 {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 1823px;
  height: 994px;
  opacity: 0.5;
  max-width: none;
  object-fit: cover;
}

.features-content {
  position: relative;
  z-index: 2;
  text-align: center;
  max-width: 100%;
  margin: 0 auto;
  padding: 0 20px;
  width: 100%;
}

.features-title {
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  font-size: 30px;
  color: var(--text-light);
  margin-bottom: 162px;
}

.features-cards {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  gap: 40px;
  flex-wrap: wrap;
  position: relative;
}

/* Kendali urutan flex agar posisi tengah bisa berganti */
.pos-left { order: 1; }
.pos-center { order: 2; }
.pos-right { order: 3; }

.card {
  text-align: center;
}

.card-side {
  width: 333px;
  height: 283px;
  background-color: rgba(217, 217, 217, 0.4);
  border-radius: 22px;
  backdrop-filter: blur(3px);
  box-shadow: 2.6px 7.9px 14.3px 6.1px rgba(255, 255, 255, 0.5);
  padding: 15px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: width 0.4s ease, height 0.4s ease, transform 0.4s ease, box-shadow 0.4s ease;
}

.card-image-wrapper {
  width: 289px;
  height: 166px;
  border-radius: 15px;
  overflow: hidden;
  margin-bottom: 11px;
  position: relative;
}

.card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-title-side {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 40px;
  color: var(--text-light);
  line-height: 1.2;
  margin: 0 0 10px 0;
}

.card-link {
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  font-size: 13px;
  color: var(--text-light);
  text-decoration: none;
  transition: opacity 0.2s;
}

.card-link:hover {
  opacity: 0.8;
}

.card-center {
  width: 499px;
  height: 467px;
  background-color: var(--bg-grey);
  border-radius: 46px;
  backdrop-filter: blur(10px);
  box-shadow: inset 15.8px 14.9px 12.2px 0px rgba(255, 255, 255, 0.1), 10.5px 8.8px 22.6px 0px rgba(0, 0, 0, 0.05);
  padding: 23px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: width 0.4s ease, height 0.4s ease, transform 0.4s ease, box-shadow 0.4s ease;
  transform: scale(1.01);
}

.card-image-wrapper-center {
  width: 451px;
  height: 284px;
  position: relative;
  margin-bottom: 17px;
  box-shadow: inset 4.4px 3.5px 3.5px 0px rgba(255, 255, 255, 0.25);
  border-radius: 15px;
  overflow: hidden;
}

/* Saat kartu non-kursus menjadi center, skala wrapper side ke ukuran center */
.card-center .card-image-wrapper {
  width: 451px;
  height: 284px;
}

/* Saat kursus menjadi side, kecilkan wrapper center mengikuti ukuran side */
.card-side .card-image-wrapper-center {
  width: 289px;
  height: 166px;
}

.merged-image-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.card-img-center-main {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-img-center-overlay {
  position: absolute;
  width: 65%;
  height: auto;
  bottom: 2%;
  left: 0;
  opacity: 0.6;
  backdrop-filter: blur(1px);
  object-fit: cover;
}

.card-image-text-overlay {
  position: absolute;
  top: 72%;
  left: 5%;
  text-align: left;
  color: var(--text-light);
}

.free-course-tag {
  font-family: 'Shadows Into Light', cursive;
  font-size: 26px;
  transform: rotate(3.87deg);
  display: inline-block;
  margin-bottom: -10px;
}

.course-title {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 29px;
  line-height: 0.9;
  margin: 0;
}

.course-title span {
  font-weight: 600;
  font-size: 17.5px;
}

.card-title-center {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 61px;
  color: var(--primary-green);
  line-height: 1.2;
  margin: 0 0 10px 0;
}

.card-link-center {
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  font-size: 16.7px;
  color: var(--text-dark);
  text-decoration: none;
  transition: opacity 0.2s;
}

.card-link-center:hover {
  opacity: 0.8;
}

/* Sweep overlay di background section agar kartu tidak bergoyang */
.features-section {
  position: relative;
  overflow: hidden;
}

.features-section::after {
  content: "";
  position: absolute;
  inset: 0;
  left: -30%;
  width: 60%;
  height: 100%;
  background: radial-gradient(
    60% 120% at 50% 50%,
    rgba(96, 233, 83, 0.25) 0%,
    rgba(96, 233, 83, 0.15) 35%,
    rgba(96, 233, 83, 0.08) 55%,
    rgba(96, 233, 83, 0.0) 70%
  );
  filter: blur(30px);
  transform: translateX(-120%);
  animation: sweepOverlay 10s ease-in-out infinite;
  pointer-events: none;
}

@keyframes sweepOverlay {
  from {
    transform: translateX(-120%);
  }
  to {
    transform: translateX(120%);
  }
}

.features-section:hover::after {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .features-section::after {
    animation: none;
  }
}

@media (max-width: 992px) {
  .features-cards {
    flex-direction: column;
    align-items: center;
    gap: 30px;
  }

  .card-center {
    order: -1;
  }

  .card-side,
  .card-center {
    width: 100%;
    max-width: 500px;
  }

  .card-image-wrapper-center {
    width: 100%;
    max-width: 451px;
  }
}

@media (max-width: 768px) {
  .features-title {
    font-size: 24px;
    margin-bottom: 80px;
  }

  .card-title-side {
    font-size: 32px;
  }

  .card-title-center {
    font-size: 48px;
  }
}

</style>
.merged-image-container img {
  position: absolute !important;
  inset: 0 !important;
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important;
}

.features-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: rgba(255,255,255,0.35);
  color: var(--text-dark);
  box-shadow: 0 6px 18px rgba(0,0,0,0.2);
  cursor: pointer;
  backdrop-filter: blur(4px);
}
.features-nav:hover { background: rgba(255,255,255,0.5); }
.features-nav.prev { left: -10px; }
.features-nav.next { right: -10px; }