import { lazy, Suspense, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import { localizedEntries } from '../data'
import { EntryCard } from '../components/EntryCard'
import { EmptyState } from '../components/EmptyState'
import { useLocale } from '../lib/useLocale'

const PlatformSavedSection = lazy(
  () => import('../components/platform/PlatformSavedSection'),
)

export function SavedPage({
  saved,
  onToggleSave,
  theme,
}: {
  saved: string[]
  onToggleSave: (id: string) => void
  theme: 'light' | 'dark'
}) {
  const { locale, t, path } = useLocale()
  const entries = localizedEntries(locale)
  const items = entries.filter((e) => saved.includes(e.id))
  const hasPlatformSaved = saved.some(
    (id) => id.startsWith('android-') || id.startsWith('harmony-'),
  )
  useEffect(() => {
    document.title = `${t('savedPage.title')} · iOSHUB`
  }, [t])
  return (
    <main className="catalog-layout" style={{ gridTemplateColumns: 'minmax(0,1fr)' }}>
      <div>
        <header className="catalog-heading">
          <h1>{t('savedPage.title')}</h1>
          <p style={{ color: 'var(--ds-text-2)', fontSize: 14, margin: 0 }}>
            {t('savedPage.subtitle')}
          </p>
        </header>
        {items.length === 0 && !hasPlatformSaved ? (
          <EmptyState
            icon={<Star size={19} />}
              title={t('savedPage.emptyTitle')}
              description={t('savedPage.emptyDescription')}
            action={
              <Link
                  to={path('/')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  height: 34,
                  padding: '0 13px',
                  borderRadius: 'var(--ds-radius-sm)',
                  background: 'var(--ds-primary)',
                  color: 'var(--ds-primary-fg)',
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                {t('savedPage.browse')} →
              </Link>
            }
          />
        ) : (
          <div style={{ marginTop: 24 }}>
            {items.length ? (
              <section>
                <div className="saved-group-head">
                  <span>iOS · HIG</span>
                  <small>{items.length}</small>
                </div>
                <div className="entry-grid">
                  {items.map((e) => (
                    <EntryCard key={e.id} entry={e} saved onToggleSave={onToggleSave} />
                  ))}
                </div>
              </section>
            ) : null}
            {hasPlatformSaved ? (
              <Suspense fallback={null}>
                <PlatformSavedSection
                  saved={saved}
                  theme={theme}
                  onToggleSave={onToggleSave}
                />
              </Suspense>
            ) : null}
          </div>
        )}
      </div>
    </main>
  )
}
