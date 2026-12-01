import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { translations, type Copy, type Language } from './translations'

type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void; copy: Copy }
const LanguageContext = createContext<LanguageContextValue | null>(null)

function getInitialLanguage(): Language {
  try {
    return localStorage.getItem('prime-pool-language') === 'es' ? 'es' : 'en'
  } catch {
    return 'en'
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = language
    document.title = translations[language].metaTitle
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    description?.setAttribute('content', translations[language].metaDescription)
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]')
    ogTitle?.setAttribute('content', translations[language].metaTitle)
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]')
    ogDescription?.setAttribute('content', translations[language].metaDescription)
    try {
      localStorage.setItem('prime-pool-language', language)
    } catch {
      // The language still works for this session if browser storage is unavailable.
    }
  }, [language])

  const value = useMemo(() => ({ language, setLanguage, copy: translations[language] }), [language])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider')
  return context
}
