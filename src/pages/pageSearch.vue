<template>
    <div class="page-wrapper">
        <div class="page-container">
            <div class="section-header">
                <h2 class="section-title">
                    Từ khóa: <span>"{{ currentKeyword }}"</span>
                </h2>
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

            <div v-else-if="!isLoading && movies.length === 0" class="empty-state">
                <p>Rất tiếp, không tìm thấy bộ phim nào phù hợp với từ khóa: "{{ currentKeyword }}"</p>
            </div>

            <div v-else class="movie-grid">
                <div v-for="movie in movies" :key="movie._id" class="movie-card">
                    <div class="card-image-wrapper">
                        <div class="badge-top-left" v-if="movie.episode_current">{{ movie.episode_current }}</div>
                        <div class="badge-top-right" v-if="movie.quality || movie.lang">
                            {{ movie.quality }} {{ movie.lang }}
                        </div>
                        
                        <img :src="movie.thumb_url" :alt="movie.name" class="card-img" loading="lazy" />
                        
                        <div class="card-overlay">
                            <button class="btn-play-small" @click="goToWatchPage(movie.slug)" title="Xem ngay">
                                <font-awesome-icon icon="fa-solid fa-play" />
                            </button>
                        </div>
                    </div>
                    
                    <div class="card-info">
                        <h3 class="card-title" :title="movie.name">{{ movie.name }}</h3>
                        <p class="card-year">
                            {{ movie.year }} • {{ movie.origin_name }}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { movieService } from '@/services/index'

const route = useRoute()
const router = useRouter()

const currentKeyword = ref('')
const movies = ref<any[]>([])
const isLoading = ref(false)

const goToWatchPage = (slug: string) => {
    if(slug) router.push({ name: 'xemphim', params: { slug } })
}

const fetchSearchResults = async (keyword: string) => {
    if (!keyword) return
    currentKeyword.value = keyword
    isLoading.value = true
    movies.value = []

    try {
        const response = await movieService.search(keyword)
        if (response?.status === 'success') {
            movies.value = response.items || []
        }
    } catch (error) {
        console.error('Lỗi khi lấy dữ liệu tìm kiếm:', error)
    } finally {
        isLoading.value = false
    }
}

onMounted(() => {
    const keyword = route.params.slug as string // hoặc route.query.q tuỳ router
    if (keyword) fetchSearchResults(keyword)
})

watch(
    () => route.params.slug,
    (newSlug) => {
        if (newSlug) fetchSearchResults(newSlug as string)
    }
)
</script>

<style scoped>
.section-header {
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 15px;
}

.loading-screen {
    min-height: 40vh;
}

.spinner {
    width: 40px;
    height: 40px;
    border: 4px solid var(--border-color);
    margin-bottom: 15px;
}
</style>