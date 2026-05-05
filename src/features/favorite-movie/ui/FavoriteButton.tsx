import type { MovieDetails, MovieSearchResult } from '@/entities/movie'
import { selectIsFavorite, toggleFavorite } from '@/entities/movie'
import { useAppDispatch, useAppSelector } from '@/shared/lib/hooks'
import styles from './FavoriteButton.module.css'

interface FavoriteButtonProps {
  movie: MovieDetails | MovieSearchResult
}

export function FavoriteButton({ movie }: FavoriteButtonProps) {
  const dispatch = useAppDispatch()
  const isFavorite = useAppSelector(selectIsFavorite(movie.imdbID))

  return (
    <button
      className={`${styles.button} ${isFavorite ? styles['button--active'] : ''}`}
      onClick={() => dispatch(toggleFavorite(movie))}
      type="button"
    >
      {isFavorite ? 'Удалить из избранного' : 'В избранное'}
    </button>
  )
}
