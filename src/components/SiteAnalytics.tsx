import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Analytics as VercelAnalytics } from '@vercel/analytics/react'
import { stripLocale } from '../lib/useLocale'

const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim()
const trackedPageViews = new Set<string>()
const clientIdKey = 'ioshub:ga:client-id'
const sessionKey = 'ioshub:ga:session'
const sessionTimeout = 30 * 60 * 1000

type GoogleAnalyticsSession = {
  id: number
  lastActivity: number
  sequence: number
}

function readStorage(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function writeStorage(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* Storage may be unavailable in privacy mode. */
  }
}

function getClientId() {
  const existing = readStorage(clientIdKey)
  if (existing) return existing

  const clientId = `${Math.floor(Math.random() * 1_000_000_000)}.${Math.floor(
    Date.now() / 1000,
  )}`
  writeStorage(clientIdKey, clientId)
  return clientId
}

function getSession() {
  const now = Date.now()
  let session: GoogleAnalyticsSession | null = null

  try {
    session = JSON.parse(readStorage(sessionKey) ?? 'null') as GoogleAnalyticsSession | null
  } catch {
    session = null
  }

  if (!session || now - session.lastActivity > sessionTimeout) {
    session = {
      id: Math.floor(now / 1000),
      lastActivity: now,
      sequence: 0,
    }
  }

  session.lastActivity = now
  session.sequence += 1
  writeStorage(sessionKey, JSON.stringify(session))
  return session
}

function trackGooglePageView(id: string, path: string) {
  const session = getSession()
  const params = new URLSearchParams({
    v: '2',
    tid: id,
    cid: getClientId(),
    sid: String(session.id),
    sct: '1',
    seg: '0',
    en: 'page_view',
    dl: window.location.href,
    dp: path,
    dt: document.title,
    _p: String(Date.now()),
    _s: String(session.sequence),
    ul: navigator.language.toLowerCase(),
  })

  void fetch(`/_metrics/event?${params.toString()}`, {
    method: 'POST',
    body: '',
    credentials: 'omit',
    keepalive: true,
  }).catch(() => {
    /* Analytics failures must not affect the page. */
  })
}

export function SiteAnalytics() {
  const location = useLocation()
  const path = `${location.pathname}${location.search}`
  const route = stripLocale(location.pathname)

  useEffect(() => {
    if (!import.meta.env.PROD || !measurementId) return

    const pageViewId = location.key
    if (trackedPageViews.has(pageViewId)) return
    trackedPageViews.add(pageViewId)
    trackGooglePageView(measurementId, path)
  }, [location.key, path])

  return <VercelAnalytics route={route} path={path} />
}
