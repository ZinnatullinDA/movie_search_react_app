import type { MovieSearchResult } from '../types/movie'
import type { RequestStatus } from '@/shared/model/request-status'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { searchMovies } from '../api/movie-api'

const MOVIES_PER_PAGE = 10
const PAGES_PER_BATCH = 3

interface MovieBatch {
  items: MovieSearchResult[]
  pagesLoaded: number
  query: string
  startPage: number
  totalResults: number
}

interface MovieSearchState {
  error: string | null
  hasMore: boolean
  items: MovieSearchResult[]
  nextPage: number
  paginationError: string | null
  paginationStatus: RequestStatus
  query: string
  status: RequestStatus
  totalResults: number
}

const initialState: MovieSearchState = {
  error: null,
  hasMore: false,
  items: [],
  nextPage: 1,
  paginationError: null,
  paginationStatus: 'idle',
  query: '',
  status: 'idle',
  totalResults: 0,
}

async function loadMovieBatch(query: string, startPage: number): Promise<MovieBatch> {
  const responses = []

  for (let page = startPage; page < startPage + PAGES_PER_BATCH; page += 1) {
    const response = await searchMovies(query, page)
    responses.push(response)

    const totalResults = Number(response.totalResults ?? 0)
    const loadedCount = (page - startPage + 1) * MOVIES_PER_PAGE

    if (startPage * MOVIES_PER_PAGE + loadedCount - MOVIES_PER_PAGE >= totalResults) {
      break
    }
  }

  return {
    items: responses.flatMap((response) => response.Search ?? []),
    pagesLoaded: responses.length,
    query,
    startPage,
    totalResults: Number(responses[0]?.totalResults ?? 0),
  }
}

export const fetchMovies = createAsyncThunk<MovieBatch, string, { rejectValue: string }>(
  'movieSearch/fetchMovies',
  async (query, { rejectWithValue }) => {
    try {
      return await loadMovieBatch(query, 1)
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Ошибка поиска фильмов')
    }
  },
)

export const fetchMoreMovies = createAsyncThunk<MovieBatch, void, { rejectValue: string; state: { movieSearch: MovieSearchState } }>(
  'movieSearch/fetchMoreMovies',
  async (_, { getState, rejectWithValue }) => {
    const { nextPage, query } = getState().movieSearch

    try {
      return await loadMovieBatch(query, nextPage)
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Ошибка загрузки фильмов')
    }
  },
  {
    condition: (_, { getState }) => {
      const { hasMore, paginationStatus, query, status } = getState().movieSearch
      return Boolean(query) && hasMore && paginationStatus !== 'loading' && status === 'success'
    },
  },
)

function mergeMovies(currentItems: MovieSearchResult[], nextItems: MovieSearchResult[]) {
  const movieMap = new Map(currentItems.map((movie) => [movie.imdbID, movie]))

  nextItems.forEach((movie) => {
    movieMap.set(movie.imdbID, movie)
  })

  return Array.from(movieMap.values())
}

function hasMorePages(nextPage: number, totalResults: number) {
  return nextPage <= Math.ceil(totalResults / MOVIES_PER_PAGE)
}

const movieSearchSlice = createSlice({
  name: 'movieSearch',
  initialState,
  reducers: {
    clearSearch(state) {
      state.error = null
      state.hasMore = false
      state.items = []
      state.nextPage = 1
      state.paginationError = null
      state.paginationStatus = 'idle'
      state.query = ''
      state.status = 'idle'
      state.totalResults = 0
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state, action) => {
        state.error = null
        state.hasMore = false
        state.items = []
        state.nextPage = 1
        state.paginationError = null
        state.paginationStatus = 'idle'
        state.query = action.meta.arg
        state.status = 'loading'
        state.totalResults = 0
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.items = action.payload.items
        state.nextPage = action.payload.startPage + action.payload.pagesLoaded
        state.status = 'success'
        state.totalResults = action.payload.totalResults
        state.hasMore = hasMorePages(state.nextPage, state.totalResults)
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.error = action.payload ?? 'Ошибка сети'
        state.hasMore = false
        state.items = []
        state.nextPage = 1
        state.paginationStatus = 'idle'
        state.status = 'error'
        state.totalResults = 0
      })
      .addCase(fetchMoreMovies.pending, (state) => {
        state.paginationError = null
        state.paginationStatus = 'loading'
      })
      .addCase(fetchMoreMovies.fulfilled, (state, action) => {
        state.items = mergeMovies(state.items, action.payload.items)
        state.nextPage = action.payload.startPage + action.payload.pagesLoaded
        state.paginationStatus = 'success'
        state.totalResults = action.payload.totalResults
        state.hasMore = hasMorePages(state.nextPage, state.totalResults)
      })
      .addCase(fetchMoreMovies.rejected, (state, action) => {
        state.paginationError = action.payload ?? 'Ошибка сети'
        state.paginationStatus = 'error'
      })
  },
})

export const { clearSearch } = movieSearchSlice.actions
export const movieSearchReducer = movieSearchSlice.reducer
