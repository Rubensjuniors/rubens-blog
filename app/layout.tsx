import { Geist, Fraunces } from 'next/font/google'

import '../client/shared/styles/globals.css'
import { ThemeProvider } from '@/client/shared/context/theme-provider'
import { cn } from '@/client/shared/lib/utils'
import { Structor } from '@/client/modules/structor'
import { Metadata } from 'next'
import { siteConfig } from '@/client/config/siteConfig'

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' })
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-display', axes: ['SOFT', 'WONK'] })

export const metadata: Metadata = {
  title: {
    template: '%s | Rubens Junio',
    default: 'Rubens Junio'
  },
  icons: [{ rel: 'icon', url: '/assets/icons/Favicons.svg' }],
  description: siteConfig.subtitle,
  authors: [{ name: 'Rubens Junio' }]
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn('antialiased', 'font-sans', geist.variable, fraunces.variable)}
    >
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>
          <Structor>{children}</Structor>
        </ThemeProvider>
      </body>
    </html>
  )
}
