import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import type { Entry } from '../data/types'
import { DemoStage } from '../demos/DemoStage'
import { getDemo } from '../demos/registry'

export function EntryCard({
  entry,
  saved,
  onToggleSave,
}: {
  entry: Entry
  saved: boolean
  onToggleSave: (id: string) => void
}) {
  const Demo = getDemo(entry.demo)
  return (
    <article className="entry-card">
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
        <Link
          to={`/entry/${entry.id}`}
          className="entry-card-link"
        >
          <h3>
            {entry.zh}
            <span>{entry.name}</span>
          </h3>
        </Link>
        <button
          type="button"
          className="save-button"
          aria-label={saved ? '取消收藏' : '收藏'}
          aria-pressed={saved}
          data-saved={saved || undefined}
          onClick={(e) => {
            e.preventDefault()
            onToggleSave(entry.id)
          }}
        >
          <Star size={16} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <Link
        to={`/entry/${entry.id}`}
        className="entry-card-body"
      >
        <p className="card-quote">{entry.quote}</p>
        {Demo ? (
          <DemoStage compact paused>
            <Demo />
          </DemoStage>
        ) : (
          <div className="demo-stage" data-compact="true">
            <span style={{ fontSize: 12, color: 'var(--ds-text-3)' }}>演示待补充</span>
          </div>
        )}
      </Link>
    </article>
  )
}
