import { Fragment, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Box,
  Check,
  Copy,
  Layers,
  MousePointer2,
  Smartphone,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { entries, entryMap } from '../data'
import { demoKeys } from '../demos/registry'
import { platformEntries } from '../platforms'
import { useLocale } from '../lib/useLocale'
import '../styles/skill.css'

const repoUrl = 'https://github.com/nexsjournal/ioshub-dictionary'
const skillUrl = `${repoUrl}/blob/main/skills/ioshub/SKILL.md`

function termLabel(id: string, locale: 'zh' | 'en') {
  const entry = entryMap.get(id)
  if (!entry) return id
  return locale === 'zh' && entry.zh !== entry.name ? `${entry.name}（${entry.zh}）` : entry.name
}

function plainSkillText(text: string, locale: 'zh' | 'en') {
  return text.replace(/\[\[([a-z0-9-]+)\]\]/g, (_, id: string) => termLabel(id, locale))
}

function SkillRichText({ text }: { text: string }) {
  const { locale, path } = useLocale()
  const parts = text.split(/(\[\[[a-z0-9-]+\]\])/g)

  return (
    <>
      {parts.map((part, index) => {
        const match = part.match(/^\[\[([a-z0-9-]+)\]\]$/)
        if (!match) return <Fragment key={index}>{part}</Fragment>
        const entry = entryMap.get(match[1])
        if (!entry) return <Fragment key={index}>{part}</Fragment>
        return (
          <Link key={index} to={path(`/entry/${entry.id}`)} className="skill-term">
            {termLabel(entry.id, locale)}
            <ArrowUpRight size={10} aria-hidden />
          </Link>
        )
      })}
    </>
  )
}

function SkillCopyButton({
  text,
  label,
  copiedLabel,
  compact = false,
}: {
  text: string
  label: string
  copiedLabel: string
  compact?: boolean
}) {
  const [done, setDone] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current)
    },
    [],
  )

  return (
    <button
      type="button"
      className="skill-copy"
      data-done={done || undefined}
      data-compact={compact || undefined}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
          setDone(true)
          if (timer.current) window.clearTimeout(timer.current)
          timer.current = window.setTimeout(() => setDone(false), 1600)
        } catch {
          /* Clipboard availability is browser-dependent. */
        }
      }}
    >
      {done ? <Check size={14} /> : <Copy size={14} />}
      <span>{done ? copiedLabel : label}</span>
    </button>
  )
}

export function SkillPage() {
  const { t, locale, path } = useLocale()
  const installCommand = t('skill.install.command')
  const normalizedBrief = t('skill.feature1.after')

  useEffect(() => {
    document.title = t('skill.metaTitle')
  }, [t])

  return (
    <main className="skill-page">
      <div className="skill-shell">
        <div className="skill-breadcrumb">
          <Link to={path('/')}>iOSHUB</Link>
          <i>/</i>
          <span>Agent Skill</span>
        </div>

        <section className="skill-hero">
          <div className="skill-hero-copy">
            <span className="skill-kicker">
              <Sparkles size={12} aria-hidden />
              {t('skill.eyebrow')}
            </span>
            <h1>
              {t('skill.heroTitleLead')}{' '}
              <br />
              <em>{t('skill.heroTitleAccent')}</em>
            </h1>
            <p className="skill-hero-desc">{t('skill.heroDesc')}</p>
            <div className="skill-stats">
              <span>
                <strong>{entries.length + platformEntries.length}</strong>
                <small>{t('skill.stats.terms')}</small>
              </span>
              <span>
                <strong>3</strong>
                <small>{t('skill.stats.layers')}</small>
              </span>
              <span>
                <strong>{demoKeys.length}</strong>
                <small>{t('skill.stats.demos')}</small>
              </span>
            </div>
            <div className="skill-hero-actions">
              <a href="#skill-install" className="button-primary skill-hero-primary">
                {t('skill.heroInstall')} <ArrowRight size={14} />
              </a>
              <a href={repoUrl} target="_blank" rel="noreferrer" className="skill-link-button">
                {t('skill.heroGithub')} <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          <div className="skill-terminal">
            <div className="skill-terminal-bar">
              <span className="skill-traffic" aria-hidden>
                <i /> <i /> <i />
              </span>
              <span>{t('skill.terminal.title')}</span>
              <span className="skill-terminal-more" aria-hidden>
                •••
              </span>
            </div>
            <div className="skill-terminal-body">
              <div className="skill-terminal-label">
                <Terminal size={12} aria-hidden />
                {t('skill.terminal.label')}
              </div>
              <div className="skill-bubble skill-bubble-user">{t('skill.terminal.user')}</div>
              <div className="skill-agent-head">
                <span className="skill-agent-avatar">
                  <Sparkles size={12} aria-hidden />
                </span>
                <strong>iOSHUB Agent</strong>
                <span className="skill-agent-status">
                  <Check size={10} aria-hidden />
                  {t('skill.terminal.status')}
                </span>
              </div>
              <div className="skill-bubble skill-bubble-agent">
                <SkillRichText text={t('skill.terminal.agent')} />
              </div>
              <div className="skill-terminal-hint">
                <MousePointer2 size={12} aria-hidden />
                {t('skill.terminal.hint')}
              </div>
            </div>
          </div>
        </section>

        <section className="skill-install" id="skill-install">
          <div className="skill-install-copy">
            <span className="skill-eyebrow skill-eyebrow-invert">{t('skill.install.eyebrow')}</span>
            <h2>{t('skill.install.title')}</h2>
            <p>{t('skill.install.desc')}</p>
            <span className="skill-privacy">{t('skill.install.privacy')}</span>
          </div>
          <div className="skill-install-command">
            <pre>
              <code>{installCommand}</code>
            </pre>
            <div className="skill-install-actions">
              <SkillCopyButton
                text={installCommand}
                label={t('skill.install.copy')}
                copiedLabel={t('skill.install.copied')}
              />
              <a href={repoUrl} target="_blank" rel="noreferrer">
                {t('skill.install.github')} <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </section>

        <section className="skill-section">
          <header className="skill-section-head">
            <span className="skill-eyebrow">{t('skill.feature1.eyebrow')}</span>
            <h2>{t('skill.feature1.title')}</h2>
            <p>{t('skill.feature1.desc')}</p>
          </header>
          <div className="skill-translate">
            <div className="skill-panel skill-panel-before">
              <span className="skill-panel-label">{t('skill.feature1.beforeLabel')}</span>
              <p>{t('skill.feature1.before')}</p>
            </div>
            <div className="skill-translate-arrow" aria-hidden>
              <ArrowDown size={14} />
            </div>
            <div className="skill-panel skill-panel-after">
              <div className="skill-panel-head">
                <span className="skill-panel-label">{t('skill.feature1.afterLabel')}</span>
                <SkillCopyButton
                  text={plainSkillText(normalizedBrief, locale)}
                  label={t('skill.feature1.copy')}
                  copiedLabel={t('skill.feature1.copied')}
                  compact
                />
              </div>
              <p>
                <SkillRichText text={normalizedBrief} />
              </p>
            </div>
          </div>
        </section>

        <section className="skill-section">
          <header className="skill-section-head">
            <span className="skill-eyebrow">{t('skill.feature2.eyebrow')}</span>
            <h2>{t('skill.feature2.title')}</h2>
            <p>{t('skill.feature2.desc')}</p>
          </header>
          <div className="skill-hint-grid">
            <div className="skill-panel skill-panel-before">
              <span className="skill-panel-label">{t('skill.feature2.userLabel')}</span>
              <p>{t('skill.feature2.user')}</p>
            </div>
            <div className="skill-panel skill-panel-hint">
              <div className="skill-hint-head">
                <span>
                  <Sparkles size={12} aria-hidden />
                  {t('skill.feature2.hintLabel')}
                </span>
              </div>
              <p>
                <SkillRichText text={t('skill.feature2.hint')} />
              </p>
            </div>
          </div>
          <ul className="skill-rule-list">
            <li>
              <Check size={13} />
              {t('skill.feature2.rules.a')}
            </li>
            <li>
              <Check size={13} />
              {t('skill.feature2.rules.b')}
            </li>
            <li>
              <Check size={13} />
              {t('skill.feature2.rules.c')}
            </li>
          </ul>
        </section>

        <section className="skill-section">
          <header className="skill-section-head">
            <span className="skill-eyebrow">{t('skill.feature3.eyebrow')}</span>
            <h2>{t('skill.feature3.title')}</h2>
            <p>{t('skill.feature3.desc', { count: demoKeys.length, platforms: platformEntries.length })}</p>
          </header>
          <div className="skill-style-grid">
            <article className="skill-style-card">
              <span className="skill-style-icon">
                <Layers size={18} />
              </span>
              <h3>{t('skill.feature3.cards.namingTitle')}</h3>
              <p>{t('skill.feature3.cards.namingDesc')}</p>
            </article>
            <article className="skill-style-card">
              <span className="skill-style-icon">
                <Smartphone size={18} />
              </span>
              <h3>{t('skill.feature3.cards.nativeTitle')}</h3>
              <p>{t('skill.feature3.cards.nativeDesc')}</p>
            </article>
            <article className="skill-style-card">
              <span className="skill-style-icon">
                <Box size={18} />
              </span>
              <h3>{t('skill.feature3.cards.demoTitle')}</h3>
              <p>{t('skill.feature3.cards.demoDesc')}</p>
            </article>
          </div>
          <p className="skill-note">{t('skill.feature3.note')}</p>
        </section>

        <section className="skill-section">
          <header className="skill-section-head">
            <span className="skill-eyebrow">{t('skill.prompts.eyebrow')}</span>
            <h2>{t('skill.prompts.title')}</h2>
          </header>
          <div className="skill-prompts">
            {[1, 2, 3, 4].map((index) => (
              <div className="skill-prompt-row" key={index}>
                <span className="skill-prompt-index">0{index}</span>
                <div>
                  <p>{t(`skill.prompts.q${index}`)}</p>
                  <span>{t(`skill.prompts.a${index}`)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="skill-section">
          <header className="skill-section-head">
            <span className="skill-eyebrow">{t('skill.principles.eyebrow')}</span>
            <h2>{t('skill.principles.title')}</h2>
          </header>
          <div className="skill-principles">
            {[1, 2, 3, 4, 5, 6].map((index) => (
              <div key={index}>
                <Check size={13} />
                <span>{t(`skill.principles.p${index}`)}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="skill-cta">
          <div>
            <span className="skill-eyebrow skill-eyebrow-invert">{t('skill.cta.eyebrow')}</span>
            <h2>{t('skill.cta.title')}</h2>
            <p>{t('skill.cta.desc', { count: demoKeys.length })}</p>
          </div>
          <div className="skill-cta-actions">
            <SkillCopyButton
              text={t('skill.cta.command')}
              label={t('skill.cta.copy')}
              copiedLabel={t('skill.cta.copied')}
            />
            <a href={skillUrl} target="_blank" rel="noreferrer" className="skill-link-button">
              {t('skill.cta.github')} <ArrowUpRight size={13} />
            </a>
          </div>
        </section>
      </div>
    </main>
  )
}
