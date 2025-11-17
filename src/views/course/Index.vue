
<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { useRouter } from 'vue-router'
import AppHeader from '../../components/AppHeader.vue'
import AppFooter from '../../components/AppFooter.vue'
import { getAssetUrl } from '../../utils/assets'
import api from '../../services/api'

const auth = useAuthStore()
const router = useRouter()

const isAuthenticated = computed(() => auth.isAuthenticated)

const logout = () => {
  auth.logout()
  router.push('/')
}

// Asset URLs
const backgroundBgSrc = getAssetUrl('e442713b824b15e5170c7b2d90c87e437b6618d8.png')
const backgroundGradientSrc = getAssetUrl('1546614f57dbcbddaad5b7f9eda092ce3f610db4.png')
const backgroundGridSrc = getAssetUrl('70_1222.svg')
const videoThumbSrc = getAssetUrl('5bd5c69c68fe54919744198aea008ec38c5ccf96.png')
const instructorOverlayBgSrc = getAssetUrl('70_180.svg')
const bookImageSrc = getAssetUrl('a515fb95f69fc22e9c12d01001c565d7f22f182c.png')
const courseNahwuSrc = getAssetUrl('f72456441df4efd0eb5ecfda62f6b31c8d4550ef.png')
const courseShorofSrc = getAssetUrl('8de126a496aa3535b193b674681ac3ff0368a390.png')
const courseMantiqSrc = getAssetUrl('8b82b59be50686891c798f549c89a0972e85b15e.png')
const aboutLinesSrc = getAssetUrl('70_1448.svg')
const aboutGradientSrc = getAssetUrl('1546614f57dbcbddaad5b7f9eda092ce3f610db4.png')
const paperPlaneSrc = getAssetUrl('15f47f71f80b6474e00a66edd9fef321a837f795.png')
const aboutCharacterSrc = getAssetUrl('135990b854fe6a0216e8ec2a2e419e564a2b7685.png')
const aboutLogoSrc = getAssetUrl('e5953eaab12a20f86febfa843fd39a247183b510.png')

// Fetch courses from API
const courses = ref([])
const loadingCourses = ref(false)
const coursesError = ref(null)

const formatPrice = (course) => {
  const priceStr = course.price || '0.00'
  const priceNum = Number(priceStr)
  if (course.is_free || !priceNum) return 'Gratis'
  return `Rp${priceNum.toLocaleString('id-ID')}`
}

onMounted(async () => {
  try {
    loadingCourses.value = true
    const { data } = await api.get('/course/course/')
    courses.value = Array.isArray(data) ? data : (data?.results || [])
  } catch (e) {
    coursesError.value = e.response?.data?.message || e.message
  } finally {
    loadingCourses.value = false
  }
})

const popularCourses = computed(() => courses.value.slice(0, 10))
const wishlistCourses = computed(() => courses.value.filter(c => (c.level || '').toLowerCase() === 'beginner').slice(0, 10))
const recommendedCourses = computed(() => courses.value.filter(c => (c.level || '').toLowerCase() !== 'beginner').slice(0, 10))

</script>

<template>
  <div class="page-wrapper">
<AppHeader :is-authenticated="isAuthenticated" :user="auth.user" @logout="logout" />

    <section class="hero-section" id="hero">
      <img :src="backgroundBgSrc" alt="background" class="background-asset" style="width: 1909px; height: 1910px; top: -563px; left: -1015px;" />
      <img :src="backgroundGradientSrc" alt="background gradient" class="background-asset" style="width: 2882px; height: 1922px; top: -198px; left: -834px;" />
      <img :src="backgroundGridSrc" alt="background grid" class="background-asset" style="width: 1741px; height: 914px; top: -13px; left: -297px;" />

      <div class="hero-main-card">
        <div class="hero-left-panel">
          <div class="video-promo-container">
            <img :src="videoThumbSrc" alt="Course video thumbnail" class="video-thumb" />
            <div class="instructor-overlay">
              <img :src="instructorOverlayBgSrc" alt="overlay background" class="instructor-overlay-bg" />
              <div class="instructor-info">
                <p>Pengajar</p>
                <h3>Ust. Mohamad Yusup, Lc.</h3>
              </div>
            </div>
          </div>
        </div>

        <div class="hero-right-panel">
          <div class="book-promo">
            <img :src="bookImageSrc" alt="Jurumiyah book" class="book-image" />
            <router-link to="#" class="btn btn-dark get-book-btn">Dapatkan Kitab</router-link>
          </div>
          <h1 class="hero-title">
            
            Khatam Belajar<br />
            Ilmu <strong>Jurumiyah</strong><br />
            dalam 8 Sesi
          </h1>
          
          <p class="hero-subtitle">Kursus mudah dengan metode Mesir</p>
          <router-link to="/register" class="btn btn-dark register-btn">Daftar Sekarang</router-link>
        </div>
      </div>

      <div class="course-cards-container">
        <div class="course-card">
          <div class="course-card-img-wrapper">
            <img :src="courseNahwuSrc" alt="Kursus Nahwu" />
          </div>
          <h4 class="course-card-title">Kursus Nahwu</h4>
          <p class="course-card-cta">Click Here For Free Course</p>
        </div>

        <div class="course-card">
          <div class="course-card-img-wrapper">
            <img :src="courseShorofSrc" alt="Kursus Shorof" />
          </div>
          <h4 class="course-card-title">Kursus Shorof</h4>
          <p class="course-card-cta">Click Here For Free Course</p>
        </div>

        <div class="course-card">
          <div class="course-card-img-wrapper">
            <img :src="courseMantiqSrc" alt="Kursus Mantiq" />
          </div>
          <h4 class="course-card-title">Kursus Mantiq</h4>
          <p class="course-card-cta">Click Here For Free Course</p>
        </div>
      </div>
    </section>
<section class="about-section" id="about">
    <img :src="aboutLinesSrc" alt="background lines" class="background-asset" style="width: 1591px; height: 604px; top: -126px; left: -297px;">
    <img :src="aboutGradientSrc" alt="background gradient" class="background-asset" style="width: 2882px; height: 1922px; top: -242px; left: -116px; transform: rotate(180deg);">
    <img :src="paperPlaneSrc" alt="paper plane" class="background-asset" style="width: 120px; height: 108px; top: -155px; left: 838px; transform: rotate(158.73deg);">
    
    <div class="about-character">
        <img :src="aboutCharacterSrc" alt="3D character mascot">
        <div class="novel-tag">
            <span>NOVEL</span>
        </div>
    </div>

    <div class="about-content-card">
        <div class="about-logo">
            <img :src="aboutLogoSrc" alt="ByzanCourse Logo">
            <h2><span>Byzan</span>Course</h2>
        </div>
        <p class="about-description">
            adalah platform pembelajaran Islam online yang dirancang untuk membantu siapa saja — dari pemula hingga pelajar berpengalaman — memahami ilmu agama secara bertahap, terstruktur, dan mudah diakses.
            <br><br>
            Melalui kelas interaktif dan materi tersusun, Byzan Course menjadi ruang belajar digital yang relevan dengan perkembangan zaman. Pengguna dapat belajar kapan saja dan di mana saja, sesuai dengan ritme dan keadaan masing-masing.
        </p>
    </div>
</section>

    <section class="courses-list-section">
      <div class="courses-container">
        <!-- Kursus Populer -->
        <div class="courses-group">
          <h3 class="courses-group-title">Kursus populer</h3>
          <div class="courses-carousel">
            <button class="carousel-nav carousel-prev" type="button" aria-label="Previous">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <div class="courses-scroll">
              <router-link class="course-item-card" :to="{ name: 'course-details', params: { id: course.id } }" v-for="course in popularCourses" :key="`popular-${course.id}`">
                <div class="course-thumbnail">
                  <img
                    v-if="course.thumbnail || course.image || course.featured_image"
                    :src="course.thumbnail || course.image || course.featured_image"
                    :alt="course.title"
                    class="course-thumb-img"
                    loading="lazy"
                  />
                  <div v-else class="course-logo-placeholder"></div>
                </div>
                <div class="course-info">
                  <h4 class="course-item-title">{{ course.title }}</h4>
                  <p class="course-description">Level: {{ (course.level || '').toUpperCase() }}</p>
                  <div class="course-price-row">
                    <span class="course-price">{{ formatPrice(course) }}</span>
                    <span class="course-status">{{ course.is_free ? 'Gratis' : 'Berbayar' }}</span>
                  </div>
                </div>
              </router-link>
            </div>
            <button class="carousel-nav carousel-next" type="button" aria-label="Next">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Karena Anda memasukkan... -->
        <div class="courses-group">
          <h3 class="courses-group-title">Karena Anda memasukkan "Android Clean Architecture MVVM, Jetpack components + Kotlin" dalam daftar keinginan</h3>
          <div class="courses-carousel">
            <button class="carousel-nav carousel-prev" type="button" aria-label="Previous">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <div class="courses-scroll">
              <router-link class="course-item-card" :to="{ name: 'course-details', params: { id: course.id } }" v-for="course in wishlistCourses" :key="`wishlist-${course.id}`">
                <div class="course-thumbnail">
                  <img
                    v-if="course.thumbnail || course.image || course.featured_image"
                    :src="course.thumbnail || course.image || course.featured_image"
                    :alt="course.title"
                    class="course-thumb-img"
                    loading="lazy"
                  />
                  <div v-else class="course-logo-placeholder"></div>
                </div>
                <div class="course-info">
                  <h4 class="course-item-title">{{ course.title }}</h4>
                  <p class="course-description">Level: {{ (course.level || '').toUpperCase() }}</p>
                  <div class="course-price-row">
                    <span class="course-price">{{ formatPrice(course) }}</span>
                    <button class="btn-buy-now" v-if="!course.is_free">Beli Sekarang</button>
                  </div>
                </div>
              </router-link>
            </div>
            <button class="carousel-nav carousel-next" type="button" aria-label="Next">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Direkomendasikan untuk Anda -->
        <div class="courses-group">
          <h3 class="courses-group-title">Direkomendasikan untuk Anda berdasarkan peringkat</h3>
          <div class="courses-carousel">
            <button class="carousel-nav carousel-prev" type="button" aria-label="Previous">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <div class="courses-scroll">
              <router-link class="course-item-card" :to="{ name: 'course-details', params: { id: course.id } }" v-for="course in recommendedCourses" :key="`recommended-${course.id}`">
                <div class="course-thumbnail">
                  <img
                    v-if="course.thumbnail || course.image || course.featured_image"
                    :src="course.thumbnail || course.image || course.featured_image"
                    :alt="course.title"
                    class="course-thumb-img"
                    loading="lazy"
                  />
                  <div v-else class="course-logo-placeholder"></div>
                </div>
                <div class="course-info">
                  <h4 class="course-item-title">{{ course.title }}</h4>
                  <p class="course-description">Level: {{ (course.level || '').toUpperCase() }}</p>
                  <div class="course-price-row">
                    <span class="course-price">{{ formatPrice(course) }}</span>
                    <button class="btn-buy-now" v-if="!course.is_free">Beli Sekarang</button>
                  </div>
                </div>
              </router-link>
            </div>
            <button class="carousel-nav carousel-next" type="button" aria-label="Next">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>

<AppFooter :is-authenticated="isAuthenticated" :user="auth.user" @logout="logout" />
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Comfortaa:wght@600&family=Montserrat:wght@400;500;600;700;800&display=swap');

:root {
  --primary-green: #009444;
  --text-dark: #000000;
  --text-light: #ffffff;
  --bg-light: #ffffff;
  --bg-dark: #121212;
  --font-montserrat: 'Montserrat', sans-serif;
  --font-comfortaa: 'Comfortaa', sans-serif;
}

.page-wrapper {
  max-width: 100%;
  width: 100%;
  margin: 0 auto;
  position: relative;
  background-color: #fff;
  overflow-x: hidden;
  overflow-y: visible;
}

.background-asset {
  position: absolute;
  z-index: -1;
  pointer-events: none;
  user-select: none;
  display: block;
}

.hero-section .background-asset {
  z-index: 0;
  display: block;
  min-width: 100%;
  min-height: 100%;
  object-fit: cover;
  object-position: center;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 24px;
  border-radius: 5px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  text-decoration: none;
  font-family: var(--font-montserrat);
  transition: opacity 0.2s;
}

.btn:hover {
  opacity: 0.8;
}

.btn-primary {
  background-color: var(--primary-green);
  color: var(--text-light);
}

.btn-dark {
  background-color: var(--text-dark);
  color: var(--text-light);
  border-radius: 18.6px;
}

.btn-light {
  background-color: var(--bg-light);
  color: var(--text-dark);
}

/* Hero Section */
.hero-section {
  padding-top: 80px;
  position: relative;
  overflow: visible;
  min-height: 600px;
}

.hero-main-card {
  background-color: rgba(245, 245, 245, 0.8);
  backdrop-filter: blur(10px);
  box-shadow: 8px 11px 30px 0px rgba(0, 0, 0, 0.1);
  border-radius: 52px;
  padding: 21px;
  display: flex;
  gap: 25px;
  position: relative;
  z-index: 2;
  margin: 0 72px;
}

.hero-left-panel {
  flex: 1;
}

.video-promo-container {
  position: relative;
  border-radius: 35px;
  overflow: hidden;
}

.video-thumb {
  width: 100%;
  height: auto;
  display: block;
}

.instructor-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 480px;
  height: 77px;
}

.instructor-overlay-bg {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.instructor-info {
  position: relative;
  color: var(--text-light);
  padding: 8px 31px;
}

.instructor-info p {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.2;
  color: var(--text-light);
}

.instructor-info h3 {
  margin: 0;
  font-size: 29px;
  font-weight: 700;
  line-height: 1.2;
  font-family: var(--font-montserrat);
  color: var(--text-light);
}

.hero-right-panel {
  flex-basis: 547px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding-top: 58px;
  padding-left: 93px;
}

.book-promo {
  position: absolute;
  top: -38px;
  left: 768px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.book-image {
  width: 225px;
  height: 319px;
}

.get-book-btn {
  margin-top: -30px;
  position: relative;
  z-index: 1;
  font-size: 17.7px;
  padding: 7.5px 28.5px;
}

.hero-title {
  font-size: 57px;
  font-weight: 700;
  color: var(--primary-green);
  line-height: 1.18;
  margin: 0;
  font-family: var(--font-montserrat);
}

.hero-title strong {
  font-weight: 800;
}

.hero-subtitle {
  font-size: 21px;
  font-weight: 600;
  margin: 11px 0 0 2px;
  font-family: var(--font-montserrat);
}

.register-btn {
  margin-top: 25px;
  font-size: 17.8px;
  padding: 7.5px 26px;
}

.course-cards-container {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: -82px;
  position: relative;
  z-index: 3;
  padding: 0 72px;
}

.course-card {
  width: 200px;
  height: 188px;
  background-color: #f5f5f5;
  border-radius: 18.3px;
  backdrop-filter: blur(10px);
  box-shadow: 4.2px 3.5px 9px 0px rgba(0, 0, 0, 0.05);
  text-align: center;
  padding: 9px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.course-card-img-wrapper {
  width: 182px;
  height: 114px;
  border-radius: 18.3px;
  overflow: hidden;
  box-shadow: inset 1.7px 1.4px 1.4px 0px rgba(255, 255, 255, 0.25);
}

.course-card-img-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.course-card-title {
  font-size: 22.4px;
  font-weight: 700;
  color: var(--primary-green);
  margin: 8px 0 4px;
  font-family: var(--font-montserrat);
}

.course-card-cta {
  font-size: 8.9px;
  font-weight: 600;
  margin: 0;
  font-family: var(--font-montserrat);
}

/* CSS for section section:About */
.about-section {
    position: relative;
    padding-top: 420px; /* 895 - 720 (approx end of hero) */
    padding-bottom: 200px;
    display: flex;
    align-items: flex-start;
    justify-content: flex-end;
    min-height: 700px;
    overflow: visible;
}

.about-section .background-asset {
  z-index: 0;
  display: block;
  min-width: 100%;
  min-height: 100%;
  object-fit: cover;
  object-position: center;
}

.about-character {
    position: absolute;
    left: -39px; /* 1433 - 1472 */
    bottom: 100px; /* Visual adjustment */
    z-index: 2;
}

.about-character img {
    width: 400px;
    height: 600px;
}

.novel-tag {
    position: absolute;
    bottom: 100px;
    right: -100px;
    color: var(--text-light);
    font-size: 22.2px;
    font-weight: 600;
}

.about-content-card {
    position: relative;
    z-index: 1;
    width: 1079px;
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 54px 54px 0px 54px;
    backdrop-filter: blur(3px);
    box-shadow: 0px 4px 4px 0px rgba(255, 255, 255, 0.25);
    padding: 50px 50px 50px 100px; /* Visual adjustment */
    color: var(--text-light);
    margin-right: 72px; /* (1472 + 1444) - (1754 + 1079) */
}

.about-logo {
    display: flex;
    align-items: center;
    gap: 17px; /* 1900 - (1811+72) */
}

.about-logo img {
    width: 72px;
    height: 58px;
}

.about-logo h2 {
    font-size: 47.8px;
    font-weight: 500;
    margin: 0;
}

.about-logo h2 span {
    font-weight: 800;
}

.about-description {
    font-family: var(--font-comfortaa);
    font-size: 23px;
    font-weight: 600;
    line-height: 1.3;
    text-align: justify;
    margin-top: 26px; /* 948 - 922 */
    margin-left: -96px; /* 1804 - 1900 */
    max-width: 980px;
}

@media (max-width: 1200px) {
    .about-section {
        flex-direction: column;
        align-items: center;
        padding-top: 50px;
    }
    .about-character {
        position: static;
        margin-bottom: -100px; /* Overlap */
    }
    .about-content-card {
        width: auto;
        margin: 0 16px;
        padding: 80px 30px 30px;
    }
    .about-description {
        margin-left: 0;
    }
}


/* Courses List Section */
.courses-list-section {
  position: relative;
  padding: 60px 0 100px;
  background-color: #f9f9f9;
}

.courses-container {
  max-width: 1444px;
  margin: 0 auto;
  padding: 0 72px;
}

.courses-group {
  margin-bottom: 60px;
}

.courses-group:last-child {
  margin-bottom: 0;
}

.courses-group-title {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-dark);
  margin: 0 0 24px 0;
  font-family: var(--font-montserrat);
}

.courses-carousel {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
}

.carousel-nav {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: var(--bg-light);
  border: 1px solid #e0e0e0;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  z-index: 1;
}

.carousel-nav:hover {
  background-color: var(--primary-green);
  border-color: var(--primary-green);
  color: var(--text-light);
}

.carousel-nav svg {
  width: 20px;
  height: 20px;
}

.courses-scroll {
  flex: 1;
  display: flex;
  gap: 20px;
  overflow-x: auto;
  scroll-behavior: smooth;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.courses-scroll::-webkit-scrollbar {
  display: none;
}

.course-item-card {
  flex-shrink: 0;
  width: 280px;
  background-color: var(--bg-light);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
}

.course-item-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
}

.course-thumbnail {
  width: 100%;
  height: 160px;
  background: linear-gradient(135deg, #e0f2e9 0%, #c8e6d3 100%);
  position: relative;
  overflow: hidden;
}

.course-thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.course-logo-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(0, 148, 68, 0.1) 0%, rgba(0, 148, 68, 0.2) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.course-info {
  padding: 16px;
}

.course-item-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-dark);
  margin: 0 0 8px 0;
  line-height: 1.4;
  font-family: var(--font-montserrat);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.course-description {
  font-size: 13px;
  color: #666;
  margin: 0 0 12px 0;
  font-family: var(--font-montserrat);
}

.course-rating {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 12px;
  font-family: var(--font-montserrat);
}

.rating-stars {
  font-size: 14px;
  color: #ffc107;
  letter-spacing: 2px;
}

.rating-value {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-dark);
}

.rating-count {
  font-size: 12px;
  color: #666;
}

.course-price-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.course-price {
  font-size: 18px;
  font-weight: 700;
  color: var(--primary-green);
  font-family: var(--font-montserrat);
}

.course-status {
  font-size: 12px;
  font-weight: 600;
  color: var(--primary-green);
  padding: 4px 12px;
  background-color: rgba(0, 148, 68, 0.1);
  border-radius: 4px;
  font-family: var(--font-montserrat);
}

.btn-buy-now {
  padding: 8px 20px;
  background-color: var(--primary-green);
  color: var(--text-light);
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  font-family: var(--font-montserrat);
  transition: opacity 0.2s;
}

.btn-buy-now:hover {
  opacity: 0.9;
}

@media (max-width: 1200px) {
  .courses-container {
    padding: 0 40px;
  }

  .course-item-card {
    width: 260px;
  }
}

@media (max-width: 768px) {
  .courses-container {
    padding: 0 20px;
  }

  .courses-group-title {
    font-size: 18px;
  }

  .course-item-card {
    width: 240px;
  }

  .carousel-nav {
    width: 36px;
    height: 36px;
  }
}

@media (max-width: 1200px) {
  .hero-main-card {
    flex-direction: column;
    margin: 0 16px;
  }

  .hero-right-panel {
    padding: 20px 0;
    align-items: center;
    text-align: center;
  }

  .book-promo {
    position: static;
    margin-bottom: 20px;
  }

  .course-cards-container {
    flex-wrap: wrap;
    margin-top: 20px;
    padding: 0 16px;
  }

  .about-section {
    flex-direction: column;
    align-items: center;
    padding-top: 50px;
  }

  .about-character {
    position: static;
    margin-bottom: -100px;
  }

  .about-content-card {
    width: auto;
    margin: 0 16px;
    padding: 80px 30px 30px;
  }

  .about-description {
    margin-left: 0;
  }
}

@media (max-width: 768px) {
  .hero-main-card {
    padding: 16px;
  }

  .hero-title {
    font-size: 36px;
  }

  .hero-subtitle {
    font-size: 18px;
  }

  .instructor-overlay {
    width: 100%;
  }

  .book-promo {
    left: auto;
  }
}
</style>

