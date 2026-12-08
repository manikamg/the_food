import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import api from '#/services/api'
import type { Counter } from '#/types/counter'

interface ApiResponse<T> {
  success: boolean
  error: boolean
  message: string
  data: T
}

interface CountersState {
  counters: Counter[]
  selectedCounter: Counter | null
  loading: boolean
  error: string | null
}

const initialState: CountersState = {
  counters: [],
  selectedCounter: null,
  loading: false,
  error: null,
}

// Fetch all counters
export const fetchCounters = createAsyncThunk<
  Counter[],
  void,
  { rejectValue: string }
>('counters/fetchCounters', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get<ApiResponse<Counter[]>>('/counters')

    return response.data.data
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message || 'Unable to fetch counters.',
    )
  }
})

const countersSlice = createSlice({
  name: 'counters',
  initialState,

  reducers: {
    clearSelectedCounter: (state) => {
      state.selectedCounter = null
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchCounters.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCounters.fulfilled, (state, action) => {
        state.loading = false
        state.counters = action.payload
      })
      .addCase(fetchCounters.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Something went wrong.'
      })
  },
})

export const { clearSelectedCounter } = countersSlice.actions

export default countersSlice.reducer
