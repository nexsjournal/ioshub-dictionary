import { useEffect, useRef } from 'react'

/**
 * 页面级悬浮滚动条。
 * 原生滚动条会占用 viewport 宽度，内容长短变化时会导致整页横向抖动；
 * 这里隐藏原生滚动条，用 fixed 指示器在滚动或指针靠近右边缘时短暂出现。
 */
export function FloatingScrollbar() {
  const railRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return

    const root = document.documentElement
    let frame = 0
    let hideTimer: ReturnType<typeof setTimeout> | undefined
    let nearEdge = false

    const setVisible = (visible: boolean) => {
      rail.classList.toggle('is-visible', visible)
    }

    const scheduleHide = () => {
      window.clearTimeout(hideTimer)
      hideTimer = window.setTimeout(() => {
        if (!nearEdge) setVisible(false)
      }, 900)
    }

    const update = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const viewport = window.innerHeight
        const total = root.scrollHeight
        const scrollable = total - viewport

        if (scrollable < 2) {
          rail.style.height = '0px'
          setVisible(false)
          return
        }

        const height = Math.max(38, Math.round((viewport / total) * (viewport - 8)))
        const maxTop = viewport - height - 4
        const top = 4 + (root.scrollTop / scrollable) * maxTop
        rail.style.top = `${Math.round(top)}px`
        rail.style.height = `${Math.round(height)}px`
      })
    }

    const show = () => {
      update()
      setVisible(true)
      scheduleHide()
    }

    const handlePointerMove = (event: PointerEvent) => {
      const isNearEdge = window.innerWidth - event.clientX <= 26
      if (isNearEdge === nearEdge) return

      nearEdge = isNearEdge
      rail.classList.toggle('is-hover', nearEdge)
      if (nearEdge) {
        show()
      } else {
        scheduleHide()
      }
    }

    const handleResize = () => {
      update()
      if (root.scrollHeight <= window.innerHeight) setVisible(false)
    }

    const resizeObserver = new ResizeObserver(update)
    resizeObserver.observe(document.body)
    window.addEventListener('scroll', show, { passive: true })
    window.addEventListener('resize', handleResize)
    document.addEventListener('pointermove', handlePointerMove, { passive: true })
    update()

    return () => {
      window.clearTimeout(hideTimer)
      window.cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      window.removeEventListener('scroll', show)
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('pointermove', handlePointerMove)
    }
  }, [])

  return <div ref={railRef} className="floating-scrollbar" aria-hidden />
}
