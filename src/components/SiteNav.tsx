import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Moon, Search, Sun, X } from 'lucide-react'
import type { Theme } from '../lib/useTheme'

const navGlass: CSSProperties = {
  backdropFilter: 'blur(30px) saturate(180%)',
  WebkitBackdropFilter: 'blur(30px) saturate(180%)',
}

const controlGlass: CSSProperties = {
  backdropFilter: 'blur(12px) saturate(150%)',
  WebkitBackdropFilter: 'blur(12px) saturate(150%)',
}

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
  const inputRef = useRef<HTMLInputElement>(null)
  const [value, setValue] = useState(params.get('q') ?? '')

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
    navigate(query ? `/?q=${encodeURIComponent(query)}` : '/')
  }

  const dictActive =
    location.pathname === '/' ||
    location.pathname.startsWith('/c/') ||
    location.pathname.startsWith('/entry/')

  return (
    <header className="site-nav" style={navGlass}>
      <div className="nav-inner">
        <Link to="/" className="brand" aria-label="iOS 27 词典首页">
          <img src="/logo.svg" alt="" width={28} height={28} />
          <span className="brand-copy">
            <strong>iOS 27 词典</strong>
            <small>Component Index</small>
          </span>
        </Link>

        <nav className="nav-links" aria-label="主导航">
          <Link to="/" className="nav-link" data-active={dictActive || undefined}>
            词典
          </Link>
          <Link
            to="/categories"
            className="nav-link"
            data-active={location.pathname === '/categories' || undefined}
          >
            分类
          </Link>
          <Link
            to="/saved"
            className="nav-link"
            data-active={location.pathname === '/saved' || undefined}
          >
            收藏
          </Link>
        </nav>

        <form
          className="nav-search"
          style={controlGlass}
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
            placeholder="搜索组件、术语或 API"
            aria-label="搜索术语"
          />
          {value ? (
            <button
              type="button"
              className="nav-search-clear"
              aria-label="清除搜索"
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

        <button
          type="button"
          className="theme-toggle"
          style={controlGlass}
          aria-label={theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'}
          title={theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'}
          onClick={onToggleTheme}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  )
}
