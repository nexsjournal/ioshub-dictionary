import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Info,
  ShieldCheck,
  Star,
} from 'lucide-react'
import {
  androidSkins,
  getPlatformEntry,
  isAndroidSkin,
  platformCategoryLabel,
  platformCategoryMap,
  platformEntryMap,
} from '../platforms'
import type {
  AndroidSkin,
  LocalizedPlatformEntry,
  Platform,
  PlatformEntry,
  PlatformSource,
} from '../platforms/types'
import { localizePlatformEntry, text } from '../platforms/types'
import {
  platformCategoryPath,
  platformEntryPath,
  platformRoot,
  withSkin,
} from '../platforms/routes'
import { useLocale } from '../lib/useLocale'
import { PlatformLiveDemo } from '../components/platform/preview/PlatformPreview'

const runtimeLabels = {
  compose: 'Compose',
  views: 'Views',
  arkui: 'ArkUI',
  hds: 'HDS',
  'android-public-api': 'Platform API',
} as const

const surfaceLabels = {
  app: { zh: '应用内', en: 'App surface' },
  notification: { zh: '通知', en: 'Notification' },
  widget: { zh: '桌面组件', en: 'Widget' },
  'lock-screen': { zh: '锁屏', en: 'Lock screen' },
  system: { zh: '系统表面', en: 'System surface' },
} as const

function CopyButton({ text: value, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false)
  const { t } = useLocale()
  return (
    <button
      type="button"
      className="platform-copy-button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value)
          setDone(true)
          window.setTimeout(() => setDone(false), 1600)
        } catch {
          /* clipboard unavailable */
        }
      }}
    >
      {done ? <Check size={14} /> : <Copy size={14} />}
      {done ? t('entry.copied') : label}
    </button>
  )
}

function entryMarkdown(entry: LocalizedPlatformEntry, locale: 'zh' | 'en') {
  const lines = [
    `# ${entry.name}${locale === 'zh' ? ` ${entry.zhName}` : ''}`,
    '',
    `> ${entry.quote}`,
    '',
    entry.summary,
    '',
  ]
  if (entry.detail.length) lines.push(...entry.detail.flatMap((paragraph) => [paragraph, '']))
  lines.push(
    locale === 'zh' ? '## 解剖' : '## Anatomy',
    '',
    ...entry.anatomy.map((slot) => `- \`${slot.slot}\` ${slot.label}`),
    '',
    locale === 'zh' ? '## 变体' : '## Variants',
    '',
    ...entry.variants.map((variant) => `- ${variant.label}${variant.note ? ` — ${variant.note}` : ''}`),
    '',
    locale === 'zh' ? '## 状态' : '## States',
    '',
    ...entry.states.map((state) => `- **${state.label}** — ${state.trigger}`),
    '',
    locale === 'zh' ? '## 实现名' : '## Implementation',
    '',
    ...entry.implementation.map(
      (item) => `- ${runtimeLabels[item.runtime]}: \`${item.symbol}\`${item.since ? ` (${item.since})` : ''}`,
    ),
    '',
  )
  if (entry.prompt) {
    lines.push(locale === 'zh' ? '## 给 AI Builder' : '## AI Builder prompt', '', '```text', entry.prompt, '```', '')
  }
  if (entry.pitfalls.length) {
    lines.push(locale === 'zh' ? '## 注意' : '## Caveats', '', ...entry.pitfalls.map((item) => `- ${item}`), '')
  }
  lines.push(
    locale === 'zh' ? '## 来源' : '## Sources',
    '',
    ...entry.sources.map((source) => `- [${source.label}](${source.url})`),
  )
  return lines.join('\n')
}

function Section({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="platform-detail-section">
      <h2 className="section-title">{title}</h2>
      {children}
    </section>
  )
}

function findRelated(entry: LocalizedPlatformEntry) {
  return (entry.related ?? [])
    .map((id) => platformEntryMap.get(id))
    .filter((candidate): candidate is PlatformEntry => Boolean(candidate))
}

export function PlatformEntryPage({
  platform,
  theme,
  saved,
  onToggleSave,
}: {
  platform: Platform
  theme: 'light' | 'dark'
  saved: string[]
  onToggleSave: (id: string) => void
}) {
  const { entryId } = useParams<{ entryId: string }>()
  const [params] = useSearchParams()
  const location = useLocation()
  const { locale, t, path } = useLocale()
  const rawEntry = entryId ? getPlatformEntry(entryId) : undefined
  const entry = useMemo(
    () => (rawEntry ? localizePlatformEntry(rawEntry, locale) : undefined),
    [locale, rawEntry],
  )
  const selectedSkin: AndroidSkin =
    platform === 'android' && isAndroidSkin(params.get('skin'))
      ? (params.get('skin') as AndroidSkin)
      : 'material'
  const skin = rawEntry?.skins?.[0] ?? selectedSkin
  const category = rawEntry
    ? platformCategoryMap[rawEntry.category]
    : platformCategoryMap.navigation
  const categoryLabel = platformCategoryLabel(category.id, locale)
  const backHref =
    (location.state as { fromCatalog?: string } | null)?.fromCatalog ??
    withSkin(path(platformCategoryPath(platform, category.id)), skin)

  useEffect(() => {
    if (!entry) return
    document.title = `${entry.name}${locale === 'zh' ? ` ${entry.enName}` : ''} · ${platform === 'android' ? 'Android' : 'HarmonyOS'} · iOSHUB`
    return () => {
      document.title = 'iOSHUB'
    }
  }, [entry, locale, platform])

  const sources = useMemo<PlatformSource[]>(() => entry?.sources ?? [], [entry])
  const related = useMemo(() => (entry ? findRelated(entry) : []), [entry])

  if (!entry || !rawEntry || rawEntry.platform !== platform) {
    return (
      <main className="platform-missing">
        <h1>{t('platformEntry.notFound')}</h1>
        <p>{t('platformEntry.notFoundDescription')}</p>
        <Link className="button-primary" to={path(platformRoot(platform))} style={{ marginTop: 20 }}>
          {t('platformEntry.backToCatalog')} <ArrowLeft size={13} />
        </Link>
      </main>
    )
  }

  const isSaved = saved.includes(entry.id)
  const skinData = androidSkins.find((item) => item.id === skin) ?? androidSkins[0]
  const androidEyebrow =
    skin === 'material'
      ? t('platformEntry.androidEyebrow')
      : skin === 'hyperos'
        ? 'ANDROID / XIAOMI HYPEROS 4'
        : skin === 'coloros'
          ? 'ANDROID / OPPO COLOROS 17'
          : 'ANDROID / VIVO ORIGINOS 7'
  const markdown = entryMarkdown(entry, locale)
  const evidenceCopy =
    entry.evidence === 'official-spec'
      ? t('platformEntry.evidenceOfficial')
      : entry.evidence === 'derived'
        ? t('platformEntry.evidenceDerived')
        : entry.evidence === 'screenshot-observed'
          ? t('platformEntry.evidenceObserved')
          : t('platformEntry.evidenceMarketing')

  return (
    <main className="platform-detail" data-platform={platform}>
      <div className="platform-detail-topbar">
        <Link to={backHref} className="platform-detail-back">
          <ArrowLeft size={14} /> <span>{t('platformEntry.back')}</span>
        </Link>
        <span className="platform-detail-crumb">
          {categoryLabel} <span>›</span> {entry.family}
        </span>
        <div className="platform-detail-actions">
          <button
            type="button"
            className="save-button"
            aria-label={isSaved ? t('entry.cancelSave') : t('entry.save')}
            aria-pressed={isSaved}
            onClick={() => onToggleSave(entry.id)}
          >
            <Star size={17} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
          <CopyButton text={markdown} label={t('platformEntry.copyMarkdown')} />
        </div>
      </div>

      <div className="platform-detail-hero">
        <div className="platform-detail-copy">
          <span className="platform-hero-eyebrow">
            {platform === 'android' ? androidEyebrow : t('platformEntry.harmonyEyebrow')}
          </span>
          <h1>
            {entry.name}
            <span>
              {locale === 'zh'
                ? entry.enName !== entry.name
                  ? entry.enName
                  : entry.family
                : entry.family}
            </span>
          </h1>
          <div className="platform-detail-quote">{entry.quote}</div>
          <p className="platform-detail-summary">
            <strong>{entry.summary}</strong>
          </p>
          <div className="platform-detail-meta">
            <span className="platform-evidence" data-level={entry.evidence}>{entry.evidence}</span>
            <span className="platform-tag">{surfaceLabels[entry.surface][locale]}</span>
            <span className="platform-tag">{entry.family}</span>
            <span className="platform-tag">
              {platform === 'android' ? skinData.name : 'HarmonyOS HDS'}
            </span>
            <span className="platform-tag">{t('platformEntry.confidence')} {entry.confidence}</span>
          </div>
          <div className="platform-detail-actions">
            <span className="platform-tag" data-tone="accent">
              <ShieldCheck size={11} /> {evidenceCopy}
            </span>
            {entry.tags.slice(0, 4).map((tag) => (
              <span key={tag} className="platform-tag">{tag}</span>
            ))}
          </div>
        </div>

        <aside className="platform-demo-panel">
          <PlatformLiveDemo
            entry={entry}
            skin={skin}
            theme={theme}
            labels={{
              variant: t('platformEntry.variant'),
              state: t('platformEntry.state'),
              light: t('platformEntry.light'),
              dark: t('platformEntry.dark'),
              reset: t('platformEntry.reset'),
              note: t('platformEntry.demoNote'),
            }}
          />
        </aside>
      </div>

      <div className="platform-detail-body">
        {entry.detail.length ? (
          <Section title={t('platformEntry.overview')}>
            <div className="platform-prose">
              {entry.detail.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </Section>
        ) : null}

        <Section title={t('platformEntry.anatomy')}>
          <div className="platform-anatomy-grid">
            {entry.anatomy.map((slot) => (
              <div className="platform-anatomy-item" key={slot.slot}>
                <code>{slot.slot}</code>
                <strong>{slot.label}</strong>
                {slot.required ? <small>{t('platformEntry.required')}</small> : null}
              </div>
            ))}
          </div>
        </Section>

        <Section title={t('platformEntry.variants')}>
          <div className="platform-variant-grid">
            {entry.variants.map((variant) => (
              <div className="platform-variant-item" key={variant.id}>
                <strong>{variant.label}</strong>
                {variant.note ? <span>{variant.note}</span> : <span>{variant.id}</span>}
              </div>
            ))}
          </div>
        </Section>

        <Section title={t('platformEntry.states')}>
          <div className="platform-state-list">
            {entry.states.map((state) => (
              <div className="platform-state-item" key={state.id}>
                <div>
                  <strong>{state.label}</strong>
                  <code>{state.id}</code>
                </div>
                <p>{state.trigger}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title={t('platformEntry.implementation')}>
          <div className="platform-implementation-table">
            {entry.implementation.map((item, index) => (
              <div className="platform-implementation-row" key={`${item.runtime}-${item.symbol}-${index}`}>
                <span className="platform-runtime" data-runtime={item.runtime}>
                  {runtimeLabels[item.runtime]}
                </span>
                <div className="platform-implementation-symbol">
                  <code>{item.symbol}</code>
                  {item.note ? <small>{item.note}</small> : null}
                </div>
                <span className="platform-implementation-since">{item.since ?? '—'}</span>
              </div>
            ))}
          </div>
          <div className="platform-notice">
            <Info size={14} />
            <span>{t('platformEntry.implementationNote')}</span>
          </div>
        </Section>

        {entry.tokens.length ? (
          <Section title={t('platformEntry.tokens')}>
            <div className="platform-token-table">
              {entry.tokens.map((token) => (
                <div className="platform-token-row" key={token.name}>
                  <code>{token.name}</code>
                  <span>{token.value}</span>
                  <small>{token.layer}</small>
                </div>
              ))}
            </div>
          </Section>
        ) : null}

        {entry.prompt ? (
          <Section title={t('platformEntry.promptTitle')}>
            <div className="platform-prompt">
              <div className="platform-prompt-head">
                <strong>{t('platformEntry.promptTitle')}</strong>
                <span style={{ marginLeft: 'auto' }}>
                  <CopyButton text={entry.prompt} label={t('entry.copy')} />
                </span>
              </div>
              <pre>{entry.prompt}</pre>
            </div>
          </Section>
        ) : null}

        {entry.pitfalls.length ? (
          <Section title={t('platformEntry.pitfalls')}>
            <ul className="platform-prose" style={{ paddingLeft: 20 }}>
              {entry.pitfalls.map((pitfall, index) => (
                <li key={index}>{pitfall}</li>
              ))}
            </ul>
          </Section>
        ) : null}

        {related.length ? (
          <Section title={t('platformEntry.related')}>
            <div className="platform-related-row">
              {related.map((candidate) => {
                const label = text(candidate.name, locale)
                const candidateSkin = candidate.skins?.[0] ?? selectedSkin
                return (
                  <Link
                    key={candidate.id}
                    className="platform-related-link"
                    to={withSkin(
                      path(platformEntryPath(candidate.platform, candidate.id)),
                      candidateSkin,
                    )}
                  >
                    {label} <span>{candidate.family}</span>
                  </Link>
                )
              })}
            </div>
          </Section>
        ) : null}

        <Section title={t('platformEntry.sources')}>
          <div className="platform-source-grid">
            {sources.map((source) => (
              <a
                key={source.url}
                href={source.url}
                className="platform-source-link"
                target="_blank"
                rel="noreferrer"
              >
                <span>{source.label}</span>
                <small>{source.checkedAt}</small>
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
          <div className="platform-notice">
            <Info size={14} />
            <span>
              {entry.evidence === 'official-spec'
                ? t('platformEntry.noticeOfficial')
                : entry.evidence === 'derived'
                  ? t('platformEntry.noticeDerived')
                  : t('platformEntry.noticeObserved')}
            </span>
          </div>
        </Section>
      </div>
    </main>
  )
}
