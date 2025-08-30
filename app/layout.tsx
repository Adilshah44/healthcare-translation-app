import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'MediTranslate Pro - Healthcare Translation Platform',
  description: 'Professional healthcare translation platform with AI-powered real-time translation, medical terminology database, and HIPAA-compliant communication tools.',
  keywords: 'healthcare translation, medical translation, AI translation, speech recognition, medical terminology, HIPAA compliant, healthcare communication',
  authors: [{ name: 'MediTranslate Pro Team' }],
  creator: 'MediTranslate Pro',
  publisher: 'MediTranslate Pro',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://meditranslate-pro.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'MediTranslate Pro - Healthcare Translation Platform',
    description: 'Professional healthcare translation platform with AI-powered real-time translation, medical terminology database, and HIPAA-compliant communication tools.',
    url: 'https://meditranslate-pro.vercel.app',
    siteName: 'MediTranslate Pro',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'MediTranslate Pro - Healthcare Translation Platform',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MediTranslate Pro - Healthcare Translation Platform',
    description: 'Professional healthcare translation platform with AI-powered real-time translation, medical terminology database, and HIPAA-compliant communication tools.',
    images: ['/og-image.png'],
  },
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
  verification: {
    google: 'your-google-verification-code',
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
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#3b82f6" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="MediTranslate Pro" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
        <meta name="msapplication-TileColor" content="#3b82f6" />
        <meta name="msapplication-TileImage" content="/icon-192x192.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="X-Frame-Options" content="DENY" />
        <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
        <meta httpEquiv="Referrer-Policy" content="strict-origin-when-cross-origin" />
        <meta name="healthcare:compliance" content="HIPAA" />
        <meta name="healthcare:security" content="encrypted" />
        <meta name="healthcare:privacy" content="patient-data-protected" />
      </head>
      <body className={`${inter.className} overflow-x-hidden`}>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
          <div className="mx-auto max-w-[100vw]">{children}</div>
        </div>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js')
                    .then(function(registration) {
                      console.log('SW registered: ', registration);
                    })
                    .catch(function(registrationError) {
                      console.log('SW registration failed: ', registrationError);
                    });
                });
              }
            `,
          }}
        />
      </body>
    </html>
  )
} 