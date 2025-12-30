import { Playfair_Display, Inter } from 'next/font/google'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-serif',
  weight: ['400', '500', '600'],
})

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
  weight: ['300', '400', '500'],
})

export const metadata = {
    metadataBase: new URL('https://eleganti.in'),
  title: {
    default: 'Eleganti | Luxury Interior Design Studio',
    template: '%s | Eleganti'
  },
  description: 'Award-winning interior design studio crafting timeless, refined spaces. Residential, commercial, and turnkey solutions.',
  keywords: ['interior design', 'luxury interiors', 'residential design', 'commercial design', 'turnkey projects'],
  authors: [{ name: 'Eleganti' }],
  creator: 'Eleganti',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://eleganti.in',
    siteName: 'Eleganti',
    title: 'Eleganti | Luxury Interior Design Studio',
    description: 'Award-winning interior design studio crafting timeless, refined spaces.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Eleganti Interior Design',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eleganti | Luxury Interior Design Studio',
    description: 'Award-winning interior design studio crafting timeless, refined spaces.',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#FAF9F7" />
      </head>
      <body>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}