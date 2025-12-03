const axios = require('axios');

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

const tmdb = axios.create({
    baseURL: BASE_URL,
    params: {
        api_key: TMDB_API_KEY,
        language: 'en-US',
        include_adult: false
    }
});

const fetchMovies = async (endpoint, params = {}) => {
    try {
        const response = await tmdb.get(endpoint, { params });
        return response.data.results;
    } catch (error) {
        console.error(`TMDB Error (${endpoint}):`, error.message);
        return [];
    }
};

const getMovieWithTrailer = async (movieId) => {
    try {
        const [details, videos] = await Promise.all([
            tmdb.get(`/movie/${movieId}`),
            tmdb.get(`/movie/${movieId}/videos`)
        ]);

        const trailer = videos.data.results.find(v => v.site === 'YouTube' && v.type === 'Trailer');

        return {
            ...details.data,
            youtubeId: trailer ? trailer.key : null
        };
    } catch (error) {
        return null;
    }
};

module.exports = {
    fetchMovies,
    getMovieWithTrailer
};
