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

// Fetch individual menu item details
export const fetchMenuItemById = createAsyncThunk<
  MenuItem,
  { counterId: string; itemId: string },
  { rejectValue: string }
>(
  'menuItems/fetchMenuItemById',
  async ({ counterId, itemId }, { rejectWithValue }) => {
    try {
      const response = await api.get<ApiResponse<MenuItem>>(
        `/counters/${counterId}/menu-items/${itemId}`,
      )

      return response.data.data
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Unable to fetch item details.',
      )
    }
  },
)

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

      .addCase(fetchMenuItemById.pending, (state) => {
        state.detailLoading = true
        state.error = null
      })
      .addCase(fetchMenuItemById.fulfilled, (state, action) => {
        state.detailLoading = false
        state.selectedItem = action.payload
      })
      .addCase(fetchMenuItemById.rejected, (state, action) => {
        state.detailLoading = false
        state.error = action.payload || 'Something went wrong.'
      })
  },
})

export const { clearMenuItems, clearSelectedItem } = menuItemsSlice.actions

export default menuItemsSlice.reducer
