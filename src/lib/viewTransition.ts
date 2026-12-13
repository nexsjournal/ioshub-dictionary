import type { NavigateFunction } from 'react-router-dom'

const scrollPositions = new Map<string, number>()
const MAX_REMEMBERED_SCROLLS = 60

let activeTransition: ViewTransition | null = null
let listenersAttached = false
let skippedAt = 0
let replayingSkippedClick = false

export function rememberScroll(key: string, top = window.scrollY) {
  if (!key) return
  scrollPositions.delete(key)
  scrollPositions.set(key, Math.max(0, top))
  while (scrollPositions.size > MAX_REMEMBERED_SCROLLS) {
    const oldest = scrollPositions.keys().next().value
    if (!oldest) break
    scrollPositions.delete(oldest)
  }
}

export function getRememberedScroll(key: string) {
  return scrollPositions.get(key) ?? 0
}

export function canStartViewTransition() {
  return (
    typeof document !== 'undefined' &&
    typeof document.startViewTransition === 'function' &&
    typeof window !== 'undefined' &&
    window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function attachInterruptListeners() {
  if (listenersAttached || typeof document === 'undefined') return
  listenersAttached = true

  document.addEventListener(
    'pointerdown',
    () => {
      if (!activeTransition) return
      const current = activeTransition
      activeTransition = null
      skippedAt = performance.now()
      try {
        current.skipTransition()
      } catch {
        /* The transition may already be finished. */
      }
    },
    true,
  )

  document.addEventListener(
    'click',
    (event) => {
      if (replayingSkippedClick || !skippedAt) return
      const elapsed = performance.now() - skippedAt
      skippedAt = 0
      if (elapsed > 450 || event.target !== document.documentElement) return
      const realTarget = document.elementFromPoint(event.clientX, event.clientY)
      if (!realTarget || realTarget === document.documentElement || realTarget === document.body) {
        return
      }
      replayingSkippedClick = true
      try {
        realTarget.dispatchEvent(
          new MouseEvent('click', {
            bubbles: true,
            cancelable: true,
            composed: true,
            button: event.button,
            buttons: event.buttons,
            clientX: event.clientX,
            clientY: event.clientY,
            ctrlKey: event.ctrlKey,
            shiftKey: event.shiftKey,
            altKey: event.altKey,
            metaKey: event.metaKey,
          }),
        )
      } finally {
        replayingSkippedClick = false
      }
    },
    true,
  )
}

function runViewTransition(update: () => void) {
  attachInterruptListeners()
  const root = document.documentElement
  root.dataset.vtActive = 'true'

  let transition: ViewTransition
  try {
    transition = document.startViewTransition(update)
  } catch (error) {
    delete root.dataset.vtActive
    delete root.dataset.vtDir
    throw error
  }

  activeTransition = transition
  return transition.finished
    .catch(() => {})
    .finally(() => {
      if (activeTransition === transition) activeTransition = null
      if (!activeTransition) {
        delete root.dataset.vtActive
        delete root.dataset.vtDir
      }
    })
}

function nextTick() {
  return new Promise<void>((resolve) => setTimeout(resolve, 16))
}

async function waitForElement<T extends Element>(selector: string, timeoutMs = 900) {
  const deadline = performance.now() + timeoutMs
  for (;;) {
    const element = document.querySelector<T>(selector)
    if (element) return element
    if (performance.now() >= deadline) return null
    await nextTick()
  }
}

export function scrollToInstant(top: number) {
  const root = document.documentElement
  const previous = root.style.scrollBehavior
  root.style.scrollBehavior = 'auto'
  window.scrollTo({ top: Math.max(0, top), left: 0, behavior: 'auto' })
  root.style.scrollBehavior = previous
}

function clearMorphName(element: Element | null) {
  if (!(element instanceof HTMLElement)) return
  element.style.removeProperty('view-transition-name')
}

export function openEntryWithTransition({
  navigate,
  to,
  card,
  fromCatalog,
  entryId,
}: {
  navigate: NavigateFunction
  to: string
  card: HTMLElement | null
  fromCatalog: string
  entryId: string
}) {
  rememberScroll(fromCatalog)
  const state = { fromCatalog, entryId }

  if (!card || !canStartViewTransition()) {
    navigate(to, { state })
    return
  }

  const root = document.documentElement
  root.dataset.vtDir = 'open'
  card.style.viewTransitionName = 'morph'
  void card.offsetWidth

  try {
    void runViewTransition(async () => {
      card.style.removeProperty('view-transition-name')
      navigate(to, { state })
      const hero = await waitForElement<HTMLElement>('.detail-hero')
      scrollToInstant(0)
      if (hero) {
        hero.style.viewTransitionName = 'morph'
        void hero.offsetWidth
      }
    }).finally(() => {
      clearMorphName(card)
      clearMorphName(document.querySelector('.detail-hero'))
    })
  } catch {
    clearMorphName(card)
    delete root.dataset.vtDir
    navigate(to, { state })
  }
}

export function backToCatalogWithTransition({
  navigate,
  to,
  entryId,
}: {
  navigate: NavigateFunction
  to: string
  entryId: string
}) {
  if (!canStartViewTransition()) {
    navigate(to, { state: { restoreScroll: true } })
    return
  }

  const root = document.documentElement
  const hero = document.querySelector<HTMLElement>('.detail-hero')
  if (!hero) {
    navigate(to, { state: { restoreScroll: true } })
    return
  }

  const scrollTop = getRememberedScroll(to)
  root.dataset.vtDir = 'back'
  hero.style.viewTransitionName = 'morph'
  void hero.offsetWidth

  try {
    void runViewTransition(async () => {
      clearMorphName(hero)
      navigate(to, { state: { restoreScroll: true } })
      const card = await waitForElement<HTMLElement>(`[data-entry-id="${entryId}"]`)
      scrollToInstant(scrollTop)
      if (card) {
        card.style.viewTransitionName = 'morph'
        void card.offsetWidth
      }
    }).finally(() => {
      clearMorphName(hero)
      clearMorphName(document.querySelector(`[data-entry-id="${entryId}"]`))
    })
  } catch {
    clearMorphName(hero)
    delete root.dataset.vtDir
    navigate(to, { state: { restoreScroll: true } })
  }
}
