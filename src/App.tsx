import { lazy, Suspense, useEffect, useLayoutEffect, type CSSProperties } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { SiteNav } from './components/SiteNav'
import { FloatingScrollbar } from './components/FloatingScrollbar'
import { CatalogPage, CategoriesPage } from './pages/CatalogPage'
import { EntryPage } from './pages/EntryPage'
import { SavedPage } from './pages/SavedPage'
import { SkillPage } from './pages/SkillPage'
import { useLocalStorage } from './lib/useLocalStorage'
import { useTheme } from './lib/useTheme'
import { stripLocale, useLocale } from './lib/useLocale'
import { getRememberedScroll, rememberScroll, scrollToInstant } from './lib/viewTransition'
import { PlatformBar, platformFromPathname } from './components/platform/PlatformBar'
import { SiteAnalytics } from './components/SiteAnalytics'

const PlatformCatalogPage = lazy(() =>
  import('./pages/PlatformCatalogPage').then((module) => ({
    default: module.PlatformCatalogPage,
  })),
)
const PlatformCategoriesPage = lazy(() =>
  import('./pages/PlatformCatalogPage').then((module) => ({
    default: module.PlatformCategoriesPage,
  })),
)
const PlatformEntryPage = lazy(() =>
  import('./pages/PlatformEntryPage').then((module) => ({
    default: module.PlatformEntryPage,
  })),
)

const DesignSystemPage = import.meta.env.DEV
  ? lazy(() =>
      import('./pages/DesignSystemPage').then((module) => ({ default: module.DesignSystemPage })),
    )
  : null

const chromeGlass: CSSProperties = {
  backdropFilter: 'var(--chrome-backdrop)',
  WebkitBackdropFilter: 'var(--chrome-backdrop)',
}

export function App() {
  const [saved, setSaved] = useLocalStorage<string[]>('ioshub:saved', [])
  const { theme, toggleTheme } = useTheme()
  const { t, path } = useLocale()
  const location = useLocation()
  const navigationType = useNavigationType()
  const routePath = stripLocale(location.pathname)
  const platform = platformFromPathname(routePath)
  const isEntryRoute = routePath.includes('/entry/')
  const showPlatformBar =
    !isEntryRoute &&
    (routePath === '/' ||
      routePath === '/categories' ||
      routePath === '/saved' ||
      routePath.startsWith('/c/') ||
      routePath.startsWith('/android') ||
      routePath.startsWith('/harmony'))

  useLayoutEffect(() => {
    const key = `${location.pathname}${location.search}`
    if (routePath.includes('/entry/')) {
      scrollToInstant(0)
      return
    }
    const restoreRequested = Boolean(
      (location.state as { restoreScroll?: boolean } | null)?.restoreScroll,
    )
    const top =
      navigationType === 'POP' || restoreRequested ? getRememberedScroll(key) : 0
    scrollToInstant(top)
  }, [location.pathname, location.search, location.state, navigationType, routePath])

  useEffect(() => {
    if (routePath.includes('/entry/')) return
    const key = `${location.pathname}${location.search}`
    const save = () => rememberScroll(key)
    save()
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [location.pathname, location.search, routePath])

  const toggleSave = (id: string) =>
    setSaved((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SiteAnalytics />
      <header className="site-chrome" data-platform={platform} style={chromeGlass}>
        <SiteNav theme={theme} onToggleTheme={toggleTheme} />
        {showPlatformBar ? <PlatformBar savedCount={saved.length} /> : null}
      </header>
      <div style={{ flex: 1 }}>
        <div className="route-stage" key={`${location.pathname}${location.search}`}>
          <Suspense fallback={<div className="route-loading" />}>
            <Routes location={location}>
            <Route path="/" element={<CatalogPage saved={saved} onToggleSave={toggleSave} />} />
            <Route path="/en" element={<CatalogPage saved={saved} onToggleSave={toggleSave} />} />
            <Route path="/c/:categoryId" element={<CatalogPage saved={saved} onToggleSave={toggleSave} />} />
            <Route path="/en/c/:categoryId" element={<CatalogPage saved={saved} onToggleSave={toggleSave} />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/en/categories" element={<CategoriesPage />} />
            <Route path="/skill" element={<SkillPage />} />
            <Route path="/en/skill" element={<SkillPage />} />
            <Route path="/entry/:entryId" element={<EntryPage saved={saved} onToggleSave={toggleSave} />} />
            <Route path="/en/entry/:entryId" element={<EntryPage saved={saved} onToggleSave={toggleSave} />} />
            <Route
              path="/android"
              element={
                <PlatformCatalogPage
                  platform="android"
                  theme={theme}
                  saved={saved}
                  onToggleSave={toggleSave}
                />
              }
            />
            <Route
              path="/en/android"
              element={
                <PlatformCatalogPage
                  platform="android"
                  theme={theme}
                  saved={saved}
                  onToggleSave={toggleSave}
                />
              }
            />
            <Route
              path="/android/categories"
              element={<PlatformCategoriesPage platform="android" />}
            />
            <Route
              path="/en/android/categories"
              element={<PlatformCategoriesPage platform="android" />}
            />
            <Route
              path="/android/c/:categoryId"
              element={
                <PlatformCatalogPage
                  platform="android"
                  theme={theme}
                  saved={saved}
                  onToggleSave={toggleSave}
                />
              }
            />
            <Route
              path="/en/android/c/:categoryId"
              element={
                <PlatformCatalogPage
                  platform="android"
                  theme={theme}
                  saved={saved}
                  onToggleSave={toggleSave}
                />
              }
            />
            <Route
              path="/android/entry/:entryId"
              element={
                <PlatformEntryPage
                  platform="android"
                  theme={theme}
                  saved={saved}
                  onToggleSave={toggleSave}
                />
              }
            />
            <Route
              path="/en/android/entry/:entryId"
              element={
                <PlatformEntryPage
                  platform="android"
                  theme={theme}
                  saved={saved}
                  onToggleSave={toggleSave}
                />
              }
            />
            <Route
              path="/harmony"
              element={
                <PlatformCatalogPage
                  platform="harmony"
                  theme={theme}
                  saved={saved}
                  onToggleSave={toggleSave}
                />
              }
            />
            <Route
              path="/en/harmony"
              element={
                <PlatformCatalogPage
                  platform="harmony"
                  theme={theme}
                  saved={saved}
                  onToggleSave={toggleSave}
                />
              }
            />
            <Route
              path="/harmony/categories"
              element={<PlatformCategoriesPage platform="harmony" />}
            />
            <Route
              path="/en/harmony/categories"
              element={<PlatformCategoriesPage platform="harmony" />}
            />
            <Route
              path="/harmony/c/:categoryId"
              element={
                <PlatformCatalogPage
                  platform="harmony"
                  theme={theme}
                  saved={saved}
                  onToggleSave={toggleSave}
                />
              }
            />
            <Route
              path="/en/harmony/c/:categoryId"
              element={
                <PlatformCatalogPage
                  platform="harmony"
                  theme={theme}
                  saved={saved}
                  onToggleSave={toggleSave}
                />
              }
            />
            <Route
              path="/harmony/entry/:entryId"
              element={
                <PlatformEntryPage
                  platform="harmony"
                  theme={theme}
                  saved={saved}
                  onToggleSave={toggleSave}
                />
              }
            />
            <Route
              path="/en/harmony/entry/:entryId"
              element={
                <PlatformEntryPage
                  platform="harmony"
                  theme={theme}
                  saved={saved}
                  onToggleSave={toggleSave}
                />
              }
            />
            <Route
              path="/saved"
              element={<SavedPage saved={saved} onToggleSave={toggleSave} theme={theme} />}
            />
            <Route
              path="/en/saved"
              element={<SavedPage saved={saved} onToggleSave={toggleSave} theme={theme} />}
            />
            {DesignSystemPage ? (
              <Route
                path="/design"
                element={
                  <Suspense fallback={null}>
                    <DesignSystemPage />
                  </Suspense>
                }
              />
            ) : null}
            <Route path="*" element={<Navigate to={path('/')} replace />} />
            </Routes>
          </Suspense>
        </div>
      </div>
      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-brand">
            <strong>{t('footer.brand')}</strong>
            <span>{t('footer.tagline')}</span>
          </div>
          <div className="footer-meta">
            <span>{t('footer.note')}</span>
          </div>
        </div>
      </footer>
      <FloatingScrollbar />
    </div>
  )
}
