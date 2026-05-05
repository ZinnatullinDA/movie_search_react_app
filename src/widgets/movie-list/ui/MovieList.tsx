import type { MovieSearchResult } from '@/entities/movie'
import { FavoriteButton } from '@/features/favorite-movie'
import { MovieCard } from '@/shared/ui/movie-card/MovieCard'
import styles from './MovieList.module.css'

interface MovieListProps {
  movies: MovieSearchResult[]
}

export function MovieList({ movies }: MovieListProps) {
  return (
    <div className={styles.grid}>
      {movies.map(movie => (
        <MovieCard
          actions={<FavoriteButton movie={movie} />}
          key={movie.imdbID}
          movie={movie}
        />
      ))}
    </div>
  )
}

export function MovieListSkeleton() {
  return (
    <div className={styles.grid}>
      {Array.from({ length: 30 }, (_, index) => (
        <div
          className={styles.skeleton}
          key={index}
        />
      ))}
    </div>
  )
}
