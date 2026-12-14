import { useEffect, useMemo, useState, type MouseEvent } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Copy, Star } from 'lucide-react'
import { entryMap, categoryMap, localizedEntries } from '../data'
import type { Entry } from '../data/types'
import { localizeCategory, localizeEntry } from '../data/i18n'
import { DemoStage } from '../demos/DemoStage'
import { getDemo } from '../demos/registry'
import { GlassPlayground } from '../components/GlassPlayground'
import { LocalizedDemo } from '../components/LocalizedDemo'
import { useLocale } from '../lib/useLocale'
import { backToCatalogWithTransition } from '../lib/viewTransition'

type Translate = (key: string, values?: Record<string, string | number>) => string

function entryToMarkdown(e: Entry, locale: 'zh' | 'en', t: Translate) {
  const lines = [
    `# ${locale === 'en' ? e.name : `${e.zh} ${e.name}`}`,
    '',
    `> ${e.quote}`,
    '',
    e.summary,
    '',
  ]
  if (e.detail?.length) {
    lines.push(...e.detail.flatMap((d) => [d, '']))
  }
  if (e.states?.length) {
    lines.push(
      `## ${t('entry.states')}`,
      '',
      locale === 'en'
        ? '| State | Description | SwiftUI | UIKit |'
        : '| 状态 | 说明 | SwiftUI | UIKit |',
      '| --- | --- | --- | --- |',
    )
    for (const s of e.states) {
      lines.push(
        locale === 'en'
          ? `| ${s.name} | ${s.desc} | ${s.swiftui ?? ''} | ${s.uikit ?? ''} |`
          : `| ${s.name}（${s.zh}） | ${s.desc} | ${s.swiftui ?? ''} | ${s.uikit ?? ''} |`,
      )
    }
    lines.push('')
  }
  if (e.api?.length) {
    lines.push(
      `## ${t('entry.implementation')}`,
      '',
      locale === 'en' ? '| Term | SwiftUI | UIKit |' : '| 术语 | SwiftUI | UIKit |',
      '| --- | --- | --- |',
    )
    for (const a of e.api) {
      lines.push(`| ${a.term} | ${a.swiftui ?? ''} | ${a.uikit ?? ''} |`)
    }
    lines.push('')
  }
  if (e.prompt) lines.push(`## ${t('entry.aiPrompt')}`, '', '```text', e.prompt, '```', '')
  if (e.pitfalls?.length) {
    lines.push(`## ${t('entry.pitfalls')}`, '', ...e.pitfalls.map((p) => `- ${p}`), '')
  }
  if (e.refs?.length) {
    lines.push(`## ${t('entry.references')}`, '', ...e.refs.map((r) => `- [${r.label}](${r.url})`), '')
  }
  return lines.join('\n')
}

function CopyButton({ text, label }: { text: string; label?: string }) {
  const [done, setDone] = useState(false)
  const { t } = useLocale()
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
          setDone(true)
          setTimeout(() => setDone(false), 1600)
        } catch {
          /* 剪贴板不可用时忽略 */
        }
      }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        height: 32,
        padding: '0 12px',
        borderRadius: 8,
        background: done ? 'var(--ds-success)' : 'var(--ds-primary)',
        color: done ? '#fff' : 'var(--ds-primary-fg)',
        fontSize: 13,
        fontWeight: 600,
        transition: 'background .2s var(--ease)',
      }}
    >
      {done ? <Check size={14} /> : <Copy size={14} />}
      <span className="topbar-copy-label">{done ? t('entry.copied') : (label ?? t('entry.copy'))}</span>
    </button>
  )
}

export function EntryPage({
  saved,
  onToggleSave,
}: {
  saved: string[]
  onToggleSave: (id: string) => void
}) {
  const { entryId } = useParams<{ entryId: string }>()
  const { locale, t, path } = useLocale()
  const navigate = useNavigate()
  const location = useLocation()
  const list = useMemo(() => localizedEntries(locale), [locale])
  const sourceEntry = entryId ? entryMap.get(entryId) : undefined
  const entry = sourceEntry ? localizeEntry(sourceEntry, locale) : undefined

  const { prev, next } = useMemo(() => {
    const i = list.findIndex((e) => e.id === entryId)
    return {
      prev: i > 0 ? list[i - 1] : undefined,
      next: i >= 0 && i < list.length - 1 ? list[i + 1] : undefined,
    }
  }, [entryId, list])

  useEffect(() => {
    if (entry) {
      document.title =
        locale === 'en'
          ? t('meta.entryTitle', { name: entry.name })
          : `${entry.zh} ${entry.name} · iOSHUB`
    }
    return () => {
      document.title = t('meta.siteTitle')
    }
  }, [entry, locale, t])

  if (!entry) {
    return (
      <main className="detail">
        <p style={{ color: 'var(--ds-text-2)' }}>{t('entry.notFound')}</p>
        <Link to={path('/')} style={{ color: 'var(--ds-accent)', fontWeight: 600 }}>
          ← {t('entry.backToDictionary')}
        </Link>
      </main>
    )
  }

  const Demo = getDemo(entry.demo)
  const category = localizeCategory(categoryMap[entry.category], locale)
  const isSaved = saved.includes(entry.id)
  const markdown = entryToMarkdown(entry, locale, t)
  const backHref =
    (location.state as { fromCatalog?: string } | null)?.fromCatalog ??
    path(`/c/${entry.category}`)
  const handleBack = (event: MouseEvent<HTMLAnchorElement>) => {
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
    backToCatalogWithTransition({ navigate, to: backHref, entryId: entry.id })
  }

  return (
    <>
      {prev ? (
        <Link
          to={path(`/entry/${prev.id}`)}
          className="float-nav"
          style={{ left: 24 }}
          title={locale === 'en' ? prev.name : prev.zh}
        >
          <ArrowLeft size={15} /> {locale === 'en' ? prev.name : prev.zh}
        </Link>
      ) : null}
      {next ? (
        <Link
          to={path(`/entry/${next.id}`)}
          className="float-nav"
          style={{ right: 24 }}
          title={locale === 'en' ? next.name : next.zh}
        >
          {locale === 'en' ? next.name : next.zh} <ArrowRight size={15} />
        </Link>
      ) : null}

      <main className="detail">
        <div className="detail-topbar">
          <Link
            to={backHref}
            onClick={handleBack}
            className="topbar-back"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              height: 30,
              padding: '0 10px',
              border: '1px solid var(--ds-line)',
              borderRadius: 8,
              fontSize: 13,
              color: 'var(--ds-text-2)',
            }}
          >
            <ArrowLeft size={14} />
            {t('entry.back')}
          </Link>
          <span className="topbar-crumb" style={{ fontSize: 13, color: 'var(--ds-text-3)' }}>
            {locale === 'en' ? category.name : category.zh} › {entry.sub ?? entry.name}
          </span>
          <div className="topbar-actions" style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
            <button
              type="button"
              aria-label={isSaved ? t('entry.cancelSave') : t('entry.save')}
              aria-pressed={isSaved}
              onClick={() => onToggleSave(entry.id)}
              style={{
                width: 32,
                height: 32,
                borderRadius: 999,
                display: 'grid',
                placeItems: 'center',
                color: isSaved ? 'var(--ds-accent)' : 'var(--ds-text-3)',
              }}
            >
              <Star size={17} fill={isSaved ? 'var(--ds-accent)' : 'none'} />
            </button>
            <CopyButton text={markdown} label={t('entry.copyMarkdown')} />
          </div>
        </div>

        <header className="detail-hero">
          <h1>
            {locale === 'en' ? entry.name : entry.zh}
            {locale === 'zh' ? <span>{entry.name}</span> : null}
          </h1>
          <div className="dh-quote">
            <small>{t('entry.youMightSay')}</small>
            {entry.quote}
          </div>
          <p style={{ fontSize: 16, lineHeight: '28.8px', color: 'var(--ds-text-2)', marginBottom: 22 }}>
            <strong style={{ color: 'var(--ds-text)', fontWeight: 600 }}>{entry.summary}</strong>
          </p>
          {entry.aliases?.length ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center', marginBottom: 22 }}>
              <span style={{ fontSize: 12, color: 'var(--ds-text-3)' }}>{t('entry.alsoCalled')}</span>
              {entry.aliases.map((a) => (
                <em key={a} className="alias-pill" style={{ fontStyle: 'normal' }}>
                  {a}
                </em>
              ))}
            </div>
          ) : null}

          {Demo ? (
            <DemoStage
              designWidth={380}
              maxScale={1.6}
              cacheKey={`entry:${entry.id}`}
            >
              <LocalizedDemo>
                <Demo />
              </LocalizedDemo>
            </DemoStage>
          ) : null}
        </header>

        {entry.id === 'liquid-glass' ? <GlassPlayground /> : null}

        {entry.detail?.length ? (
          <section style={{ marginTop: 32 }}>
            {entry.detail.map((p, i) => (
              <p key={i} style={{ fontSize: 15, lineHeight: '26px', color: 'var(--ds-text-2)', margin: '0 0 12px' }}>
                {p}
              </p>
            ))}
          </section>
        ) : null}

        {entry.prompt ? (
          <section style={{ marginTop: 28 }}>
            <div className="prompt-card">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '12px 16px',
                  borderBottom: '1px solid var(--ds-line)',
                }}
              >
                <strong style={{ fontSize: 15 }}>{t('entry.aiPrompt')}</strong>
                <span style={{ marginLeft: 'auto' }}>
                  <CopyButton text={entry.prompt} />
                </span>
              </div>
              <pre
                style={{
                  margin: 0,
                  padding: '14px 16px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 13.5,
                  lineHeight: '23px',
                  color: 'var(--ds-text-2)',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}
              >
                {entry.prompt}
              </pre>
            </div>
          </section>
        ) : null}

        {entry.states?.length ? (
          <section style={{ marginTop: 36 }}>
            <h2 className="section-title">{t('entry.states')}</h2>
            <div style={{ border: '1px solid var(--ds-line)', borderRadius: 'var(--ds-radius-md)', overflow: 'hidden' }}>
              <table className="state-table">
                <thead>
                  <tr>
                    <th style={{ width: '26%' }}>{t('entry.state')}</th>
                    <th>{t('entry.description')}</th>
                    <th style={{ width: '28%' }}>SwiftUI</th>
                    <th style={{ width: '24%' }}>UIKit</th>
                  </tr>
                </thead>
                <tbody>
                  {entry.states.map((s) => (
                    <tr key={s.name}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{s.name}</div>
                        {locale === 'zh' ? (
                          <div style={{ fontSize: 12, color: 'var(--ds-text-3)' }}>{s.zh}</div>
                        ) : null}
                      </td>
                      <td style={{ color: 'var(--ds-text-2)' }}>{s.desc}</td>
                      <td>{s.swiftui ? <code className="code-chip">{s.swiftui}</code> : '—'}</td>
                      <td>{s.uikit ? <code className="code-chip">{s.uikit}</code> : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        {entry.api?.length ? (
          <section style={{ marginTop: 36 }}>
            <h2 className="section-title">{t('entry.implementation')}</h2>
            <div style={{ border: '1px solid var(--ds-line)', borderRadius: 'var(--ds-radius-md)', overflow: 'hidden' }}>
              <table className="state-table">
                <thead>
                  <tr>
                    <th style={{ width: '24%' }}>{t('entry.term')}</th>
                    <th style={{ width: '34%' }}>SwiftUI</th>
                    <th style={{ width: '30%' }}>UIKit</th>
                    <th>{t('entry.notes')}</th>
                  </tr>
                </thead>
                <tbody>
                  {entry.api.map((a) => (
                    <tr key={a.term}>
                      <td style={{ fontWeight: 600 }}>{a.term}</td>
                      <td>{a.swiftui ? <code className="code-chip">{a.swiftui}</code> : '—'}</td>
                      <td>{a.uikit ? <code className="code-chip">{a.uikit}</code> : '—'}</td>
                      <td style={{ color: 'var(--ds-text-3)', fontSize: 13 }}>{a.note ?? ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        {entry.confusable?.length ? (
          <section style={{ marginTop: 36 }}>
            <h2 className="section-title">{t('entry.confusable')}</h2>
            <div style={{ display: 'grid', gap: 10 }}>
              {entry.confusable.map((c) => {
                const other = entryMap.get(c.id)
                if (!other) return null
                return (
                  <div
                    key={c.id}
                    style={{
                      padding: '12px 14px',
                      border: '1px solid var(--ds-line)',
                      borderRadius: 'var(--ds-radius-md)',
                      background: 'var(--ds-surface-subtle)',
                    }}
                  >
                    <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>
                      {locale === 'en' ? entry.name : `${entry.zh} ${entry.name}`}{' '}
                      <span style={{ color: 'var(--ds-text-3)' }}>≠</span>{' '}
                      <Link to={path(`/entry/${other.id}`)} style={{ color: 'var(--ds-accent)' }}>
                        {locale === 'en' ? other.name : `${other.zh} ${other.name}`}
                      </Link>
                    </div>
                    <div style={{ fontSize: 14, color: 'var(--ds-text-2)' }}>{c.diff}</div>
                  </div>
                )
              })}
            </div>
          </section>
        ) : null}

        {entry.pitfalls?.length ? (
          <section style={{ marginTop: 36 }}>
            <h2 className="section-title">{t('entry.pitfalls')}</h2>
            <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 8, color: 'var(--ds-text-2)', fontSize: 14.5 }}>
              {entry.pitfalls.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </section>
        ) : null}

        {entry.related?.length ? (
          <section style={{ marginTop: 36 }}>
            <h2 className="section-title">{t('entry.related')}</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {entry.related.map((id) => {
                const other = entryMap.get(id)
                if (!other) return null
                return (
                  <Link
                    key={id}
                    to={path(`/entry/${id}`)}
                    style={{
                      padding: '7px 12px',
                      border: '1px solid var(--ds-line)',
                      borderRadius: 999,
                      fontSize: 13.5,
                      color: 'var(--ds-text-2)',
                    }}
                  >
                    {locale === 'en' ? (
                      other.name
                    ) : (
                      <>
                        {other.zh}{' '}
                        <span style={{ color: 'var(--ds-accent)' }}>{other.name}</span>
                      </>
                    )}
                  </Link>
                )
              })}
            </div>
          </section>
        ) : null}

        {entry.refs?.length ? (
          <section style={{ marginTop: 36 }}>
            <h2 className="section-title">{t('entry.references')}</h2>
            <div style={{ display: 'grid', gap: 8 }}>
              {entry.refs.map((r) => (
                <a
                  key={r.url}
                  href={r.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 14px',
                    background: 'var(--ds-surface-subtle)',
                    border: '1px solid var(--ds-line)',
                    borderRadius: 8,
                    fontSize: 14,
                    color: 'var(--ds-text)',
                  }}
                >
                  <span style={{ flex: 1 }}>{r.label}</span>
                  <span style={{ fontSize: 12, color: 'var(--ds-text-3)' }}>↗</span>
                </a>
              ))}
            </div>
          </section>
        ) : null}
      </main>
    </>
  )
}
