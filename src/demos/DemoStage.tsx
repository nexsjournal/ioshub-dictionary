/**
 * demo 舞台：负责把 360px 设计宽度的 demo 缩放进卡片 / 详情页。
 *  - 卡片里默认暂停动画、禁用交互，hover 才播放（vibe-hub 的省性能做法）
 *  - 内容懒挂载：滚入视口才渲染
 */
import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react'

const mountedDemoKeys = new Set<string>()

export function DemoStage({
  children,
  compact = false,
  paused = false,
  // 演示按 360px 设计，但留 20px 容错：个别示意图会宽出几像素
  designWidth = 380,
  minHeight,
  /** 详情页里允许放大到超过 1 倍 */
  maxScale = 1,
  cacheKey,
}: {
  children: ReactNode
  compact?: boolean
  paused?: boolean
  designWidth?: number
  minHeight?: number
  maxScale?: number
  cacheKey?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(
    () => Boolean(cacheKey && mountedDemoKeys.has(cacheKey)),
  )
  const [scale, setScale] = useState(1)
  const [height, setHeight] = useState<number | undefined>(undefined)

  useEffect(() => {
    const el = ref.current
    if (!el || mounted) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          if (cacheKey) mountedDemoKeys.add(cacheKey)
          setMounted(true)
          io.disconnect()
        }
      },
      { rootMargin: '300px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [cacheKey, mounted])

  useEffect(() => {
    const box = boxRef.current
    if (!box || !mounted) return
    const inner = box.firstElementChild as HTMLElement | null
    const apply = () => {
      const avail = box.clientWidth
      if (!avail) return
      const s = Math.min(maxScale, avail / designWidth)
      setScale(s)
      if (inner) setHeight(Math.round(inner.offsetHeight * s))
    }
    apply()
    const ro = new ResizeObserver(apply)
    ro.observe(box)
    // 懒加载的 demo 解析完成后高度会变，必须同时观察内容本身，
    // 否则会一直按 Suspense 骨架的高度裁切。
    if (inner) ro.observe(inner)
    return () => ro.disconnect()
  }, [mounted, designWidth, maxScale, children])

  return (
    <div
      ref={ref}
      className="demo-stage"
      data-compact={compact || undefined}
      data-paused={paused || undefined}
      aria-hidden={compact || undefined}
      style={minHeight ? { minHeight } : undefined}
    >
      {!mounted ? (
        <div className="demo-skeleton" />
      ) : (
        <div ref={boxRef} className="demo-scale-box" style={height ? { height } : undefined}>
          <div
            className="demo-scale-inner"
            style={{ width: designWidth, transform: `translateX(-50%) scale(${scale})` }}
          >
            <Suspense fallback={<div className="demo-skeleton" style={{ width: designWidth }} />}>
              {children}
            </Suspense>
          </div>
        </div>
      )}
    </div>
  )
}
