import { useRef, type MouseEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Star } from 'lucide-react'
import type { Entry } from '../data/types'
import { DemoStage } from '../demos/DemoStage'
import { getDemo } from '../demos/registry'
import { useLocale } from '../lib/useLocale'
import { LocalizedDemo } from './LocalizedDemo'
import { openEntryWithTransition } from '../lib/viewTransition'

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
  const navigate = useNavigate()
  const location = useLocation()
  const cardRef = useRef<HTMLElement>(null)
  const openEntry = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }
    event.preventDefault()
    openEntryWithTransition({
      navigate,
      to: path(`/entry/${entry.id}`),
      card: cardRef.current,
      fromCatalog: `${location.pathname}${location.search}`,
      entryId: entry.id,
    })
  }
  return (
    <article className="entry-card" ref={cardRef} data-entry-id={entry.id}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
        <Link
          to={path(`/entry/${entry.id}`)}
          className="entry-card-link"
          onClick={openEntry}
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
        onClick={openEntry}
      >
        <p className="card-quote">{entry.quote}</p>
        {Demo ? (
          <DemoStage compact paused cacheKey={`entry:${entry.id}`}>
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
