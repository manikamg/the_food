import { useState } from 'react'
import type { ReactNode } from 'react'
import { Provider } from 'react-redux'

import { makeStore } from '../../store/store'

interface StoreProviderProps {
  children: ReactNode
}

export default function StoreProvider({ children }: StoreProviderProps) {
  const [store] = useState(() => makeStore())

  return <Provider store={store}>{children}</Provider>
}
