<script setup>
import { getAssetUrl } from '../utils/assets'

const props = defineProps({
  isAuthenticated: { type: Boolean, default: false },
  user: { type: Object, default: null },
})

const emit = defineEmits(['logout'])

const footerLogo = getAssetUrl('e5953eaab12a20f86febfa843fd39a247183b510.png')
const instagramIcon = getAssetUrl('d6e9d911e05e4853dfe6b144f93286827d807a75.png')
const whatsappIcon = getAssetUrl('d9f04685c4960911b0fcce2f952a9c7057a7e680.png')
const youtubeIcon = getAssetUrl('dcee868fa23cefd86e0f9959a8f86193ce91c3c8.png')
const facebookIcon = getAssetUrl('4211d700a22f97457587d6472900c8916dd31370.png')
const homeIcon = getAssetUrl('1f8437822241c8162163d431a16249e9db1da3ca.png')

const handleLogout = () => emit('logout')
</script>

<template>
  <footer class="site-footer" id="footer">
    <div class="footer-container">
      <div class="footer-brand">
        <div class="footer-logo">
          <img :src="footerLogo" alt="Byzanedu Logo" />
          <span class="footer-logo-text">Byzanedu.com</span>
        </div>
        <p class="footer-tagline">
          Bersama kita, Level Up Literasi, dengan sentuhan digitalisasi
        </p>
        <div class="social-links">
          <a href="#"><img :src="instagramIcon" alt="Instagram" /></a>
          <a href="#"><img :src="whatsappIcon" alt="WhatsApp" /></a>
          <a href="#"><img :src="youtubeIcon" alt="YouTube" /></a>
          <a href="#"><img :src="facebookIcon" alt="Facebook" /></a>
        </div>
      </div>
      <nav class="footer-nav">
        <a href="#products">ByzanPost</a>
        <a href="#hero">ByzanCourse</a>
        <a href="#products">ByzanPedia</a>
        <a href="#about">About Us</a>
      </nav>
      <div class="footer-meta">
        <div class="footer-actions">
          <a href="#hero">
            <img :src="homeIcon" alt="Home" class="footer-home-icon" />
          </a>
          <template v-if="!props.isAuthenticated">
            <router-link to="/login" class="btn btn-light">Log in</router-link>
            <router-link to="/register" class="btn btn-primary">Sign in</router-link>
          </template>
          <template v-else>
            <span class="footer-user-name">{{ props.user?.full_name || props.user?.username || props.user?.email || 'User' }}</span>
            <button class="btn btn-primary" type="button" @click="handleLogout">Logout</button>
          </template>
        </div>
        <p class="copyright">© 2025 Byzan Education. All Rights Reserved.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background-color: var(--bg-dark);
  color: var(--text-light);
  padding: 25px 85px;
}

.footer-container {
  max-width: 1440px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.2fr 1fr 1.2fr;
  gap: 20px;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 11px;
}

.footer-logo img {
  width: 72px;
  height: 58px;
}

.footer-logo-text {
  font-size: 25px;
  font-weight: 600;
}

.footer-tagline {
  font-size: 19px;
  font-weight: 400;
  line-height: 1.2;
  margin: 18px 0 0;
  max-width: 406px;
}

.social-links {
  display: flex;
  gap: 20px;
  margin-top: 20px;
}

.social-links img {
  width: 44px;
  height: 42px;
}

.footer-nav {
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding-top: 41px;
  margin-left: 20px;
}

.footer-nav a {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-light);
}

.footer-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: space-between;
}

.footer-actions {
  display: flex;
  align-items: center;
  gap: 15px;
  padding-top: 25px;
}

.footer-home-icon {
  width: 41px;
  height: 41px;
}

.footer-actions .btn {
  font-size: 18px;
  padding: 4.5px 13px;
}
.footer-user-name { font-weight: 600; font-family: var(--font-montserrat); }

.copyright {
  font-size: 19px;
  font-weight: 400;
  text-align: right;
  margin: 0;
}

@media (max-width: 900px) {
  .site-footer {
    padding: 32px 24px;
  }

  .footer-container {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .footer-nav,
  .footer-meta {
    margin-left: 0;
    align-items: center;
  }

  .footer-actions {
    justify-content: center;
    flex-wrap: wrap;
  }

  .copyright {
    text-align: center;
  }
}
</style>

