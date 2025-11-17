<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getAssetUrl } from '../utils/assets'

const props = defineProps({
  isAuthenticated: {
    type: Boolean,
    default: false,
  },
  user: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['logout'])

const logoSrc = getAssetUrl('b352837f9c6525fe1f4bc0ce6aa884b855acf72a.png')
const homeIconSrc = getAssetUrl('1f8437822241c8162163d431a16249e9db1da3ca.png')

const handleLogout = () => {
  emit('logout')
}

// Active tab detection based on current route name
const route = useRoute()
const routeName = computed(() => String(route.name || ''))
const isActive = (section) => {
  const name = routeName.value
  const mapping = {
    home: ['home'],
    course: ['course', 'course-details'],
    byzanpedia: ['byzanpedia'],
    byzanpost: ['byzanpost', 'byzanpost-details'],
    about: ['about'],
  }
  return (mapping[section] || []).includes(name)
}
</script>

<template>
  <header class="site-header" id="header">
    <div class="header-container">
      <router-link to="/" class="logo">
        <img :src="logoSrc" alt="Byzanedu Logo" class="logo-img" />
        <span class="logo-text">Byzanedu.com</span>
      </router-link>
      <nav class="main-nav">
        <router-link :to="{ name: 'home' }" class="nav-link home-icon-link" :class="{ active: isActive('home') }" aria-label="Home">
          <img :src="homeIconSrc" alt="Home" class="home-icon" />
        </router-link>
        <router-link :to="{ name: 'course' }" class="nav-link" :class="{ active: isActive('course') }"><span>Byzan</span>Course</router-link>
        <router-link :to="{ name: 'byzanpedia' }" class="nav-link" :class="{ active: isActive('byzanpedia') }"><span>Byzan</span>Pedia</router-link>
        <router-link :to="{ name: 'byzanpost' }" class="nav-link" :class="{ active: isActive('byzanpost') }"><span>Byzan</span>Post</router-link>
        <router-link :to="{ name: 'about' }" class="nav-link" :class="{ active: isActive('about') }">About Us</router-link>
      </nav>
      <div class="header-actions">
        <router-link v-if="!props.isAuthenticated" to="/login" class="btn btn-primary sign-in-btn">
          Sign in
        </router-link>
        <div v-else class="user-auth">
          <span class="user-name">{{ props.user?.full_name || props.user?.username || props.user?.email || 'User' }}</span>
          <button
            class="btn btn-primary sign-in-btn"
            type="button"
            @click="handleLogout"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  padding: 0 36px;
  background-color: rgba(217, 217, 217, 0.02);
  backdrop-filter: blur(3px);
  box-shadow: 0px -2px 35.7px -1px rgba(0, 0, 0, 0.25);
  height: 79px;
}

.header-container {
  max-width: 1440px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}

.logo {
  display: flex;
  align-items: center;
  gap: 28px;
}

.logo-img {
  width: 64px;
  height: 52px;
}

.logo-text {
  font-size: 25px;
  font-weight: 600;
}

.main-nav {
  display: flex;
  align-items: center;
  gap: 23px;
}

.nav-link {
  font-size: 18px;
  font-weight: 600;
  position: relative;
  padding: 8px 0;
  color: var(--color-text);
  transition: color 0.3s ease;
}

.nav-link span {
  font-weight: 800;
}

.nav-link:hover {
  color: var(--color-primary);
}

.nav-link.active::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 0;
  width: 100%;
  height: 4px;
  background-color: var(--primary-green);
}

.home-icon-link {
  margin-right: 45px;
}

.home-icon {
  width: 41px;
  height: 41px;
  display: block;
}

.sign-in-btn {
  font-size: 18px;
  padding: 4.5px 13px;
}
.user-auth { display: flex; align-items: center; gap: 8px; }
.user-name { font-weight: 600; font-family: var(--font-montserrat); }

@media (max-width: 1024px) {
  .main-nav {
    display: none;
  }
}
</style>

