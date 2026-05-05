import { selectFavoriteMovies } from '@/entities/movie'
import { useAppSelector } from '@/shared/lib/hooks'
import { MessageState } from '@/shared/ui/status/StatusViews'
import { MovieList } from '@/widgets/movie-list'
import styles from './FavoritesPage.module.css'

export function FavoritesPage() {
  const movies = useAppSelector(selectFavoriteMovies)

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>
        Избранное
      </h1>
      {movies.length > 0
        ? <MovieList movies={movies} />
        : (
            <MessageState
              text="Добавляйте фильмы из поиска или со страницы деталей."
              title="Пока пусто"
            />
          )}
    </section>
  )
}
