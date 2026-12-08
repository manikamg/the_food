import { createFileRoute } from '@tanstack/react-router'
import Counters from '#/pages/Counters'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return <Counters />
}
