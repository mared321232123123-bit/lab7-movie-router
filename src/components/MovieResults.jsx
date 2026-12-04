import MovieCard from './MovieCard.jsx'

export default function MovieResults({ result }) {
  if (result.status === 'idle') return <p>Введите название фильма и нажмите «Найти».</p>
  if (result.status === 'loading') return <p role="status">Загрузка…</p>
  if (result.status === 'error') return <p className="error" role="alert">Ошибка: {result.error}</p>
  if (!result.movies.length) return <p role="status">Ничего не найдено по вашему запросу.</p>

  return <div className="grid">
    {result.movies.map(movie => <MovieCard key={movie.imdbID} movie={movie} />)}
  </div>
}
