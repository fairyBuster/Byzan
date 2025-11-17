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
const isPost = computed(() => (route.query.type || '').toString().toLowerCase() === 'post')

const logout = () => {
  auth.logout()
  router.push('/')
}

const article = ref(null)
const relatedPosts = ref([])
const comments = ref([])
const loading = ref(false)
const error = ref(null)
const commentText = ref('')

// Categories
const categories = ref([])
const fallbackCategories = [
  { id: 1, name: 'Berita', slug: 'berita', description: '' },
  { id: 2, name: 'Tutorial', slug: 'tutorial', description: '' },
  { id: 3, name: 'Artikel', slug: 'artikel', description: '' },
  { id: 4, name: 'Kegiatan', slug: 'kegiatan', description: '' },
  { id: 5, name: 'Pengumuman', slug: 'pengumuman', description: '' },
]

// Asset URLs
const heroImageSrc = getAssetUrl('daeb9afe8aebd8556996bfa0833246d5028a91c4.png')
const authorAvatarSrc = getAssetUrl('331_3.svg')
const starIconSrc = getAssetUrl('ae82f0fc275cc9614de9be18a7b57f7d24b16b0d.png')
const quoteIconSrc = getAssetUrl('2a6f6ff0084482b1a5764d9085c850e6e3603844.png')
const shareIconSrc = getAssetUrl('302df890445600c802bb7578df1f7711f87104a0.png')
const replyArrowSrc = getAssetUrl('c7c104945c9f6515191c5d535a892383f03d3f3c.png')
const courseImageSrc = getAssetUrl('f72456441df4efd0eb5ecfda62f6b31c8d4550ef.png')
const moreIconSrc = getAssetUrl('aee2435b15a9cce768a68b112f666ce2dce167d6.png')
const postBgImageSrc = getAssetUrl('225af3722f1df4cd0f5e6f2971ee059fa2da3e75.png')

// Related post images
const relatedPostImages = [
  { bg: postBgImageSrc, main: getAssetUrl('1eb5de3a3867ea93bd81861d06ccae3d18edf967.png') },
  { bg: postBgImageSrc, main: getAssetUrl('fae23bb4188728f84d6eb8c1388ad51a8488ffac.png') },
  { bg: postBgImageSrc, main: getAssetUrl('6ae8f60de6196d73aa8e6441c6e3a837b224c3f5.png') },
]

// Sample data
const sampleArticle = {
  id: 1,
  title: 'Mencari Kebenaran: Peran Filsafat dalam Kehidupan Modern',
  heroImage: heroImageSrc,
  author: {
    name: 'Naufal Ilham',
    avatar: authorAvatarSrc,
  },
  date: '19 Juli 2025',
  rating: 4.8,
  body: [
    {
      type: 'paragraph',
      content: '<strong>Pendahuluan</strong><br>Di tengah derasnya arus informasi dan kemajuan teknologi, manusia modern sering kali terjebak dalam kebingungan antara yang benar dan yang salah, antara yang penting dan yang sepele. Dunia saat ini dipenuhi dengan opini, data, dan narasi yang bersaing satu sama lain. Dalam situasi seperti ini, filsafat kembali memiliki peran yang amat penting — sebagai cahaya penuntun dalam mencari kebenaran dan makna hidup. Filsafat bukan sekadar ilmu yang membahas konsep abstrak atau perdebatan di ruang akademik. Ia adalah upaya mendalam manusia untuk memahami hakikat diri, dunia, dan Tuhan. Dalam konteks kehidupan modern, filsafat menjadi alat untuk menyaring informasi, mengasah nalar kritis, dan membentuk kebijaksanaan dalam menghadapi kompleksitas hidup.',
    },
    {
      type: 'separator',
    },
    {
      type: 'paragraph',
      content: '<strong>Makna Filsafat dan Pencarian Kebenaran</strong><br>Secara etimologis, kata filsafat berasal dari bahasa Yunani, philosophia, yang berarti "cinta akan kebijaksanaan." Orang yang berfilsafat disebut philosopher, yaitu pencinta hikmah — seseorang yang tidak puas dengan jawaban dangkal, tetapi terus bertanya "mengapa" dan "bagaimana". Dalam Islam, semangat ini sejatinya sangat dekat dengan ajaran wahyu. Al-Qur\'an berulang kali menyeru manusia untuk berpikir, merenung, dan menggunakan akal, sebagaimana firman Allah dalam Surah Ali Imran ayat 190–191 yang menggambarkan orang berakal sebagai mereka yang "mengingat Allah sambil berdiri, duduk, dan berbaring, serta memikirkan penciptaan langit dan bumi." Dengan demikian, filsafat bukanlah sesuatu yang bertentangan dengan agama, melainkan alat untuk memahami kebesaran Tuhan melalui akal sehat dan perenungan mendalam.',
    },
    {
      type: 'separator',
    },
    {
      type: 'paragraph',
      content: '<strong>Filsafat Sebagai Jalan Menemukan Diri</strong><br>Dalam kehidupan modern yang serba cepat, manusia sering kehilangan koneksi dengan dirinya sendiri. Rutinitas kerja, tekanan sosial, dan media digital membuat banyak orang hidup secara otomatis — berpikir dangkal, bereaksi cepat, tanpa sempat memahami apa yang benar-benar mereka inginkan atau yakini. Filsafat hadir sebagai ruang jeda, tempat manusia berhenti sejenak untuk bertanya:<br> "Siapa aku?"<br> "Apa tujuan hidupku?"<br> "Apakah yang kulakukan ini benar?"<br>Pertanyaan-pertanyaan sederhana namun mendasar inilah yang menjadi awal dari pencarian kebenaran sejati. Dengan berpikir filosofis, manusia tidak sekadar hidup mengikuti arus, tetapi mulai menyadari makna hidupnya secara reflektif.',
    },
  ],
}

const sampleRelatedPosts = [
  {
    id: 2,
    title: 'Kontroversi Program Trans7: <strong>Citra Pesantren dan Santri Dipertanyakan</strong>',
    excerpt: 'Program televisi terbaru Trans7 menuai kritik dari publik setelah dianggap menampilkan pesantren, kiai, dan santri dalam citra negatif...',
    category: 'hot news',
    date: '19 Juli 2025',
    comments: 5,
    rating: 4.8,
    imageIndex: 0,
  },
  {
    id: 3,
    title: 'Begini kata guru gembul, tentang <i>PayLater</i>',
    excerpt: 'Dampak paylater / pinjol bukan hanya soal ekonomi pribadi, tapi juga sosial: bisa menimbulkan tekanan keuangan, stres, dan keterbelakangan finansial...',
    category: 'ECONOMY',
    date: '19 Juli 2025',
    comments: 5,
    rating: 4.8,
    imageIndex: 1,
  },
  {
    id: 4,
    title: 'Hasil Bahtsul Masa`il Tentang Foedalisme di Pesantren',
    excerpt: 'Diskusi panjang ini berangkat dari keresahan sebagian kalangan terhadap fenomena "kultus figur" di lembaga pendidikan Islam... <i>Click For More</i>',
    category: 'CULTURE & SOCIETY',
    date: '19 Juli 2025',
    comments: 5,
    rating: 4.8,
    imageIndex: 2,
  },
]

const sampleComments = [
  {
    id: 1,
    author: 'Ahmad Lahiq, S. Kom',
    text: 'Masyaallah Mantap....',
  },
]

onMounted(async () => {
  try {
    loading.value = true
    const articleId = route.params.id

    // Fetch categories for mapping id -> name/slug
    try {
      const { data } = await api.get('/content/categories/')
      categories.value = Array.isArray(data) ? data : (data?.results || [])
    } catch (e) {
      categories.value = fallbackCategories
    }

    // Try to fetch content from API (article or post)
    try {
      if (isPost.value) {
        // Fetch post details
        const { data } = await api.get(`/content/posts/${articleId}/`)
        article.value = data

        // Fetch related posts
        try {
          const { data: relatedData } = await api.get('/content/posts/', {
            params: { limit: 3, exclude: articleId },
          })
          relatedPosts.value = Array.isArray(relatedData) ? relatedData : (relatedData?.results || [])
        } catch (e) {
          relatedPosts.value = sampleRelatedPosts
        }

        // Comments for posts: not defined, keep sample/fallback
        comments.value = sampleComments
      } else {
        // Fetch article details
        const { data } = await api.get(`/content/articles/${articleId}/`)
        article.value = data

        // Fetch related articles
        try {
          const { data: relatedData } = await api.get('/content/articles/', {
            params: { limit: 3, exclude: articleId },
          })
          relatedPosts.value = Array.isArray(relatedData) ? relatedData : (relatedData?.results || [])
        } catch (e) {
          relatedPosts.value = sampleRelatedPosts
        }

        // Fetch comments
        try {
          const { data: commentsData } = await api.get(`/content/articles/${articleId}/comments/`)
          comments.value = Array.isArray(commentsData) ? commentsData : (commentsData?.results || [])
        } catch (e) {
          comments.value = sampleComments
        }
      }
    } catch (e) {
      // Fallback to sample data
      console.warn('API not available, using sample data:', e)
      article.value = sampleArticle
      relatedPosts.value = sampleRelatedPosts
      comments.value = sampleComments
    }
  } catch (e) {
    error.value = e.message || 'Gagal memuat artikel'
    article.value = sampleArticle
    relatedPosts.value = sampleRelatedPosts
    comments.value = sampleComments
  } finally {
    loading.value = false
  }
})

const categoriesMapById = computed(() => {
  const map = {}
  for (const cat of categories.value) {
    map[cat.id] = cat
  }
  return map
})

const getCategorySlugById = (id) => categoriesMapById.value[id]?.slug || ''

const displayCategoryName = (category) => {
  if (typeof category === 'number') {
    return categoriesMapById.value[category]?.name || 'Article'
  }
  return category || 'Article'
}

const handleSubmitComment = async (e) => {
  e.preventDefault()
  if (!commentText.value.trim()) return

  if (!isAuthenticated.value) {
    router.push({ name: 'login', query: { redirect: route.fullPath } })
    return
  }

  try {
    const { data } = await api.post(`/content/articles/${route.params.id}/comments/`, {
      text: commentText.value,
    })
    comments.value.push(data)
    commentText.value = ''
  } catch (e) {
    console.error('Failed to post comment:', e)
    // Add comment optimistically
    comments.value.push({
      id: Date.now(),
      author: auth.user?.first_name || 'Anonymous',
      text: commentText.value,
    })
    commentText.value = ''
  }
}

const getPostImagePosition = (index) => {
  const positions = [
    { bg: { top: '-73.24px', left: '-6.85px', width: '375.25px', height: '281.41px' }, main: { top: '-0.87px', left: '-3.49px', width: '372.79px', height: '212.12px' } },
    { bg: { top: '-73.51px', left: '-11.35px', width: '383.14px', height: '287.32px' }, main: { top: '0px', left: '-10.49px', width: '388.74px', height: '218.66px' } },
    { bg: { top: '-73.43px', left: '-7.87px', width: '376.18px', height: '282.1px' }, main: { top: '-18.36px', left: '-5.24px', width: '379.19px', height: '236.99px' } },
  ]
  return positions[index] || positions[0]
}
</script>

<template>
  <div class="page-container">
    <AppHeader :is-authenticated="isAuthenticated" :user="auth.user" @logout="logout" />

    <main class="main-content">
      <div v-if="loading" class="loading">Memuat artikel...</div>
      <div v-else-if="error" class="error">{{ error }}</div>
      <div v-else-if="article" class="main-grid">
        <article class="article-content">
          <img
            :src="article.featured_image || article.heroImage || article.image || heroImageSrc"
            :alt="article.title"
            class="article-hero-image"
          />

          <h1 class="article-title">{{ article.title }}</h1>

          <div class="article-meta">
            <img
              :src="article.author?.avatar || authorAvatarSrc"
              :alt="article.author?.name || 'Author'"
              class="author-avatar"
            />
            <span class="author-name">{{ typeof article.author === 'number' ? `Author #${article.author}` : (article.author?.name || 'Naufal Ilham') }}</span>
            <span class="meta-divider">|</span>
            <span class="category-chip">{{ displayCategoryName(article.category) }}</span>
            <span class="meta-divider">|</span>
            <time class="post-date">{{ article.date || '19 Juli 2025' }}</time>
            <span class="meta-divider">|</span>
            <div class="rating">
              <span class="rating-score">{{ article.rating || 4.8 }}</span>
              <img :src="starIconSrc" alt="Star" class="rating-star" />
            </div>
          </div>

          <div class="article-body">
            <template v-if="article.body && article.body.length > 0">
              <template v-for="(item, index) in article.body" :key="index">
                <p v-if="item.type === 'paragraph'" v-html="item.content"></p>
                <hr v-else-if="item.type === 'separator'" class="separator" />
              </template>
            </template>
            <div v-else v-html="article.content || article.body"></div>
          </div>

          <div class="article-actions">
            <div class="rate-section">
              <span class="rate-text">Rate it here -</span>
              <div class="stars">
                <img
                  v-for="i in 5"
                  :key="i"
                  :src="starIconSrc"
                  alt="Star"
                  class="action-icon"
                  @click="() => {}"
                />
              </div>
            </div>
            <div class="share-section">
              <img :src="quoteIconSrc" alt="Quote" class="action-icon" />
              <img :src="shareIconSrc" alt="Share" class="action-icon" />
            </div>
          </div>

          <section id="comments" class="comments-section">
            <h2 class="comments-title">Comments</h2>

            <form class="comment-form" @submit.prevent="handleSubmitComment">
              <textarea
                v-model="commentText"
                placeholder="Write your comment..."
                class="comment-textarea"
                required
              ></textarea>
              <button type="submit" class="btn-send">Send</button>
            </form>

            <div class="comment-list">
              <div v-for="comment in comments" :key="comment.id" class="comment">
                <p class="comment-text">
                  <strong>{{ comment.author || comment.author_name || 'Anonymous' }}</strong><br />
                  {{ comment.text || comment.content }}
                </p>
                <a href="#" class="reply-link" @click.prevent>
                  <img :src="replyArrowSrc" alt="Reply arrow" class="reply-arrow" />
                  Balas
                </a>
              </div>
              <div v-if="comments.length === 0" class="no-comments">
                <p>Belum ada komentar. Jadilah yang pertama!</p>
              </div>
            </div>
          </section>
        </article>

        <aside class="sidebar">
          <div class="sidebar-inner">
            <div class="course-card">
              <div class="course-card-image-wrapper">
                <img :src="courseImageSrc" alt="Kursus Nahwu" class="course-image" />
              </div>
              <h3 class="course-title">Kursus Nahwu</h3>
              <p class="course-cta">Click Here For Free Course</p>
            </div>

            <img :src="moreIconSrc" alt="More options" class="more-icon-dots" />

            <router-link to="/byzanpost" class="btn btn-read-more">Read More</router-link>

            <div
              v-for="post in relatedPosts"
              :key="post.id"
              class="post-card"
            >
              <div class="post-card-image-wrapper">
                <div class="merged-image-container">
                  <img
                    :src="relatedPostImages[post.imageIndex || 0]?.bg || postBgImageSrc"
                    alt="Post background"
                    :style="{
                      position: 'absolute',
                      ...getPostImagePosition(post.imageIndex || 0).bg,
                      objectFit: 'cover',
                    }"
                  />
                  <img
                    :src="relatedPostImages[post.imageIndex || 0]?.main"
                    :alt="post.title"
                    :style="{
                      position: 'absolute',
                      ...getPostImagePosition(post.imageIndex || 0).main,
                      objectFit: 'cover',
                    }"
                  />
                </div>
                <span class="category-tag">
                  {{ displayCategoryName(post.category) }}
                </span>
              </div>
              <div class="post-card-content">
                <h4 class="post-card-title" v-html="post.title"></h4>
                <p class="post-card-excerpt">{{ post.excerpt }}</p>
              </div>
              <div class="post-card-meta">
                <span>{{ post.date || '19 Juli 2025' }}</span>
                <span>|</span>
                <span>{{ post.comments || 0 }} Comments</span>
                <div class="rating">
                  <span>{{ post.rating || 4.8 }}</span>
                  <img :src="starIconSrc" alt="Star" class="rating-star-small" />
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>

    <AppFooter :is-authenticated="isAuthenticated" :user="auth.user" @logout="logout" />
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=Roboto+Mono:wght@400&family=Comfortaa:wght@400&display=swap');

:root {
  --primary-green: #009444;
  --light-green: #64fb5f;
  --text-dark: #000000;
  --text-light: #ffffff;
  --text-gray: #4c4c4c;
  --bg-white: #ffffff;
  --bg-dark: #121212;
  --border-color: #c7c7c7;
  --font-montserrat: 'Montserrat', sans-serif;
  --font-roboto-mono: 'Roboto Mono', monospace;
  --font-comfortaa: 'Comfortaa', cursive;
}

* {
  box-sizing: border-box;
}

.page-container {
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
  background-color: var(--bg-white);
  overflow: hidden;
}

/* Main Content */
.main-content {
  width: 100%;
  padding: 40px 32px;
}

.main-grid {
  display: grid;
  /* Gunakan kolom fleksibel agar grid mengisi lebar penuh */
  grid-template-columns: minmax(0, 2fr) minmax(320px, 1fr);
  gap: 28px;
  align-items: start;
  width: 100%;
}

.loading,
.error {
  text-align: center;
  padding: 40px;
  font-family: var(--font-montserrat);
}

/* Article Styles */
.article-content {
  width: 100%;
}

.article-hero-image {
  width: 100%;
  height: auto;
  margin-bottom: 28px;
  border-radius: 10px;
}

.article-title {
  font-family: var(--font-montserrat);
  font-weight: 700;
  font-size: 36px;
  line-height: 1.2;
  color: var(--primary-green);
  margin: 0 0 34px 0;
}

.article-meta {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 29px;
  font-family: var(--font-roboto-mono);
  font-size: 20px;
  flex-wrap: wrap;
}

.author-avatar {
  width: 47px;
  height: 47px;
  border-radius: 50%;
  object-fit: cover;
}

.author-name {
  font-family: var(--font-montserrat);
  font-weight: 500;
  font-size: 22px;
}

.meta-divider {
  color: var(--text-gray);
}

.category-chip {
  display: inline-block;
  background-color: var(--light-green);
  color: var(--text-dark);
  padding: 4px 10px;
  border-radius: 12px;
  font-family: var(--font-montserrat);
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
}

.rating {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rating-star {
  width: 40px;
  height: 30px;
}

.article-body {
  font-family: var(--font-comfortaa);
  font-size: 16px;
  line-height: 1.8;
  text-align: justify;
}

.article-body p {
  margin: 0 0 36px 0;
}

.article-body strong {
  font-family: var(--font-montserrat);
  font-weight: 600;
  font-size: 20px;
}

.separator {
  border: none;
  border-top: 1px solid var(--text-dark);
  margin: 36px 0;
}

.article-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 67px;
  margin-bottom: 33px;
  flex-wrap: wrap;
  gap: 20px;
}

.rate-section,
.share-section,
.stars {
  display: flex;
  align-items: center;
  gap: 10px;
}

.rate-text {
  font-weight: 500;
  font-size: 20px;
  font-family: var(--font-montserrat);
}

.action-icon {
  cursor: pointer;
  transition: opacity 0.2s;
}

.action-icon:hover {
  opacity: 0.7;
}

/* Comments Section */
.comments-section {
  margin-top: 97px;
}

.comments-title {
  font-weight: 500;
  font-size: 20px;
  color: var(--text-gray);
  margin: 0 0 8px 0;
  font-family: var(--font-montserrat);
}

.comment-form {
  position: relative;
  margin-bottom: 73px;
}

.comment-textarea {
  width: 100%;
  height: 101px;
  border: 1px solid var(--border-color);
  border-radius: 19px 19px 0px 19px;
  padding: 15px;
  font-family: var(--font-montserrat);
  font-size: 16px;
  resize: vertical;
  box-sizing: border-box;
}

.comment-textarea:focus {
  outline: 2px solid var(--primary-green);
  outline-offset: 2px;
}

.btn-send {
  position: absolute;
  bottom: -44px;
  right: 0;
  background-color: var(--text-dark);
  color: var(--text-light);
  border: none;
  border-radius: 17px;
  padding: 7px 40px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  font-family: var(--font-montserrat);
  transition: opacity 0.2s;
}

.btn-send:hover {
  opacity: 0.9;
}

.comment-list {
  border: 1px solid #c8c8c8;
  padding: 18px 20px;
  border-radius: 10px;
}

.comment {
  margin-bottom: 20px;
}

.comment:last-child {
  margin-bottom: 0;
}

.comment-text {
  font-size: 14.5px;
  line-height: 1.7;
  margin: 0 0 10px 0;
  font-family: var(--font-montserrat);
}

.comment-text strong {
  font-weight: 600;
}

.no-comments {
  text-align: center;
  padding: 20px;
  color: var(--text-gray);
  font-family: var(--font-montserrat);
}

.reply-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 8px;
  line-height: 1;
  padding: 3px 10px;
  border: 0.5px solid #747474;
  border-radius: 2px;
  color: var(--text-dark);
  text-decoration: none;
  transition: background-color 0.2s;
}

.reply-link:hover {
  background-color: #f0f0f0;
}

.reply-arrow {
  width: 15px;
  height: 11px;
  transform: rotate(180deg);
}

/* Sidebar Styles */
.sidebar-inner {
  background-color: var(--bg-white);
  box-shadow: inset 2px 4px 5.8px 0px rgba(0, 0, 0, 0.25);
  padding: 37px 27px;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-radius: 10px;
}

.course-card {
  background-color: #eeeeee;
  border-radius: 34px;
  padding: 17px 15px 25px;
  text-align: center;
  width: 100%;
  margin-bottom: 25px;
}

.course-card-image-wrapper {
  border-radius: 20px;
  overflow: hidden;
  margin-bottom: 10px;
}

.course-image {
  width: 100%;
  height: auto;
  display: block;
}

.course-title {
  font-family: var(--font-montserrat);
  font-weight: 700;
  font-size: 41px;
  color: var(--primary-green);
  margin: 0 0 8px 0;
}

.course-cta {
  font-weight: 600;
  font-size: 16px;
  margin: 0;
  font-family: var(--font-montserrat);
}

.more-icon-dots {
  width: 42px;
  height: 42px;
  margin-bottom: 25px;
}

.btn-read-more {
  background-color: var(--primary-green);
  color: var(--text-light);
  padding: 12px 27px;
  border-radius: 5px;
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 59px;
  text-decoration: none;
  font-family: var(--font-montserrat);
  transition: opacity 0.2s;
  display: inline-block;
}

.btn-read-more:hover {
  opacity: 0.9;
}

.post-card {
  background-color: var(--bg-white);
  border: 0.9px solid var(--text-dark);
  border-radius: 29px;
  width: 100%;
  margin-bottom: 58px;
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
}

.post-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.post-card:last-child {
  margin-bottom: 0;
}

.post-card-image-wrapper {
  position: relative;
  height: 210px;
  overflow: hidden;
}

.merged-image-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.merged-image-container img {
  position: absolute;
  object-fit: cover;
}

.category-tag {
  position: absolute;
  top: 0;
  right: 0;
  color: var(--text-light);
  font-weight: 600;
  font-size: 15px;
  padding: 8px 15px;
  font-family: var(--font-montserrat);
  text-transform: uppercase;
}

.category-tag.hot-news {
  background-color: var(--light-green);
  color: var(--text-dark);
}

.category-tag.economy {
  background-color: var(--light-green);
}

.category-tag.culture {
  background-color: var(--light-green);
}

.post-card-content {
  padding: 16px 20px;
}

.post-card-title {
  font-size: 18px;
  font-weight: 600;
  line-height: 1.2;
  margin: 0 0 10px 0;
  font-family: var(--font-montserrat);
}

.post-card-title strong {
  font-size: 16.5px;
}

.post-card-excerpt {
  font-size: 12.7px;
  line-height: 1.2;
  text-align: justify;
  margin: 0;
  font-family: var(--font-montserrat);
}

.post-card-meta {
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 13px 10px;
  border-top: 0.9px solid var(--text-dark);
  font-family: var(--font-roboto-mono);
  font-size: 16px;
  color: var(--primary-green);
}

.rating-star-small {
  width: 31px;
  height: 24px;
}

@media (max-width: 992px) {
  .main-grid {
    grid-template-columns: 1fr;
  }

  .sidebar {
    margin-top: 40px;
  }
}

@media (max-width: 768px) {
  .main-content {
    padding: 20px 15px;
  }

  .article-title {
    font-size: 28px;
  }

  .article-meta {
    font-size: 14px;
    flex-wrap: wrap;
  }

  .author-name {
    font-size: 18px;
  }

  .article-actions {
    flex-direction: column;
    gap: 20px;
    align-items: flex-start;
  }
}
</style>

