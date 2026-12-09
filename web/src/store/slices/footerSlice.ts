import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import api from '#/services/api'

export const fetchFooter = createAsyncThunk(
  'footer/fetchFooter',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/footer-settings')
      return response.data.data
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Unable to fetch footer settings.',
      )
    }
  },
)

interface FooterData {
  title: string
  subtitle: string
  tagline: string
  description: string
  fb_link: string
  insta_link: string
  yt_link: string
  wp_link: string
  address: string
  mobile: string
  email: string
  copywrite: string
}

interface FooterState {
  footerData: FooterData | null
  loading: boolean
}

const initialState: FooterState = {
  footerData: null,
  loading: false,
}

const footerSlice = createSlice({
  name: 'footer',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFooter.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchFooter.fulfilled, (state, action) => {
        state.footerData = action.payload
        state.loading = false
      })
      .addCase(fetchFooter.rejected, (state) => {
        state.loading = false
      })
  },
})

export default footerSlice.reducer
