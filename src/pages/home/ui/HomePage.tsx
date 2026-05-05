import { useEffect, useRef } from 'react'
import { fetchMoreMovies, selectMovieSearch } from '@/entities/movie'
import { SearchForm } from '@/features/movie-search'
import { useAppDispatch, useAppSelector } from '@/shared/lib/hooks'
import { MessageState, Spinner } from '@/shared/ui/status/StatusViews'
import { MovieList, MovieListSkeleton } from '@/widgets/movie-list'
import styles from './HomePage.module.css'

export function HomePage() {
  const dispatch = useAppDispatch()
  const sentinelRef = useRef<HTMLDivElement | null>(null)
  const { error, hasMore, items, paginationError, paginationStatus, query, status, totalResults }
    = useAppSelector(selectMovieSearch)

  useEffect(() => {
    const sentinel = sentinelRef.current

    if (!sentinel) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries

        if (entry?.isIntersecting && hasMore && paginationStatus !== 'loading') {
          dispatch(fetchMoreMovies())
        }
      },
      {
        rootMargin: '400px 0px',
      },
    )

    observer.observe(sentinel)

    return () => {
      observer.disconnect()
    }
  }, [dispatch, hasMore, paginationStatus])

  return (
    <section className={styles.page}>
      <div className={styles.hero}>
        <h1 className={styles.hero__title}>
          Поиск фильмов
        </h1>
        <p className={styles.hero__text}>
          Найдите фильмы, сериалы и эпизоды в базе OMDb, откройте подробности и сохраните понравившееся в избранное.
        </p>
      </div>

      <SearchForm />

      {status === 'loading' ? <MovieListSkeleton /> : null}

      {status === 'error'
        ? (
            <MessageState
              text={error ?? 'Попробуйте изменить запрос или повторить позже.'}
              title={error === 'Movie not found!' ? 'Фильмы не найдены' : 'Не удалось выполнить поиск'}
            />
          )
        : null}

      {status === 'success' && items.length === 0
        ? (
            <MessageState
              text="Попробуйте другое название."
              title="Фильмы не найдены"
            />
          )
        : null}

      {status === 'success' && items.length > 0
        ? (
            <>
              <p className={styles.summary}>
                По запросу:
                {' '}
                {query}
                . Показано:
                {' '}
                {items.length}
                {' '}
                из
                {' '}
                {totalResults}
              </p>
              <MovieList movies={items} />
              {paginationStatus === 'loading'
                ? (
                    <div className={styles.loader}>
                      <Spinner />
                    </div>
                  )
                : null}
              {paginationStatus === 'error'
                ? (
                    <MessageState
                      text={paginationError ?? 'Прокрутите страницу еще раз или повторите поиск.'}
                      title="Не удалось догрузить фильмы"
                    />
                  )
                : null}
              {hasMore
                ? (
                    <div
                      className={styles.sentinel}
                      ref={sentinelRef}
                    />
                  )
                : null}
            </>
          )
        : null}
    </section>
  )
}
