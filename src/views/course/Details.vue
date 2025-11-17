<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import AppHeader from '../../components/AppHeader.vue'
import AppFooter from '../../components/AppFooter.vue'
import { getAssetUrl } from '../../utils/assets'
import api from '../../services/api'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const isAuthenticated = computed(() => auth.isAuthenticated)

const logout = () => {
  auth.logout()
  router.push('/')
}

const course = ref(null)
const episodes = ref([])
const modules = ref([])
const selectedEpisode = ref(null)
const loading = ref(false)
const error = ref(null)
const buying = ref(false)
const buyError = ref(null)
const buyResult = ref(null)
const isEnrolled = ref(false)

// Asset URLs
const heroBgSrc = getAssetUrl('f72456441df4efd0eb5ecfda62f6b31c8d4550ef.png')
const playIconSrc = getAssetUrl('9a547643480954a4248860f428682b092062617f.png')
const infoIconSrc = getAssetUrl('8da0219f435a8ec02d6e88d85e21d30fe0732392.png')
const playlistBgSrc = getAssetUrl('182_172.svg')
const videoThumbSrc = getAssetUrl('f72456441df4efd0eb5ecfda62f6b31c8d4550ef.png')
const playButtonSrc = getAssetUrl('5ab5d018e020264bbf31917e0b26c52426cb4496.png')
const characterSrc = getAssetUrl('f03fc1fe80df6a818fe525b8ffb90ced101f3d78.png')

// Gunakan thumbnail course sebagai hero background bila tersedia
const heroImageSrc = computed(() => {
  const c = course.value || {}
  return c.thumbnail || c.image || c.featured_image || heroBgSrc
})

// Normalize possible backticks/spaces from API example strings
const normalizeVideoUrl = (u) => {
  if (!u || typeof u !== 'string') return u
  return u.replace(/`/g, '').trim()
}

// Current selected video src for preview
const selectedVideoSrc = computed(() => normalizeVideoUrl(selectedEpisode.value?.video_url))

// Up to 3 episodes with video_url for multi-preview
const previewEpisodes = computed(() => {
  const list = episodes.value || []
  return list.filter(e => !!normalizeVideoUrl(e.video_url)).slice(0, 3)
})

// Prefer Episode 2: find by order_index=2, else fallback to second, else first
const episodeTwo = computed(() => {
  const list = episodes.value || []
  let target = list.find(ep => (ep.order_index || ep.episode) === 2)
  if (!target) target = list[1] || list[0] || null
  return target
})

onMounted(async () => {
  const courseId = route.params.id
  if (!courseId) {
    error.value = 'Course ID tidak ditemukan'
    return
  }

  try {
    loading.value = true
    const { data } = await api.get(`/course/course/${courseId}/`)
    course.value = data
    // Try determine enrollment/access state from course payload if backend provides flags
    isEnrolled.value = !!(data?.is_enrolled || data?.enrolled || data?.has_access || data?.user_enrolled)
    // Parse modules and lessons if present
    if (Array.isArray(data.modules)) {
      const sortedModules = [...data.modules].sort((a, b) => (a.order_index || 0) - (b.order_index || 0))
      modules.value = sortedModules
      const lessonsFlat = sortedModules.flatMap(m => (Array.isArray(m.lessons) ? m.lessons : []).map(l => ({
        ...l,
        module_id: m.id,
        module_title: m.title,
        video_url: normalizeVideoUrl(l.video_url),
      })))
      episodes.value = lessonsFlat
    }
    
    // Fallbacks if modules not provided but videos/episodes exist
    if (episodes.value.length === 0) {
      if (data.videos || data.episodes) {
        episodes.value = Array.isArray(data.videos) ? data.videos : 
                        Array.isArray(data.episodes) ? data.episodes : []
      } else {
        // Minimal fallback sample
        episodes.value = [
          { id: 1, title: 'Iftitah - Bab Kalam', episode: '01' },
          { id: 2, title: 'Iftitah - Bab Kalam', episode: '02' },
          { id: 3, title: 'Iftitah - Bab Kalam', episode: '03' },
        ]
      }
    }

    // Set default selected episode for preview: prefer one with video_url
    selectedEpisode.value = episodes.value.find(e => !!normalizeVideoUrl(e.video_url))
      || (episodeTwo.value || episodes.value[0] || null)
  } catch (e) {
    error.value = e.response?.data?.message || e.message || 'Gagal memuat data course'
    console.error('Error loading course:', e)
  } finally {
    loading.value = false
  }
})

const goToLearning = (episode) => {
  try {
    const cid = route.params.id || course.value?.id
    if (!cid || !episode?.id) return
    const query = { lessonId: episode.id }
    if (episode.module_id) {
      query.moduleId = episode.module_id
    }
    router.push({ name: 'course-learning', params: { courseId: cid }, query })
  } catch (e) {
    console.warn('Failed to navigate to learning:', e)
  }
}

const playVideo = (episode) => {
  // Preview inline if video_url available; else navigate to Learning
  if (episode?.video_url) {
    selectedEpisode.value = episode
  } else {
    goToLearning(episode)
  }
}

const showInfo = () => {
  // Handle info button click
  console.log('Show course info')
}

const handleBuy = async () => {
  buyError.value = null
  if (!isAuthenticated.value) {
    router.push({ name: 'login', query: { redirect: route.fullPath } })
    return
  }
  const courseId = route.params.id
  if (!courseId) {
    buyError.value = 'Course ID tidak ditemukan'
    return
  }
  if (isEnrolled.value) {
    // Already enrolled, no-op
    return
  }
  try {
    buying.value = true
    // Minimal checkout: server handles free/enrolled/balance logic
    const { data } = await api.post(`/course/course/${courseId}/buy/`, {})
    buyResult.value = data
    const status = String(data?.status || '').toLowerCase()
    if (
      status === 'enrolled' ||
      status === 'already_enrolled' ||
      status === 'success' ||
      data?.enrollment ||
      data?.user_course
    ) {
      isEnrolled.value = true
    }
  } catch (e) {
    buyError.value = e.response?.data?.message || e.message || 'Gagal membeli/enroll course'
    console.error('Buy error:', e)
  } finally {
    buying.value = false
  }
}
</script>

<template>
  <div class="page-wrapper">
    <AppHeader :is-authenticated="isAuthenticated" :user="auth.user" @logout="logout" />

    <section id="hero" class="hero-section">
      <div class="hero-background">
        <img :src="heroImageSrc" :alt="course?.title || 'Course background'" class="hero-bg-image" />
        <div class="hero-gradient-overlay"></div>
      </div>

      <div class="hero-content">
        <h1 class="hero-title">
          {{ course?.title || 'Kursus ilmu Jurumiyah' }}
        </h1>
        <p class="hero-subtitle">
          {{ course?.subtitle || 'Dengan Metode Mesir' }} | {{ episodes.length || 0 }} Episode
        </p>

        <div class="hero-actions">
          <button class="action-btn play-btn" @click="goToLearning(episodeTwo || episodes[0])">
            <img :src="playIconSrc" alt="Play Icon" />
          </button>
          <button class="action-btn info-btn" @click="showInfo">
            <img :src="infoIconSrc" alt="Info Icon" />
          </button>
          <button
            class="action-btn buy-btn"
            :disabled="buying || isEnrolled"
            @click="handleBuy"
            :title="buying ? 'Memproses...' : (isEnrolled ? 'Sudah enroll' : ((course?.is_free || !Number(course?.price)) ? 'Enroll Gratis' : 'Beli (Saldo)'))"
          >
            {{ isEnrolled ? 'Sudah Enroll' : ((course?.is_free || !Number(course?.price)) ? 'Enroll Gratis' : 'Beli (Saldo)') }}
          </button>
        </div>

        <p v-if="buyResult && !buyError" class="buy-success">
          Berhasil diproses. Status: {{ buyResult.status || 'OK' }}
        </p>
        <p v-if="buyError" class="buy-error">{{ buyError }}</p>

        <p class="hero-description">
          {{ course?.description || 'Kitab Jurumiyah merupakan gerbang awal dalam mempelajari tata bahasa Arab — kunci penting untuk memahami Al-Qur\'an, hadits, dan literatur keislaman klasik.' }}
        </p>
      </div>
    </section>

    <section id="playlist" class="playlist-section">
      <div class="playlist-background">
        <img :src="playlistBgSrc" alt="Decorative background" class="playlist-bg-svg" />
      </div>

  <div class="playlist-container">
        <!-- Inline Multi Video Preview (3 items) -->
        <div class="video-previews" v-if="previewEpisodes.length > 0">
          <div class="video-preview-card" v-for="ep in previewEpisodes" :key="ep.id">
            <video
              class="video-player"
              :src="ep.video_url"
              :poster="ep.thumbnail || heroImageSrc"
              controls
              preload="metadata"
            ></video>
            <div class="video-preview__info">
              <h3 class="video-preview__title">{{ ep.title || 'Video Preview' }}</h3>
              <button class="video-preview__learn-btn" @click="goToLearning(ep)">
                Buka Belajar
              </button>
            </div>
          </div>
        </div>

     

        <div v-if="loading" class="loading-state">
          <p>Memuat video...</p>
        </div>

        <div v-if="error" class="error-state">
          <p>{{ error }}</p>
        </div>

        <div class="description-area">
          <div class="description-box">
            <p>
              Kursus Jurumiyah <strong>Byzan</strong> dirancang untuk membantu pelajar memahami dasar-dasar ilmu nahwu yang mudah dipahami.
              <br><br>
              Dalam kursus ini, peserta akan mempelajari kaidah nahwu secara bertahap, disertai contoh-contoh praktis dan penjelasan aplikatif. Sangat cocok bagi pemula yang ingin memperdalam keilmuan Islam dari fondasi bahasa.
            </p>
          </div>

          <a href="#" class="cta-button">Dapatkan Kitab Jurumiyah</a>

          <img :src="characterSrc" alt="3D character mascot" class="character-image" />
          
         
        </div>
      </div>
    </section>

    <AppFooter :is-authenticated="isAuthenticated" :user="auth.user" @logout="logout" />
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Comfortaa:wght@600;700&family=Montserrat:wght@400;500;600;700&display=swap');

:root {
  --color-white: #ffffff;
  --color-black: #000000;
  --color-primary-green: #009444;
  --color-dark-bg: #121212;
  --font-montserrat: 'Montserrat', sans-serif;
  --font-comfortaa: 'Comfortaa', sans-serif;
}

* {
  box-sizing: border-box;
}

.page-wrapper {
  max-width: 100%;
  margin: 0 auto;
  position: relative;
  background-color: #ffffff;
}

/* Hero Section */
.hero-section {
  position: relative;
  width: 100%;
  height: 886px;
  display: flex;
  align-items: flex-start;
  color: var(--color-white);
  overflow: hidden;
}

.hero-background {
  position: absolute;
  top: -75px;
  left: 0;
  width: 100%;
  height: calc(100% + 75px);
}

.hero-bg-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-gradient-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 25%;
  background: linear-gradient(180deg, #000000 0%, rgba(0, 0, 0, 0) 100%);
}

.hero-content {
  position: relative;
  z-index: 2;
  padding: 508px 88px 0;
  max-width: 700px;
}

.hero-title {
  font-family: var(--font-montserrat);
  font-size: 48px;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 11px;
}

.hero-subtitle {
  font-family: var(--font-montserrat);
  font-size: 20px;
  font-weight: 500;
  margin-bottom: 44px;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 17px;
  margin-bottom: 70px;
}

.action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 50px;
  border: none;
  cursor: pointer;
  transition: opacity 0.2s;
  background: none;
  padding: 0;
}

.action-btn:hover {
  opacity: 0.8;
}

.action-btn.play-btn {
  background-color: var(--color-white);
  border-radius: 8px;
  width: 145px;
}

.action-btn.play-btn img {
  width: 32px;
  height: 32px;
}

.action-btn.info-btn {
  width: 50px;
}

.action-btn.info-btn img {
  width: 100%;
  height: 100%;
}

.action-btn.buy-btn {
  background-color: #009444;
  color: var(--color-white);
  border-radius: 8px;
  padding: 0 18px;
  min-width: 150px;
  font-family: var(--font-montserrat);
  font-weight: 600;
}

.action-btn.buy-btn[disabled] {
  opacity: 0.6;
  cursor: not-allowed;
}

.hero-description {
  font-family: var(--font-montserrat);
  font-size: 15px;
  font-weight: 500;
  line-height: 1.6;
  text-align: justify;
  max-width: 533px;
}

.buy-success {
  margin-top: 12px;
  color: #64fb5f;
  font-family: var(--font-montserrat);
  font-weight: 600;
}

.buy-error {
  margin-top: 12px;
  color: #ff6b6b;
  font-family: var(--font-montserrat);
  font-weight: 600;
}

/* Playlist Section */
.playlist-section {
  position: relative;
  padding: 40px 0 100px;
  background-color: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(3px);
  overflow: hidden;
}

.playlist-background {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 1808px;
  height: 713px;
  z-index: -1;
  pointer-events: none;
}

.playlist-bg-svg {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* Video Preview */
.video-previews {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  align-items: start;
  margin: 0 88px 32px;
}

.video-preview-card .video-player {
  width: 100%;
  max-height: 420px;
  border-radius: 12px;
  background-color: #000;
}

.video-preview-card .video-preview__info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.video-preview__title {
  font-family: var(--font-montserrat);
  font-size: 20px;
  font-weight: 700;
  color: var(--color-white);
  margin: 0;
}

.video-preview__learn-btn {
  background-color: var(--color-black);
  color: var(--color-white);
  border: none;
  border-radius: 8px;
  padding: 10px 16px;
  cursor: pointer;
  font-family: var(--font-montserrat);
  font-weight: 600;
  width: fit-content;
}

.video-preview__learn-btn[disabled] {
  opacity: 0.6;
  cursor: not-allowed;
}

.playlist-container {
  max-width: 1444px;
  margin: 0 auto;
  padding: 0 88px;
  position: relative;
  z-index: 1;
}

.video-gallery {
  display: flex;
  justify-content: flex-start;
  gap: 108px;
  margin-bottom: 89px;
  flex-wrap: wrap;
}

.video-card {
  position: relative;
  width: 390px;
  height: 255px;
  border-radius: 10px;
  overflow: hidden;
  color: var(--color-white);
  box-shadow: 2px 13px 15px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.video-card:hover {
  transform: translateY(-4px);
  box-shadow: 2px 17px 20px rgba(0, 0, 0, 0.15);
}

.video-card__thumb {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.video-card__overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 70%;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%);
}

.video-card__play-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 95px;
  height: 95px;
  opacity: 0.8;
  transition: opacity 0.2s;
  pointer-events: none;
}

.video-card:hover .video-card__play-icon {
  opacity: 1;
}

.video-card__info {
  position: absolute;
  bottom: 24px;
  left: 9px;
  right: 9px;
  z-index: 1;
}

.video-card__episode {
  font-size: 18.7px;
  font-weight: 700;
  margin-bottom: 5px;
  font-family: var(--font-montserrat);
}

.video-card__title {
  font-size: 11px;
  font-weight: 500;
  font-family: var(--font-montserrat);
}

.description-area {
  position: relative;
  padding-left: 97px;
}

.description-box {
  background-color: rgba(0, 0, 0, 0.2);
  border-radius: 20px 20px 0px 20px;
  backdrop-filter: blur(2px);
  box-shadow: 0px 3px 10px rgba(255, 255, 255, 0.25);
  padding: 43px 39px;
  width: 886px;
  max-width: 100%;
  color: var(--color-white);
  font-family: var(--font-comfortaa);
  font-size: 23px;
  line-height: 1.3;
  text-align: justify;
}

.description-box strong {
  font-weight: 700;
}

.cta-button {
  position: absolute;
  bottom: -64px;
  left: 456px;
  background-color: var(--color-black);
  color: var(--color-white);
  font-family: var(--font-montserrat);
  font-weight: 600;
  font-size: 22px;
  padding: 10px 55px;
  border-radius: 24px;
  box-shadow: 0px 2.5px 2.5px rgba(255, 255, 255, 0.25);
  text-decoration: none;
  display: inline-block;
  transition: opacity 0.2s;
}

.cta-button:hover {
  opacity: 0.9;
}

.character-image {
  position: absolute;
  width: 473px;
  height: 473px;
  right: -116px;
  top: -61px;
  transform: rotate(180deg);
  pointer-events: none;
}

.loading-state,
.error-state {
  text-align: center;
  padding: 40px;
  color: var(--color-white);
  font-family: var(--font-montserrat);
}

.error-state {
  color: #ff6b6b;
}

@media (max-width: 1400px) {
  .video-gallery {
    justify-content: center;
    gap: 40px;
  }

  .description-area {
    padding-left: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .description-box {
    width: 100%;
    max-width: 886px;
  }

  .character-image {
    position: relative;
    right: auto;
    top: 20px;
    width: 300px;
    height: 300px;
    transform: rotate(0deg);
    margin-top: 40px;
  }

  .cta-button {
    position: relative;
    left: auto;
    bottom: auto;
    margin-top: 30px;
  }
}

@media (max-width: 1200px) {
  .hero-content {
    padding: 350px 40px 0;
  }

  .playlist-container {
    padding: 0 40px;
  }

  .description-box {
    font-size: 20px;
  }
}

@media (max-width: 768px) {
  .hero-section {
    height: 700px;
  }

  .hero-content {
    padding: 250px 20px 0;
  }

  .hero-title {
    font-size: 36px;
  }

  .hero-subtitle {
    font-size: 18px;
  }

  .hero-description {
    font-size: 14px;
  }

  .playlist-section {
    padding: 40px 20px;
  }

  .playlist-container {
    padding: 0;
  }

  .video-gallery {
    gap: 20px;
    margin-bottom: 40px;
  }

  .video-card {
    width: 100%;
    max-width: 390px;
    height: auto;
    min-height: 255px;
  }

  .description-box {
    font-size: 18px;
    padding: 20px;
  }

  .cta-button {
    font-size: 18px;
    padding: 8px 30px;
  }

  .character-image {
    width: 250px;
    height: 250px;
  }
}
</style>

