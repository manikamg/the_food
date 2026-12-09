import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import api from '../../services/api'
import type { MenuItem } from '../../types/menuItem'

interface ApiResponse<T> {
  success: boolean
  error: boolean
  message: string
  data: T
}

interface MenuItemsState {
  menuItems: MenuItem[]
  selectedItem: MenuItem | null
  loading: boolean
  detailLoading: boolean
  error: string | null
}

const initialState: MenuItemsState = {
  menuItems: [],
  selectedItem: null,
  loading: false,
  detailLoading: false,
  error: null,
}

// Fetch menu items of a counter
export const fetchMenuItems = createAsyncThunk<
  MenuItem[],
  string,
  { rejectValue: string }
>('menuItems/fetchMenuItems', async (counterId, { rejectWithValue }) => {
  try {
    const response = await api.get<ApiResponse<MenuItem[]>>(
      `/counters/${counterId}/menu-items`,
    )

    return response.data.data
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message || 'Unable to fetch menu items.',
    )
  }
})

const menuItemsSlice = createSlice({
  name: 'menuItems',
  initialState,

  reducers: {
    clearMenuItems: (state) => {
      state.menuItems = []
      state.selectedItem = null
      state.error = null
    },

    clearSelectedItem: (state) => {
      state.selectedItem = null
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchMenuItems.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchMenuItems.fulfilled, (state, action) => {
        state.loading = false
        state.menuItems = action.payload
      })
      .addCase(fetchMenuItems.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Something went wrong.'
      })
  },
})

export const { clearMenuItems, clearSelectedItem } = menuItemsSlice.actions

export default menuItemsSlice.reducer
