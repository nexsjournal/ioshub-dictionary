import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, Moon, Search, Sparkles, Sun, X } from 'lucide-react'
import type { Theme } from '../lib/useTheme'
import { stripLocale, useLocale } from '../lib/useLocale'
import { GitHubStars } from './GitHubStars'
import { platformFromPathname } from './platform/PlatformBar'
import {
  platformCategoriesPath,
  platformRoot,
  withSkin,
} from '../platforms/routes'
import { isAndroidSkin } from '../platforms/config'
import type { AndroidSkin } from '../platforms/types'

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
  const platform = platformFromPathname(routePath)
  const rawSkin = params.get('skin')
  const skin: AndroidSkin = isAndroidSkin(rawSkin) ? rawSkin : 'material'
  const platformBase = platform === 'ios' ? '/' : platformRoot(platform)
  const categoryBase =
    platform === 'ios' ? '/categories' : platformCategoriesPath(platform)
  const withCurrentSkin = (target: string) =>
    platform === 'android' ? withSkin(target, skin) : target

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
    const base = path(withCurrentSkin(platformBase))
    navigate(query ? `${base}${base.includes('?') ? '&' : '?'}q=${encodeURIComponent(query)}` : base)
  }

  const dictActive =
    platform === 'ios'
      ? routePath === '/' || routePath.startsWith('/c/') || routePath.startsWith('/entry/')
      : routePath === platformRoot(platform) ||
        routePath.startsWith(`${platformRoot(platform)}/c/`) ||
        routePath.startsWith(`${platformRoot(platform)}/entry/`)
  const categoriesActive =
    platform === 'ios'
      ? routePath === '/categories'
      : routePath === platformCategoriesPath(platform)

  return (
    <div className="site-nav">
      <div className="nav-inner">
        <Link to={path(platformBase)} className="brand" aria-label={t('nav.home')}>
          <img src="/logo.svg" alt="" width={28} height={28} />
          <span className="brand-copy">
            <strong>{t('brand.name')}</strong>
          </span>
        </Link>

        <nav className="nav-links" aria-label={t('nav.main')}>
          <Link to={path(withCurrentSkin(platformBase))} className="nav-link" data-active={dictActive || undefined}>
            {t('nav.dictionary')}
          </Link>
          <Link
            to={path(withCurrentSkin(categoryBase))}
            className="nav-link"
            data-active={categoriesActive || undefined}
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

        <a
          href="https://watcha.cn/products/ioshub?utm_source=product-badge&utm_content=invite"
          className="nav-watcha"
          target="_blank"
          rel="noopener"
          aria-label={t('nav.watchaAria')}
          title={t('nav.watchaTitle')}
        >
          <img src="/watcha-logo.svg" alt="" width={22} height={22} />
          <span>{t('nav.watchaRate')}</span>
          <ArrowUpRight size={12} aria-hidden />
        </a>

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
