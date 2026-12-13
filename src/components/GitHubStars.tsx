import { useEffect, useState } from 'react'
import { Star } from 'lucide-react'
import { useLocale } from '../lib/useLocale'

const REPO = 'nexsjournal/ioshub-dictionary'
const REPO_URL = `https://github.com/${REPO}`
const API_URL = `https://api.github.com/repos/${REPO}`
const FALLBACK_URL = `https://img.shields.io/github/stars/${REPO}.json`
const CACHE_KEY = 'ioshub:github-stars'
const CACHE_TTL = 10 * 60 * 1000

type StarCache = {
  count: number
  at: number
}

function GitHubMark({ size = 15 }: { size?: number }) {
  return (
    <svg
      className="github-stars-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.4-5.25 5.69.41.35.77 1.04.77 2.1v3.11c0 .3.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

function readCache(): StarCache | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<StarCache>
    if (typeof parsed.count !== 'number' || typeof parsed.at !== 'number') return null
    return { count: parsed.count, at: parsed.at }
  } catch {
    return null
  }
}

function writeCache(count: number) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ count, at: Date.now() }))
  } catch {
    /* ignore unavailable storage */
  }
}

async function fetchStarCount(signal: AbortSignal) {
  try {
    const response = await fetch(API_URL, {
      headers: { Accept: 'application/vnd.github+json' },
      signal,
    })
    if (response.ok) {
      const data = (await response.json()) as { stargazers_count?: unknown }
      if (typeof data.stargazers_count === 'number') return data.stargazers_count
    }
  } catch {
    /* try the cached badge endpoint below */
  }

  try {
    const response = await fetch(FALLBACK_URL, { signal })
    if (response.ok) {
      const data = (await response.json()) as { message?: unknown }
      const count = Number(data.message)
      if (Number.isFinite(count)) return count
    }
  } catch {
    /* keep the last known value */
  }

  return null
}

export function GitHubStars() {
  const { locale, t } = useLocale()
  const [count, setCount] = useState<number | null>(() => readCache()?.count ?? null)

  useEffect(() => {
    const cached = readCache()
    if (cached) setCount(cached.count)
    if (cached && Date.now() - cached.at < CACHE_TTL) return

    const controller = new AbortController()
    let active = true
    void fetchStarCount(controller.signal).then((next) => {
      if (!active || next === null) return
      setCount(next)
      writeCache(next)
    })

    return () => {
      active = false
      controller.abort()
    }
  }, [])

  const display =
    count === null
      ? '—'
      : new Intl.NumberFormat(locale === 'en' ? 'en-US' : 'zh-CN').format(count)
  const accessibleLabel =
    count === null
      ? t('nav.githubProject')
      : `${t('nav.githubProject')} · ${t('nav.githubStars', { count: display })}`

  return (
    <a
      className="github-stars"
      href={REPO_URL}
      target="_blank"
      rel="noreferrer"
      aria-label={accessibleLabel}
      title={accessibleLabel}
    >
      <GitHubMark size={15} />
      <span className="github-stars-label">{t('nav.project')}</span>
      <span className="github-stars-divider" aria-hidden />
      <Star className="github-stars-star" size={13} fill="currentColor" aria-hidden />
      <span className="github-stars-count">{display}</span>
    </a>
  )
}
