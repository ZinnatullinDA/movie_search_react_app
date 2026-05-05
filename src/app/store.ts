import { configureStore } from '@reduxjs/toolkit'
import { favoriteMoviesReducer } from '@/entities/movie/model/favorite-movies-slice'
import { movieDetailsReducer } from '@/entities/movie/model/movie-details-slice'
import { movieSearchReducer } from '@/entities/movie/model/movie-search-slice'
import { saveToStorage } from '@/shared/lib/local-storage'

export const store = configureStore({
  reducer: {
    favoriteMovies: favoriteMoviesReducer,
    movieDetails: movieDetailsReducer,
    movieSearch: movieSearchReducer,
  },
})

store.subscribe(() => {
  saveToStorage('movie-search:favorites', store.getState().favoriteMovies.items)
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
