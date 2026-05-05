import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { fetchMovieDetails, resetMovieDetails, selectMovieDetails } from '@/entities/movie'
import { useAppDispatch, useAppSelector } from '@/shared/lib/hooks'
import { MessageState, Spinner } from '@/shared/ui/status/StatusViews'
import { MovieDetailsView } from '@/widgets/movie-details'

export function MovieDetailsPage() {
  const { id } = useParams()
  const dispatch = useAppDispatch()
  const { item, status, error } = useAppSelector(selectMovieDetails)

  useEffect(() => {
    if (id) {
      dispatch(fetchMovieDetails(id))
    }

    return () => {
      dispatch(resetMovieDetails())
    }
  }, [dispatch, id])

  if (!id) {
    return (
      <MessageState
        text="В адресе страницы нет imdbID."
        title="Фильм не выбран"
      />
    )
  }

  if (status === 'loading') {
    return <Spinner />
  }

  if (status === 'error') {
    return (
      <MessageState
        text={error ?? 'Попробуйте вернуться к поиску.'}
        title="Не удалось загрузить фильм"
      />
    )
  }

  if (!item) {
    return null
  }

  return <MovieDetailsView movie={item} />
}
