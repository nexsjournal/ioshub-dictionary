import { lazy, Suspense, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { SiteNav } from './components/SiteNav'
import { FloatingScrollbar } from './components/FloatingScrollbar'
import { CatalogPage, CategoriesPage } from './pages/CatalogPage'
import { EntryPage } from './pages/EntryPage'
import { SavedPage } from './pages/SavedPage'
import { useLocalStorage } from './lib/useLocalStorage'
import { useTheme } from './lib/useTheme'

const DesignSystemPage = import.meta.env.DEV
  ? lazy(() =>
      import('./pages/DesignSystemPage').then((module) => ({ default: module.DesignSystemPage })),
    )
  : null

export function App() {
  const [saved, setSaved] = useLocalStorage<string[]>('ioshub:saved', [])
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.pathname, location.search])

  const toggleSave = (id: string) =>
    setSaved((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SiteNav theme={theme} onToggleTheme={toggleTheme} />
      <div style={{ flex: 1 }}>
        <div className="route-stage" key={`${location.pathname}${location.search}`}>
          <Routes location={location}>
            <Route path="/" element={<CatalogPage saved={saved} onToggleSave={toggleSave} />} />
            <Route path="/c/:categoryId" element={<CatalogPage saved={saved} onToggleSave={toggleSave} />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/saved" element={<SavedPage saved={saved} onToggleSave={toggleSave} />} />
            <Route path="/entry/:entryId" element={<EntryPage saved={saved} onToggleSave={toggleSave} />} />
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
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-brand">
            <strong>iOS 27 词典</strong>
            <span>组件名 · 外观状态 · 实现名</span>
          </div>
          <div className="footer-meta">
            <span>
              内容参考 Apple HIG 与 WWDC26；演示为前端手写还原，非官方截图。
            </span>
          </div>
        </div>
      </footer>
      <FloatingScrollbar />
    </div>
  )
}
