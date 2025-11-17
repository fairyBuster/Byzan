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
const modules = ref([])
const lessons = ref([])
const currentLesson = ref(null)
const selectedModule = ref(null)
const modulesById = ref({})
const recommendedCourses = ref([])
const loading = ref(false)
const error = ref(null)

// Asset URLs
const videoThumbnailSrc = getAssetUrl('8de126a496aa3535b193b674681ac3ff0368a390.png')
const videoControlsSrc = getAssetUrl('8ad04e2f52531bfc929daeb6f0c3501eef56302e.png')
const instructorAvatarSrc = getAssetUrl('28f5b8e9d2c7d6c0b8900264c40a99813e027bab.png')
const starIconSrc = getAssetUrl('ae82f0fc275cc9614de9be18a7b57f7d24b16b0d.png')
const checkedIconSrc = getAssetUrl('016b68354b9cc166fe7e60d6e02b4f4b4d6fccf3.png')
const recommendedCourse1Src = getAssetUrl('f72456441df4efd0eb5ecfda62f6b31c8d4550ef.png')
const recommendedCourse2Src = getAssetUrl('8b82b59be50686891c798f549c89a0972e85b15e.png')

// Durasi pelajaran dalam API berupa menit, format label sederhana
const formatLessonDuration = (minutes) => {
  if (!minutes && minutes !== 0) return '-'
  if (minutes >= 60) {
    const h = Math.floor(minutes / 60)
    const m = minutes % 60
    return m ? `${h} jam ${m} menit` : `${h} jam`
  }
  return `${minutes} menit`
}

// Durasi kursus: menit → label
const formatCourseDuration = (minutes) => {
  if (!minutes && minutes !== 0) return '-'
  if (minutes >= 60) {
    const h = Math.floor(minutes / 60)
    const m = minutes % 60
    return m ? `${h} jam ${m} menit` : `${h} jam`
  }
  return `${minutes} menit`
}

// Ekstrak thumbnail YouTube dari video_url
const getYouTubeId = (url) => {
  if (!url) return null
  try {
    const u = new URL(url)
    const host = u.hostname.replace('www.', '')
    if (host.includes('youtube.com')) {
      // youtube.com/watch?v=ID atau youtube.com/embed/ID
      const vid = u.searchParams.get('v')
      if (vid) return vid
      const parts = u.pathname.split('/')
      const embedIndex = parts.indexOf('embed')
      if (embedIndex !== -1 && parts[embedIndex + 1]) return parts[embedIndex + 1]
    }
    if (host === 'youtu.be') {
      return u.pathname.slice(1)
    }
  } catch (e) {
    // abaikan kesalahan parsing
  }
  return null
}

const getYouTubeThumbnail = (url) => {
  const id = getYouTubeId(url)
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null
}

// Sumber thumbnail utama untuk pemutar
const thumbnailSrc = computed(() => {
  const lesson = currentLesson.value
  const lessonThumb = getYouTubeThumbnail(lesson?.video_url)
  if (lessonThumb) return lessonThumb
  const courseThumbFromVideo = getYouTubeThumbnail(course.value?.video_url)
  if (courseThumbFromVideo) return courseThumbFromVideo
  return course.value?.thumbnail_url || videoThumbnailSrc
})

// Tidak gunakan sampleCourse; data diambil langsung dari API

// Rekomendasi kursus opsional

onMounted(async () => {
  try {
    loading.value = true
    const courseId = route.params.courseId || route.query.courseId
    const lessonId = route.params.lessonId || route.query.lessonId
    const moduleId = route.params.moduleId || route.query.moduleId

    // Ambil detail kursus (mengikuti struktur API yang diberikan)
    if (courseId) {
      try {
        // Endpoint sesuai proyek: /api/course/course/{id}/my/
        const { data: courseData } = await api.get(`/course/course/${courseId}/my/`)
        course.value = courseData
      } catch (e) {
        error.value = 'Gagal memuat detail kursus'
        console.warn('Failed to fetch course detail:', e)
      }

      // Isi modul dan pelajaran dari respons bersarang
      modules.value = Array.isArray(course.value?.modules) ? course.value.modules : []
      const flattened = []
      for (const m of modules.value) {
        const ml = Array.isArray(m.lessons) ? m.lessons : []
        // Tambahkan informasi module id ke setiap lesson bila belum ada
        flattened.push(...ml.map(l => ({ ...l, module: m.id })))
      }
      // Urutkan
      flattened.sort((a, b) => (a.order_index || 0) - (b.order_index || 0))
      lessons.value = flattened

      // Preselect module jika ada di URL
      if (moduleId) {
        const foundModule = modules.value.find(m => m.id === parseInt(moduleId))
        if (foundModule) {
          selectedModule.value = foundModule
          modulesById.value[foundModule.id] = foundModule
        }
      }
      // Jika tidak ada moduleId, pilih Bab pertama agar episode tidak campur
      if (!selectedModule.value && modules.value.length > 0) {
        selectedModule.value = modules.value[0]
        modulesById.value[selectedModule.value.id] = selectedModule.value
      }

      // Set current lesson
      if (lessonId) {
        const foundLesson = lessons.value.find(lesson => lesson.id === parseInt(lessonId))
        currentLesson.value = foundLesson || lessons.value[0] || null
      } else {
        currentLesson.value = lessons.value[0] || null
      }

      // Rekomendasi (opsional), tetap gunakan endpoint list bila tersedia
      try {
        const { data: recommendedData } = await api.get('/courses/courses/', { params: { limit: 2 } })
        const recommendedList = Array.isArray(recommendedData) ? recommendedData : (recommendedData?.results || [])
        recommendedCourses.value = recommendedList.filter(c => c.id !== parseInt(courseId)).slice(0, 2)
      } catch (e) {
        recommendedCourses.value = []
      }
    }
  } catch (e) {
    error.value = e.message || 'Gagal memuat course'
    course.value = null
    modules.value = []
    lessons.value = []
    currentLesson.value = null
    recommendedCourses.value = []
  } finally {
    loading.value = false
  }
})

const selectLesson = (lesson) => {
  currentLesson.value = lesson
  // Update URL without reload
  router.replace({
    query: {
      ...route.query,
      lessonId: lesson.id,
    },
  })
}

const selectModule = async (module) => {
  selectedModule.value = module
  // Detail modul sudah tersedia dari course.modules
  modulesById.value[module.id] = module
  // If there are lessons for this module, select the first one
  const firstLesson = lessons.value.find(l => (l.module === module.id) || (l.module?.id === module.id))
  if (firstLesson) {
    selectLesson(firstLesson)
  }
  // Update URL with selected moduleId
  router.replace({
    query: {
      ...route.query,
      moduleId: module.id,
    },
  })
}

const visibleLessons = computed(() => {
  if (!selectedModule.value) return lessons.value
  return lessons.value.filter(l => (l.module === selectedModule.value.id) || (l.module?.id === selectedModule.value.id))
})

// Sumber pemutaran video
const playUrl = computed(() => currentLesson.value?.video_url || course.value?.video_url || null)
const youTubeId = computed(() => getYouTubeId(playUrl.value))
const isYouTube = computed(() => !!youTubeId.value)
const youtubeEmbedSrc = computed(() => youTubeId.value ? `https://www.youtube.com/embed/${youTubeId.value}?rel=0&modestbranding=1` : null)
// Jika bukan YouTube dan playUrl tersedia, gunakan tag video
const isVideoFile = computed(() => !!playUrl.value && !isYouTube.value)

const goToCourse = (courseSlug) => {
  router.push({ name: 'course-details', params: { id: courseSlug } })
}
</script>

<template>
  <div class="page-container">
    <AppHeader :is-authenticated="isAuthenticated" :user="auth.user" @logout="logout" />

    <section id="main-content" class="main-content-section">
      <div v-if="loading" class="loading">Memuat course...</div>
      <div v-else-if="error" class="error">{{ error }}</div>
      <div v-else-if="course" class="main-grid">
        <main class="course-content">
          <div class="video-player-wrapper">
            <div class="video-player-container">
              <iframe
                v-if="isYouTube"
                class="video-embed"
                :src="youtubeEmbedSrc"
                title="YouTube video player"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
              ></iframe>
              <video v-else-if="isVideoFile" class="video-element" :src="playUrl" controls></video>
              <img v-else :src="thumbnailSrc" alt="Course video thumbnail" class="video-thumbnail" />
            </div>
          </div>

          <div class="course-title-bar">
            <h1 class="course-title">{{ course.title }}</h1>
            <p class="course-episode" v-if="currentLesson">
              Lesson {{ String(currentLesson.order_index || currentLesson.orderIndex || 1).padStart(2, '0') }} | {{ currentLesson.title }}
            </p>
          </div>

          <div class="course-details-bar">
            <div class="instructor-card">
              <img
                :src="instructorAvatarSrc"
                :alt="'Instruktur'"
                class="instructor-avatar"
              />
              <div class="instructor-info">
                <p class="instructor-name">
                    Instruktur
                </p>
                <p class="instructor-title">
                   {{ course.instructor_username || 'Instruktur' }}
                </p>
              </div>
            </div>

            <div class="course-stats">
              <div class="stat-item">
                <span class="stat-value">{{ course.is_free ? 'Gratis' : 'Berbayar' }}</span>
                <span class="stat-label">Tipe</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">{{ course.level || '-' }}</span>
                <span class="stat-label">Level</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">{{ formatCourseDuration(course.duration) }}</span>
                <span class="stat-label">Durasi</span>
              </div>
              <div class="stat-item" v-if="course.price">
                <span class="stat-value">Rp {{ String(course.price).replace(/\B(?=(\d{3})+(?!\d))/g, '.') }}</span>
                <span class="stat-label">Harga</span>
              </div>
            </div>
          </div>

          <article class="course-description">
            <template v-if="currentLesson?.content">
              <div v-html="currentLesson.content"></div>
            </template>
            <template v-else-if="course.content">
              <div v-html="course.content"></div>
            </template>
            <template v-else-if="course.description">
              <p v-for="(paragraph, index) in course.description.split('\n\n')" :key="index">
                {{ paragraph }}
              </p>
            </template>
            <p v-else>-</p>
          </article>
        </main>

        <aside class="sidebar">
          <div class="sidebar-content">
            <div class="modules">
              <h2 class="modules-title">Bab</h2>
              <ul class="module-list">
                <li
                  v-for="m in modules"
                  :key="m.id"
                  @click="selectModule(m)"
                  :class="{ active: selectedModule?.id === m.id }"
                  style="cursor: pointer;"
                >
                  <p class="module-text">
                    <span class="mod-num">Bab {{ m.order_index || m.orderIndex || m.id }}</span><br />
                    <span class="mod-title">{{ m.title }}</span>
                  </p>
                </li>
              </ul>
              <div v-if="selectedModule && modulesById[selectedModule.id]?.description" class="module-description">
                {{ modulesById[selectedModule.id].description }}
              </div>
            </div>
            <ul class="episode-list">
              <div v-if="selectedModule" class="module-lessons-header">
                <strong>Bab {{ selectedModule.order_index || selectedModule.id }}:</strong> {{ selectedModule.title }}
              </div>
              <li v-for="lesson in visibleLessons" :key="lesson.id" @click="selectLesson(lesson)" style="cursor: pointer;">
                <div class="checkbox" :class="{ checked: lesson.completed || lesson.id === currentLesson?.id }">
                  <img v-if="lesson.completed || lesson.id === currentLesson?.id" :src="checkedIconSrc" alt="Checked" />
                </div>
                <p>
                  <span class="ep-num">Eps. {{ lesson.order_index || lesson.orderIndex || lesson.id }}</span><br />
                  <span class="ep-title">* {{ lesson.title }} ({{ formatLessonDuration(lesson.duration) }})</span>
                </p>
                <hr v-if="lesson.id === lessons[0]?.id" class="ep-divider" />
              </li>
            </ul>

            <div class="recommendations">
              <h2 class="recommendations-title">Rekomendasi Kursus</h2>
              <div
                v-for="recCourse in recommendedCourses"
                :key="recCourse.id"
                class="recommended-course-card"
                @click="goToCourse(recCourse.id || recCourse.slug)"
                style="cursor: pointer;"
              >
                <div class="rec-card-image-wrapper">
                  <img
                    :src="recCourse.image || recCourse.thumbnail || recCourse.featured_image || recommendedCourse1Src"
                    :alt="recCourse.title"
                    class="rec-card-img"
                  />
                </div>
                <h3 class="rec-card-title">{{ recCourse.title }}</h3>
                <a href="#" class="rec-card-link" @click.prevent="goToCourse(recCourse.id || recCourse.slug)">Click Here For Free Course</a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <AppFooter :is-authenticated="isAuthenticated" :user="auth.user" @logout="logout" />
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Comfortaa:wght@500&display=swap');

:root {
  --primary-green: #009444;
  --text-dark: #000000;
  --text-light: #ffffff;
  --bg-white: #ffffff;
  --bg-light-gray: #f5f5f5;
  --bg-dark: #121212;
  --bg-dark-accent: #212121;
}

* {
  box-sizing: border-box;
}

.page-container {
  max-width: 100%;
  margin: 0 auto;
  background-color: var(--bg-white);
  overflow: hidden;
}

.loading,
.error {
  text-align: center;
  padding: 40px;
  font-family: 'Montserrat', sans-serif;
}

/* Main Content Section */
.main-content-section {
  padding: 0 0 65px 0;
}

.main-grid {
  display: grid;
  grid-template-columns: minmax(0, 1021fr) minmax(0, 350fr);
  width: 100%;
}

.course-content {
  padding: 20px;
}

.video-player-wrapper {
  background-color: var(--bg-dark-accent);
  position: relative;
}

.video-player-container {
  position: relative;
  width: 100%;
  height: auto;
  max-width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 8px;
  overflow: hidden;
}

.video-thumbnail {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.video-embed,
.video-element {
  width: 100%;
  height: 100%;
}

.video-controls {
  display: none;
}

.course-title-bar {
  background-color: var(--bg-white);
 
  padding: 14px 72px;
  margin-top: -1px;
}

.course-title {
  font-size: 34px;
  font-weight: 700;
  color: var(--primary-green);
  margin: 0 0 8px 0;
  font-family: 'Montserrat', sans-serif;
}

.course-episode {
  font-size: 20px;
  font-weight: 500;
  margin: 0;
  font-family: 'Montserrat', sans-serif;
}

.course-details-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 27px 72px 22px 72px;
  flex-wrap: wrap;
  gap: 20px;
}

.instructor-card {
  display: flex;
  align-items: center;
  gap: 9px;
  background-color: var(--primary-green);
  color: var(--text-light);
  padding: 1px 73px 1px 1px;
  border-radius: 7px;
}

.instructor-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
}

.instructor-info {
  display: flex;
  flex-direction: column;
}

.instructor-name {
  font-size: 20px;
  font-weight: 600;
  margin: 0;
  font-family: 'Montserrat', sans-serif;
}

.instructor-title {
  font-size: 11px;
  font-weight: 500;
  margin: 0;
  font-family: 'Montserrat', sans-serif;
}

.course-stats {
  display: flex;
  align-items: flex-start;
  gap: 41px;
  flex-wrap: wrap;
}

.stat-item {
  text-align: center;
  font-family: 'Montserrat', sans-serif;
}

.stat-item.rating {
  text-align: left;
}

.stat-value {
  font-size: 20px;
  font-weight: 600;
  display: block;
}

.stat-label {
  font-size: 11px;
  font-weight: 500;
  display: block;
  margin-top: 9px;
}

.star-icon {
  width: 30px;
  height: 30px;
  vertical-align: middle;
  margin-left: -1px;
}

.course-description {
  padding: 44px 72px 0;
  font-family: 'Comfortaa', cursive;
  font-size: 15px;
  font-weight: 500;
  line-height: 30px;
}

.course-description p {
  margin: 0 0 1em 0;
}

/* Sidebar */
.sidebar {
  background-color: var(--bg-white);
  box-shadow: inset 2px 4px 5.8px 0px rgba(0, 0, 0, 0.25);
}

.sidebar-content {
  padding: 20px;
  position: sticky;
  top: 20px;
}

.modules-title {
  font-size: 20px;
  font-weight: 500;
  margin: 0 0 20px 0;
  font-family: 'Montserrat', sans-serif;
}

.module-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 24px;
}

.module-list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  transition: opacity 0.2s, background-color 0.2s;
  padding: 8px 10px;
  border-radius: 6px;
}

.module-list li.active {
  background-color: var(--bg-light-gray);
}

.module-text {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.6;
  font-family: 'Montserrat', sans-serif;
}

.mod-num {
  font-size: 18px;
  font-weight: 700;
}

.mod-title {
  font-weight: 600;
}

.module-description {
  margin-top: 10px;
  font-size: 14px;
  font-family: 'Montserrat', sans-serif;
}

.episode-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.module-lessons-header {
  margin: 8px 0 0 0;
  font-family: 'Montserrat', sans-serif;
}

.episode-list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  transition: opacity 0.2s;
}

.episode-list li:hover {
  opacity: 0.7;
}

.episode-list p {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.6;
  font-family: 'Montserrat', sans-serif;
}

.ep-num {
  font-size: 20px;
  font-weight: 700;
}

.ep-title {
  font-weight: 600;
}

.checkbox {
  flex-shrink: 0;
  width: 18px;
  height: 20px;
  background-color: #d9d9d9;
  border-radius: 1px;
  margin-top: 5px;
  position: relative;
}

.checkbox.checked {
  background-color: var(--primary-green);
}

.checkbox.checked img {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 16px;
  height: 16px;
}

.ep-divider {
  border: none;
  border-top: 2px solid #c9c9c9;
  margin: 10px 0;
  width: 100%;
}

.recommendations {
  margin-top: 108px;
  text-align: center;
}

.recommendations-title {
  font-size: 20px;
  font-weight: 500;
  margin: 0 0 41px 0;
  font-family: 'Montserrat', sans-serif;
}

.recommended-course-card {
  background-color: var(--bg-light-gray);
  border-radius: 27.5px;
  padding: 14px 14px 18px 14px;
  margin-bottom: 36px;
  box-shadow: 6.3px 5.3px 13.6px 0px rgba(0, 0, 0, 0.05), inset 9.5px 9px 7.3px 0px rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  transition: transform 0.2s, box-shadow 0.2s;
}

.recommended-course-card:hover {
  transform: translateY(-2px);
  box-shadow: 8px 7px 16px 0px rgba(0, 0, 0, 0.1), inset 9.5px 9px 7.3px 0px rgba(255, 255, 255, 0.1);
}

.recommended-course-card:last-child {
  margin-bottom: 0;
}

.rec-card-image-wrapper {
  border-radius: 14px;
  overflow: hidden;
  margin-bottom: 11px;
  box-shadow: inset 2.6px 2.1px 2.1px 0px rgba(255, 255, 255, 0.25);
}

.rec-card-img {
  width: 100%;
  height: auto;
  display: block;
}

.rec-card-title {
  font-size: 33.6px;
  font-weight: 700;
  color: var(--primary-green);
  margin: 0 0 6px 0;
  font-family: 'Montserrat', sans-serif;
}

.rec-card-link {
  font-size: 13.4px;
  font-weight: 600;
  color: var(--text-dark);
  text-decoration: none;
  transition: opacity 0.2s;
  font-family: 'Montserrat', sans-serif;
}

.rec-card-link:hover {
  opacity: 0.7;
}

@media (max-width: 1024px) {
  .main-grid {
    grid-template-columns: 1fr;
  }

  .course-content,
  .sidebar-content {
    padding-left: 20px;
    padding-right: 20px;
  }

  .video-player-container {
    left: 0;
    width: 100%;
  }

  .course-title-bar,
  .course-details-bar {
    padding-left: 20px;
    padding-right: 20px;
  }

  .course-details-bar {
    flex-direction: column;
    gap: 20px;
    align-items: flex-start;
  }

  .sidebar {
    box-shadow: none;
  }
}

@media (max-width: 768px) {
  .course-title {
    font-size: 24px;
  }

  .course-episode {
    font-size: 16px;
  }

  .instructor-card {
    padding: 8px 20px;
  }

  .course-stats {
    gap: 20px;
  }

  .course-description {
    padding: 20px 20px 0;
    font-size: 14px;
    line-height: 24px;
  }

  .sidebar-content {
    padding: 20px;
  }

  .recommendations {
    margin-top: 60px;
  }
}
</style>

