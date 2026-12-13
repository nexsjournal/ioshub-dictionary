import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import { entries } from '../data'
import { EntryCard } from '../components/EntryCard'
import { EmptyState } from '../components/EmptyState'

export function SavedPage({
  saved,
  onToggleSave,
}: {
  saved: string[]
  onToggleSave: (id: string) => void
}) {
  const items = entries.filter((e) => saved.includes(e.id))
  return (
    <main className="catalog-layout" style={{ gridTemplateColumns: 'minmax(0,1fr)' }}>
      <div>
        <header className="catalog-heading">
          <h1>收藏</h1>
          <p style={{ color: 'var(--ds-text-2)', fontSize: 14, margin: 0 }}>
            存在本机浏览器里（localStorage），换设备不同步。
          </p>
        </header>
        {items.length === 0 ? (
          <EmptyState
            icon={<Star size={19} />}
            title="还没有收藏"
            description="点卡片右上角的星标把常用词条收进来，下次查组件时就不用重新搜索。"
            action={
              <Link
                to="/"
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
                去逛逛词典 →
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
