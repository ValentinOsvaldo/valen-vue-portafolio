import type { Metadata, Viewport } from 'next'
import { Inter, Fira_Code } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { notFound } from 'next/navigation'
import { siteUrl } from '@/lib/site'
import { getDictionary, hasLocale, locales } from '@/lib/i18n'
import '../globals.css'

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

export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const { title, description, ogLocale } = getDictionary(lang).meta
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: 'Osvaldo Valentin',
    authors: [{ name: 'Osvaldo Valentin Garcia', url: siteUrl }],
    creator: 'Osvaldo Valentin Garcia',
    alternates: {
      canonical: `/${lang}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}`])), 'x-default': '/' },
    },
    openGraph: {
      type: 'profile',
      url: `/${lang}`,
      siteName: 'Osvaldo Valentin',
      title,
      description,
      locale: ogLocale,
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
}

export const viewport: Viewport = {
  themeColor: '#09090b',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params
  return (
    <html lang={lang} suppressHydrationWarning className={`${inter.variable} ${firaCode.variable}`}>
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
