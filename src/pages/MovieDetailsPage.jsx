import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import MoviePoster from '../components/MoviePoster.jsx'
import { getMovie } from '../omdb.js'

function MovieDetails({ id, preview }) {
  const [result, setResult] = useState(null)
  const movie = result?.movie || preview
  const fields = [
    ['Год', movie?.Year],
    ['Жанр', movie?.Genre],
    ['Режиссёр', movie?.Director],
    ['В ролях', movie?.Actors],
    ['Рейтинг IMDb', movie?.imdbRating],
  ].filter(([, value]) => value && value !== 'N/A')

  useEffect(() => {
    const controller = new AbortController()

    getMovie(id, controller.signal).then(movie => {
      if (!controller.signal.aborted) setResult({ movie })
    }).catch(error => {
      if (!controller.signal.aborted) setResult({ error: error.message })
    })

    return () => controller.abort()
  }, [id])

  return <>
    <h1>{movie?.Title || 'Информация о фильме'}</h1>
    {!result && <p role="status">Загрузка…</p>}
    {result?.error && <p className="error" role="alert">Ошибка: {result.error}</p>}
    {movie && <article className="card movie-details">
      <MoviePoster movie={movie} />
      <div>
        <dl>{fields.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
        {result?.movie && <p>{movie.Plot && movie.Plot !== 'N/A' ? movie.Plot : 'Описание недоступно.'}</p>}
      </div>
    </article>}
  </>
}

export default function MovieDetailsPage() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const preview = location.state?.movie?.imdbID === id ? location.state.movie : null

  return <section className="stack">
    <div><button onClick={() => preview ? navigate(-1) : navigate('/search', { replace: true })}>Назад</button></div>
    <MovieDetails key={id} id={id} preview={preview} />
  </section>
}
