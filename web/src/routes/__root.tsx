import {
  HeadContent,
  Scripts,
  createRootRoute,
  Outlet,
} from '@tanstack/react-router'

import Navbar from '#/components/Navbar'
import Footer from '#/components/Footer'

import appCss from '../styles.css?url'

import StoreProvider from '#/components/providers/StoreProvider'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'The Food',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
})

// function RootDocument({ children }: { children: React.ReactNode }) {
function RootDocument() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <StoreProvider>
          <Navbar />
          <Outlet />
          <Footer />
        </StoreProvider>

        <Scripts />
      </body>
    </html>
  )
}
