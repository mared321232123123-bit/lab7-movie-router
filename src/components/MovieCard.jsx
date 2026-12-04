import { Link } from 'react-router-dom'
import MoviePoster from './MoviePoster.jsx'

export default function MovieCard({ movie }) {
  return <article className="card">
    <Link to={'/movie/' + movie.imdbID} state={{ movie }}>
      <MoviePoster movie={movie} />
      <h2>{movie.Title}</h2>
    </Link>
    <p><strong>Год</strong> {movie.Year}</p>
  </article>
}
