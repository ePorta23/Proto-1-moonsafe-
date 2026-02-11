import './globals.css'
import type { Metadata, Viewport } from 'next'
import { Providers } from '@/components/Providers'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL('https://moonsafe.app'),
  title: {
    default: 'MoonSafe - Trade Memecoins Safely',
    template: '%s | MoonSafe'
  },
  description: 'Stop losing money to rugs and emotional decisions. AI-powered exit strategies and insider detection for Solana memecoin traders.',
  keywords: [
    'memecoin',
    'solana',
    'trading',
    'crypto',
    'defi',
    'pump.fun',
    'exit strategy',
    'rug pull detection',
    'insider trading',
    'whale tracking',
    'solana trading tools'
  ],
  authors: [{ name: 'MoonSafe Team' }],
  creator: 'MoonSafe',
  publisher: 'MoonSafe',
  
  // Open Graph - Para compartir en redes y Product Hunt
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://moonsafe.app',
    siteName: 'MoonSafe',
    title: 'MoonSafe - Trade Memecoins Like a Whale',
    description: 'AI-powered exit strategies and insider detection. Know exactly when to sell and which tokens to avoid.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'MoonSafe - Trade Memecoins Safely',
      },
    ],
  },
  
  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'MoonSafe - Trade Memecoins Like a Whale',
    description: 'AI-powered exit strategies and insider detection for Solana traders.',
    images: ['/og-image.png'],
    creator: '@moonsafeapp',
  },
  
  // App específico
  applicationName: 'MoonSafe',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'MoonSafe',
  },
  
  // PWA
  manifest: '/manifest.json',
  
  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  
  // Verificación
  verification: {
    google: 'tu-codigo-de-verificacion',
  },
  
  // Otros
  category: 'finance',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preconnect para performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        
        {/* PWA */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        
        {/* Product Hunt Badge Script (opcional) */}
        <script defer src="https://api.producthunt.com/widgets/embed-image/js/post-badge.js"></script>
      </head>
      <body className="antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
