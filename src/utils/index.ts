export const IMAGE_BASE_URL = 'https://phim.nguonc.com';

export const getSafeImageUrl = (urlPath: string, domainImage: string = IMAGE_BASE_URL) => {
    if (!urlPath) return 'https://placehold.co/600x400/1e1e1e/FFF?text=No+Image' 
    if (urlPath.startsWith('http')) return urlPath
    if (!domainImage) return urlPath

    const cleanDomain = domainImage.replace(/\/$/, '')
    const cleanPath = urlPath.replace(/^\//, '')
    
    return `${cleanDomain}/uploads/movies/${cleanPath}`
}

export const getMovieScore = (movieData: any) => {
    if (!movieData) return 'N/A'
    let score = 0
    if (movieData.tmdb && movieData.tmdb.vote_average > 0) {
        score = movieData.tmdb.vote_average
    }
    if (movieData.imdb && movieData.imdb.vote_average > 0) {
        score = Math.max(score, movieData.imdb.vote_average)
    }
    return score > 0 ? score.toFixed(1) : 'N/A'
}

export const formatViewCount = (view: number) => {
    if (!view) return '0'
    if (view >= 1000000) return (view / 1000000).toFixed(1) + 'M'
    if (view >= 1000) return (view / 1000).toFixed(1) + 'K'
    return view.toString()
}
