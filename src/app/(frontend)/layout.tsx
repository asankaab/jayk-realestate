import React from 'react'
import Navbar from './components/Navbar'
import { WatchlistProvider } from './components/WatchlistProvider'
import './styles/main.css'
import { Albert_Sans } from 'next/font/google'
import RouteFooter from './components/RouteFooter'
import { ClerkProvider } from '@clerk/nextjs'
import { FadeInOnView } from './components/FadeInOnView'

const albertSans = Albert_Sans({ subsets: ['latin'], weight: '400' })

export const metadata = {
  description: 'Buy, sell, rent properties',
  title: 'Jayk Real Estate',
  icons: {
    icon: '/favicon.ico',
  },
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  const disableDevelopmentMode =
    process.env.NEXT_PUBLIC_DISABLE_CLERK_DEV_MODE == 'true' ? true : false

  return (
    <ClerkProvider
      appearance={{
        options: {
          unsafe_disableDevelopmentModeWarnings: disableDevelopmentMode,
        },
        variables: {
          colorRing: '#DEDEDE',
        },
      }}
    >
      <html lang="en">
        <body className={albertSans.className}>
          <noscript>
            <style>{`main :is(h1,h2,h3,h4,h5,h6,p,a,span,li,label,button,small,strong,em,blockquote){opacity:1!important;transform:none!important}`}</style>
          </noscript>
          <WatchlistProvider>
            <Navbar />
            <main>
              <FadeInOnView />
              {children}
            </main>
            <RouteFooter />
          </WatchlistProvider>
        </body>
      </html>
    </ClerkProvider>
  )
}
