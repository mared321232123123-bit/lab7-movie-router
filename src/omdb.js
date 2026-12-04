const apiKey = import.meta.env.VITE_OMDB_API_KEY?.trim()

async function requestMovieData(parameters, signal) {
  if (!apiKey) throw new Error('Укажите ключ OMDb в файле .env (VITE_OMDB_API_KEY).')

  const url = new URL('https://www.omdbapi.com/')
  url.search = new URLSearchParams({ ...parameters, apikey: apiKey })

  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error('OMDb недоступен (HTTP ' + response.status + ').')

  let data
  try {
    data = await response.json()
  } catch (error) {
    if (signal.aborted) throw error
    throw new Error('OMDb вернул некорректный ответ.')
  }
  if (!data || typeof data !== 'object') throw new Error('OMDb вернул некорректный ответ.')
  return data
}

export async function searchMovies(query, signal) {
  const data = await requestMovieData({ s: query, type: 'movie' }, signal)
  if (data.Error === 'Movie not found!') return []

  if (data.Error === 'Too many results.') {
    const hasSearchableCharacters = /[\p{Script=Latin}0-9]/u.test(query)
    throw new Error(hasSearchableCharacters
      ? 'Слишком много результатов. Введите более точное название фильма.'
      : 'Попробуйте ввести название фильма латиницей, например The Matrix.')
  }
  if (data.Error) throw new Error(data.Error)
  if (!Array.isArray(data.Search)) throw new Error('В ответе OMDb нет списка фильмов.')
  return data.Search
}

export async function getMovie(id, signal) {
  const data = await requestMovieData({ i: id, plot: 'full' }, signal)
  if (data.Error) throw new Error(data.Error)
  if (!data.imdbID) throw new Error('В ответе OMDb нет данных фильма.')
  return data
}
