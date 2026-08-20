import { Link } from 'react-router-dom';
import { collections } from '../data/collections';
import { fallbackMovies } from '../data/fallbackMovies';
import { poster } from '../utils/image';

export default function Collections() {
  return (
    <main className="page">
      <div className="page-head">
        <span className="eyebrow">FRAME / CURATED</span>
        <h1>Collections</h1>
        <p>Editorial shelves for nights when you know the feeling, not the title.</p>
      </div>
      <div className="collections">
        {collections.map(([name, desc, movieId], i) => {
          const movie = fallbackMovies.find((item) => item.id === movieId);
          const image = poster(movie, 'w780');
          return (
            <Link to="/movies" className="collection" key={name}
              style={{ backgroundImage: image ? `url(${image})` : undefined }}
              aria-label={`${name} collection`}>
              <span>0{i + 1}</span>
              <div><h2>{name}</h2><p>{desc}</p></div>
              <b>↗</b>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
