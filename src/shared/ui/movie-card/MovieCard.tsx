import type { MovieSearchResult } from '@/entities/movie'
import { Link } from 'react-router-dom'
import { getMovieDetailsRoute } from '@/shared/config/routes'
import styles from './MovieCard.module.css'

interface MovieCardProps {
  actions?: React.ReactNode
  movie: MovieSearchResult
}

export function MovieCard({ movie, actions }: MovieCardProps) {
  const hasPoster = movie.Poster && movie.Poster !== 'N/A'

  return (
    <article className={styles.card}>
      <Link to={getMovieDetailsRoute(movie.imdbID)}>
        {hasPoster
          ? (
              <img
                alt={movie.Title}
                className={styles.card__poster}
                src={movie.Poster}
              />
            )
          : (
              <div className={styles.card__posterFallback}>
                Постер недоступен
              </div>
            )}
      </Link>
      <div className={styles.card__body}>
        <Link to={getMovieDetailsRoute(movie.imdbID)}>
          <h3 className={styles.card__title}>
            {movie.Title}
          </h3>
        </Link>
        <p className={styles.card__meta}>
          <span>
            {movie.Year}
          </span>
          <span>
            {movie.Type}
          </span>
        </p>
        {actions}
      </div>
    </article>
  )
}
