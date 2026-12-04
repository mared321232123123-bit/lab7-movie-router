import MovieResults from '../components/MovieResults.jsx'
import useMovieSearch from '../useMovieSearch.js'

const popular = { query: 'Marvel' }

export default function HomePage() {
  const result = useMovieSearch(popular)

  return <section className="stack">
    <h1>Популярные фильмы</h1>
    <MovieResults result={result} />
  </section>
}
