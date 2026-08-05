<template>
    <div class="page-wrapper">
        <div class="page-container">
            <div class="page-header">
                <el-page-header @back="goBack">
                    <template #content>
                        <span class="text-large font-600 mr-3 text-white"> 
                            Danh sách: <span class="highlight">Phim Mới Cập Nhật</span>
                        </span>
                    </template>
                </el-page-header>
            </div>

            <div v-if="isLoading && movies.length === 0" class="loading-screen">
                <div v-if="isLoading && movies.length === 0" class="loading-screen">
                    <div class="follow-the-leader-line">
                        <div></div>
                        <div></div>
                        <div></div>
                        <div></div>
                        <div></div>
                    </div>
                </div>
            </div>

            <div v-else-if="movies.length > 0" class="results-section">
                <div class="movie-grid">
                    <div 
                        v-for="(movie, index) in movies" 
                        :key="movie._id || movie.id" 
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
                <h2>Hiện chưa có phim nào được cập nhật!</h2>
                <button @click="goHome" class="btn-home">Về trang chủ</button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { movieService } from '@/services/index'

const route = useRoute()
const router = useRouter()

const isLoading = ref(true)
const movies = ref<any[]>([])

const currentPage = ref(1)
const totalPages = ref(1)
const totalItems = ref(0)
const pageSize = ref(10) // Nguonc trả về 10 item/page

const goBack = () => router.back()
const goHome = () => router.push('/')
const goToMovie = (slug: string) => router.push({ name: 'xemphim', params: { slug } })

// Hàm lấy dữ liệu Phim mới thay vì lấy theo Thể loại
const fetchLatestMovies = async (page: number = 1) => {
    try {
        isLoading.value = true
        window.scrollTo({ top: 0, behavior: 'smooth' })
        
        // Gọi API Phim Mới Cập Nhật
        const response = await movieService.getLatestFilms(page)
        
        if (response?.status === 'success') {
            movies.value = response.items || []
            
            const paginate = response.paginate
            if (paginate) {
                totalItems.value = paginate.total_items
                totalPages.value = paginate.total_page
                pageSize.value = paginate.items_per_page
                currentPage.value = paginate.current_page
            }
        }
    } catch (error) {
        console.error('Lỗi khi tải phim mới:', error)
    } finally {
        isLoading.value = false
    }
}

// Chuyển trang
const handlePageChange = (val: number) => {
    fetchLatestMovies(val)
    router.replace({ query: { page: val.toString() } })
}

onMounted(() => {
    // Không cần check params.slug nữa, chỉ cần check query page
    const pageUrl = Number(route.query.page) || 1
    fetchLatestMovies(pageUrl)
})
</script>