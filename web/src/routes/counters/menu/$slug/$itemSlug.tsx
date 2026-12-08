import { createFileRoute } from '@tanstack/react-router'
import MenuItemDetail from '#/pages/MenuItemDetails'

export const Route = createFileRoute('/counters/menu/$slug/$itemSlug')({
  component: () => {
    const { slug, itemSlug } = Route.useParams()
    return <MenuItemDetail slug={slug} itemSlug={itemSlug} />
  },
})
