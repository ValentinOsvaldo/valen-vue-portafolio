import type { Metadata, Viewport } from 'next'
import { Inter, Fira_Code } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { siteUrl } from '@/lib/site'
import './globals.css'

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Osvaldo Valentin Garcia',
  jobTitle: 'Fullstack Engineer',
  url: siteUrl,
  address: { '@type': 'PostalAddress', addressLocality: 'Monterrey', addressRegion: 'Nuevo León', addressCountry: 'MX' },
  sameAs: ['https://github.com/valentinosvaldo', 'https://linkedin.com/in/valentin-osvaldo'],
  knowsAbout: ['React', 'TypeScript', 'Next.js', 'Vue', 'Nuxt', 'React Native', 'NestJS', 'Web Accessibility'],
}

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const firaCode = Fira_Code({
  subsets: ['latin'],
  variable: '--font-fira-code',
})

const title = 'Osvaldo Valentin | Fullstack Engineer'
const description =
  'Osvaldo Valentin Garcia, Fullstack Engineer in Monterrey, MX with 5+ years building fast, scalable web and mobile products with React, TypeScript, Next.js, Vue, Nuxt and React Native.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: 'Osvaldo Valentin',
  authors: [{ name: 'Osvaldo Valentin Garcia', url: siteUrl }],
  creator: 'Osvaldo Valentin Garcia',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: 'Osvaldo Valentin',
    title,
    description,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      {
        url: '/favicon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/code-xml.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#09090b',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${firaCode.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
