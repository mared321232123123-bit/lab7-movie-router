import { useEffect, useState } from 'react'
import { searchMovies } from './omdb.js'

export default function useMovieSearch(request) {
  const [result, setResult] = useState(null)

  useEffect(() => {
    if (!request) return
    const controller = new AbortController()

    searchMovies(request.query, controller.signal).then(movies => {
      if (!controller.signal.aborted) setResult({ request, status: 'success', movies })
    }).catch(error => {
      if (!controller.signal.aborted) setResult({ request, status: 'error', error: error.message })
    })

    return () => controller.abort()
  }, [request])

  if (!request) return { status: 'idle' }
  return result?.request === request ? result : { status: 'loading' }
}
