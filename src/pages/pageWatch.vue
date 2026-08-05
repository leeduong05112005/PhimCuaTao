<template>
    <div class="watch-page">
        <div class="header-back">
            <el-page-header @back="goBack">
                <template #content>
                    <span class="text-large font-600 mr-3 text-white"> 
                        {{ movie ? movie.name : 'Đang tải...' }} 
                    </span>
                </template>
            </el-page-header>
        </div>
        
        <div v-if="isLoading" class="loading-screen">
          <div class="follow-the-leader-line">
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
            </div>
        </div>

        <div v-else-if="movie" class="movie-container">
            
            <div class="video-section">
                <div class="video-player-wrapper">
                    <!-- SỬA LẠI LINK IFRAME CHO ĐÚNG JSON -->
                    <iframe 
                        v-if="currentEpisode && currentEpisode.embed"
                        :src="currentEpisode.embed" 
                        :title="`Xem phim ${movie.name}`"
                        class="cinematic-video"
                        frameborder="0" 
                        allow="autoplay; fullscreen" 
                        allowfullscreen
                        loading="lazy"
                    ></iframe>
                    <div v-else class="loading-embed">
                        <div class="spinner"></div>
                    </div>
                </div>
            </div>

            <div class="content-section">
                <div class="episode-controls" v-if="episodes.length > 1">
                    <div class="current-playing">
                        <font-awesome-icon icon="fa-solid fa-play-circle" /> Đang phát: <span>Tập {{ currentEpisode?.name }}</span>
                    </div>
                    <div class="nav-buttons">
                        <button class="btn-nav" :disabled="!hasPrevEpisode" @click="prevEpisode">
                            <font-awesome-icon icon="fa-solid fa-backward-step" /> Tập trước
                        </button>
                        <button class="btn-nav" :disabled="!hasNextEpisode" @click="nextEpisode">
                            Tập tiếp theo <font-awesome-icon icon="fa-solid fa-forward-step" />
                        </button>
                    </div>
                </div>

                <div class="main-info-grid">
                    <div class="info-left">
                        <h1 class="movie-title">{{ movie.name }}</h1>
                        <h2 class="movie-origin">{{ movie.original_name }} ({{ displayYear }})</h2>
                        
                        <div class="meta-tags">
                            <span class="tag quality">{{ movie.quality }}</span>
                            <!-- Sửa lang thành language theo JSON -->
                            <span class="tag lang">{{ movie.language }}</span> 
                            <span class="tag time"><font-awesome-icon icon="fa-solid fa-clock" /> {{ movie.time }}</span>
                            
                            <!-- API Không có view, dùng random giả định -->
                            <span class="tag view"><font-awesome-icon icon="fa-solid fa-eye" /> {{ Math.floor(Math.random() * (9000 - 1000) + 1000) }} lượt xem</span>
                        </div>

                        <div class="episodes-section" v-if="episodes.length > 0">
                            <h3 class="section-title">
                                <font-awesome-icon icon="fa-solid fa-list" /> Chọn tập phim
                            </h3>
                            <div class="episodes-grid">
                                <button 
                                    v-for="(ep, index) in episodes" 
                                    :key="ep.slug || index"
                                    :class="['btn-episode', { active: currentEpisode?.slug === ep.slug }]"
                                    @click="selectEpisode(ep)"
                                >
                                    {{ ep.name }}
                                </button>
                            </div>
                        </div>

                        <div class="movie-description">
                            <h3 class="section-title">Nội dung phim</h3>
                            <div class="desc-content" v-html="movie.description"></div>
                        </div>
                    </div>

                    <div class="info-right">
                        <div class="rating-box">
                            <div class="rating-item">
                                <!-- Lấy điểm giả định -->
                                <span class="rating-score">{{ getMovieScore() }}</span>
                                <span class="rating-label">Điểm Đánh Giá</span>
                            </div>
                        </div>

                        <div class="crew-box">
                            <!-- Đạo diễn -->
                            <div class="crew-item" v-if="movie.director">
                                <h4>Đạo diễn:</h4>
                                <p>{{ movie.director }}</p>
                            </div>
                            <!-- Diễn viên (Bỏ hàm join vì API trả về string) -->
                            <div class="crew-item" v-if="movie.casts">
                                <h4>Diễn viên:</h4>
                                <p>{{ movie.casts }}</p>
                            </div>
                            <!-- Quốc gia (Lấy từ hàm computed) -->
                            <div class="crew-item" v-if="displayCountry">
                                <h4>Quốc gia:</h4>
                                <p>{{ displayCountry }}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="related-section" v-if="relatedMovies.length > 0">
                <div class="section-header">
                    <h2 class="section-title">Phim Mới Đề Xuất</h2>
                </div>
                
                <div class="movie-grid">
                    <div v-for="rmovie in relatedMovies" :key="rmovie.slug" class="movie-card" @click="goToMovie(rmovie.slug)">
                        <div class="card-image-wrapper">
                            <div class="badge-top-left">{{ rmovie.episode }}</div>
                            <div class="badge-top-right">{{ rmovie.quality }}</div>
                            <img :src="rmovie.poster" :alt="rmovie.title" class="card-img" />
                            <div class="card-overlay">
                                <button class="btn-play-small">
                                    <font-awesome-icon icon="fa-solid fa-play" />
                                </button>
                            </div>
                        </div>
                        <div class="card-info">
                            <h3 class="card-title" :title="rmovie.title">{{ rmovie.title }}</h3>
                            <p class="card-year">{{ rmovie.year }}</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>

        <div v-else class="error-screen">
            <h2>Xin lỗi, không tìm thấy bộ phim này!</h2>
            <button @click="goBack" class="btn-home">Quay lại</button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { movieService } from '@/services/index'

const route = useRoute()
const router = useRouter()

const isLoading = ref(true)
const movie = ref<any>(null)
const episodes = ref<any[]>([])
const currentEpisode = ref<any>(null)
const relatedMovies = ref<any[]>([])
const currentSlug = ref(route.params.slug as string)

const goBack = () => router.back()
const goToMovie = (newSlug: string) => router.push({ name: 'xemphim', params: { slug: newSlug } })

const getMovieScore = () => (Math.random() * (9.5 - 7.0) + 7.0).toFixed(1)

const displayYear = computed(() => {
    if (!movie.value?.category) return 'N/A'
    // Duyệt Object category để tìm nhóm "Năm"
    const yearGroup = Object.values(movie.value.category).find((c: any) => c.group.name === 'Năm') as any
    return yearGroup?.list?.[0]?.name || 'N/A'
})

const displayCountry = computed(() => {
    if (!movie.value?.category) return ''
    // Duyệt Object category để tìm nhóm "Quốc gia"
    const countryGroup = Object.values(movie.value.category).find((c: any) => c.group.name === 'Quốc gia') as any
    return countryGroup?.list?.map((item: any) => item.name).join(', ') || 'Đang cập nhật'
})

const currentIndex = computed(() => {
    if (!currentEpisode.value || episodes.value.length === 0) return -1
    return episodes.value.findIndex(ep => ep.slug === currentEpisode.value.slug)
})

const hasPrevEpisode = computed(() => currentIndex.value > 0)
const hasNextEpisode = computed(() => currentIndex.value < episodes.value.length - 1 && currentIndex.value !== -1)

const prevEpisode = () => { if (hasPrevEpisode.value) selectEpisode(episodes.value[currentIndex.value - 1]) }
const nextEpisode = () => { if (hasNextEpisode.value) selectEpisode(episodes.value[currentIndex.value + 1]) }

const selectEpisode = (ep: any) => {
    currentEpisode.value = ep
    window.scrollTo({ top: 80, behavior: 'smooth' })
}

const fetchMovieDetail = async () => {
    try {
        isLoading.value = true
        window.scrollTo({ top: 0, behavior: 'smooth' })
        
        const response = await movieService.getMovieDetail(currentSlug.value)
        
        if (response?.status === 'success') {
            const movieData = response.movie
            movie.value = movieData
            
            // Xử lý lấy danh sách tập phim từ API (Lấy server số 1)
            const serverList = movieData?.episodes
            if (serverList && serverList.length > 0) {
                episodes.value = serverList[0].items || []
                if (episodes.value.length > 0) {
                    currentEpisode.value = episodes.value[0] 
                }
            }
            fetchRelatedMovies()
        }
    } catch (error) {
        console.error('Lỗi khi tải phim:', error)
    } finally {
        isLoading.value = false
    }
}

// Lấy phim đề xuất
const fetchRelatedMovies = async () => {
    try {
        const response = await movieService.getLatestFilms(1)
        const items = response.items || []
        
        if (items.length > 0) {
            relatedMovies.value = items
                .filter((m: any) => m.slug !== currentSlug.value)
                .slice(0, 6)
                .map((m: any) => ({
                    slug: m.slug,
                    title: m.name,
                    year: m.year || '2024',
                    episode: m.episode_current,
                    quality: m.quality,
                    poster: m.thumb_url
                }))
        }
    } catch(error) {
        console.error('Lỗi tải phim đề xuất:', error)
    }
}

watch(
    () => route.params.slug,
    (newSlug) => {
        if (newSlug) {
            currentSlug.value = newSlug as string
            fetchMovieDetail()
        }
    }
)

onMounted(() => { if (currentSlug.value) fetchMovieDetail() })
</script>

<style scoped>
/* ===== Watch Page Layout ===== */
.watch-page {
    width: 100%;
    min-height: 100vh;
    background-color: var(--page-bg);
    color: var(--text-primary);
    padding-top: 80px;
    padding-bottom: 50px;
}

.header-back {
    max-width: 1600px;
    margin: 0 auto;
    padding: 0 4%;
}

/* ===== Video Player ===== */
.video-section {
    width: 100vw;
    margin-left: calc(-50vw + 50%);
    background-color: #000;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.9);
}

.video-player-wrapper {
    position: relative;
    width: 100%;
    height: calc(100vh - 80px);
    display: flex;
    justify-content: center;
    align-items: center;
    background: #000;
    overflow: hidden;
}

.cinematic-video {
    width: 100%;
    height: 100%;
    outline: none;
    background-color: #000;
    border: none;
}

.loading-embed {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
    width: 100%;
}

/* ===== Content Section ===== */
.content-section {
    max-width: 1400px;
    margin: 0 auto;
    padding: 40px 4% 0 4%;
}

.episode-controls {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: rgba(255, 255, 255, 0.03);
    padding: 15px 20px;
    border-radius: 8px;
    border: 1px solid var(--border-color-light);
    margin-bottom: 30px;
}

.current-playing {
    font-size: 1.1rem;
    color: var(--text-secondary);
    display: flex;
    align-items: center;
    gap: 8px;
}

.current-playing span {
    color: var(--primary-accent);
    font-weight: bold;
}

.nav-buttons {
    display: flex;
    gap: 10px;
}

.btn-nav {
    background-color: rgba(255, 255, 255, 0.1);
    color: white;
    border: 1px solid var(--border-color-light);
    padding: 10px 18px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: all 0.3s;
}

.btn-nav:hover:not(:disabled) {
    background-color: var(--primary-accent);
    border-color: var(--primary-accent);
    transform: translateY(-2px);
}

.btn-nav:disabled {
    opacity: 0.3;
    cursor: not-allowed;
    background-color: transparent;
}

.main-info-grid {
    display: grid;
    grid-template-columns: 2.5fr 1fr;
    gap: 40px;
}

.movie-title {
    font-size: 2.5rem;
    font-weight: 700;
    margin: 0 0 5px 0;
    color: var(--text-primary);
}

.movie-origin {
    font-size: 1.1rem;
    color: var(--text-secondary);
    margin: 0 0 20px 0;
    font-weight: 400;
}

/* ===== Meta Tags & Tags ===== */
.meta-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 25px;
}

.tag {
    padding: 5px 12px;
    border-radius: 4px;
    font-size: 13px;
    font-weight: bold;
    background-color: rgba(255, 255, 255, 0.1);
    border: 1px solid var(--border-color-light);
    display: flex;
    align-items: center;
    gap: 5px;
}

.tag.quality {
    background-color: var(--primary-accent);
    color: white;
    border-color: var(--primary-accent);
}

.tag.lang {
    border-color: var(--primary-accent);
    color: var(--primary-accent);
    background: rgba(229, 95, 139, 0.1);
}

.tag.time {
    color: var(--text-secondary);
}

.tag.view {
    color: var(--text-secondary);
}

.tag.trailer-btn {
    background-color: #c4302b;
    color: white;
    border-color: #c4302b;
    text-decoration: none;
    transition: transform 0.2s;
}

.tag.trailer-btn:hover {
    transform: scale(1.05);
}

/* ===== Section Titles ===== */
.section-title {
    font-size: 1.2rem;
    font-weight: 600;
    border-left: 4px solid var(--primary-accent);
    padding-left: 12px;
    margin-bottom: 20px;
    color: var(--text-primary);
}

/* ===== Episodes ===== */
.episodes-section {
    margin-bottom: 30px;
    background-color: rgba(255, 255, 255, 0.03);
    padding: 20px;
    border-radius: 8px;
    border: 1px solid var(--border-color-light);
}

.episodes-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}

.btn-episode {
    background-color: rgba(255, 255, 255, 0.08);
    color: white;
    border: 1px solid var(--border-color-light);
    padding: 8px 16px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
    transition: all 0.2s;
}

.btn-episode:hover {
    background-color: rgba(229, 95, 139, 0.2);
    border-color: var(--primary-accent);
}

.btn-episode.active {
    background-color: var(--primary-accent);
    color: white;
    border-color: var(--primary-accent);
}

/* ===== Description & Crew ===== */
.movie-description {
    background-color: rgba(255, 255, 255, 0.03);
    padding: 20px;
    border-radius: 8px;
    border: 1px solid var(--border-color-light);
}

.desc-content {
    line-height: 1.8;
    color: #cccccc;
    font-size: 1rem;
}

:deep(.desc-content p) {
    margin-bottom: 10px;
}

.rating-box {
    background: linear-gradient(135deg, rgba(229, 95, 139, 0.2), rgba(255, 255, 255, 0.05));
    border: 1px solid rgba(229, 95, 139, 0.3);
    border-radius: 8px;
    padding: 20px;
    text-align: center;
    margin-bottom: 20px;
}

.rating-score {
    display: block;
    font-size: 3rem;
    font-weight: 800;
    color: var(--primary-accent);
    line-height: 1;
    margin-bottom: 5px;
    text-shadow: 0 2px 10px rgba(229, 95, 139, 0.4);
}

.rating-label {
    font-size: 13px;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 1px;
}

.crew-box {
    background-color: rgba(255, 255, 255, 0.03);
    border-radius: 8px;
    padding: 20px;
    border: 1px solid var(--border-color-light);
}

.crew-item {
    margin-bottom: 15px;
}

.crew-item:last-child {
    margin-bottom: 0;
}

.crew-item h4 {
    font-size: 14px;
    color: var(--text-primary);
    margin: 0 0 5px 0;
}

.crew-item p {
    font-size: 14px;
    color: var(--text-secondary);
    margin: 0;
    line-height: 1.5;
}

/* ===== Related Movies ===== */
.related-section {
    max-width: 1400px;
    margin: 40px auto 0 auto;
    padding: 40px 4% 0 4%;
    border-top: 1px solid var(--border-color-light);
}

/* ===== Responsive ===== */
@media (max-width: 992px) {
    .main-info-grid {
        grid-template-columns: 1fr;
        gap: 20px;
    }
}

@media (max-width: 600px) {
    .episode-controls {
        flex-direction: column;
        gap: 15px;
        align-items: flex-start;
    }
    .nav-buttons {
        width: 100%;
        justify-content: space-between;
    }
    .btn-nav {
        flex: 1;
        justify-content: center;
    }
}
</style>