import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import { localizedEntries } from '../data'
import { EntryCard } from '../components/EntryCard'
import { EmptyState } from '../components/EmptyState'
import { useLocale } from '../lib/useLocale'

export function SavedPage({
  saved,
  onToggleSave,
}: {
  saved: string[]
  onToggleSave: (id: string) => void
}) {
  const { locale, t, path } = useLocale()
  const entries = localizedEntries(locale)
  const items = entries.filter((e) => saved.includes(e.id))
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
        {items.length === 0 ? (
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
          <div className="entry-grid" style={{ marginTop: 24 }}>
            {items.map((e) => (
              <EntryCard key={e.id} entry={e} saved onToggleSave={onToggleSave} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
