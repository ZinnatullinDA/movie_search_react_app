import type { MovieDetails, SearchResponse } from '../types/movie'
import { makeRequest } from '@/shared/api/make-request'
import { OMDB_API_KEY } from '@/shared/config/app'
import { OMDB_ENDPOINT } from '../config/endpoints'

export async function searchMovies(query: string, page = 1) {
  const response = await makeRequest<SearchResponse>({
    url: OMDB_ENDPOINT,
    params: {
      apikey: OMDB_API_KEY,
      page,
      s: query,
    },
  })

  if (response.Response === 'False') {
    throw new Error(response.Error ?? 'Фильмы не найдены')
  }

  return response
}

export async function getMovieById(id: string) {
  const response = await makeRequest<MovieDetails>({
    url: OMDB_ENDPOINT,
    params: {
      apikey: OMDB_API_KEY,
      i: id,
      plot: 'full',
    },
  })

  if (response.Response === 'False') {
    throw new Error('Фильм не найден')
  }

  return response
}
