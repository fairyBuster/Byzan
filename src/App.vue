<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from './stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

const logout = () => {
  auth.logout()
  router.push({ name: 'login' })
}

// Ensure user profile is loaded when token exists
onMounted(() => {
  if (auth.isAuthenticated && !auth.user) {
    auth.fetchMe().catch(() => {
      // Silent fail; header will still reflect token-based auth
    })
  }
})
</script>

<template>
 
  <main class="content">
    <router-view />
  </main>
  
</template>

<style scoped>
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: .75rem 1rem;
  border-bottom: 1px solid #eee;
}
nav { display: flex; gap: 1rem; }
.user { display: flex; gap: .75rem; }
.content { padding: 0px; }
button { padding: .4rem .75rem; }
</style>
