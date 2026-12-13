import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Moon, Search, Sparkles, Sun, X } from 'lucide-react'
import type { Theme } from '../lib/useTheme'
import { stripLocale, useLocale } from '../lib/useLocale'
import { GitHubStars } from './GitHubStars'

export function SiteNav({
  theme,
  onToggleTheme,
}: {
  theme: Theme
  onToggleTheme: () => void
}) {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { locale, t, path, switchPath } = useLocale()
  const inputRef = useRef<HTMLInputElement>(null)
  const [value, setValue] = useState(params.get('q') ?? '')
  const routePath = stripLocale(location.pathname)

  useEffect(() => {
    setValue(params.get('q') ?? '')
  }, [params])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const submit = (q: string) => {
    const query = q.trim()
    navigate(query ? `${path('/')}?q=${encodeURIComponent(query)}` : path('/'))
  }

  const dictActive =
    routePath === '/' ||
    routePath.startsWith('/c/') ||
    routePath.startsWith('/entry/')

  return (
    <div className="site-nav">
      <div className="nav-inner">
        <Link to={path('/')} className="brand" aria-label={t('nav.home')}>
          <img src="/logo.svg" alt="" width={28} height={28} />
          <span className="brand-copy">
            <strong>{t('brand.name')}</strong>
            <small>{t('brand.subtitle')}</small>
          </span>
        </Link>

        <nav className="nav-links" aria-label={t('nav.main')}>
          <Link to={path('/')} className="nav-link" data-active={dictActive || undefined}>
            {t('nav.dictionary')}
          </Link>
          <Link
            to={path('/categories')}
            className="nav-link"
            data-active={routePath === '/categories' || undefined}
          >
            {t('nav.categories')}
          </Link>
          <Link
            to={path('/saved')}
            className="nav-link"
            data-active={routePath === '/saved' || undefined}
          >
            {t('nav.saved')}
          </Link>
          <Link
            to={path('/skill')}
            className="nav-link nav-link-skill"
            data-active={routePath === '/skill' || undefined}
          >
            <Sparkles size={13} aria-hidden />
            {t('nav.skill')}
          </Link>
        </nav>

        <form
          className="nav-search"
          onSubmit={(e) => {
            e.preventDefault()
            submit(value)
          }}
          role="search"
        >
          <Search size={14} aria-hidden />
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={t('nav.searchPlaceholder')}
            aria-label={t('nav.search')}
          />
          {value ? (
            <button
              type="button"
              className="nav-search-clear"
              aria-label={t('nav.clearSearch')}
              onClick={() => {
                setValue('')
                submit('')
                inputRef.current?.focus()
              }}
            >
              <X size={12} strokeWidth={2.5} />
            </button>
          ) : (
            <kbd className="search-key">/</kbd>
          )}
        </form>

        <GitHubStars />

        <Link
          to={path('/skill')}
          className="nav-skill-mobile"
          data-active={routePath === '/skill' || undefined}
          aria-label={t('nav.skill')}
          title={t('nav.skill')}
        >
          <Sparkles size={15} />
        </Link>

        <Link
          to={switchPath}
          className="language-toggle"
          aria-label={locale === 'zh' ? t('nav.english') : t('nav.chinese')}
          title={locale === 'zh' ? t('nav.english') : t('nav.chinese')}
        >
          {locale === 'zh' ? 'EN' : '中文'}
        </Link>

        <button
          type="button"
          className="theme-toggle"
          aria-label={theme === 'dark' ? t('nav.light') : t('nav.dark')}
          title={theme === 'dark' ? t('nav.light') : t('nav.dark')}
          onClick={onToggleTheme}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </div>
  )
}
