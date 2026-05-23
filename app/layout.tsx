import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { cookies, headers } from 'next/headers'
import SessionProvider from '@/components/global/SessionProvider'
import SiteChrome from '@/components/global/SiteChrome'
import { I18nProvider } from '@/components/providers/I18nProvider'
import type { Locale } from '@/lib/i18n'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Tenerife Dreams Excursion | Experiencias Únicas',
  description:
    'Las mejores aventuras en Tenerife: parapente biplaza, submarino safari, quad por el Teide y más. 15 años de experiencia. Reserva hoy con cancelación gratuita.',
  keywords: [
    'excursiones Tenerife', 'parapente Tenerife', 'submarino safari Tenerife',
    'quad Teide', 'avistamiento ballenas Tenerife', 'rutas del vino Tenerife',
    'visita Teide', 'actividades Tenerife', 'Siam Mall Adeje',
  ],
  openGraph: {
    title: 'Tenerife Dreams Excursion | Experiencias que Cambian tu Vida',
    description: 'Las aventuras más exclusivas de Tenerife. Reserva ahora y vive lo que no encontrarás en ningún otro lugar.',
    siteName: 'Tenerife Dreams Excursion',
    locale: 'es_ES',
    type: 'website',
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
