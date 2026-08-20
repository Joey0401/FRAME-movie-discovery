import {img} from '../services/tmdb';

export const poster = (m, size='w500') => m?.posterUrl || img(m?.poster_path, size) || '';
export const backdrop = (m, size='w1280') => m?.backdropUrl || img(m?.backdrop_path, size) || poster(m, 'w780');
export const safeText = (v, f='Not available') => v === undefined || v === null || v === '' ? f : v;
export const year = m => m?.release_date?.slice(0,4) || '—';
export const rating = m => Number.isFinite(Number(m?.vote_average)) && Number(m.vote_average) > 0 ? Number(m.vote_average).toFixed(1) : '—';
export const genreNames = m => m?.genres?.map(g => g.name).join(' · ') || m?.genre || 'Film';
