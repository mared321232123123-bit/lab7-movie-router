import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import MovieResults from '../components/MovieResults.jsx'
import useMovieSearch from '../useMovieSearch.js'

function SearchForm({ query, loading, onSearch }) {
  const [draft, setDraft] = useState(query)

  function handleSubmit(event) {
    event.preventDefault()
    if (draft.trim() && !loading) onSearch(draft.trim())
  }

  return <form className="panel stack" role="search" onSubmit={handleSubmit}>
    <label htmlFor="query">Название фильма</label>
    <div className="row search-row">
      <input id="query" type="search" value={draft} onChange={event => setDraft(event.target.value)} />
      <button disabled={!draft.trim() || loading}>Найти</button>
    </div>
  </form>
}

export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  const [attempt, setAttempt] = useState(0)
  const query = params.get('q')?.trim() || ''
  const request = useMemo(() => query ? { query, attempt } : null, [query, attempt])
  const result = useMovieSearch(request)

  function handleSearch(title) {
    if (title === query) setAttempt(previous => previous + 1)
    else setParams({ q: title })
  }

  return <section className="stack">
    <h1>Поиск фильмов</h1>
    <SearchForm key={query} query={query} loading={result.status === 'loading'} onSearch={handleSearch} />
    <MovieResults result={result} />
  </section>
}
