import type { Metadata } from 'next'
import { Inter, Playfair_Display, Noto_Nastaliq_Urdu, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { QueryProvider } from '@/components/providers/query-provider'
import { Toaster } from 'react-hot-toast'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const notoNastaliq = Noto_Nastaliq_Urdu({
  subsets: ['arabic'],
  variable: '--font-noto-nastaliq',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Brinal Village Portal – Official Digital Gateway | Kulgam, J&K',
    template: '%s | Brinal Village Portal',
  },
  description:
    'Official digital portal for Village Brinal, Tehsil Devsar, District Kulgam, Jammu & Kashmir. Explore heritage, tourism, governance, development projects, public services, and community resources.',
  keywords: [
    'Brinal Village',
    'Brinal Kulgam',
    'Devsar Tehsil',
    'Kashmir Village',
    'Smart Village India',
    'Brinal Tourism',
    'Village Development J&K',
    'Panchayat Brinal',
  ],
  authors: [{ name: 'Brinal Village Administration' }],
  creator: 'Brinal Village Portal',
  publisher: 'Village Panchayat Brinal',
  openGraph: {
    title: 'Brinal Village Portal – Smart Village Digital Gateway',
    description:
      'Official digital platform for Village Brinal – Heritage, Tourism, Governance & Community Excellence',
    url: 'https://brinal.village.jk.gov.in',
    siteName: 'Brinal Village Portal',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Brinal Village Portal',
    description: 'Official digital platform for Village Brinal, Kulgam, J&K',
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
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  verification: {
    google: 'brinal-village-google-verify',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable} ${notoNastaliq.variable} ${jetbrains.variable}`}
    >
      <head>
        <meta name="theme-color" content="#15803d" />
        <meta name="geo.region" content="IN-JK" />
        <meta name="geo.placename" content="Brinal, Devsar, Kulgam, Jammu & Kashmir" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen font-sans antialiased bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <QueryProvider>
            {children}
            <Toaster
              position="top-right"
              toastOptions={{
                style: {
                  background: 'hsl(var(--card))',
                  color: 'hsl(var(--foreground))',
                  border: '1px solid rgba(34, 197, 94, 0.2)',
                },
                success: {
                  iconTheme: {
                    primary: '#22c55e',
                    secondary: '#fff',
                  },
                },
              }}
            />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
