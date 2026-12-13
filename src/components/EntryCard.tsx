import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import type { Entry } from '../data/types'
import { DemoStage } from '../demos/DemoStage'
import { getDemo } from '../demos/registry'
import { useLocale } from '../lib/useLocale'
import { LocalizedDemo } from './LocalizedDemo'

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
  const { locale, t, path } = useLocale()
  return (
    <article className="entry-card">
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
        <Link
          to={path(`/entry/${entry.id}`)}
          className="entry-card-link"
        >
          <h3>
            {locale === 'en' ? entry.name : entry.zh}
            {locale === 'zh' ? <span>{entry.name}</span> : null}
          </h3>
        </Link>
        <button
          type="button"
          className="save-button"
          aria-label={saved ? t('entry.cancelSave') : t('entry.save')}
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
        to={path(`/entry/${entry.id}`)}
        className="entry-card-body"
      >
        <p className="card-quote">{entry.quote}</p>
        {Demo ? (
          <DemoStage compact paused>
            <LocalizedDemo>
              <Demo />
            </LocalizedDemo>
          </DemoStage>
        ) : (
          <div className="demo-stage" data-compact="true">
            <span style={{ fontSize: 12, color: 'var(--ds-text-3)' }}>
              {t('entry.demoPending')}
            </span>
          </div>
        )}
      </Link>
    </article>
  )
}
