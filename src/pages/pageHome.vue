<template>
    <div class="home-page">
        <div class="first-component">
            <div v-if="isLoading" class="loading-screen">
                <div class="follow-the-leader-line">
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                </div>
            </div>
            <div v-else-if="currentMovie" class="hero-banner" :style="{ backgroundImage: `url(${currentMovie.bgImage})` }">
                <div class="hero-overlay"></div>

                <div class="hero-content">
                    <div class="movie-info">
                        <h1 class="title">{{ currentMovie.title }}</h1>
                        <h2 class="sub-title">{{ currentMovie.subTitle }}</h2>

                        <div class="meta-tags">
                            <span class="tag imdb"><b>IMDb</b> {{ currentMovie.imdb }}</span>
                            <span v-if="currentMovie.episode && currentMovie.episode.toLowerCase().includes('trailer')" class="tag trailer-tag">
                                {{ currentMovie.episode }}
                            </span>
                            <span v-else class="tag">{{ currentMovie.time }}</span>
                            <span class="tag">{{ currentMovie.year }}</span>
                            <span class="tag">{{ currentMovie.quality }} {{ currentMovie.lang }}</span>
                        </div>
                        
                        <div class="meta-tags">
                            <span v-for="(genre, i) in currentMovie.genres" :key="i" class="tag genre-tag">
                                {{ genre }}
                            </span>
                        </div>

                        <p class="description">{{ currentMovie.description }}</p>

                        <div class="action-buttons">
                            <button class="btn btn-play" title="Xem ngay" @click="goToWatchPage(currentMovie.slug)">
                                <font-awesome-icon icon="fa-solid fa-play" />
                            </button>
                            <button class="btn btn-circle" title="Yêu thích">
                                <font-awesome-icon icon="fa-solid fa-heart" />
                            </button>
                            <button class="btn btn-circle" title="Thông tin chi tiết">
                                <font-awesome-icon icon="fa-solid fa-exclamation" />
                            </button>
                        </div>
                    </div>

                    <div class="thumbnail-list">
                        <img 
                            v-for="(movie, index) in moviesList" 
                            :key="movie.slug"
                            :src="movie.thumbUrl" 
                            :title="movie.title"
                            :class="['thumb-img', { active: activeIndex === index }]"
                            @click="activeIndex = index" 
                            alt="thumbnail"
                        />
                    </div>
                </div>
            </div>
            <div v-else class="error-screen">
                <h2>Không thể kết nối đến máy chủ phim. Vui lòng thử lại sau!</h2>
            </div>
        </div>
        <div class="second-component">
            <div class="latest-movies-section">
            <div class="section-header">
                <h2 class="section-title">Phim Mới Cập Nhật</h2>
                <a @click="goToLatestMovies" class="view-all cursor-pointer">
                    Xem tất cả <font-awesome-icon icon="fa-solid fa-angle-right" />
                </a>
            </div>

            <div class="carousel-wrapper">
                
                <button class="nav-btn left" @click="scrollList('left')">
                    <font-awesome-icon icon="fa-solid fa-angle-left" />
                </button>

                <div class="movie-carousel" ref="movieCarouselRef">
                    <div v-for="(movie, index) in latestMovies" :key="movie.slug" class="movie-card">
                        <div class="card-image-wrapper" @click="goToWatchPage(movie.slug)">
                            <div class="badge-top-left">{{ movie.episode }}</div>
                            <div class="badge-top-right">{{ movie.quality }} {{ movie.lang }}</div>
                            <img :src="movie.poster" :alt="movie.title" class="card-img" />
                            <div class="card-overlay">
                                <button class="btn-play-small" title="Xem ngay">
                                    <font-awesome-icon icon="fa-solid fa-play" />
                                </button>
                            </div>
                        </div>
                        <div class="card-info">
                            <h3 class="card-title" :title="movie.title">{{ movie.title }}</h3>
                            <p class="card-year">{{ movie.year }} • {{ movie.genres[0] || 'Phim' }}</p>
                        </div>
                    </div>
                </div>

                <button class="nav-btn right" @click="scrollList('right')">
                    <font-awesome-icon icon="fa-solid fa-angle-right" />
                </button>

            </div>
        </div>
        </div>
        <div class="third-component">
            <div class="mood-movies-section">
                <div class="section-header">
                    <h2 class="section-title">Thể loại phim</h2>
                    <a href="#" class="view-all">Xem tất cả <font-awesome-icon icon="fa-solid fa-angle-right" /></a>
                </div>

                <div class="genre-grid">
                    <div 
                        v-for="(genre, index) in genreList" 
                        :key="genre.slug"
                        class="genre-card"
                        @click="goToGenre(genre.slug)"
                        :style="{ background: genre.color }"
                    >
                        <h3 class="genre-name">{{ genre.name }}</h3>
                        
                        <div class="shine-effect"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { movieService } from '@/services/index'

const router = useRouter()
const moviesList = ref<any[]>([])
const latestMovies = ref<any[]>([])
const movieCarouselRef = ref<HTMLElement | null>(null)
const genreList = ref<any[]>([])
const activeIndex = ref(0)
const isLoading = ref(true)

const currentMovie = computed(() => moviesList.value[activeIndex.value])

const goToWatchPage = (slug: string) => {
    if(slug) router.push({ name: 'xemphim', params: { slug } })
}

const goToGenre = (slug: string) => {
    if(slug) router.push({ name: 'TheLoaiPhim', params: { slug } })
}

const goToLatestMovies = () => {
    router.push({ name: 'PhimMoi' }) 
}

// Vì Nguonc API không có endpoint trả về toàn bộ thể loại, ta định nghĩa tĩnh cho giao diện
const loadGenres = () => {
    const categories = [
        { name: 'Hành Động', slug: 'hanh-dong' },
        { name: 'Tình Cảm', slug: 'tinh-cam' },
        { name: 'Hài Hước', slug: 'hai-huoc' },
        { name: 'Kinh Dị', slug: 'kinh-di' },
        { name: 'Hoạt Hình', slug: 'hoat-hinh' },
        { name: 'Tâm Lý', slug: 'tam-ly' },
        { name: 'Khoa Học Viễn Tưởng', slug: 'khoa-hoc-vien-tuong' }
    ]
    const colors = [
        'linear-gradient(135deg, #f08080, #ffdab9)',
        'linear-gradient(135deg, #ff7b00, #ffea00)',
        'linear-gradient(135deg, #ff9a9e, #fecfef)',
        'linear-gradient(135deg, #f12711, #f5af19)',
        'linear-gradient(135deg, #4b6cb7, #182848)',
        'linear-gradient(135deg, #00c6ff, #0072ff)',
        'linear-gradient(135deg, #590d22, #ff4d6d)',
    ]
    genreList.value = categories.map((genre, index) => ({
        ...genre,
        color: colors[index % colors.length],
    }))
}

const fetchHomeData = async () => {
    try {
        isLoading.value = true
        
        // Gọi đồng thời Page 1 và Page 2 để tiết kiệm thời gian chờ
        const [responsePage1, responsePage2] = await Promise.all([
            movieService.getLatestFilms(1),
            movieService.getLatestFilms(2)
        ])

        const itemsPage1 = responsePage1.items || []
        const itemsPage2 = responsePage2.items || []

        if (itemsPage1.length > 0) {
            // Lấy 6 phim đầu từ Page 1 cho Hero Banner
            moviesList.value = itemsPage1.slice(0, 6).map((movie: any) => {
                return {
                    episode: movie.episode_current,
                    slug: movie.slug, 
                    title: movie.name,
                    subTitle: movie.original_name || movie.name,
                    imdb: 'N/A', 
                    year: movie.year,
                    quality: movie.quality,
                    lang: movie.language,
                    time: movie.time || 'Đang cập nhật',
                    genres: movie.category?.map((c: any) => c.name) || ['Phim Mới'], 
                    description: `Cùng đón xem bộ phim ${movie.name} vietsub chất lượng cao. Chúc các bạn xem phim vui vẻ!`, 
                    bgImage: movie.poster_url || movie.thumb_url, 
                    thumbUrl: movie.thumb_url
                }
            })
        }

        if (itemsPage2.length > 0) {
            // Lấy toàn bộ 10 phim từ Page 2 cho Carousel (second-component)
            // Có thể gộp thêm 4 phim còn thừa của Page 1 nếu bạn muốn Carousel dài hơn: 
            // const combinedItems = [...itemsPage1.slice(6), ...itemsPage2];
            latestMovies.value = itemsPage2.map((movie: any) => ({
                id: movie.id || movie._id,
                slug: movie.slug,
                title: movie.name,
                year: movie.year,
                episode: movie.episode_current, 
                quality: movie.quality,         
                lang: movie.language,               
                genres: movie.category?.map((c: any) => c.name) || ['Phim Mới'],
                poster: movie.thumb_url 
            }))
        }
    } catch (error) {
        console.error('Lỗi khi tải dữ liệu trang chủ:', error)
    } finally {
        isLoading.value = false
    }
}

const handleKeydown = (event: KeyboardEvent) => {
    if (moviesList.value.length === 0) return
    const totalMovies = moviesList.value.length
    if (event.key === 'ArrowRight') activeIndex.value = (activeIndex.value + 1) % totalMovies
    else if (event.key === 'ArrowLeft') activeIndex.value = (activeIndex.value - 1 + totalMovies) % totalMovies
}

const scrollList = (direction: 'left' | 'right') => {
    if (!movieCarouselRef.value) return
    const scrollAmount = movieCarouselRef.value.clientWidth
    if (direction === 'left') movieCarouselRef.value.scrollBy({ left: -scrollAmount, behavior: 'smooth' })
    else movieCarouselRef.value.scrollBy({ left: scrollAmount, behavior: 'smooth' })
}

onMounted(() => {
    fetchHomeData()
    loadGenres()
    window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>

.home-page {
    width: 100%;
    color: var(--text-primary);
    min-height: 100vh;
    background-color: black;
}

.hero-banner {
    position: relative;
    width: 100%;
    height: 90vh;
    min-height: 700px;
    background-size: cover;
    background-position: center top;
    background-repeat: no-repeat;
    display: flex;
    align-items: center;
    transition: background-image 0.5s ease-in-out;
}

.hero-overlay {
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background: 
        linear-gradient(to right, rgba(16, 8, 16, 1) 0%, rgba(16, 8, 16, 0.7) 40%, transparent 100%),
        linear-gradient(to top, rgba(16, 8, 16, 1) 0%, transparent 40%);
    z-index: 1;
}

.hero-content {
    position: relative;
    z-index: 2;
    width: 100%;
    padding: 60px 6%;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    height: 100%;
    padding-bottom: 50px;
}

.movie-info {
    width: 50%;
    max-width: 600px;
    margin-bottom: 50px;
}

.title {
    font-size: 48px;
    font-weight: 700;
    margin: 0 0 5px 0;
    line-height: 1.1;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}

.sub-title {
    font-size: 16px;
    font-weight: 400;
    color: var(--primary-accent);
    margin: 0 0 20px 0;
}

.meta-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 15px;
}

.tag {
    border: 1px solid var(--border-color-light);
    padding: 2px 8px;
    font-size: 12px;
    border-radius: 4px;
    background-color: rgba(0, 0, 0, 0.3);
}

.tag.imdb {
    border: 1px solid #f5c518 !important;
}

.tag.imdb b {
    color: #f5c518;
}

.tag.trailer-tag {
    background-color: var(--primary-accent);
    color: white;
    border-color: var(--primary-accent);
    font-weight: bold;
    text-transform: uppercase;
    box-shadow: 0 2px 8px rgba(229, 9, 20, 0.4);
}

.genre-tag {
    padding: 2px 8px;
    border: none;
    background-color: rgba(240, 215, 223, 0.1);
}

.description {
    font-size: 14px;
    line-height: 1.6;
    color: #d1d1d1;
    margin-bottom: 30px;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.action-buttons {
    display: flex;
    gap: 15px;
    align-items: center;
}

.btn {
    border: none;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: transform 0.2s ease, filter 0.2s ease;
}

.btn:hover {
    transform: scale(1.05);
    filter: brightness(1.2);
}

.btn-play {
    width: 65px;
    height: 65px;
    border-radius: 50%;
    background: linear-gradient(to bottom right, var(--primary-accent), var(--primary-color-white));
    color: white;
    font-size: 24px;
    padding-left: 5px;
}

.btn-circle {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.1);
    border: 1px solid var(--border-color-light);
    color: white;
    font-size: 18px;
}

.thumbnail-list {
    display: flex;
    gap: 10px;
    align-items: center;
    height: 100px;
}

.thumb-img {
    width: 100px;
    height: 50px;
    object-fit: cover;
    border-radius: 6px;
    opacity: 0.3;
    cursor: pointer;
    transition: all 0.4s ease;
    border: none;
    filter: grayscale(80%);
}

.thumb-img:hover {
    opacity: 0.7;
    filter: grayscale(20%);
    transform: scale(1.05);
}

.thumb-img.active {
    width: 130px;
    height: 65px;
    opacity: 1;
    filter: grayscale(0%);
    transform: scale(1);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.8);
}

/* ===== Sections (Latest Movies & Genre) ===== */

.second-component,
.third-component {
    padding: 0 4% 60px 4%;
    background-color: var(--page-bg);
}

.section-header {
    margin-bottom: 25px;
}

.movie-carousel {
    display: flex;
    gap: 20px;
    overflow-x: auto;
    scroll-behavior: smooth;
    padding-bottom: 20px;
    -ms-overflow-style: none;
    scrollbar-width: none;
}

.movie-carousel::-webkit-scrollbar {
    display: none;
}

.movie-card {
    flex: 0 0 calc((100% - (20px * 5)) / 6);
    transition: transform 0.3s ease;
}

.nav-btn {
    position: absolute;
    top: 40%;
    transform: translateY(-50%);
    z-index: 10;
    width: 45px;
    height: 45px;
    border-radius: 50%;
    background-color: rgba(0, 0, 0, 0.7);
    border: 1px solid var(--border-color-light);
    color: white;
    font-size: 20px;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: all 0.2s ease;
    opacity: 0.5;
}

.nav-btn:hover {
    background-color: var(--primary-accent);
    border-color: var(--primary-accent);
    transform: translateY(-50%) scale(1.1);
}

.nav-btn.left { left: -20px; }
.nav-btn.right { right: -20px; }

.carousel-wrapper:hover .nav-btn {
    opacity: 1;
}

/* ===== Genre Grid ===== */

.genre-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 20px;
}

.genre-card {
    position: relative;
    height: 100px;
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-decoration: none;
    overflow: hidden;
    cursor: pointer;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.4);
    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease;
}

.genre-card:hover {
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 8px 25px rgba(255, 255, 255, 0.1);
}

.genre-icon {
    font-size: 24px;
    margin-bottom: 5px;
    opacity: 0.8;
}

.genre-name {
    color: #fff;
    font-size: 16px;
    font-weight: 700;
    margin: 0;
    text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.5);
    letter-spacing: 0.5px;
}

.shine-effect {
    position: absolute;
    top: 0;
    left: -100%;
    width: 50%;
    height: 100%;
    background: linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.3) 50%, rgba(255, 255, 255, 0) 100%);
    transform: skewX(-25deg);
    transition: left 0.5s ease;
}

.genre-card:hover .shine-effect {
    left: 200%;
}

/* ===== Responsive ===== */

@media (max-width: 1200px) {
    .movie-card { flex: 0 0 calc((100% - (20px * 4)) / 5); }
}

@media (max-width: 900px) {
    .movie-card { flex: 0 0 calc((100% - (20px * 3)) / 4); }
}
</style>
