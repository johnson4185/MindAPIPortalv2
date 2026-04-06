import type { Metadata } from 'next'
import './globals.css'
import { Figtree, JetBrains_Mono } from 'next/font/google'
import { Providers } from '@/components/Providers'
import { AppShell } from '@/components/layout/AppShell'

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-figtree',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'MindAPI — API Management Portal',
  description: 'Internal API Management Portal on top of Kong Gateway',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`h-full antialiased ${figtree.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-full flex flex-col">
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  )
}
