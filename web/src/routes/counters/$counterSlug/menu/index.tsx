import { createFileRoute } from '@tanstack/react-router'
import CounterMenu from '#/pages/Menu'

export const Route = createFileRoute('/counters/$counterSlug/menu/')({
  component: () => {
    return <CounterMenu />
  },
})
