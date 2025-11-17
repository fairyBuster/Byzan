<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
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
const heroBgGradientSrc = getAssetUrl('1546614f57dbcbddaad5b7f9eda092ce3f610db4.png')
const heroImageSrc = getAssetUrl('9225467f6bbd20d904d0887f5ae9ddcd26a6e1f4.png')
const aboutIconSrc = getAssetUrl('c29de5aa1fc5f0701ae31f5c8e6620820754d49e.png')
const featuresBg1Src = getAssetUrl('a4172cfc499709269cb30af84c815743998b654c.png')
const featuresBg2Src = getAssetUrl('389_106.svg')
const postCardImageSrc = getAssetUrl('54f333db7281a49580cc7f2362aa68664d3460ec.png')
const courseImageSrc = getAssetUrl('5bd5c69c68fe54919744198aea008ec38c5ccf96.png')
const courseOverlaySrc = getAssetUrl('389_27.svg')
const pediaImage1Src = getAssetUrl('54f333db7281a49580cc7f2362aa68664d3460ec.png')
const pediaImage2Src = getAssetUrl('3b647ba86b93a6f6ad4d4e23cbca320ddd9bae05.png')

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
  <div class="main-container">
    <AppHeader :is-authenticated="isAuthenticated" :user="auth.user" @logout="logout" />

    <section id="hero" class="hero-section">
      <div class="hero-background">
        <img :src="heroBgGradientSrc" alt="Gradient background" class="hero-bg-gradient" />
      </div>

      <div class="hero-content-wrapper">
        <div class="hero-content">
          <div class="hero-text">
            <h1 class="hero-title">About Us.</h1>
            <h2 class="hero-subtitle">Byzan Education</h2>
            <div class="hero-quote-box">
              <span class="hero-quote-mark">"</span>
              <p class="hero-quote-text">
                Byzan Education hadir sebagai ruang belajar digital yang berfokus pada misi besar: Bersama Kita, Level Up Literasi!
              </p>
            </div>
          </div>
          <div class="hero-image-container">
            <img :src="heroImageSrc" alt="Three cartoon characters waving" class="hero-image" />
          </div>
        </div>
      </div>
    </section>

      <section id="about" class="about-section">
        <div class="main-container">
          <div class="about-intro">
            <img :src="aboutIconSrc" alt="Byzan Education Icon" class="about-icon" />
            <div class="about-intro-text">
              <h3>Byzan Education</h3>
              <p>
                Byzan Education adalah platform yang bergerak di bidang pendidikan dan literasi keilmuan islam, dengan misi menghadirkan pengalaman belajar yang mudah, menyenangkan, dan relevan dengan sentuhan digitalisasi.
              </p>
              <p>
                Berawal dari semangat untuk belajar dan berbagi manfaat, Byzan lahir sebagai ruang bagi siapa saja yang ingin mengenal dan mempelajari Islam — baik dari dasar maupun pada level yang lebih mendalam. Kami percaya bahwa setiap orang, tanpa memandang latar belakangnya, berhak untuk mendapatkan akses terhadap ilmu yang benar dan kredibel.
              </p>
            </div>
          </div>

          <div class="about-vision">
            <div class="vision-item">
              <h4>Visi</h4>
              <p>
                Menjadi platform digital pembelajaran Islam yang inklusif, kredibel, dan modern, yang menghubungkan siapa saja dengan ilmu agama secara mudah dan menyenangkan.
              </p>
            </div>
            <div class="vision-item">
              <h4>Tujuan Kami</h4>
              <p>
                Kami berharap Byzan Education menjadi platform lintas generasi — tempat semua kalangan dapat tumbuh bersama, belajar bersama, dan berkhidmat bersama. Karena masa depan yang cerdas, berawal dari satu hal sederhana: meningkatkan literasi kita hari ini.
              </p>
            </div>
          </div>
        </div>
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

    <AppFooter :is-authenticated="isAuthenticated" :user="auth.user" @logout="logout" />
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Coda+Caption:wght@800&family=Comfortaa:wght@600;700&family=Montserrat:wght@400;600;700;800&family=Shadows+Into+Light&display=swap');

:root {
  --primary-green: #009444;
  --text-dark: #000000;
  --text-light: #ffffff;
  --bg-light: #ffffff;
  --bg-grey: #f5f5f5;
  --bg-dark: #121212;
}

* {
  box-sizing: border-box;
}

.main-container {
  max-width: 100%;
  margin: 0 auto;
  position: relative;
}

/* Hero Section */
.hero-section {
  position: relative;
  height: 735px;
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

.hero-bg-gradient {
  position: absolute;
  top: -517px;
  left: 50%;
  transform: translateX(-50%) rotate(-168.77deg);
  width: 2724.52px;
  height: 2081.83px;
  max-width: none;
}

.hero-content-wrapper {
  position: relative;
  z-index: 2;
  height: 100%;
  max-width: 100%;
  margin: 0 auto;
  padding: 0 82px 0 58px;
  width: 100%;
}

.hero-content {
  display: flex;
  align-items: flex-start;
  padding-top: 152px;
  height: 100%;
}

.hero-text {
  padding-left: 129px;
  flex-shrink: 0;
}

.hero-title {
  font-family: 'Montserrat', sans-serif;
  font-weight: 800;
  font-size: 96px;
  color: var(--text-light);
  line-height: 1.18;
  margin-bottom: -13px;
}

.hero-subtitle {
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  font-size: 36px;
  color: var(--text-light);
  margin-bottom: 108px;
}

.hero-quote-box {
  position: relative;
  width: 615px;
  height: 174px;
  background-color: var(--bg-grey);
  border-radius: 39px 36px 38px 0px;
  backdrop-filter: blur(10px);
  box-shadow: inset 18px 17px 13.9px 0px rgba(255, 255, 255, 0.1), 12px 10px 25.8px 0px rgba(0, 0, 0, 0.05);
  padding: 50px 24px 19px 50px;
  box-sizing: border-box;
}

.hero-quote-mark {
  position: absolute;
  top: -15px;
  left: 24px;
  font-family: 'Coda Caption', sans-serif;
  font-weight: 800;
  font-size: 59.6px;
  color: var(--text-dark);
  line-height: 1.3;
}

.hero-quote-text {
  font-family: 'Comfortaa', sans-serif;
  font-weight: 700;
  font-size: 23px;
  line-height: 1.3;
  padding-left: 20px;
  margin: 0;
}

.hero-image-container {
  position: absolute;
  top: 152px;
  left: 691px;
}

.hero-image {
  width: 727px;
  height: 583px;
  object-fit: contain;
}




/* About Section */
.about-section {
  background-color: var(--bg-light);
  width: 100%;
  padding-top: 58px;
  padding-bottom: 106px;
}

.about-section .main-container {
  max-width: 100%;
  width: 100%;
  margin: 0 auto;
  padding: 0 20px;
  box-sizing: border-box;
}

.about-intro {
  width: 100%;
  display: flex;
  gap: 71px;
  align-items: flex-start;
  margin-left: 108px;
  margin-bottom: 101px;
}

.about-icon {
  width: 249px;
  height: 249px;
  flex-shrink: 0;
  margin-top: 31px;
  object-fit: contain;
}

.about-intro-text h3 {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 32px;
  color: rgba(0, 0, 0, 0.2);
  margin-bottom: 1em;
}

.about-intro-text h3::first-line {
  color: var(--text-dark);
}

.about-intro-text p {
  font-family: 'Comfortaa', sans-serif;
  font-weight: 600;
  font-size: 23px;
  line-height: 1.5;
  text-align: justify;
  max-width: 934px;
  margin: 0 0 1em 0;
}

.about-intro-text p:last-child {
  margin-bottom: 0;
}

.about-vision {
  padding-left: 129px;
  max-width: 1176px;
  width: 100%;
}

.vision-item h4 {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 32px;
  color: var(--text-dark);
  margin-bottom: 1em;
}

.vision-item p {
  font-family: 'Comfortaa', sans-serif;
  font-weight: 600;
  font-size: 23px;
  line-height: 1.5;
  margin: 0;
}

.vision-item:first-child {
  margin-bottom: 2em;
}

@media (max-width: 992px) {
  .about-intro {
    flex-direction: column;
    align-items: center;
    margin-left: 0;
    text-align: center;
  }

  .about-intro-text p {
    text-align: left;
  }

  .about-vision {
    padding-left: 0;
  }
}

/* Features Section */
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
  width: 1620px;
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

@media (max-width: 1200px) {
  .main-container {
    padding-left: 20px;
    padding-right: 20px;
    box-sizing: border-box;
  }

  .hero-content-wrapper {
    padding: 0 20px;
  }

  .hero-content {
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding-top: 100px;
  }

  .hero-text {
    padding-left: 0;
  }

  .hero-image-container {
    position: relative;
    top: auto;
    left: auto;
    margin-top: 20px;
  }

  .hero-image {
    width: 80%;
    height: auto;
  }

  .hero-section {
    height: auto;
    padding-bottom: 50px;
  }

  .hero-quote-box {
    width: 90%;
    margin: 0 auto;
  }

  .about-intro {
    margin-left: 0;
  }

  .about-vision {
    padding-left: 0;
  }
}

@media (max-width: 992px) {
  .about-intro {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .about-intro-text p {
    text-align: left;
  }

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
  .hero-title {
    font-size: 60px;
  }

  .hero-subtitle {
    font-size: 24px;
    margin-bottom: 40px;
  }

  .hero-quote-text {
    font-size: 18px;
  }

  .hero-quote-box {
    height: auto;
    min-height: 174px;
  }

  .about-icon {
    width: 180px;
    height: 180px;
  }

  .about-intro-text h3 {
    font-size: 28px;
  }

  .about-intro-text p {
    font-size: 20px;
  }

  .vision-item h4 {
    font-size: 28px;
  }

  .vision-item p {
    font-size: 20px;
  }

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

/* Sweep overlay di background section agar kartu tidak bergoyang */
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
  from { transform: translateX(-120%); }
  to { transform: translateX(120%); }
}

.features-section:hover::after {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .features-section::after { animation: none; }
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

