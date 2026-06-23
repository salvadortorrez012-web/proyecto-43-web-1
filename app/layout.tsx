import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { cookies, headers } from 'next/headers'
import SessionProvider from '@/components/global/SessionProvider'
import SiteChrome from '@/components/global/SiteChrome'
import { I18nProvider } from '@/components/providers/I18nProvider'
import type { Locale } from '@/lib/i18n'
import { SITE_URL } from '@/lib/constants'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Excursiones en Tenerife: Quad Teide, Buggy, Jet Ski y Buceo | Tenerife Dream Excursions',
    template: '%s | Tenerife Dream Excursions',
  },
  description:
    'Reserva las mejores excursiones en Tenerife: quad por el Teide, buggy safari, jet ski en Puerto Colón, buceo PADI y avistamiento de ballenas y delfines. Recogida en hotel, guías expertos y cancelación gratuita.',
  keywords: [
    'excursiones Tenerife', 'quad Teide', 'buggy Tenerife', 'jet ski Tenerife',
    'buceo Tenerife', 'avistamiento ballenas Tenerife', 'actividades Tenerife',
    'excursiones Costa Adeje', 'Siam Mall Adeje',
  ],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: SITE_URL,
    siteName: 'Tenerife Dream Excursions',
    title: 'Excursiones en Tenerife — Quad, Buggy, Jet Ski, Buceo y Ballenas',
    description: 'Las mejores aventuras de Tenerife con recogida en hotel y cancelación gratuita. Reserva online en minutos.',
    images: [{ url: '/images/banner3.png', alt: 'Excursiones en Tenerife — Tenerife Dream Excursions' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Excursiones en Tenerife — Tenerife Dream Excursions',
    description: 'Quad por el Teide, buggy safari, jet ski, buceo y avistamiento de ballenas. Reserva online.',
    images: ['/images/banner3.png'],
  },
  icons: {
    icon: '/images/favicon.png',
    shortcut: '/images/favicon.png',
    apple: '/images/favicon.png',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Prefer cookie (user's explicit choice), fall back to middleware-detected header
  const cookieStore = cookies()
  const headerStore = headers()
  const lang =
    cookieStore.get('lang')?.value ??
    headerStore.get('x-locale') ??
    'es'
  const initialLocale: Locale = lang === 'en' ? 'en' : 'es'

  return (
    <html lang={initialLocale} className={inter.variable}>
      <body>
        <SessionProvider>
          <I18nProvider initialLocale={initialLocale}>
            <SiteChrome>
              {children}
            </SiteChrome>
          </I18nProvider>
        </SessionProvider>
      </body>
    </html>
  )
}
