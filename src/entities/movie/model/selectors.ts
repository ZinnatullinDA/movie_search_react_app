import type { RootState } from '@/app/store'

export const selectMovieSearch = (state: RootState) => state.movieSearch
export const selectMovieDetails = (state: RootState) => state.movieDetails
