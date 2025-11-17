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

const searchQuery = ref('')
const selectedCategory = ref('all')
const articles = ref([])
const posts = ref([])
const featuredArticle = ref(null)
const loading = ref(false)
const error = ref(null)
const categories = ref([])
const categoriesLoading = ref(false)
const categoriesError = ref(null)

// Asset URLs
const heroBgSrc = getAssetUrl('caed016a7bbc5b74ccdcbbd46a6766b1ef87a658.png')
const heroLogoSrc = getAssetUrl('b352837f9c6525fe1f4bc0ce6aa884b855acf72a.png')
const searchIconSrc = getAssetUrl('901e6d8fbf9bd5d2fc8d48cc80a8b3f311da52bb.png')
const separatorSrc = getAssetUrl('93_262.svg')
const sliderBgSrc = getAssetUrl('f41da2f037ead28fdc9275891ada165102d6b7c0.png')
const sliderSeparatorSrc = getAssetUrl('320_110.svg')
const sliderArrowSrc = getAssetUrl('92cf44ce2f6d38054670790ecb1f964b5e1c121d.png')
const articlesBgSrc = getAssetUrl('1fc0d4fdf08dabc7e59b35987474afc4af53522b.png')
const starIconSrc = getAssetUrl('ae82f0fc275cc9614de9be18a7b57f7d24b16b0d.png')

// Sample article images
const articleImages = [
  getAssetUrl('ceca47a6478f603899f5b57003f9cb7368598bdd.png'),
  getAssetUrl('47bd4e96a9df80ad012c840c37d54dfb2bd7c046.png'),
  getAssetUrl('1eb5de3a3867ea93bd81861d06ccae3d18edf967.png'),
  getAssetUrl('daeb9afe8aebd8556996bfa0833246d5028a91c4.png'),
  getAssetUrl('fae23bb4188728f84d6eb8c1388ad51a8488ffac.png'),
  getAssetUrl('6ae8f60de6196d73aa8e6441c6e3a837b224c3f5.png'),
  getAssetUrl('e4a0fde3a8b6832804f26c192f6ec0fa5b9fdde0.png'),
  getAssetUrl('dc8c70d864fbc639c57ce585213f123e7eb6c25c.png'),
  getAssetUrl('a28b322c5ab02c6290e1d019613d5afc85daf328.png'),
]

// Fallback categories if API fails
const fallbackCategories = [
  { id: 1, name: 'Berita', slug: 'berita', description: '' },
  { id: 2, name: 'Tutorial', slug: 'tutorial', description: '' },
  { id: 3, name: 'Artikel', slug: 'artikel', description: '' },
  { id: 4, name: 'Kegiatan', slug: 'kegiatan', description: '' },
  { id: 5, name: 'Pengumuman', slug: 'pengumuman', description: '' },
]

// Sample articles data
const sampleArticles = [
  {
    id: 1,
    title: 'Pendidikan Masa Depan: Antara AI, Kreativitas, dan Krisis Makna',
    excerpt: 'Dunia pendidikan sedang berada di persimpangan. Ketika kecerdasan buatan mampu mengajarkan rumus, menjelaskan teori, bahkan menulis esai lebih cepat dari manusia — muncul pertanyaan: masih perlukah guru di masa depan?',
    category: 'Education',
    date: '19 Juli 2025',
    comments: 5,
    rating: 4.8,
    imageIndex: 0,
  },
  {
    id: 2,
    title: 'Jejak Intelektual Ulama Nusantara di Timur Tengah',
    excerpt: 'Tahukah kamu bahwa banyak ulama Indonesia pernah menjadi pengajar di Mekkah dan Kairo? Artikel ini menelusuri pengaruh tokoh-tokoh Nusantara dalam jaringan keilmuan Islam global sejak abad ke-18.',
    category: 'ENCYCLOPEDIA',
    date: '19 Juli 2025',
    comments: 5,
    rating: 4.8,
    imageIndex: 1,
  },
  {
    id: 3,
    title: 'Kontroversi Program Trans7: Citra Pesantren dan Santri Dipertanyakan',
    excerpt: 'Program televisi terbaru Trans7 menuai kritik dari publik setelah dianggap menampilkan pesantren, kiai, dan santri dalam citra negatif.',
    category: 'hot news',
    date: '19 Juli 2025',
    comments: 5,
    rating: 4.8,
    imageIndex: 2,
  },
  {
    id: 4,
    title: 'Mencari Kebenaran: Peran Filsafat dalam Kehidupan Modern',
    excerpt: 'Bagi sebagian orang, filsafat mungkin terdengar abstrak—nama-nama seperti Socrates, Al-Farabi, atau Al-Ghazali terasa jauh dari kehidupan nyata.',
    category: 'phliosophy',
    date: '19 Juli 2025',
    comments: 5,
    rating: 4.8,
    imageIndex: 3,
  },
  {
    id: 5,
    title: 'Begini kata guru gembul, tentang <i>PayLater</i>',
    excerpt: 'Dampak paylater / pinjol bukan hanya soal ekonomi pribadi, tapi juga sosial: bisa menimbulkan tekanan keuangan, stres, dan keterbelakangan finansial jika tidak dikendalikan.',
    category: 'ECONOMY',
    date: '19 Juli 2025',
    comments: 5,
    rating: 4.8,
    imageIndex: 4,
  },
  {
    id: 6,
    title: 'Hasil Bahtsul Masa`il Tentang Foedalisme di Pesantren',
    excerpt: 'Diskusi panjang ini berangkat dari keresahan sebagian kalangan terhadap fenomena "kultus figur" di lembaga pendidikan Islam.',
    category: 'CULTURE & SOCIETY',
    date: '19 Juli 2025',
    comments: 5,
    rating: 4.8,
    imageIndex: 5,
  },
  {
    id: 7,
    title: 'Anxiety dan Overthinking: Bagaimana Islam Memandang Hal Ini?',
    excerpt: 'Kecemasan dalam Al-Qur\'an  dipandang sebagai sebuah manifestasi dari rasa takut yang berlebihan pada masa yang akan datang yang belum terjadi.',
    category: 'Education',
    date: '19 Juli 2025',
    comments: 5,
    rating: 4.8,
    imageIndex: 6,
  },
  {
    id: 8,
    title: 'Moodswing Saat Perempuan Haid xixixi kesian',
    excerpt: 'Perempuan diakui memiliki kodrat fisiologis yang khas, dan syariat justru datang untuk memudahkan, bukan memberatkan.',
    category: 'perempuan',
    date: '19 Juli 2025',
    comments: 5,
    rating: 4.8,
    imageIndex: 7,
  },
  {
    id: 9,
    title: 'Feodalisme Budaya di Pesantren, Apakah Benar?',
    excerpt: 'Pesantren dikenal sebagai lembaga pendidikan Islam yang memiliki peran besar dalam membentuk karakter, moral, dan spiritual santri.',
    category: 'Education',
    date: '19 Juli 2025',
    comments: 5,
    rating: 4.8,
    imageIndex: 8,
  },
]

onMounted(async () => {
  try {
    loading.value = true
    categoriesLoading.value = true

    // Fetch categories
    try {
      const { data } = await api.get('/content/categories/')
      categories.value = Array.isArray(data) ? data : (data?.results || [])
    } catch (e) {
      console.warn('Categories API failed, using fallback:', e)
      categoriesError.value = e.message || 'Gagal memuat kategori'
      categories.value = fallbackCategories
    } finally {
      categoriesLoading.value = false
    }

    // Fetch articles
    try {
      const { data } = await api.get('/content/articles/')
      articles.value = Array.isArray(data) ? data : (data?.results || [])
      // Set featured article from first article or data.featured
      featuredArticle.value = data?.featured || articles.value[0] || null
    } catch (e) {
      // Fallback to sample articles if API fails
      console.warn('Articles API failed, using sample data:', e)
      error.value = e.message || 'Gagal memuat artikel'
      articles.value = sampleArticles
      featuredArticle.value = sampleArticles[0]
    }

    // Fetch posts
    try {
      const { data } = await api.get('/content/posts/')
      posts.value = Array.isArray(data) ? data : (data?.results || [])
    } catch (e) {
      console.warn('Posts API failed:', e)
      // keep posts empty when API fails
      posts.value = []
    }
  } catch (e) {
    error.value = e.message || 'Gagal memuat data'
    articles.value = sampleArticles
    featuredArticle.value = sampleArticles[0]
    categories.value = fallbackCategories
  } finally {
    loading.value = false
  }
})

const handleSearch = (e) => {
  e.preventDefault()
  // Handle search logic here
  console.log('Searching for:', searchQuery.value)
}

const categoriesMapById = computed(() => {
  const map = {}
  for (const cat of categories.value) {
    map[cat.id] = cat
  }
  return map
})

const getCategorySlugById = (id) => {
  return categoriesMapById.value[id]?.slug || ''
}

const displayCategoryName = (category) => {
  if (typeof category === 'number') {
    return categoriesMapById.value[category]?.name || 'Article'
  }
  return category || 'Article'
}

const filteredArticles = computed(() => {
  if (selectedCategory.value === 'all') {
    return articles.value
  }
  return articles.value.filter(article => {
    const selected = (selectedCategory.value || '').toLowerCase()
    if (typeof article.category === 'number') {
      const slug = (getCategorySlugById(article.category) || '').toLowerCase()
      return slug === selected
    }
    const articleCategory = (article.category || '').toLowerCase()
    return articleCategory.includes(selected) || selected.includes(articleCategory)
  })
})

const filteredPosts = computed(() => {
  if (selectedCategory.value === 'all') {
    return posts.value
  }
  return posts.value.filter(post => {
    const selected = (selectedCategory.value || '').toLowerCase()
    if (typeof post.category === 'number') {
      const slug = (getCategorySlugById(post.category) || '').toLowerCase()
      return slug === selected
    }
    const postCategory = (post.category || '').toLowerCase()
    return postCategory.includes(selected) || selected.includes(postCategory)
  })
})

const getCategoryColor = (category) => {
  let value = category
  if (typeof category === 'number') {
    const cat = categoriesMapById.value[category]
    value = cat?.slug || cat?.name || ''
  }
  if ((value || '').toLowerCase() === 'perempuan') {
    return 'var(--accent-pink)'
  }
  return 'var(--accent-green)'
}

const getImagePosition = (index) => {
  const positions = [
    { top: '-18px', left: '-2px', width: '464px', height: '265px' },
    { top: '-51px', left: '-52px', width: '526px', height: '351px' },
    { top: '-1px', left: '-4px', width: '428px', height: '243px' },
    { top: '-2px', left: '-55px', width: '476px', height: '283px' },
    { top: '0px', left: '-12px', width: '445px', height: '250px' },
    { top: '-21px', left: '-6px', width: '434px', height: '271px' },
    { top: '-18px', left: '-72px', width: '512px', height: '768px' },
    { top: '49px', left: '-19px', width: '448px', height: '296px' },
    { top: '62px', left: '0px', width: '421px', height: '282px' },
  ]
  return positions[index] || positions[0]
}
</script>

<template>
  <div class="page-wrapper">
    <AppHeader :is-authenticated="isAuthenticated" :user="auth.user" @logout="logout" />

    <section class="hero-section" id="hero">
      <div class="hero-bg-container">
        <img :src="heroBgSrc" alt="Hero background" class="hero-bg-image" />
      </div>

      <div class="container hero-content">
        <div class="hero-title-group">
          <img :src="heroLogoSrc" alt="ByzanPost Logo" class="hero-logo" />
          <h1 class="hero-title">ByzanPost News & Article</h1>
        </div>

        <form class="search-form" @submit.prevent="handleSearch">
          <input
            type="text"
            placeholder="search"
            class="search-input"
            v-model="searchQuery"
          />
          <button type="submit" class="search-button">
            <img :src="searchIconSrc" alt="Search Icon" />
          </button>
        </form>

        <nav class="category-nav">
          <a
            href="#"
            @click.prevent="selectedCategory = 'all'"
          >
            All
          </a>
          <a
            href="#"
            v-for="(cat, index) in categories"
            :key="cat.slug"
            @click.prevent="selectedCategory = cat.slug"
            :class="{ 'category-perempuan': cat.color === 'pink' }"
          >
            {{ cat.name }}
          </a>
        </nav>
        <div v-if="categoriesLoading" class="category-loading">Memuat kategori...</div>
        <div v-if="categoriesError" class="category-error">Terjadi kesalahan memuat kategori</div>

        <img :src="separatorSrc" alt="Separator" class="category-separator" />

        <div class="featured-article-slider">
          <img :src="sliderBgSrc" alt="Featured article background" class="slider-bg-image" />
          <div class="slider-content-box" v-if="featuredArticle">
            <h2 class="slider-title" v-html="featuredArticle.title || 'Featured Article'"></h2>
            <img :src="sliderSeparatorSrc" alt="Separator" class="slider-separator" />
            <p class="slider-excerpt">
              {{ featuredArticle.excerpt || 'Article excerpt...' }}
            </p>
          </div>
          <button class="slider-arrow prev" type="button" aria-label="Previous">
            <img :src="sliderArrowSrc" alt="Previous" />
          </button>
          <button class="slider-arrow next" type="button" aria-label="Next">
            <img :src="sliderArrowSrc" alt="Next" />
          </button>
        </div>
      </div>
    </section>

    <section class="articles-section" id="articles" :style="{ backgroundImage: `url('${articlesBgSrc}')` }">
      <div class="container">
        <div class="intro-text">
          <p>
            <strong>ByzanPost</strong> adalah fitur media publikasi dari ByzanEdu yang menyajikan berita, artikel, dan kajian ilmiah seputar dunia pendidikan, filsafat, ekonomi, budaya, dan keislaman. Melalui ByzanPost, pembaca dapat memperluas wawasan intelektual dan spiritual melalui tulisan-tulisan yang inspiratif, analitis, dan berbasis riset.
          </p>
        </div>

        <div class="articles-grid">
          <router-link
            class="article-card"
            v-for="article in filteredArticles"
            :key="article.id"
            :to="{ name: 'byzanpost-details', params: { id: article.id } }"
          >
            <div class="card-image-wrapper">
              <div style="position: relative; width: 100%; height: 100%;">
                <img
                  :src="articleImages[article.imageIndex || 0]"
                  :alt="article.title"
                  :style="{
                    position: 'absolute',
                    ...getImagePosition(article.imageIndex || 0),
                    objectFit: 'cover',
                  }"
                />
              </div>
              <span
                class="card-category"
                :style="{ backgroundColor: getCategoryColor(article.category) }"
              >
                {{ displayCategoryName(article.category) }}
              </span>
            </div>
            <div class="card-content">
              <h3 class="card-title" v-html="article.title"></h3>
              <p class="card-excerpt">{{ article.excerpt }}</p>
            </div>
            <footer class="card-footer">
              <span>{{ article.date || '19 Juli 2025' }}</span> |
              <span>{{ article.comments || 0 }} Comments</span>
              <div class="card-rating">
                {{ article.rating || 4.8 }}
                <img :src="starIconSrc" alt="Star" />
              </div>
            </footer>
          </router-link>
        </div>

        <!-- Posts Grid: menampilkan konten Kegiatan dari /content/posts/ -->
        <div v-if="filteredPosts.length" class="articles-grid" style="margin-top: 40px;">
          <router-link
            class="article-card"
            v-for="post in filteredPosts"
            :key="post.id"
            :to="{ name: 'byzanpost-details', params: { id: post.id }, query: { type: 'post' } }"
          >
            <div class="card-image-wrapper">
              <div style="position: relative; width: 100%; height: 100%;">
                <img
                  :src="post.featured_image || articleImages[0]"
                  :alt="post.title"
                  :style="{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }"
                />
              </div>
              <span
                class="card-category"
                :style="{ backgroundColor: getCategoryColor(post.category) }"
              >
                {{ displayCategoryName(post.category) }}
              </span>
            </div>
            <div class="card-content">
              <h3 class="card-title" v-html="post.title"></h3>
              <p class="card-excerpt">{{ post.excerpt }}</p>
            </div>
            <footer class="card-footer">
              <span>{{ post.activity_date || post.date || '—' }}</span> |
              <span>{{ post.location || '—' }}</span>
              <div class="card-rating">
                {{ post.rating || 4.8 }}
                <img :src="starIconSrc" alt="Star" />
              </div>
            </footer>
          </router-link>
        </div>

        <div class="load-more-container">
          <button class="load-more-btn" type="button">LOAD MORE</button>
        </div>
      </div>
    </section>

    <AppFooter :is-authenticated="isAuthenticated" :user="auth.user" @logout="logout" />
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Comfortaa:wght@500&family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Roboto+Mono:wght@400&display=swap');

:root {
  --primary-color: #009444;
  --text-dark: #000000;
  --text-light: #ffffff;
  --background-light: #ffffff;
  --background-dark: #121212;
  --border-color: #bcbcbc;
  --accent-green: #64fb5f;
  --accent-pink: #ff92e4;
}

* {
  box-sizing: border-box;
}

.page-wrapper {
  max-width: 100%;
  margin: 0 auto;
  position: relative;
}

.container {
  width: 100%;
  max-width: 90%;
  margin: 0 auto;
  padding: 0 20px;
}

/* Hero Section */
.hero-section {
  position: relative;
  padding-top: 100px;
  padding-bottom: 60px;
  text-align: center;
}

.hero-bg-container {
  position: absolute;
  top: -79px;
  left: 0;
  right: 0;
  height: 412px;
  z-index: -1;
  overflow: hidden;
}

.hero-bg-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-content {
  position: relative;
  z-index: 1;
}

.hero-title-group {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-bottom: 22px;
}

.hero-logo {
  width: 92px;
  height: 75px;
}

.hero-title {
  font-size: 58px;
  font-weight: 600;
  letter-spacing: -0.58px;
  font-family: 'Montserrat', sans-serif;
  margin: 0;
}

.search-form {
  position: relative;
  max-width: 651px;
  margin: 0 auto 80px;
}

.search-input {
  width: 100%;
  height: 54px;
  border: 1px solid var(--border-color);
  border-radius: 41px;
  padding: 0 60px 0 25px;
  font-size: 25px;
  font-family: 'Montserrat', sans-serif;
  color: #6d6d6d;
  box-sizing: border-box;
}

.search-input:focus {
  outline: 2px solid var(--primary-color);
  outline-offset: 2px;
}

.search-button {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  width: 37px;
  height: 45px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}

.search-button img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.category-nav {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1em;
  font-size: 19px;
  font-weight: 500;
  color: var(--primary-color);
  letter-spacing: 1.35px;
  text-transform: uppercase;
  flex-wrap: wrap;
  font-family: 'Montserrat', sans-serif;
}

.category-nav a {
  text-decoration: none;
  cursor: pointer;
  transition: opacity 0.2s;
}

.category-nav a:hover {
  opacity: 0.7;
}

.category-nav .category-perempuan {
  color: var(--accent-pink);
}

.category-separator {
  margin-top: 10px;
  width: 100%;
  max-width: 100%;
}

.category-error {
  color: #d00;
  text-align: center;
  margin-top: 8px;
}

.category-loading {
  text-align: center;
  margin-top: 8px;
  color: #666;
}

.featured-article-slider {
  position: relative;
  margin-top: -7px;
  height: 588px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.slider-bg-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
}

.slider-content-box {
  position: relative;
  z-index: 2;
  background-color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(3px);
  box-shadow: 0px -2px 35.7px -1px rgba(0, 0, 0, 0.25);
  width: 462px;
  padding: 15px 25px 20px;
  text-align: left;
  border-radius: 10px;
}

.slider-title {
  font-size: 40px;
  font-weight: 700;
  color: var(--primary-color);
  line-height: 1.2;
  margin-bottom: 20px;
  font-family: 'Montserrat', sans-serif;
}

.slider-separator {
  width: 100%;
  margin-bottom: 23px;
}

.slider-excerpt {
  font-size: 14.5px;
  font-weight: 400;
  line-height: 1.5;
  text-align: justify;
  font-family: 'Montserrat', sans-serif;
}

.slider-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 3;
  width: 47px;
  height: 47px;
  background: rgba(255, 255, 255, 0.8);
  border: none;
  border-radius: 50%;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.2s;
}

.slider-arrow:hover {
  opacity: 0.8;
}

.slider-arrow.prev {
  left: 13px;
  transform: translateY(-50%) rotate(180deg);
}

.slider-arrow.next {
  right: 13px;
}

.slider-arrow img {
  width: 24px;
  height: 24px;
}

/* Articles Section */
.articles-section {
  padding: 60px 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
}

.intro-text {
  max-width: 100%;
  margin: 0 auto 80px;
  font-size: 17px;
  line-height: 1.5;
  text-align: justify;
  font-family: 'Comfortaa', cursive;
}

.intro-text strong {
  font-size: 32px;
  font-weight: 700;
  font-family: 'Montserrat', sans-serif;
}

.articles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
  gap: 40px 20px;
}

.article-card {
  background-color: var(--background-light);
  border: 1px solid var(--text-dark);
  border-radius: 33px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  height: 617px;
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
}

.article-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.card-image-wrapper {
  position: relative;
  height: 241px;
  overflow: hidden;
}

.card-image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-category {
  position: absolute;
  top: 0;
  right: -9px;
  padding: 5px 20px;
  color: var(--text-light);
  font-size: 17px;
  font-weight: 600;
  text-align: center;
  text-transform: uppercase;
  font-family: 'Montserrat', sans-serif;
  transform: rotate(5deg);
}

.card-content {
  padding: 23px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.card-title {
  font-size: 21px;
  font-weight: 600;
  line-height: 1.2;
  margin-bottom: 18px;
  min-height: 82px;
  font-family: 'Montserrat', sans-serif;
}

.card-excerpt {
  font-size: 14.5px;
  line-height: 1.5;
  text-align: justify;
  flex-grow: 1;
  font-family: 'Montserrat', sans-serif;
}

.card-footer {
  border-top: 1px solid var(--text-dark);
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: 'Roboto Mono', monospace;
  font-size: 18px;
  color: var(--primary-color);
  border-radius: 0 0 15px 15px;
}

.card-rating {
  display: flex;
  align-items: center;
  gap: 5px;
}

.card-rating img {
  width: 35px;
  height: 27px;
}

.load-more-container {
  text-align: center;
  margin-top: 60px;
}

.load-more-btn {
  background-color: var(--primary-color);
  color: var(--text-light);
  font-size: 18px;
  font-weight: 600;
  padding: 12px 40px;
  border-radius: 5px;
  font-family: 'Montserrat', sans-serif;
  cursor: pointer;
  transition: opacity 0.2s;
}

.load-more-btn:hover {
  opacity: 0.9;
}

@media (max-width: 1200px) {
  .hero-title {
    font-size: 48px;
  }

  .search-form {
    margin-bottom: 40px;
  }

  .category-nav {
    font-size: 16px;
    gap: 0.8em;
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 36px;
  }

  .search-form {
    margin-bottom: 40px;
  }

  .category-nav {
    font-size: 14px;
    gap: 0.5em;
  }

  .featured-article-slider {
    height: auto;
    padding: 20px 0;
    min-height: 400px;
  }

  .slider-content-box {
    width: 90%;
    max-width: 462px;
  }

  .slider-title {
    font-size: 28px;
  }

  .articles-grid {
    grid-template-columns: 1fr;
  }

  .article-card {
    height: auto;
    min-height: 617px;
  }
}
</style>

