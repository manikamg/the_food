import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import api from '#/services/api'

export const fetchHome = createAsyncThunk(
  'home/fetchHome',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/home-settings')
      return response.data.data
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Unable to fetch footer settings.',
      )
    }
  },
)

interface HomeData {
  image: string
  eyebrow: string
  title_top: string
  title_center: string
  title_highlight: string
  title_end: string
  description: string
  counter_head_description: string
  counter_footer_title: string
}

interface FooterState {
  homeData: HomeData | null
  hLoading: boolean
}

const initialState: FooterState = {
  homeData: null,
  hLoading: false,
}

const footerSlice = createSlice({
  name: 'footer',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHome.pending, (state) => {
        state.hLoading = true
      })
      .addCase(fetchHome.fulfilled, (state, action) => {
        state.homeData = action.payload
        state.hLoading = false
      })
      .addCase(fetchHome.rejected, (state) => {
        state.hLoading = false
      })
  },
})

export default footerSlice.reducer
