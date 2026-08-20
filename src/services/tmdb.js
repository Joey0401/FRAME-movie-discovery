const BASE='https://api.themoviedb.org/3';
const token=import.meta.env.VITE_TMDB_ACCESS_TOKEN;
async function request(path,params={}){if(!token) throw new Error('TMDB token missing'); const qs=new URLSearchParams({language:'en-US',...params}); const r=await fetch(`${BASE}${path}?${qs}`,{headers:{Authorization:`Bearer ${token}`,accept:'application/json'}}); if(!r.ok) throw new Error(`TMDB ${r.status}`); return r.json();}
export const img=(path,size='w500')=>path?`https://image.tmdb.org/t/p/${size}${path}`:'';
export const getTrendingMovies=()=>request('/trending/movie/week').then(x=>x.results||[]);
export const getPopularMovies=()=>request('/movie/popular',{page:1}).then(x=>x.results||[]);
export const getTopRatedMovies=()=>request('/movie/top_rated',{page:1}).then(x=>x.results||[]);
export const getUpcomingMovies=()=>request('/movie/upcoming',{page:1}).then(x=>x.results||[]);
export const searchMovies=(q,page=1)=>request('/search/movie',{query:q,page,include_adult:false}).then(x=>x.results||[]);
export const getGenres=()=>request('/genre/movie/list').then(x=>x.genres||[]);
export const getMoviesByGenre=(id,page=1,sort_by='popularity.desc')=>request('/discover/movie',{with_genres:id,page,sort_by,include_adult:false}).then(x=>x.results||[]);
export const getMovieDetails=id=>request(`/movie/${id}`);
export const getMovieCredits=id=>request(`/movie/${id}/credits`).then(x=>x);
export const getMovieVideos=id=>request(`/movie/${id}/videos`).then(x=>x.results||[]);
export const getSimilarMovies=id=>request(`/movie/${id}/similar`).then(x=>x.results||[]);
