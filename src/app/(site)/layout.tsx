import type { Metadata } from 'next'
import { Unbounded } from 'next/font/google'

import { LinkedinCard } from '@/src/components/LinkedinCard'
import { NavBar } from '@/src/components/Navbar'

import '@/src/app/globals.css'

const unbounded = Unbounded({
  variable: '--font-unbounded',
  subsets: ['latin']
})

export const metadata: Metadata = {
  metadataBase: new URL('https://rafaelsilvaedu.com.br'),

  title: 'Rafael Silva',
  description: 'Professor e Palestrante',

  openGraph: {
    title: 'Rafael Silva',
    description: 'Professor e Palestrante',
    url: 'https://rafaelsilvaedu.com.br',
    siteName: 'Rafael Silva',
    images: [
      {
        url: '/assets/thumb.jpeg',
        width: 1200,
        height: 627,
        alt: 'Rafael Silva'
      }
    ],
    locale: 'pt_BR',
    type: 'website'
  }
}

export default function SiteLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang='pt-BR'
      data-theme='light'
      className={`${unbounded.variable} h-full antialiased overflow-x-hidden`}>
      <body className='min-h-full flex flex-col relative overflow-x-hidden'>
        <NavBar />

        {children}

        <LinkedinCard />
      </body>
    </html>
  )
}
