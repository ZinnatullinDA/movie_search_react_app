import type { MovieDetails } from '@/entities/movie'
import { FavoriteButton } from '@/features/favorite-movie'
import styles from './MovieDetailsView.module.css'

interface MovieDetailsViewProps {
  movie: MovieDetails
}

const fields = [
  ['Жанр', 'Genre'],
  ['Продолжительность', 'Runtime'],
  ['Режиссер', 'Director'],
  ['Актеры', 'Actors'],
  ['IMDb', 'imdbRating'],
  ['Награды', 'Awards'],
] as const

function valueOrDash(value: string) {
  return value && value !== 'N/A' ? value : 'Нет данных'
}

export function MovieDetailsView({ movie }: MovieDetailsViewProps) {
  const hasPoster = movie.Poster && movie.Poster !== 'N/A'

  return (
    <article className={styles.details}>
      <div className={styles.details__poster}>
        {hasPoster
          ? (
              <img
                alt={movie.Title}
                src={movie.Poster}
              />
            )
          : (
              <div className={styles.details__posterFallback}>
                Постер недоступен
              </div>
            )}
      </div>

      <div className={styles.details__content}>
        <div>
          <h1 className={styles.details__title}>
            {movie.Title}
          </h1>
          <p className={styles.details__meta}>
            <span>
              {movie.Year}
            </span>
            <span>
              {movie.Rated}
            </span>
            <span>
              {movie.Type}
            </span>
          </p>
        </div>

        <FavoriteButton movie={movie} />

        <p className={styles.details__plot}>
          {valueOrDash(movie.Plot)}
        </p>

        <dl className={styles.details__facts}>
          {fields.map(([label, key]) => (
            <div
              className={styles.details__fact}
              key={key}
            >
              <dt>
                {label}
              </dt>
              <dd>
                {valueOrDash(movie[key])}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  )
}
