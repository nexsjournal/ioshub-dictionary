import { platformEntries } from '../../platforms'
import { localizePlatformEntry } from '../../platforms/types'
import { useLocale } from '../../lib/useLocale'
import { PlatformEntryCard } from './PlatformEntryCard'

export default function PlatformSavedSection({
  saved,
  theme,
  onToggleSave,
}: {
  saved: string[]
  theme: 'light' | 'dark'
  onToggleSave: (id: string) => void
}) {
  const { locale } = useLocale()
  const items = platformEntries
    .filter((entry) => saved.includes(entry.id))
    .map((entry) => localizePlatformEntry(entry, locale))

  if (!items.length) return null

  return (
    <section style={{ marginTop: 32 }}>
      <div className="saved-group-head">
        <span>Android · HarmonyOS · Material / OEM surfaces</span>
        <small>{items.length}</small>
      </div>
      <div className="platform-grid">
        {items.map((entry) => (
          <PlatformEntryCard
            key={entry.id}
            entry={entry}
            skin={entry.skins?.[0] ?? 'material'}
            theme={theme}
            saved
            onToggleSave={onToggleSave}
          />
        ))}
      </div>
    </section>
  )
}
