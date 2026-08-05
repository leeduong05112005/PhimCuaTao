<template>
  <header :class="['header-main', 'fly', { fixed: isScrolled }]">
    <div class="container">
      <router-link id="logo" title="Phim Của Tao" to="/">Phim Của Tao</router-link>
      
      <div class="search">
        <form class="search-container" @submit.prevent="handleSearch">
          <div class="search-icon" @click="handleSearch">
            <font-awesome-icon icon="fa-solid fa-magnifying-glass" />
          </div>
          <input 
            v-model="searchPhim" 
            id="main-search" 
            class="search-input" 
            placeholder="Tìm kiếm phim, diễn viên..." 
            autocomplete="off" 
            name="q"
          >
        </form>
      </div>

      <div class="menu-container header-menu-warp">
        <div class="header-nav">
          <!-- Duyệt qua mảng menus -->
          <div 
            v-for="menu in menus" 
            :key="menu.title" 
            class="menu-item"
            :class="{ 'has-dropdown': menu.subMenu }"
          >
            <router-link v-if="!menu.subMenu" :title="menu.title" :to="menu.link">
              <span>{{ menu.title }}</span>
            </router-link>

            <div v-else class="dropdown-wrapper">
              <span class="dropdown-title">
                {{ menu.title }} <font-awesome-icon icon="fa-solid fa-angle-down" style="font-size: 12px; margin-left: 3px;" />
              </span>
              
              <!-- Khung xổ xuống -->
              <div class="dropdown-menu">
                <router-link 
                  v-for="sub in menu.subMenu" 
                  :key="sub.title" 
                  :to="sub.link"
                  class="dropdown-item"
                >
                  {{ sub.title }}
                </router-link>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const isScrolled = ref(false)
const searchPhim = ref('')
const router = useRouter()

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

const handleSearch = () => {
  const keyword = searchPhim.value.trim()
  if (!keyword) return

  router.push({
    name: 'timkiem', // Đảm bảo tên này khớp 100% trong router/index.ts
    params: { slug: keyword } 
  })
  
  setTimeout(() => {
    searchPhim.value = '' 
  }, 100)
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

// Đã cập nhật lại link cho chuẩn API Nguonc và thêm menu Quốc Gia
const menus = [
  { title: 'Phim Mới', link: '/phim-moi-cap-nhat' },
  { title: 'Phim Bộ', link: '/danh-sach/phim-bo' },
  { title: 'Phim Lẻ', link: '/danh-sach/phim-le' },
  { title: 'Hoạt Hình', link: '/danh-sach/hoat-hinh' },
  { title: 'Hành Động', link: '/the-loai/hanh-dong' },
  { 
    title: 'Quốc Gia', 
    link: '#', 
    subMenu: [
      { title: 'Âu Mỹ', link: '/quoc-gia/au-my' },
      { title: 'Hàn Quốc', link: '/quoc-gia/han-quoc' },
      { title: 'Trung Quốc', link: '/quoc-gia/trung-quoc' },
      { title: 'Nhật Bản', link: '/quoc-gia/nhat-ban' },
      { title: 'Thái Lan', link: '/quoc-gia/thai-lan' },
      { title: 'Đài Loan', link: '/quoc-gia/dai-loan' },
      { title: 'Việt Nam', link: '/quoc-gia/viet-nam' }
    ]
  }
]
</script>

<style scoped>
.header-main {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  transition: background-color 0.3s ease;
}

.fly { background: transparent; }

.fixed {
  background-color: #100810; 
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
}

.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 80px;
  max-width: 1480px;
  margin: 0 auto;
  padding: 0 20px;
}

.container #logo {
  font-size: 1.2em; 
  font-weight: bold;
  color: var(--primary-color-white, #fff);
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
}

.search {
  flex: 1;
  max-width: 400px;
  position: relative;
  margin: 0 30px;
}

.search .search-container {
  position: relative;
  display: flex;
  align-items: center;
}

.search .search-icon {
  position: absolute;
  left: 12px;
  color: #aaa;
  cursor: pointer;
  z-index: 10;  
}

.search .search-input {
  width: 100%;
  height: 2.8rem;
  line-height: 2rem;
  padding: 0.4rem 1rem 0.4rem 2.5rem; 
  background-color: rgba(255, 255, 255, 0.08) !important; 
  color: var(--primary-color-white, #fff);
  font-size: 14px;
  outline: none !important;
  border-radius: 0.4rem;
  border: 1px solid transparent !important;
  transition: all 0.3s ease;
}

.search .search-input:focus {
  background-color: rgba(255, 255, 255, 0.15) !important;
}

.search .search-input::placeholder { color: #ccc; font-size: 13px; }

.menu-container {
  display: flex;
  align-items: center;
}

.header-nav {
  display: flex;
  align-items: center;
  gap: 20px;
}

.menu-item a, .dropdown-title {
  color: white; 
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  padding: 0.5rem 0;
  white-space: nowrap;
  transition: color 0.2s ease;
  cursor: pointer;
}

.menu-item a:hover,
.menu-item a.router-link-active,
.dropdown-wrapper:hover .dropdown-title {
  color: var(--primary-color);
}

.has-dropdown {
  position: relative;
  padding: 10px 0; /* Tăng diện tích nhận hover */
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: -20px; /* Căn chỉnh cho vừa mắt */
  background-color: #100810; /* Trùng màu nền fixed header */
  min-width: 160px;
  border-radius: 8px;
  padding: 10px 0;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.1);
  
  opacity: 0;
  visibility: hidden;
  transform: translateY(10px);
  transition: all 0.3s ease;
  z-index: 1000;
  
  display: flex;
  flex-direction: column;
}

.has-dropdown:hover .dropdown-menu {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.dropdown-item {
  padding: 10px 20px !important;
  font-size: 14px !important;
  color: #ccc !important;
  transition: background-color 0.2s, color 0.2s !important;
}

.dropdown-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
  color: var(--primary-color) !important;
}

@media (max-width: 1024px) {
  .header-nav .menu-item {
    display: none; 
  }
}

@media (max-width: 600px) {
  .search { margin: 0 10px; }
}
</style>