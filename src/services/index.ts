const BASE_URL = 'https://phim.nguonc.com/api';

export const movieService = {
    async getLatestFilms(page: number = 1) {
        const res = await fetch(`${BASE_URL}/films/phim-moi-cap-nhat?page=${page}`);
        return res.json();
    },
    async getList(slug: string, page: number = 1) {
        const res = await fetch(`${BASE_URL}/films/danh-sach/${slug}?page=${page}`);
        return res.json();
    },
    async getMovieDetail(slug: string) {
        const res = await fetch(`${BASE_URL}/film/${slug}`);
        return res.json();
    },
    async getMoviesByCategory(slug: string, page: number = 1) {
        const res = await fetch(`${BASE_URL}/films/the-loai/${slug}?page=${page}`);
        return res.json();
    },
    async getMoviesByCountry(slug: string, page: number = 1) {
        const res = await fetch(`${BASE_URL}/films/quoc-gia/${slug}?page=${page}`);
        return res.json();
    },
    async search(keyword: string) {
        const res = await fetch(`${BASE_URL}/films/search?keyword=${encodeURIComponent(keyword)}`);
        return res.json();
    }
};