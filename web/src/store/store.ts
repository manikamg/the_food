import { configureStore } from '@reduxjs/toolkit'

import countersReducer from './slices/countersSlice'
import menuItemsReducer from './slices/menuItemsSlice'

export const makeStore = () => {
  return configureStore({
    reducer: {
      counters: countersReducer,
      menuItems: menuItemsReducer,
    },
  })
}

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
