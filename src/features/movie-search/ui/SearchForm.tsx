import type { FormEvent } from 'react'
import { useEffect, useState } from 'react'
import { fetchMovies } from '@/entities/movie'
import { DEFAULT_MOVIE_QUERY } from '@/shared/config/app'
import { useAppDispatch } from '@/shared/lib/hooks'
import { useDebounce } from '@/shared/lib/use-debounce'
import styles from './SearchForm.module.css'

export function SearchForm() {
  const dispatch = useAppDispatch()
  const [query, setQuery] = useState(DEFAULT_MOVIE_QUERY)
  const debouncedQuery = useDebounce(query.trim(), 550)

  useEffect(() => {
    if (debouncedQuery.length >= 3) {
      dispatch(fetchMovies(debouncedQuery))
    }
  }, [debouncedQuery, dispatch])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedQuery = query.trim()

    if (trimmedQuery) {
      dispatch(fetchMovies(trimmedQuery))
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
    >
      <input
        className={styles.form__input}
        onChange={event => setQuery(event.target.value)}
        placeholder="Например: Batman, Matrix, Inception"
        type="search"
        value={query}
      />
      <button
        className={styles.form__button}
        disabled={!query.trim()}
        type="submit"
      >
        Найти
      </button>
    </form>
  )
}
