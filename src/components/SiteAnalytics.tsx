import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Analytics as VercelAnalytics } from '@vercel/analytics/react'
import { stripLocale } from '../lib/useLocale'

const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim()
const trackedPageViews = new Set<string>()

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

function initializeGoogleAnalytics(id: string) {
  window.dataLayer = window.dataLayer || []
  window.gtag =
    window.gtag ||
    function gtagCommand() {
      window.dataLayer?.push(arguments)
    }

  if (!document.querySelector(`script[data-ioshub-ga="${id}"]`)) {
    const script = document.createElement('script')
    script.async = true
    script.src = `/_metrics/script.js?id=${encodeURIComponent(id)}`
    script.dataset.ioshubGa = id
    document.head.appendChild(script)

    window.gtag('js', new Date())
    window.gtag('config', id, {
      send_page_view: false,
      transport_url: new URL('/_metrics/event', window.location.origin).toString(),
    })
  }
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

    initializeGoogleAnalytics(measurementId)
    window.gtag?.('event', 'page_view', {
      page_location: window.location.href,
      page_path: path,
      page_title: document.title,
      send_to: measurementId,
    })
  }, [location.key, path])

  return <VercelAnalytics route={route} path={path} />
}
