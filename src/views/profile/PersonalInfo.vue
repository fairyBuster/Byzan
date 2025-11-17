<script setup>
import { onMounted, computed, reactive, ref } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { useRouter } from 'vue-router'
import AppHeader from '../../components/AppHeader.vue'
import AppFooter from '../../components/AppFooter.vue'
import { getAssetUrl } from '../../utils/assets'
import api from '../../services/api'

const auth = useAuthStore()
const router = useRouter()

const currentUserId = ref(null)
const successMsg = ref('')
const errorMsg = ref('')
const loading = ref(false)
// Non-editable sidebar fields
const profileName = ref('Your Full Name')
const profileRole = ref('author')

function decodeTokenClaims() {
  try {
    const token = localStorage.getItem('token')
    if (!token) return {}
    const parts = token.split('.')
    if (parts.length < 2) return {}
    const payload = JSON.parse(atob(parts[1]))
    return payload || {}
  } catch (e) {
    return {}
  }
}

async function loadCurrentUser() {
  const claims = decodeTokenClaims()
  const claimedId = claims.user_id || claims.id
  const claimedEmail = claims.email || ''
  try {
    if (claimedId) {
      const { data } = await api.get(`/accounts/users/${claimedId}/`)
      currentUserId.value = data.id
      form.gender = data.gender || form.gender
      form.firstName = data.first_name || ''
      form.lastName = data.last_name || ''
      form.email = data.email || ''
      form.phone = data.phone_number || ''
      form.birthday = data.birthday || ''
      form.country = data.country || ''
      form.address = data.address || ''
      form.city = data.city || ''
      form.instagram = data.instagram || ''
      form.facebook = data.facebook || ''
      profileRole.value = data.role || profileRole.value
      const nameCandidate = `${data.first_name || ''} ${data.last_name || ''}`.trim()
      profileName.value = nameCandidate || data.full_name || data.email || profileName.value
      return
    }
    // Fallback: cari berdasarkan email dari claims
    const { data } = await api.get('/accounts/users/')
    const me = Array.isArray(data) ? data.find(u => u.email === claimedEmail) : null
    if (me) {
      currentUserId.value = me.id
      form.gender = me.gender || form.gender
      form.firstName = me.first_name || ''
      form.lastName = me.last_name || ''
      form.email = me.email || ''
      form.phone = me.phone_number || ''
      form.birthday = me.birthday || ''
      form.country = me.country || ''
      form.address = me.address || ''
      form.city = me.city || ''
      form.instagram = me.instagram || ''
      form.facebook = me.facebook || ''
      profileRole.value = me.role || profileRole.value
      const nameCandidate2 = `${me.first_name || ''} ${me.last_name || ''}`.trim()
      profileName.value = nameCandidate2 || me.full_name || me.email || profileName.value
    }
  } catch (err) {
    errorMsg.value = err.response?.data?.message || err.message
  }
}

async function savePersonalInfo() {
  errorMsg.value = ''
  successMsg.value = ''
  if (!currentUserId.value) {
    errorMsg.value = 'User ID tidak ditemukan dari token.'
    return
  }
  loading.value = true
  try {
    const payload = {
      first_name: form.firstName,
      last_name: form.lastName,
      gender: form.gender,
      phone_number: form.phone,
      birthday: form.birthday,
      country: form.country,
      address: form.address,
      city: form.city,
    }
    await api.put(`/accounts/users/${currentUserId.value}/`, payload)
    successMsg.value = 'Profil berhasil diperbarui.'
  } catch (err) {
    const resData = err.response?.data
    if (resData && typeof resData === 'object') {
      const messages = Object.entries(resData)
        .map(([k, v]) => Array.isArray(v) ? `${k}: ${v.join(', ')}` : `${k}: ${v}`)
        .join(' | ')
      errorMsg.value = messages
    } else {
      errorMsg.value = err.response?.data?.message || err.message
    }
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadCurrentUser()
})

// const user = computed(() => auth.user || {})

const form = reactive({
  gender: 'male',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  birthday: '',
  country: '',
  address: '',
  city: '',
  instagram: '',
  facebook: '',
})

// Update form when user data is loaded
if (auth.user) {
  form.firstName = auth.user.first_name || ''
  form.lastName = auth.user.last_name || ''
  form.email = auth.user.email || ''
  form.phone = auth.user.phone || ''
  form.birthday = auth.user.birthday || ''
  form.country = auth.user.country || ''
  form.address = auth.user.address || ''
  form.city = auth.user.city || ''
  form.instagram = auth.user.instagram || ''
  form.facebook = auth.user.facebook || ''
  profileRole.value = auth.user.role || profileRole.value
  const nameCandidate = `${auth.user.first_name || ''} ${auth.user.last_name || ''}`.trim()
  profileName.value = nameCandidate || auth.user.full_name || auth.user.email || profileName.value
}

const isAuthenticated = computed(() => auth.isAuthenticated)

const logout = () => {
  auth.logout()
  router.push('/')
}

// Asset URLs
const backgroundGradientSrc = getAssetUrl('1546614f57dbcbddaad5b7f9eda092ce3f610db4.png')
const bannerBgSrc1 = getAssetUrl('a4172cfc499709269cb30af84c815743998b654c.png')
const profilePicSrc = getAssetUrl('418ce2a6ab9bbfb81b05025a5cbf21a6e735def0.png')
const addPhotoIconSrc = getAssetUrl('189_454.svg')
const addPhotoBgSrc = getAssetUrl('6ccd223db609c590b56edaca230b879807e5948a.png')
const achievementIconSrc = getAssetUrl('c850c338d40acc539bc807ca76604bca27fb3bcc.png')
const starIconSrc = getAssetUrl('ae82f0fc275cc9614de9be18a7b57f7d24b16b0d.png')
const addBannerIconSrc = getAssetUrl('189_450.svg')
const maleRadioSrc = getAssetUrl('189_252.svg')
const femaleRadioSrc = getAssetUrl('189_253.svg')
const verifiedIconSrc = getAssetUrl('189_278.svg')
const dropdownArrowSrc = getAssetUrl('b68de90c44e40ada0ed4723e2922d3b77ad3c496.png')
const calendarIconSrc = getAssetUrl('63ef912b6bfe38e6d5bc8586f55fe1b9d46a5ac4.png')
const paperPlaneSrc = getAssetUrl('15f47f71f80b6474e00a66edd9fef321a837f795.png')
const uploadIconSrc = getAssetUrl('01c3adcbea95698ef537b77d0f0f8f2978cf8cdf.png')
</script>

<template>
  <div class="page-wrapper" :style="{ backgroundImage: `url('${backgroundGradientSrc}')` }">
    <AppHeader :is-authenticated="isAuthenticated" :user="auth.user" @logout="logout" />

    <main id="user-profile" class="main-content">
      <div class="banner-bg" :style="{ backgroundImage: `url('${bannerBgSrc1}')` }"></div>

      <div class="container">
        <div class="profile-grid">
          <aside class="profile-sidebar">
            <div class="profile-card">
              <div class="profile-picture-wrapper">
                <img :src="profilePicSrc" alt="User Profile Picture" class="profile-picture" />
                <button class="add-photo-btn" type="button" aria-label="Add photo">
                  <img :src="addPhotoIconSrc" alt="Add icon" style="position: absolute; top: 0; left: 0; width: 44px; height: 44px" />
                  <img :src="addPhotoBgSrc" alt="Add icon background" style="position: absolute; top: 3px; left: 0; width: 44px; height: 38px" />
                </button>
              </div>
              <h1 class="profile-name">{{ profileName }}</h1>
              <p class="profile-role">{{ profileRole }}</p>
              <button class="edit-profile-btn" type="button">Edit Profile</button>
            </div>

            <div class="achievement-card">
              <img :src="achievementIconSrc" alt="Pennant" class="achievement-icon" />
              <h2 class="achievement-title">achievement</h2>
              <div class="achievement-item">
                <p class="achievement-label">Articles Posted</p>
                <div class="achievement-value-box">
                  <span class="achievement-value">0012</span>
                </div>
                <div class="rating-group">
                  <span class="rating-label">Reader Rating</span>
                  <div class="stars">
                    <img :src="starIconSrc" alt="star" />
                    <img :src="starIconSrc" alt="star" />
                    <img :src="starIconSrc" alt="star" />
                    <img :src="starIconSrc" alt="star" />
                    <img :src="starIconSrc" alt="star" class="star-half" />
                  </div>
                  <span class="rating-text">4.7/5.0</span>
                </div>
              </div>
              <div class="achievement-item">
                <p class="achievement-label">Book Published</p>
                <div class="achievement-value-box">
                  <span class="achievement-value">02</span>
                </div>
                <a href="#" class="library-link">My Library</a>
              </div>
            </div>
          </aside>

          <div class="form-section">
            <button class="add-banner-btn" type="button" aria-label="Add banner">
              <img :src="addBannerIconSrc" alt="Add icon" style="position: absolute; top: 0; left: 0; width: 44px; height: 44px" />
              <img :src="addPhotoBgSrc" alt="Add icon background" style="position: absolute; top: 3px; left: 0; width: 44px; height: 38px" />
            </button>

            <h2 class="form-title">Personal Information</h2>

            <form @submit.prevent="savePersonalInfo">
             

              <div class="form-grid">
                 <div class="form-group">
                <label for="gender">Gender<span class="required-star">*</span></label>
                <select id="gender" v-model="form.gender" class="form-control" required>
                  <option disabled value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
                <div class="form-group">
                  <label for="first-name">First Name<span class="required-star">*</span></label>
                  <input type="text" id="first-name" v-model="form.firstName" class="form-control" required />
                </div>

                <div class="form-group">
                  <label for="last-name">Last Name<span class="required-star">*</span></label>
                  <input type="text" id="last-name" v-model="form.lastName" class="form-control" required />
                </div>

                <div class="form-group">
                  <label for="gmail">Gmail<span class="required-star">*</span></label>
                  <div class="input-wrapper">
                    <input type="email" id="gmail" v-model="form.email" class="form-control" required disabled />
                    <div class="verified-badge">
                      <img :src="verifiedIconSrc" alt="Verified" />
                      <span>Verified</span>
                    </div>
                  </div>
                </div>

                <div class="form-group">
                  <label for="phone">Phone Number<span class="required-star">*</span></label>
                  <div class="input-wrapper">
                    <input type="tel" id="phone" v-model="form.phone" class="form-control phone-input" required />
                    <!-- <div class="country-code-selector">
                      <span>+62</span>
                      <img :src="dropdownArrowSrc" alt="Dropdown arrow" />
                    </div> -->
                  </div>
                </div>

                <div class="form-group">
                  <label for="birthday">Birthday<span class="required-star">*</span></label>
                  <div class="input-wrapper">
                    <input type="date" id="birthday" v-model="form.birthday" class="form-control" required />
                  
                  </div>
                </div>

                <div class="form-group">
                  <label for="country">Country<span class="required-star">*</span></label>
                  <input type="text" id="country" v-model="form.country" class="form-control" required />
                </div>

                <div class="form-group form-group-full">
                  <label for="address">Address</label>
                  <input type="text" id="address" v-model="form.address" class="form-control" />
                </div>

                <div class="form-group">
                  <label for="city">City<span class="required-star">*</span></label>
                  <input type="text" id="city" v-model="form.city" class="form-control" required />
                </div>

                <div class="form-group form-group-full"></div>

                <div class="form-group">
                  <label for="instagram">Instagram Link</label>
                  <input type="url" id="instagram" v-model="form.instagram" class="form-control" />
                </div>

                <div class="form-group">
                  <label for="facebook">Facebook Link</label>
                  <input type="url" id="facebook" v-model="form.facebook" class="form-control" />
                </div>
              </div>
              <div class="form-actions">
                <button type="submit" class="save-btn" :disabled="loading">{{ loading ? 'Saving...' : 'Save Changes' }}</button>
              </div>
            </form>

            <p v-if="successMsg" class="success-message">{{ successMsg }}</p>
            <p v-if="errorMsg" class="error-message">{{ errorMsg }}</p>

            <img :src="paperPlaneSrc" alt="Paper plane decoration" class="paper-plane-deco" />
            <button class="settings-btn" type="button">Settings</button>
          </div>
        </div>

        <div class="cta-section">
          <div class="cta-card">
            <div>
              <h3 class="cta-title">Upload Your Article</h3>
              <p class="cta-subtitle">Byzan Post</p>
            </div>
            <img :src="uploadIconSrc" alt="Upload" class="cta-icon" />
          </div>

          <div class="cta-card">
            <div>
              <h3 class="cta-title">Publish Your Book</h3>
              <p class="cta-subtitle">Byzan Pedia</p>
            </div>
            <img :src="uploadIconSrc" alt="Upload" class="cta-icon" />
          </div>

          <div class="cta-card">
            <div>
              <h3 class="cta-title">Join Course instructor</h3>
              <p class="cta-subtitle">Byzan Course</p>
            </div>
            <img :src="uploadIconSrc" alt="Upload" class="cta-icon" />
          </div>
        </div>
      </div>
    </main>

    <AppFooter :is-authenticated="isAuthenticated" :user="auth.user" @logout="logout" />
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap');

.page-wrapper {
  position: relative;
  width: 100%;
  background-size: cover;
  background-position: top center;
  background-repeat: no-repeat;
  min-height: 100vh;
}

.container {
  max-width: 100%;
  margin: 0 auto;
  padding: 0 82px;
  box-sizing: border-box;
  position: relative;
}

a {
  text-decoration: none;
  color: inherit;
}

button {
  border: none;
  cursor: pointer;
  font-family: 'Montserrat', sans-serif;
}

input {
  border: none;
  background-color: var(--input-bg, #d9d9d9);
  border-radius: 9px;
  padding: 14px;
  font-size: 15px;
  width: 100%;
  box-sizing: border-box;
  font-family: 'Montserrat', sans-serif;
}

.form-control {
  background-color: var(--input-bg, #d9d9d9);
  border: none;
  border-radius: 9px;
  height: 47px;
  padding: 0 15px;
  font-size: 14px;
  width: 100%;
  box-sizing: border-box;
  font-family: 'Montserrat', sans-serif;
}

.form-control:focus {
  outline: 2px solid var(--primary-green, #009444);
  outline-offset: 2px;
}

select.form-control {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
}

.form-control:disabled {
  background-color: #e6e6e6;
  cursor: not-allowed;
  opacity: 0.9;
}

.required-star {
  color: var(--required-red, #ff0000);
}

.main-content {
  padding-top: 0px;
  position: relative;
}

.banner-bg {
  position: absolute;
  top: 0px;
  left: 0;
  width: 100%;
  height: 206px;
  background-size: cover;
  background-position: center;
  z-index: 1;
}

.profile-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 323px 1fr;
  gap: 22px;
  padding-top: 49px;
}

.profile-sidebar {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.profile-card {
  text-align: center;
  position: relative;
}

.profile-picture-wrapper {
  width: 179px;
  height: 179px;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto;
  box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
  position: relative;
}

.profile-picture {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.add-photo-btn {
  position: absolute;
  bottom: -3px;
  right: 15px;
  width: 44px;
  height: 44px;
  background: none;
  padding: 0;
}

.profile-name {
  margin-top: 26px;
  font-size: 18.63px;
  font-weight: 700;
  margin-bottom: 8px;
  font-family: 'Montserrat', sans-serif;
}

.profile-role {
  font-size: 15px;
  font-weight: 400;
  margin-top: 0;
  margin-bottom: 22px;
  font-family: 'Montserrat', sans-serif;
}

.edit-profile-btn {
  width: 149px;
  height: 50px;
  background-color: var(--primary-black, #000000);
  color: var(--primary-white, #ffffff);
  border-radius: 25px;
  font-size: 18.63px;
  font-weight: 700;
  transition: opacity 0.2s;
}

.edit-profile-btn:hover {
  opacity: 0.8;
}

.achievement-card {
  background-color: var(--primary-white, #ffffff);
  border-radius: 18px;
  padding: 25px 18px;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.achievement-icon {
  position: absolute;
  top: 16px;
  right: 18px;
  width: 38px;
  height: 38px;
}

.achievement-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--primary-green, #009444);
  text-align: center;
  margin: 0;
  font-family: 'Montserrat', sans-serif;
}

.achievement-item {
  text-align: center;
}

.achievement-label {
  font-size: 12px;
  font-weight: 600;
  margin: 0 0 5px 0;
  font-family: 'Montserrat', sans-serif;
}

.achievement-value-box {
  background-color: var(--input-bg, #d9d9d9);
  border-radius: 9px;
  padding: 3px 0;
  margin-bottom: 6px;
}

.achievement-value {
  font-size: 22px;
  font-weight: 700;
  font-family: 'Montserrat', sans-serif;
}

.rating-group {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.rating-label {
  font-size: 10px;
  font-weight: 500;
  font-family: 'Montserrat', sans-serif;
}

.stars {
  display: flex;
  gap: 4px;
}

.stars img {
  width: 13px;
  height: 15px;
}

.stars .star-half {
  width: 7px;
  object-fit: cover;
  object-position: left;
}

.rating-text {
  font-size: 10px;
  font-weight: 500;
  font-family: 'Montserrat', sans-serif;
}

.library-link {
  color: var(--link-blue, #1590bd);
  font-size: 10px;
  font-weight: 500;
  text-decoration: underline;
  font-family: 'Montserrat', sans-serif;
}

.form-section {
  padding-top: 170px;
  position: relative;
}

.add-banner-btn {
  position: absolute;
  top: 150px;
  right: 0;
  width: 44px;
  height: 44px;
  background: none;
  padding: 0;
}

.form-title {
  font-size: 25px;
  font-weight: 600;
  margin: 0 0 14px 0;
  font-family: 'Montserrat', sans-serif;
}

.gender-group {
  display: flex;
  gap: 48px;
  margin-bottom: 15px;
}

.radio-label {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  font-family: 'Montserrat', sans-serif;
}

.radio-label img {
  width: 18px;
  height: 18px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px 22px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-gray, #808080);
  margin-bottom: -2px;
  font-family: 'Montserrat', sans-serif;
}

.form-group.form-group-full {
  grid-column: 1 / -1;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.verified-badge {
  position: absolute;
  right: 15px;
  display: flex;
  align-items: center;
  gap: 5px;
  color: var(--primary-green, #009444);
  font-size: 12px;
  font-weight: 600;
  font-family: 'Montserrat', sans-serif;
}

.verified-badge img {
  width: 18px;
  height: 18px;
}

.country-code-selector {
  position: absolute;
  left: 12px;
  display: flex;
  align-items: center;
  gap: 5px;
  background-color: var(--primary-white, #ffffff);
  padding: 4px 8px;
  border-radius: 5px;
  font-size: 15px;
  font-weight: 600;
  font-family: 'Montserrat', sans-serif;
}

.country-code-selector img {
  width: 18px;
  height: 19px;
}

.input-icon {
  position: absolute;
  right: 12px;
  width: 35px;
  height: 42px;
}

.paper-plane-deco {
  position: absolute;
  width: 116px;
  height: 105px;
  right: 173px;
  bottom: 15px;
  transform: rotate(157.26deg);
}

.settings-btn {
  position: absolute;
  right: 35px;
  bottom: 30px;
  width: 149px;
  height: 50px;
  background-color: var(--primary-white, #ffffff);
  border: 1px solid var(--primary-black, #000000);
  border-radius: 25px;
  font-size: 18.63px;
  font-weight: 700;
  color: var(--primary-black, #000000);
  transition: all 0.2s;
  font-family: 'Montserrat', sans-serif;
}

.settings-btn:hover {
  background-color: var(--primary-black, #000000);
  color: var(--primary-white, #ffffff);
}

.cta-section {
  margin-top: 93px;
  display: flex;
  justify-content: space-between;
  gap: 40px;
  padding-bottom: 145px;
}

.cta-card {
  flex: 1;
  background-color: var(--primary-white, #ffffff);
  border-radius: 18px;
  padding: 18px 23px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.cta-card:hover {
  transform: translateY(-4px);
  box-shadow: 0px 8px 16px rgba(0, 0, 0, 0.1);
}

.cta-title {
  font-size: 22px;
  font-weight: 700;
  margin: 0 0 5px 0;
  font-family: 'Montserrat', sans-serif;
}

.cta-subtitle {
  font-size: 14.7px;
  font-weight: 700;
  color: var(--primary-green, #009444);
  margin: 0;
  font-family: 'Montserrat', sans-serif;
}

.cta-icon {
  width: 76px;
  height: 55px;
}

.form-actions {
  margin-top: 16px;
}

.save-btn {
  width: 200px;
  height: 44px;
  background-color: var(--primary-green, #009444);
  color: var(--primary-white, #ffffff);
  border-radius: 22px;
  font-size: 16px;
  font-weight: 700;
}

.success-message {
  margin-top: 12px;
  color: var(--primary-green, #009444);
  font-size: 14px;
  font-weight: 600;
}

.error-message {
  margin-top: 12px;
  color: #c0392b;
  font-size: 14px;
  font-weight: 600;
}

@media (max-width: 1200px) {
  .container {
    padding: 0 40px;
  }

  .profile-grid {
    grid-template-columns: 280px 1fr;
  }
}

@media (max-width: 992px) {
  .profile-grid {
    grid-template-columns: 1fr;
    padding-top: 120px;
  }

  .profile-sidebar {
    align-items: center;
  }

  .profile-card {
    margin-top: -100px;
  }

  .form-section {
    padding-top: 20px;
  }

  .add-banner-btn {
    top: 10px;
    right: 10px;
  }

  .cta-section {
    flex-direction: column;
    margin-top: 40px;
    padding-bottom: 80px;
  }

  .paper-plane-deco,
  .settings-btn {
    display: none;
  }
}

@media (max-width: 768px) {
  .container {
    padding: 0 20px;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .form-group.form-group-full {
    grid-column: 1;
  }

  .gender-group {
    gap: 24px;
  }
}
</style>
