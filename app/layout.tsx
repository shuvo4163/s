import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.REPLIT_DEV_DOMAIN ? `https://${process.env.REPLIT_DEV_DOMAIN}` : 'https://fastdownloader.com'),
  title: 'FastDownloader - Free YouTube, Facebook & Instagram Video Downloader',
  description: 'Download videos from YouTube, Facebook, Instagram instantly. Free, fast, and secure video downloader. No registration required. Support for HD, 4K quality.',
  keywords: 'youtube downloader, facebook video downloader, instagram downloader, video downloader, free video download, youtube to mp4, instagram reels download',
  authors: [{ name: 'FastDownloader' }],
  creator: 'FastDownloader',
  publisher: 'FastDownloader',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://fastdownloader.com',
    siteName: 'FastDownloader',
    title: 'FastDownloader - Free Video Downloader for YouTube, Facebook & Instagram',
    description: 'Download videos from YouTube, Facebook, Instagram instantly. Free, fast, and secure.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'FastDownloader - Video Downloader',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FastDownloader - Free Video Downloader',
    description: 'Download videos from YouTube, Facebook, Instagram instantly.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://fastdownloader.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#3b82f6" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}