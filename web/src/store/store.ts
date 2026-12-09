import { configureStore } from '@reduxjs/toolkit'

import countersReducer from './slices/countersSlice'
import menuItemsReducer from './slices/menuItemsSlice'
import homeReducer from './slices/homeSlice'
import footerReducer from './slices/footerSlice'

export const makeStore = () => {
  return configureStore({
    reducer: {
      counters: countersReducer,
      menuItems: menuItemsReducer,
      footerReducer: footerReducer,
      home: homeReducer,
    },
  })
}

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
