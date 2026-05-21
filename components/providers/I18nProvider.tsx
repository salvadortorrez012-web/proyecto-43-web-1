'use client'

import { createContext, useContext, useState } from 'react'
import { type Locale, type Translations, getTranslations } from '@/lib/i18n'

const I18nContext = createContext<{
  locale: Locale
  t: Translations
  setLocale: (l: Locale) => void
}>(null!)

export function I18nProvider({
  children,
  initialLocale,
}: {
  children: React.ReactNode
  initialLocale: Locale
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale)
  const t = getTranslations(locale)

  function setLocale(l: Locale) {
    setLocaleState(l)
    document.cookie = `lang=${l};path=/;max-age=${60 * 60 * 24 * 365};samesite=lax`
  }

  return (
    <I18nContext.Provider value={{ locale, t, setLocale }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  return useContext(I18nContext)
}
