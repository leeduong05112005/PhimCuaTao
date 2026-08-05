<template>
    <div class="page-wrapper">
        <div class="page-container">
            <div class="page-header">
                <el-page-header @back="goBack">
                    <template #content>
                        <span class="text-large font-600 mr-3 text-white"> 
                            {{ titlePrefix }} <span class="highlight">{{ categoryName || 'Đang tải...' }}</span>
                        </span>
                    </template>
                </el-page-header>
            </div>

            <div v-if="isLoading && movies.length === 0" class="loading-screen">
                <div class="follow-the-leader-line">
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                </div>
            </div>

            <div v-else-if="movies.length > 0" class="results-section">
                <div class="movie-grid">
                    <div 
                        v-for="(movie, index) in movies" 
                        :key="movie._id" 
                        class="movie-card" 
                        @click="goToMovie(movie.slug)"
                    >
                        <div class="card-image-wrapper">
                            <div class="badge-top-left">{{ movie.episode_current || movie.episode }}</div>
                            <div class="badge-top-right">{{ movie.quality }}</div>
                            <img :src="movie.thumb_url" :alt="movie.name" class="card-img" />
                            <div class="card-overlay">
                                <button class="btn-play-small">
                                    <font-awesome-icon icon="fa-solid fa-play" />
                                </button>
                            </div>
                        </div>
                        <div class="card-info">
                            <h3 class="card-title" :title="movie.name">{{ movie.name }}</h3>
                        </div>
                    </div>
                </div>

                <div class="pagination-wrapper" v-if="totalPages > 1">
                    <el-pagination
                        background
                        layout="prev, pager, next"
                        :total="totalItems"
                        :page-size="pageSize"
                        v-model:current-page="currentPage"
                        @current-change="handlePageChange"
                    />
                </div>
            </div>

            <div v-else class="empty-state">
                <h2>Hiện chưa có phim nào thuộc thể loại này!</h2>
                <button @click="goHome" class="btn-home">Về trang chủ</button>
            </div>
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
const movies = ref<any[]>([])
const categoryName = ref('')

const currentPage = ref(1)
const totalPages = ref(1)
const totalItems = ref(0)
const pageSize = ref() 

const goBack = () => router.back()
const goHome = () => router.push('/')
const goToMovie = (slug: string) => router.push({ name: 'xemphim', params: { slug } })

const titlePrefix = computed(() => {
    return route.path.includes('/quoc-gia/') ? 'Quốc gia:' : 'Thể loại:'
})

const fetchCategoryMovies = async (slug: string, page: number = 1) => {
    if (!slug) return
    try {
        isLoading.value = true
        window.scrollTo({ top: 0, behavior: 'smooth' })
        
        const response = await movieService.getMoviesByCategory(slug, page)
        
        if (response?.status === 'success') {
            movies.value = response.items || []
            categoryName.value = response.cat?.title || response.cat?.name || 'Danh sách phim'
            
            const paginate = response.paginate
            if (paginate) {
                totalItems.value = paginate.total_items
                totalPages.value = paginate.total_page
                pageSize.value = paginate.items_per_page
                currentPage.value = paginate.current_page
            }
        }
    } catch (error) {
        console.error('Lỗi khi tải thể loại:', error)
    } finally {
        isLoading.value = false
    }
}

const handlePageChange = (val: number) => {
    fetchCategoryMovies(route.params.slug as string, val)
    router.replace({ query: { page: val.toString() } })
}

watch(
    () => route.params.slug,
    (newSlug) => {
        if (newSlug) {
            fetchCategoryMovies(newSlug as string, 1)
        }
    }
)

onMounted(() => {
    const slug = route.params.slug as string
    const pageUrl = Number(route.query.page) || 1
    if (slug) fetchCategoryMovies(slug, pageUrl)
})
</script>