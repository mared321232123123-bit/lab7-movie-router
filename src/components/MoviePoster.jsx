export default function MoviePoster({ movie }) {
  const placeholder = import.meta.env.BASE_URL + 'no-poster.svg'
  const source = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : placeholder

  return <img className="movie-poster" src={source} alt={'Постер фильма «' + movie.Title + '»'}
    onError={event => {
      if (event.currentTarget.getAttribute('src') !== placeholder) event.currentTarget.src = placeholder
    }} />
}
