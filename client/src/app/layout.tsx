import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Geist, Geist_Mono } from 'next/font/google'
import { ProfileThemeProvider } from '@/components/providers/ProfileThemeProvider'
import { ScrollChrome } from '@/components/ScrollChrome'
import { VisitBeacon } from '@/components/VisitBeacon'
import { JsonLd } from '@/components/JsonLd'
import { getSiteUrl } from '@/lib/site'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Ayomide Akintan | Emmy_Akintz',
    template: '%s | Emmy_Akintz',
  },
  description:
    'Ayomide Akintan (Emmy_Akintz) — Software Engineer, Musician, and Podcast Host. Explore software projects, music, and The Emmy Akintz Show.',
  keywords: [
    'Ayomide Akintan',
    'Emmy Akintz',
    'Software Engineer',
    'React Native',
    'Next.js',
    'Musician',
    'Podcast',
  ],
  authors: [{ name: 'Ayomide Emmanuel Akintan', url: siteUrl }],
  creator: 'Ayomide Emmanuel Akintan',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Ayomide Akintan | Emmy_Akintz',
    description:
      'Software Engineer • Musician • Podcast Host. Pick an interest and explore Emmy’s worlds.',
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Emmy_Akintz',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ayomide Akintan | Emmy_Akintz',
    description: 'Software Engineer • Musician • Podcast Host',
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: '/logos/software.png', type: 'image/png' }],
    apple: [{ url: '/logos/software.png', type: 'image/png' }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html
      lang="en"
      data-profile="software"
      data-mode="dark"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--text)]">
        <JsonLd />
        <ProfileThemeProvider>
          <VisitBeacon />
          <ScrollChrome />
          {children}
        </ProfileThemeProvider>
      </body>
    </html>
  )
}
