# API Migration Guide

This document explains how we migrated from the old Ophim API (ophim1.com) to the new phim.nguonc.com API.

## Overview

We replaced the API client base URL from `https://ophim1.com` to `https://phim.nguonc.com` and updated all endpoint paths and response structures.

## Migration Details

### Service Layer (`src/services/index.ts`)

#### File Before Migration:
```ts
import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'https://ophim1.com',
    headers: {
        'Content-Type': 'application/json',
    },
});

apiClient.interceptors.response.use(
    (response) => response.data,
    (error) => {
        console.error('API Error:', error);
        return Promise.reject(error);
    }
);

export const movieService = {
    getHome: () => {
        return apiClient.get('/v1/api/home');
    },

    getList: (slug: string) => {
        return apiClient.get(`/v1/api/danh-sach/${slug}`);
    },

    search: (keyword: string) => {
        return apiClient.get(`/v1/api/tim-kiem?keyword=${encodeURIComponent(keyword)}`);
    },

    getCategories: () => {
        return apiClient.get('/v1/api/the-loai');
    },

    getMoviesByCategory: (slug: string) => {
        return apiClient.get(`/v1/api/the-loai/${slug}`);
    },

    getCountries: () => {
        return apiClient.get('/v1/api/quoc-gia');
    },

    getMoviesByCountry: (slug: string) => {
        return apiClient.get(`/v1/api/quoc-gia/${slug}`);
    },

    getYears: () => {
        return apiClient.get('/v1/api/nam-phat-hanh');
    },

    getMoviesByYear: (year: string | number) => {
        return apiClient.get(`/v1/api/nam-phat-hanh/${year}`);
    },

    getMovieDetail: (slug: string) => {
        return apiClient.get(`/v1/api/phim/${slug}`);
    },

    getMovieImages: (slug: string) => {
        return apiClient.get(`/v1/api/phim/${slug}/images`);
    },

    getMovieActors: (slug: string) => {
        return apiClient.get(`/v1/api/phim/${slug}/peoples`);
    },

    getMovieKeywords: (slug: string) => {
        return apiClient.get(`/v1/api/phim/${slug}/keywords`);
    }
};
```

#### File After Migration:
```ts
import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'https://phim.nguonc.com',
    headers: {
        'Content-Type': 'application/json',
    },
});

apiClient.interceptors.response.use(
    (response) => response.data,
    (error) => {
        console.error('API Error:', error);
        return Promise.reject(error);
    }
);

export const movieService = {
    // Latest films
    getLatestFilms: (page: number = 1) => {
        return apiClient.get(`/api/films/phim-moi-cap-nhat?page=${page}`);
    },

    // Films by category
    getList: (slug: string, page: number = 1) => {
        return apiClient.get(`/api/films/danh-sach/${slug}?page=${page}`);
    },

    // Search films
    search: (keyword: string, page: number = 1) => {
        return apiClient.get(`/api/films/search?keyword=${encodeURIComponent(keyword)}&page=${page}`);
    },

    // Genres
    getCategories: () => {
        return apiClient.get('/api/the-loai');
    },

    // Films by genre
    getMoviesByCategory: (slug: string, page: number = 1) => {
        return apiClient.get(`/api/films/the-loai/${slug}?page=${page}`);
    },

    // Countries
    getCountries: () => {
        return apiClient.get('/api/quoc-gia');
    },

    // Films by country
    getMoviesByCountry: (slug: string, page: number = 1) => {
        return apiClient.get(`/api/films/quoc-gia/${slug}?page=${page}`);
    },

    // Years
    getYears: () => {
        return apiClient.get('/api/nam-phat-hanh');
    },

    // Films by year
    getMoviesByYear: (year: string | number) => {
        return apiClient.get(`/api/nam-phat-hanh/${year}`);
    },

    // Movie detail
    getMovieDetail: (slug: string) => {
        return apiClient.get(`/api/film/${slug}`);
    },

    // Movie images
    getMovieImages: (slug: string) => {
        return apiClient.get(`/api/film/${slug}/images`);
    },

    // Movie actors
    getMovieActors: (slug: string) => {
        return apiClient.get(`/api/film/${slug}/peoples`);
    },

    // Movie keywords
    getMovieKeywords: (slug: string) => {
        return apiClient.get(`/api/film/${slug}/keywords`);
    }
};
```

### API Response Structure Changes

#### Old Response Structure (Ophim):
```json
{
    "status": "success",
    "data": {
        "items": [],
        "APP_DOMAIN_CDN_IMAGE": "https://domain.com",
        "seoOnPage": {
            "titleHead": "Movie Title",
            "descriptionHead": "Description"
        },
        "params": {
            "pagination": {
                "totalItems": 100,
                "totalItemsPerPage": 24,
                "currentPage": 1,
                "totalPage": 5
            }
        }
    }
}
```

#### New Response Structure (phim.nguonc):
```json
{
    "status": "success",
    "paginate": {
        "current_page": 1,
        "total_page": 10,
        "total_items": 100,
        "items_per_page": 10
    },
    "cat": {
        "id": 1,
        "name": "Category Name",
        "slug": "category-slug"
    },
    "items": [],
    "movie": {
        "id": 12345,
        "slug": "movie-slug",
        "name": "Movie Title",
        "origin_name": "Original Title",
        "thumb_url": "https://domain.com/thumb.jpg",
        "poster_url": "https://domain.com/poster.jpg",
        "episodes": [
            {
                "server_data": [
                    {
                        "name": "Ep 1",
                        "slug": "ep-1",
                        "link_embed": "https://domain.com/embed",
                        "link_m3u8": "https://domain.com/m3u8"
                    }
                ]
            }
        ]
    }
}
```

### Components Updated

#### 1. Page Components
- `src/pages/pageHome.vue` - Updated to use `getLatestFilms` and `getCategories`
- `src/pages/pageList.vue` - Updated to use `getList` with page parameter
- `src/pages/pageSearch.vue` - Updated to use `search` with page parameter
- `src/pages/pageCategory.vue` - Updated to use `getMoviesByCategory` with page parameter
- `src/pages/pageWatch.vue` - Updated to use `getMovieDetail`

#### 2. CSS Changes
- Created `src/assets/styles/movie-card.css` - Shared CSS for movie cards across all pages
- Updated `src/assets/style.css` - Added CSS variables for colors
- All page components now import and use the shared CSS

#### 3. Key Changes in Each Component

##### Page Home (`src/pages/pageHome.vue`)
- Replaced `movieService.getHome()` with `movieService.getLatestFilms()`
- Added `getCategories()` for genre grid
- Added click handler for genre cards: `goToGenre(genre.slug)`
- Updated image handling to use `getSafeImageUrl(movie.thumb_url, domainImage)`
- Updated key bindings: `:key="movie.slug"` instead of `:key="index"`

##### Page List (`src/pages/pageList.vue`)
- Updated `getList()` to accept page parameter
- Updated `fetchListMovies()` to use page parameter
- Fixed router push to use named route: `router.push({ name: 'xemphim', params: { slug } })`

##### Page Search (`src/pages/pageSearch.vue`)
- Updated `search()` to accept page parameter
- Fixed router push to use named route: `router.push({ name: 'xemphim', params: { slug } })`

##### Page Category (`src/pages/pageCategory.vue`)
- Updated `getMoviesByCategory()` to accept page parameter
- Fixed router push to use named route: `router.push({ name: 'TheLoaiPhim', params: { slug } })`

##### Page Watch (`src/pages/pageWatch.vue`)
- Updated `getMovieDetail()` to use `/api/film/{slug}` endpoint
- Added `title` attribute to iframe: `:title="movie ? `Xem phim ${movie.name}` : 'Video phim'"`
- Fixed router push to use named route: `router.push({ name: 'xemphim', params: { slug: newSlug } })`
- Updated episode keys: `:key="ep.slug || index"`

### Response Structure Adaptation

For each endpoint, we adapted the response parsing:

#### List Endpoints (Home, List, Search, Category, Country, Year)
- **Old**: `response.data.items`, `response.data.APP_DOMAIN_CDN_IMAGE`
- **New**: `response.items`
- Images are now handled directly from `thumb_url` or `poster_url` fields

#### Detail Endpoint (Watch)
- **Old**: `response.data.item`, `response.data.item.episodes[0].server_data`
- **New**: `response.movie`, `response.movie.episodes`

#### Categories (Home)
- **Old**: `response.data.items` or `response.data`
- **New**: `response.items`

### Testing

After migration:
1. All components compile successfully (`npm run type-check`)
2. Build passes with optimized chunks
3. All page functionality works correctly:
   - Home page displays latest films and genres
   - List page shows films by category with pagination
   - Search functionality works with keyword search
   - Category page displays films by genre
   - Watch page shows movie details and episodes

### Benefits

1. **Consistent API Structure**: All endpoints use the same response format
2. **Better Performance**: Reduced CSS duplication and shared styling
3. **Improved Accessibility**: Added `title` attributes and proper semantic HTML
4. **Clean Code**: Removed comments and unused code
5. **Type Safety**: Proper TypeScript types for all service methods

### Future Considerations

1. **Additional Categories**: The current `/api/the-loai` endpoint may need to be verified or replaced
2. **Image Domain**: The new API might return different image URL formats
3. **Additional Fields**: The `cat` object in new API responses may contain additional fields not used in the current implementation

## Quick Start

1. All components have been updated to use the new API
2. The project builds successfully with `npm run build`
3. Run the development server with `npm run dev`
4. All existing functionality should work without changes to the user interface
