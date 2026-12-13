import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { useLocale } from '../lib/useLocale'
import { translateDemoString } from '../lib/demoText'

function translateAttributes(element: Element) {
  for (const attribute of ['placeholder', 'title', 'aria-label']) {
    const value = element.getAttribute(attribute)
    if (!value) continue
    const translated = translateDemoString(value)
    if (translated !== value) element.setAttribute(attribute, translated)
  }
}

function translateSubtree(root: HTMLElement) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let node: Node | null
  while ((node = walker.nextNode())) {
    const value = node.textContent
    if (!value) continue
    const translated = translateDemoString(value)
    if (translated !== value) node.textContent = translated
  }
  translateAttributes(root)
  root.querySelectorAll('[placeholder], [title], [aria-label]').forEach(translateAttributes)
}

export function LocalizedDemo({ children }: { children: ReactNode }) {
  const { locale } = useLocale()
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = ref.current
    if (locale !== 'en' || !root) return

    translateSubtree(root)
    const observer = new MutationObserver(() => translateSubtree(root))
    observer.observe(root, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['placeholder', 'title', 'aria-label'],
    })
    return () => observer.disconnect()
  }, [locale])

  return (
    <div ref={ref} style={{ display: 'contents' }}>
      {children}
    </div>
  )
}
