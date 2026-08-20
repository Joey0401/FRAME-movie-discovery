import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMoviesByGenre, getGenres } from '../services/tmdb';
import { fallbackMovies } from '../data/fallbackMovies';
import MovieCard from '../components/MovieCard';
import { backdrop } from '../utils/image';

const GENRE_NAMES = {
  28: 'Action',
  35: 'Comedy',
  27: 'Horror',
  878: 'Sci-Fi',
  18: 'Drama',
  10749: 'Romance',
};

function fallbackForGenre(id) {
  const target = GENRE_NAMES[id];
  if (!target) return fallbackMovies;

  return fallbackMovies.filter((movie) => {
    const genre = movie?.genre?.toLowerCase();
    return target === 'Sci-Fi'
      ? genre === 'sci-fi' || genre === 'science fiction'
      : genre === target.toLowerCase();
  });
}

export default function GenrePage() {
  const { genreId } = useParams();
  const [movies, setMovies] = useState(() => fallbackForGenre(genreId));
  const [name, setName] = useState(GENRE_NAMES[genreId] || 'Cinema');

  useEffect(() => {
    const localFallback = fallbackForGenre(genreId);
    setMovies(localFallback.length ? localFallback : fallbackMovies);
    setName(GENRE_NAMES[genreId] || 'Cinema');

    Promise.allSettled([getMoviesByGenre(genreId), getGenres()]).then(([movieResult, genreResult]) => {
      if (movieResult.status === 'fulfilled' && movieResult.value.length) {
        setMovies(movieResult.value);
      }

      if (genreResult.status === 'fulfilled') {
        const genre = genreResult.value.find((item) => String(item.id) === String(genreId));
        if (genre) setName(genre.name === 'Science Fiction' ? 'Sci-Fi' : genre.name);
      }
    });
  }, [genreId]);

  const hero = movies[0] || fallbackMovies[0];

  return (
    <main>
      <section
        className="genre-hero"
        style={{ backgroundImage: `url(${backdrop(hero, 'w1280')})` }}
      >
        <div>
          <span className="eyebrow">GENRE / {genreId}</span>
          <h1>{name}</h1>
          <p>Stories shaped by a distinct mood, rhythm and point of view.</p>
        </div>
      </section>

      <section className="page genre-content">
        <div className="section-head">
          <div>
            <span className="eyebrow">01 / FEATURED</span>
            <h2>Top {name}</h2>
          </div>
          <Link to="/movies">ALL MOVIES ↗</Link>
        </div>

        <div className="movie-grid">
          {movies.slice(0, 20).map((movie, index) => (
            <MovieCard key={movie.id} movie={movie} index={index + 1} />
          ))}
        </div>
      </section>
    </main>
  );
}
