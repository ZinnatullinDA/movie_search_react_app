import type { MovieDetails } from '../types/movie'
import type { RequestStatus } from '@/shared/model/request-status'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getMovieById } from '../api/movie-api'

interface MovieDetailsState {
  error: string | null
  item: MovieDetails | null
  status: RequestStatus
}

const initialState: MovieDetailsState = {
  error: null,
  item: null,
  status: 'idle',
}

export const fetchMovieDetails = createAsyncThunk<MovieDetails, string, { rejectValue: string }>(
  'movieDetails/fetchMovieDetails',
  async (id, { rejectWithValue }) => {
    try {
      return await getMovieById(id)
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Ошибка загрузки фильма')
    }
  },
)

const movieDetailsSlice = createSlice({
  name: 'movieDetails',
  initialState,
  reducers: {
    resetMovieDetails(state) {
      state.error = null
      state.item = null
      state.status = 'idle'
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovieDetails.pending, (state) => {
        state.error = null
        state.status = 'loading'
      })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.item = action.payload
        state.status = 'success'
      })
      .addCase(fetchMovieDetails.rejected, (state, action) => {
        state.error = action.payload ?? 'Ошибка сети'
        state.item = null
        state.status = 'error'
      })
  },
})

export const { resetMovieDetails } = movieDetailsSlice.actions
export const movieDetailsReducer = movieDetailsSlice.reducer
