import { createFileRoute } from '@tanstack/react-router'
import CounterMenu from '#/pages/Menu'

export const Route = createFileRoute('/counters/menu/$slug/')({
  component: () => {
    const { slug } = Route.useParams()
    return <CounterMenu slug={slug} />
  },
})
