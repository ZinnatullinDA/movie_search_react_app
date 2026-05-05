import type { PayloadAction } from '@reduxjs/toolkit'
import type { MovieDetails, MovieSearchResult } from '../types/movie'
import type { RootState } from '@/app/store'
import { createSlice } from '@reduxjs/toolkit'
import { loadFromStorage } from '@/shared/lib/local-storage'

type FavoriteMovie = MovieSearchResult

interface FavoriteMoviesState {
  items: FavoriteMovie[]
}

const initialState: FavoriteMoviesState = {
  items: loadFromStorage<FavoriteMovie[]>('movie-search:favorites', []),
}

function toFavoriteMovie(movie: MovieSearchResult | MovieDetails): FavoriteMovie {
  return {
    imdbID: movie.imdbID,
    Poster: movie.Poster,
    Title: movie.Title,
    Type: movie.Type,
    Year: movie.Year,
  }
}

const favoriteMoviesSlice = createSlice({
  name: 'favoriteMovies',
  initialState,
  reducers: {
    removeFavorite(state, action: PayloadAction<string>) {
      state.items = state.items.filter((movie) => movie.imdbID !== action.payload)
    },
    toggleFavorite(state, action: PayloadAction<MovieSearchResult | MovieDetails>) {
      const movie = toFavoriteMovie(action.payload)
      const existingIndex = state.items.findIndex((item) => item.imdbID === movie.imdbID)

      if (existingIndex >= 0) {
        state.items.splice(existingIndex, 1)
        return
      }

      state.items.unshift(movie)
    },
  },
})

export const { removeFavorite, toggleFavorite } = favoriteMoviesSlice.actions
export const favoriteMoviesReducer = favoriteMoviesSlice.reducer
export const selectFavoriteMovies = (state: RootState) => state.favoriteMovies.items
export function selectIsFavorite(id: string) {
  return (state: RootState) => state.favoriteMovies.items.some((movie) => movie.imdbID === id)
}
