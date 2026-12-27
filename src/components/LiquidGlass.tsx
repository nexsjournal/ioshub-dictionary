/**
 * 液态玻璃（iOS 26/27 Liquid Glass）前端还原。
 *
 * 四层叠加：折射 + 色散 + 高光 + 弹簧形变。
 *  - 折射：Snell 定律算出"离边缘距离 → 横向偏移"曲线，烘焙成位移贴图，
 *          用 feImage + feDisplacementMap 接到 backdrop-filter 上。
 *  - 色散：R/G/B 三通道用不同 scale 位移，再 arithmetic 合并。
 *  - 高光：按法线·光向烘焙 specular 贴图，plus-lighter 叠加。
 *  - 形变：按压时 scale + 过冲 cubic-bezier。
 *
 * 关键约束（踩过的坑，详见 .research/liquid-glass.md）：
 *  1. backdrop-filter: url(#svg) 只有 Chromium 生效，必须用 UA 嗅探，不能用 @supports（会误报 true）。
 *  2. 滤镜必须 color-interpolation-filters="sRGB"，否则 128 中性灰被映射成 0.216，整面出现幽灵位移。
 *  3. 位移贴图用 data URL（feImage 引用文档元素会被判 tainted）；用灰度场避免 P3 屏漏色。
 *  4. <svg> 必须零尺寸绝对定位，不能 display:none。
 *  5. 玻璃不能嵌套：祖先/自身出现 filter、opacity<1、mask、clip-path、mix-blend-mode、
 *     另一个 backdrop-filter、isolation:isolate 都会切断 backdrop root。
 *  6. 贴图按 (w,h,radius,bezel,…) 做 LRU 缓存；页面滚动时关折射，只留磨砂 + 高光。
 */
import { Fragment, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'

/* ── 几何 ─────────────────────────────────────────── */

interface Field {
  dist: number
  nx: number
  ny: number
}

/** 点到圆角矩形边缘的有符号距离与内法线 */
function roundedRectField(px: number, py: number, w: number, h: number, r: number): Field {
  const hw = w / 2
  const hh = h / 2
  const dx = px - hw
  const dy = py - hh
  const sx = dx < 0 ? -1 : 1
  const sy = dy < 0 ? -1 : 1
  const qx = Math.abs(dx) - (hw - r)
  const qy = Math.abs(dy) - (hh - r)
  if (qx > 0 && qy > 0) {
    const len = Math.hypot(qx, qy)
    return { dist: r - len, nx: (sx * qx) / len, ny: (sy * qy) / len }
  }
  if (qx > qy) return { dist: r - qx, nx: sx, ny: 0 }
  return { dist: r - qy, nx: 0, ny: sy }
}

/* ── 折射曲线（Snell 定律 + 凸 squircle 轮廓） ──────── */

const squircle = (t: number) => Math.pow(1 - Math.pow(1 - t, 4), 0.25)

function refractionProfile(bezel: number, thickness: number, ior: number, samples = 128) {
  const out = new Float32Array(samples)
  const eta = 1 / ior
  const h = 1e-3
  for (let i = 0; i < samples; i++) {
    const t = (i + 0.5) / samples
    // 边缘也有基底厚度，避免折射量在最外一圈突然归零。
    const z = (0.44 + 0.56 * squircle(t)) * thickness
    const slope = ((squircle(t + h) - squircle(t - h)) / (2 * h)) * (0.56 * thickness / bezel)
    const inv = 1 / Math.hypot(slope, 1)
    const nx = -slope * inv
    const nz = inv
    const k = 1 - eta * eta * (1 - nz * nz)
    if (k < 0) continue
    const f = eta * nz - Math.sqrt(k)
    out[i] = ((f * nx) / (eta - f * nz)) * z
  }
  return out
}

/* ── 贴图烘焙 + LRU 缓存 ──────────────────────────── */

interface Maps {
  displacement: string
  specular: string
  scale: number
}

const cache = new Map<string, Maps>()
const MAX_CACHE = 48

const scrollSubscribers = new Set<(scrolling: boolean) => void>()
let scrollResetTimer: number | undefined
let scrollActive = false

function handleGlobalScroll() {
  if (!scrollActive) {
    scrollActive = true
    for (const notify of scrollSubscribers) notify(true)
  }
  window.clearTimeout(scrollResetTimer)
  scrollResetTimer = window.setTimeout(() => {
    scrollActive = false
    for (const notify of scrollSubscribers) notify(false)
  }, 160)
}

function subscribeScroll(notify: (scrolling: boolean) => void) {
  scrollSubscribers.add(notify)
  notify(scrollActive)
  if (scrollSubscribers.size === 1) {
    window.addEventListener('scroll', handleGlobalScroll, { passive: true })
  }
  return () => {
    scrollSubscribers.delete(notify)
    if (scrollSubscribers.size === 0) {
      window.removeEventListener('scroll', handleGlobalScroll)
      window.clearTimeout(scrollResetTimer)
      scrollActive = false
    }
  }
}

function toUrl(img: ImageData) {
  const c = document.createElement('canvas')
  c.width = img.width
  c.height = img.height
  c.getContext('2d')!.putImageData(img, 0, 0)
  return c.toDataURL('image/png')
}

function getMaps(
  w: number,
  h: number,
  radius: number,
  bezel: number,
  thickness: number,
  ior: number,
  lightAngle: number,
): Maps {
  const dpr = Math.min(2, window.devicePixelRatio || 1)
  const key = [w, h, radius, bezel, thickness, ior, lightAngle, dpr].join('|')
  const hit = cache.get(key)
  if (hit) {
    cache.delete(key)
    cache.set(key, hit)
    return hit
  }

  const r = Math.min(radius, w / 2, h / 2)
  const bz = Math.max(1, Math.min(bezel, w / 2, h / 2))
  const profile = refractionProfile(bz, thickness, ior)
  let max = 0
  for (const v of profile) max = Math.max(max, Math.abs(v))
  max = max || 1

  // 位移图：R = x 方向，G = y 方向，128 = 不位移
  const disp = new ImageData(w, h)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const f = roundedRectField(x + 0.5, y + 0.5, w, h, r)
      const o = (y * w + x) * 4
      let vx = 0
      let vy = 0
      if (f.dist >= 0 && f.dist < bz) {
        const s = profile[Math.min(profile.length - 1, Math.floor((f.dist / bz) * profile.length))] / max
        vx = -f.nx * s
        vy = -f.ny * s
      }
      disp.data[o] = 128 + vx * 127
      disp.data[o + 1] = 128 + vy * 127
      disp.data[o + 2] = 128
      disp.data[o + 3] = 255
    }
  }

  // 高光图：白色 + alpha，按法线·光向加权
  const W = Math.round(w * dpr)
  const H = Math.round(h * dpr)
  const spec = new ImageData(W, H)
  const lx = Math.cos((lightAngle * Math.PI) / 180)
  const ly = Math.sin((lightAngle * Math.PI) / 180)
  const rimW = 0.95
  const glowW = Math.min(20, Math.max(4, bz * 0.6))
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const f = roundedRectField((x + 0.5) / dpr, (y + 0.5) / dpr, w, h, r)
      if (f.dist < 0 || f.dist > glowW * 3.5) continue
      const facing = f.nx * lx + f.ny * ly
      const lit = Math.pow(Math.abs(facing), 3)
      const directional = facing > 0 ? lit : lit * 0.8
      const line = Math.exp(-Math.pow(f.dist / rimW, 2))
      const inner = Math.exp(-Math.pow((f.dist - rimW * 2.2) / rimW, 2)) * 0.22
      const glow = Math.exp(-f.dist / glowW) * (0.025 + 0.23 * directional)
      const aa = Math.min(1, f.dist * dpr + 0.5)
      const o = (y * W + x) * 4
      spec.data[o] = spec.data[o + 1] = spec.data[o + 2] = 255
      spec.data[o + 3] = Math.min(255, ((line + inner) * (0.3 + directional * 0.7) + glow) * aa * 255)
    }
  }

  const maps: Maps = { displacement: toUrl(disp), specular: toUrl(spec), scale: max * 2 }
  cache.set(key, maps)
  if (cache.size > MAX_CACHE) cache.delete(cache.keys().next().value!)
  return maps
}

/* ── 引擎检测（必须 UA，不能用 @supports） ─────────── */

export function supportsSvgBackdrop(): boolean {
  if (typeof navigator === 'undefined') return false
  const ua = navigator.userAgent
  return /Chrome\/\d+/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua)
}

const CHANNELS = [
  { name: 'r', spread: 1, matrix: '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0' },
  { name: 'g', spread: 0, matrix: '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0' },
  { name: 'b', spread: -1, matrix: '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0' },
]

/* ── 组件 ─────────────────────────────────────────── */

export interface LiquidGlassProps {
  children?: ReactNode
  /** 圆角；auto = 读计算样式 */
  radius?: number | 'auto'
  /** 折射带宽度，默认按短边自适应 */
  bezel?: number
  thickness?: number
  ior?: number
  /** 色散强度，0 关闭 */
  dispersion?: number
  blur?: number
  saturation?: number
  /** 高光层不透明度 */
  specular?: number
  /** 光源角度，-135 = 左上 */
  lightAngle?: number
  /** 按压时弹簧放大 */
  interactive?: boolean
  /** 强制走 fallback（磨砂） */
  forceFallback?: boolean
  tint?: string
  className?: string
  style?: React.CSSProperties
  contentStyle?: React.CSSProperties
}

export function LiquidGlass({
  children,
  radius = 'auto',
  bezel,
  thickness,
  ior = 1.5,
  dispersion = 0.06,
  blur = 14,
  saturation = 1.7,
  specular = 0.5,
  lightAngle = -135,
  interactive = false,
  forceFallback = false,
  tint = 'rgba(249,249,249,0.5)',
  className,
  style,
  contentStyle,
}: LiquidGlassProps) {
  const ref = useRef<HTMLDivElement>(null)
  const gesture = useRef<{ id: number; startX: number; startY: number } | null>(null)
  const resetFrame = useRef<number | undefined>(undefined)
  const filterId = 'lg-' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const [size, setSize] = useState<{ w: number; h: number; r: number } | null>(null)
  const [visible, setVisible] = useState(false)
  const svgOk = !forceFallback && supportsSvgBackdrop()
  const [pressed, setPressed] = useState(false)
  const [scrolling, setScrolling] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: '160px',
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el || !visible) return
    let timer: number | undefined
    const measure = () => {
      const w = Math.round(el.offsetWidth)
      const h = Math.round(el.offsetHeight)
      if (!w || !h) return
      const raw = getComputedStyle(el).borderTopLeftRadius || '0px'
      const n = parseFloat(raw) || 0
      const r = radius === 'auto' ? (raw.trim().endsWith('%') ? (n / 100) * Math.min(w, h) : n) : radius
      setSize((prev) => prev?.w === w && prev.h === h && prev.r === r ? prev : { w, h, r })
    }
    // 拖拽改变窗口大小时 ResizeObserver 会连续触发，贴图重烘焙很贵 → 防抖
    const schedule = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(measure, 140)
    }
    measure()
    const ro = new ResizeObserver(schedule)
    ro.observe(el)
    return () => {
      ro.disconnect()
      window.clearTimeout(timer)
    }
  }, [radius, visible])

  // 页面滚动时关折射，只留磨砂 + 高光（省 GPU，视觉几乎无差）
  useEffect(() => {
    if (!svgOk || !visible) return
    return subscribeScroll(setScrolling)
  }, [svgOk, visible])

  const maps = useMemo(() => {
    if (!visible || !size) return null
    const minSide = Math.min(size.w, size.h)
    const bz = bezel ?? Math.max(6, Math.min(minSide * 0.25, 44, size.r, minSide / 2))
    return getMaps(size.w, size.h, size.r, bz, thickness ?? bz * 1.5, ior, lightAngle)
  }, [visible, size?.w, size?.h, size?.r, bezel, thickness, ior, lightAngle])

  const useSvg = svgOk && !scrolling && maps !== null
  const tone = `saturate(${saturation}) brightness(1.04)`
  const backdrop = useSvg
    ? `blur(${blur}px) url(#${filterId}) ${tone}`
    : `blur(${Math.max(blur, 2)}px) ${tone}`

  const applyLight = (clientX: number, clientY: number, heat: number) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
    const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height))
    el.style.setProperty('--lg-hot-x', `${x * 100}%`)
    el.style.setProperty('--lg-hot-y', `${y * 100}%`)
    el.style.setProperty('--lg-sheen-angle', `${145 + 28 * (x - y)}deg`)
    el.style.setProperty('--lg-heat', String(heat))
  }

  const applyDeform = (nx: number, ny: number, sx: number, sy: number) => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--lg-shift-x', `${nx * 44}px`)
    el.style.setProperty('--lg-shift-y', `${ny * 34}px`)
    el.style.setProperty('--lg-sx', String(sx))
    el.style.setProperty('--lg-sy', String(sy))
  }

  const resetGlass = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--lg-hot-x', '28%')
    el.style.setProperty('--lg-hot-y', '12%')
    el.style.setProperty('--lg-sheen-angle', '145deg')
    el.style.setProperty('--lg-heat', '0.12')
    el.style.setProperty('--lg-shift-x', '0px')
    el.style.setProperty('--lg-shift-y', '0px')
    el.style.setProperty('--lg-sx', '1')
    el.style.setProperty('--lg-sy', '1')
  }

  const scheduleReset = () => {
    if (resetFrame.current !== undefined) cancelAnimationFrame(resetFrame.current)
    resetFrame.current = requestAnimationFrame(() => {
      resetGlass()
      resetFrame.current = undefined
    })
  }

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || gesture.current) return
    if (resetFrame.current !== undefined) {
      cancelAnimationFrame(resetFrame.current)
      resetFrame.current = undefined
    }
    gesture.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
    }
    event.currentTarget.setPointerCapture?.(event.pointerId)
    setPressed(true)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applyLight(event.clientX, event.clientY, 0.34)
      applyDeform(0, 0, 1.025, 1.025)
      return
    }
    applyLight(event.clientX, event.clientY, 0.58)
    applyDeform(0, 0, 1.055, 1.055)
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const g = gesture.current
    if (!interactive) return
    if (!g && event.pointerType === 'mouse') {
      applyLight(event.clientX, event.clientY, 0.32)
      return
    }
    if (g?.id !== event.pointerId) return
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    const nx = 0.19 * Math.tanh((2.4 * (event.clientX - g.startX)) / Math.max(1, rect.width))
    const ny = 0.13 * Math.tanh((2.4 * (event.clientY - g.startY)) / Math.max(1, rect.height))
    applyLight(event.clientX, event.clientY, 0.62)
    applyDeform(
      nx,
      ny,
      1.055 + Math.abs(nx) * 0.72 - Math.abs(ny) * 0.14,
      1.055 + Math.abs(ny) * 0.68 - Math.abs(nx) * 0.12,
    )
  }

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    const g = gesture.current
    if (!g || g.id !== event.pointerId) return
    gesture.current = null
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    setPressed(false)
    scheduleReset()
  }

  return (
    <div
      ref={ref}
      className={className ? `${className} lg-surface` : 'lg-surface'}
      data-pressed={pressed || undefined}
      style={{
        position: 'relative',
        borderRadius: typeof radius === 'number' ? radius : undefined,
        // 用变量兜底：不要在 CSS 里成对写前缀，minifier 合并后 Chromium 会忽略
        backdropFilter: `var(--lg-backdrop-override, ${backdrop})`,
        WebkitBackdropFilter: `var(--lg-backdrop-override, ${backdrop})`,
        background: tint,
        boxShadow:
          '0 6px 24px rgba(15,23,42,0.10), 0 1px 3px rgba(15,23,42,0.06), inset 0 0 0 0.5px rgba(15,23,42,0.12)',
        transition: pressed
          ? 'transform .11s linear, box-shadow .2s ease'
          : 'transform .56s cubic-bezier(.18,1.54,.34,1), box-shadow .28s ease',
        transform:
          'translate3d(var(--lg-shift-x, 0px), var(--lg-shift-y, 0px), 0) scale(var(--lg-sx, 1), var(--lg-sy, 1))',
        cursor: interactive ? 'pointer' : undefined,
        touchAction: interactive ? 'manipulation' : undefined,
        ...style,
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        if (interactive && !gesture.current) resetGlass()
      }}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onLostPointerCapture={() => {
        if (!gesture.current) return
        gesture.current = null
        setPressed(false)
        resetGlass()
      }}
    >
      <span aria-hidden className="lg-live-sheen" />
      {maps ? (
        <span
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            pointerEvents: 'none',
            backgroundImage: `url(${maps.specular})`,
            backgroundSize: '100% 100%',
            opacity: specular,
            mixBlendMode: 'plus-lighter',
          }}
        />
      ) : null}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'block',
          height: '100%',
          ...contentStyle,
        }}
      >
        {children}
      </div>
      {useSvg ? (
        <svg
          width="0"
          height="0"
          aria-hidden
          style={{ position: 'absolute', left: 0, top: 0, width: 0, height: 0, overflow: 'hidden', pointerEvents: 'none' }}
        >
          <filter
            id={filterId}
            x="0"
            y="0"
            width={size!.w}
            height={size!.h}
            filterUnits="userSpaceOnUse"
            primitiveUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={maps!.displacement}
              x="0"
              y="0"
              width={size!.w}
              height={size!.h}
              preserveAspectRatio="none"
              result="map"
            />
            {dispersion > 0 ? (
              <>
                {CHANNELS.map(({ name, spread, matrix }) => (
                  <Fragment key={name}>
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="map"
                      scale={maps!.scale * (1 + spread * dispersion)}
                      xChannelSelector="R"
                      yChannelSelector="G"
                      result={`bent-${name}`}
                    />
                    <feColorMatrix in={`bent-${name}`} type="matrix" values={matrix} result={name} />
                  </Fragment>
                ))}
                <feComposite in="r" in2="g" operator="arithmetic" k2="1" k3="1" result="rg" />
                <feComposite in="rg" in2="b" operator="arithmetic" k2="1" k3="1" />
              </>
            ) : (
              <feDisplacementMap
                in="SourceGraphic"
                in2="map"
                scale={maps!.scale}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            )}
          </filter>
        </svg>
      ) : null}
    </div>
  )
}
