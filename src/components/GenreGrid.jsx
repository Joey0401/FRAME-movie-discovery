import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';
import { poster } from '../utils/image';

const genres = [
  ['28', 'Action', [155, 603692, 98, 634649]],
  ['35', 'Comedy', [680, 14160, 546554, 383498]],
  ['27', 'Horror', [419430, 570670, 807, 694, 348, 493922, 447332]],
  ['878', 'Sci-Fi', [603, 157336, 27205, 19995, 11, 329865]],
  ['18', 'Drama', [238, 13, 497, 278, 769, 872585, 496243, 550]],
  ['10749', 'Romance', [313369, 597]],
];

function findGenreMovie(movies, preferredIds) {
  // Prefer a known-good poster for each genre instead of choosing by array index.
  for (const id of preferredIds) {
    const movie = movies.find((item) => Number(item?.id) === id);
    if (movie && poster(movie, 'w780')) return movie;
  }

  // Support both fallback records (`genre`) and live TMDB records (`genres`).
  const movie = movies.find((item) => {
    const names = item?.genres?.map((g) => g.name?.toLowerCase()) || [];
    return names.some(Boolean);
  });

  return movie || movies.find((item) => poster(item, 'w780')) || movies[0];
}

export default function GenreGrid({ movies = [] }) {
  return (
    <section className="section">
      <div className="section-head">
        <div>
          <span className="eyebrow">04 / DISCOVER</span>
          <h2>Explore Genres</h2>
        </div>
        <Link to="/genres">
          ALL GENRES <FiArrowUpRight />
        </Link>
      </div>

      <div className="genre-grid">
        {genres.map(([id, name, preferredIds], i) => {
          const matching = movies.filter((movie) => {
            const fallbackGenre = movie?.genre?.toLowerCase();
            const tmdbGenres = movie?.genres?.map((g) => g.name?.toLowerCase()) || [];
            const target = name === 'Sci-Fi' ? ['sci-fi', 'science fiction'] : [name.toLowerCase()];
            return target.includes(fallbackGenre) || target.some((value) => tmdbGenres.includes(value));
          });

          const movie = findGenreMovie(matching, preferredIds) || findGenreMovie(movies, preferredIds);

          return (
            <Link
              className="genre-tile"
              key={id}
              to={`/genre/${id}`}
              style={{ backgroundImage: `url(${poster(movie, 'w780')})` }}
              aria-label={`Explore ${name} movies`}
            >
              <div>
                <span>0{i + 1}</span>
                <h3>{name}</h3>
                <FiArrowUpRight />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
