import { Link, useLocation } from 'react-router-dom'
import { Star } from 'lucide-react'
import type {
  AndroidSkin,
  LocalizedPlatformEntry,
  Surface,
} from '../../platforms/types'
import { localizePlatformEntry } from '../../platforms/types'
import { platformCategoryLabel, platformEntries } from '../../platforms'
import { platformEntryPath, withSkin } from '../../platforms/routes'
import { useLocale } from '../../lib/useLocale'
import { PlatformPreview } from './preview/PlatformPreview'

const surfaceLabels: Record<Surface, { zh: string; en: string }> = {
  app: { zh: '应用内', en: 'App surface' },
  notification: { zh: '通知', en: 'Notification' },
  widget: { zh: '桌面组件', en: 'Widget' },
  'lock-screen': { zh: '锁屏', en: 'Lock screen' },
  system: { zh: '系统', en: 'System surface' },
}

export function PlatformEntryCard({
  entry,
  skin,
  theme,
  saved,
  onToggleSave,
}: {
  entry: LocalizedPlatformEntry
  skin: AndroidSkin
  theme: 'light' | 'dark'
  saved: boolean
  onToggleSave: (id: string) => void
}) {
  const { locale, t, path } = useLocale()
  useLocation()
  const href = withSkin(path(platformEntryPath(entry.platform, entry.id)), skin)
  const surface = surfaceLabels[entry.surface][locale]
  const category = platformCategoryLabel(entry.category, locale)
  const categoryCount = platformEntries.filter(
    (candidate) =>
      candidate.platform === entry.platform &&
      candidate.category === entry.category &&
      (!candidate.skins || candidate.skins.includes(skin)),
  ).length

  return (
    <article className="platform-card" data-platform={entry.platform} data-entry-id={entry.id}>
      <div className="platform-card-head">
        <Link to={href} aria-label={entry.name}>
          <h3>
            {entry.name}
            {locale === 'zh' && entry.enName !== entry.name ? (
              <span>{entry.enName}</span>
            ) : null}
          </h3>
        </Link>
        <button
          type="button"
          className="save-button"
          aria-label={saved ? t('entry.cancelSave') : t('entry.save')}
          aria-pressed={saved}
          data-saved={saved || undefined}
          onClick={() => onToggleSave(entry.id)}
        >
          <Star size={16} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <p className="platform-card-quote">{entry.quote}</p>
      <Link to={href} className="platform-card-preview" tabIndex={-1} aria-hidden>
        <PlatformPreview
          entry={entry}
          skin={skin}
          theme={theme}
          compact
          variantId={entry.demo.initialVariant}
        />
      </Link>
      <div className="platform-card-foot">
        <span>{entry.family}</span>
        <i />
        <span>{surface}</span>
        <i />
        <span>{category} {categoryCount}</span>
        <span className="platform-evidence" data-level={entry.evidence}>
          {entry.evidence}
        </span>
      </div>
    </article>
  )
}

export function localizedPlatformCard(
  entry: Parameters<typeof localizePlatformEntry>[0],
  locale: 'zh' | 'en',
) {
  return localizePlatformEntry(entry, locale)
}
