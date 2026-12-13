import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  type ReactNode,
} from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export type Locale = 'zh' | 'en'

const LocaleContext = createContext<{
  locale: Locale
  t: (key: string, values?: Record<string, string | number>) => string
  path: (path: string) => string
  switchPath: string
} | null>(null)

export function localeFromPath(pathname: string): Locale {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'zh'
}

export function stripLocale(pathname: string) {
  if (pathname === '/en') return '/'
  if (pathname.startsWith('/en/')) return pathname.slice(3)
  return pathname
}

export function withLocale(path: string, locale: Locale) {
  if (locale === 'zh') return path
  return path === '/' ? '/en' : `/en${path}`
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const location = useLocation()
  const { i18n } = useTranslation()
  const locale = localeFromPath(location.pathname)
  const routePath = stripLocale(location.pathname)
  const otherLocale: Locale = locale === 'zh' ? 'en' : 'zh'

  useEffect(() => {
    if (i18n.resolvedLanguage !== locale) i18n.changeLanguage(locale)
    document.documentElement.lang = locale === 'en' ? 'en' : 'zh-CN'
    try {
      localStorage.setItem('ioshub:lang', locale)
    } catch {
      /* ignore */
    }
  }, [i18n, locale])

  const t = useCallback(
    (key: string, values?: Record<string, string | number>) =>
      i18n.t(key, { ...values, lng: locale }) as string,
    [i18n, locale],
  )

  const path = useCallback((target: string) => withLocale(target, locale), [locale])
  const switchPath = `${withLocale(routePath, otherLocale)}${location.search}${location.hash}`

  useEffect(() => {
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t('meta.description'))
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', t('meta.siteTitle'))
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', t('meta.description'))
  }, [t])

  return (
    <LocaleContext.Provider value={{ locale, t, path, switchPath }}>
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const value = useContext(LocaleContext)
  if (!value) throw new Error('useLocale must be used inside LocaleProvider')
  return value
}
