/**
 * iOS mini UI 组件库：所有词条 demo 都用这里的积木拼出来。
 * 约定：
 *  - 设计宽度 360px，DemoStage 负责缩放（卡片缩小 / 详情页放大）
 *  - 只用内联样式 + ios.* 色板，保证缩放后像素一致
 *  - 动画统一写在 src/demos/anim.css，类名前缀 demo-
 */
import { Fragment, useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import {
  ChevronRight,
  Check,
  Circle,
  Search,
  Star,
  X,
  type LucideIcon,
} from 'lucide-react'
import { LiquidGlass } from '../components/LiquidGlass'

export const ios = {
  blue: '#007AFF',
  green: '#34C759',
  red: '#FF3B30',
  orange: '#FF9500',
  yellow: '#FFCC00',
  indigo: '#5856D6',
  purple: '#AF52DE',
  teal: '#30B0C7',
  pink: '#FF2D55',
  gray: '#8E8E93',
  gray2: '#AEAEB2',
  gray3: '#C7C7CC',
  gray4: '#D1D1D6',
  gray5: '#E5E5EA',
  gray6: '#F2F2F7',
  label: '#1C1C1E',
  label2: 'rgba(60,60,67,0.6)',
  label3: 'rgba(60,60,67,0.3)',
  sep: 'rgba(60,60,67,0.18)',
  bg: '#FFFFFF',
  bgGrouped: '#F2F2F7',
} as const

export const FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", system-ui, sans-serif'

const frostedFill =
  'linear-gradient(180deg, rgba(252,252,254,0.8) 0%, rgba(244,244,249,0.72) 100%)'
const frostedShadow =
  '0 0 0 0.5px rgba(60,60,67,0.14), inset 0 1px 0 rgba(255,255,255,0.92), 0 24px 58px -20px rgba(15,23,42,0.42), 0 3px 10px -2px rgba(15,23,42,0.1)'

/* ── iOS 系统外壳 ───────────────────────────────────── */

/** 状态栏：时间 + 信号 + Wi-Fi + 电池，让 mini UI 一眼像 iPhone */
export function StatusBar({ dark = false, time = '9:41' }: { dark?: boolean; time?: string }) {
  const c = dark ? '#FFFFFF' : '#1C1C1E'
  return (
    <div
      style={{
        height: 24,
        padding: '0 18px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontFamily: FONT,
        fontSize: 12.5,
        fontWeight: 600,
        color: c,
        position: 'relative',
        flex: '0 0 auto',
      }}
    >
      <span style={{ letterSpacing: 0.2 }}>{time}</span>
      <span
        aria-hidden
        style={{
          position: 'absolute',
          left: '50%',
          top: 5,
          width: 74,
          height: 20,
          marginLeft: -37,
          borderRadius: 999,
          background: '#000',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          paddingRight: 7,
          boxSizing: 'border-box',
          boxShadow:
            'inset 0 0 0 0.5px rgba(255,255,255,0.045), inset 0 1px 0 rgba(255,255,255,0.055), 0 1px 3px rgba(0,0,0,0.22)',
        }}
      >
        <i
          style={{
            width: 5.5,
            height: 5.5,
            borderRadius: '50%',
            background:
              'radial-gradient(circle at 36% 34%, #273a57 0%, #0b1220 44%, #02050a 72%)',
            boxShadow: 'inset 0 0 0 0.6px rgba(105,138,190,0.16)',
          }}
        />
      </span>
      <span style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
        <svg width="17" height="11" viewBox="0 0 17 11" aria-hidden>
          <rect x="0" y="7" width="3" height="4" rx="1" fill={c} />
          <rect x="4.5" y="5" width="3" height="6" rx="1" fill={c} />
          <rect x="9" y="2.5" width="3" height="8.5" rx="1" fill={c} />
          <rect x="13.5" y="0" width="3" height="11" rx="1" fill={c} />
        </svg>
        <svg width="15" height="11" viewBox="0 0 15 11" fill="none" stroke={c} strokeWidth="1.6" strokeLinecap="round" aria-hidden>
          <path d="M1.5 3.6a9 9 0 0 1 12 0" />
          <path d="M4 6.2a5.4 5.4 0 0 1 7 0" />
          <circle cx="7.5" cy="9" r="1" fill={c} stroke="none" />
        </svg>
        <svg width="24" height="11" viewBox="0 0 24 11" aria-hidden>
          <rect x="0.5" y="0.5" width="20" height="10" rx="3" fill="none" stroke={c} opacity="0.35" />
          <rect x="2" y="2" width="16" height="7" rx="1.8" fill={c} />
          <path d="M22 3.6v3.8a2.1 2.1 0 0 0 0-3.8Z" fill={c} opacity="0.35" />
        </svg>
      </span>
    </div>
  )
}

/** 底部 Home Indicator（放在屏内 absolute 定位） */
export function HomeIndicator({ dark = false, bottom = 6 }: { dark?: boolean; bottom?: number }) {
  return (
    <div
      aria-hidden
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom,
        display: 'grid',
        placeItems: 'center',
        pointerEvents: 'none',
        zIndex: 5,
      }}
    >
      <div
        style={{
          width: 118,
          height: 5,
          borderRadius: 3,
          background: dark ? 'rgba(255,255,255,0.72)' : 'rgba(0,0,0,0.26)',
        }}
      />
    </div>
  )
}

/** 中性照片缩略图（扁平插画，不用花渐变） */
export function PhotoThumb({
  w = 44,
  h = 44,
  radius = 10,
  scene = 'mountain',
  style,
}: {
  w?: number | string
  h?: number | string
  radius?: number
  scene?: 'mountain' | 'coast' | 'city' | 'desert'
  style?: CSSProperties
}) {
  const uid = useId().replace(/:/g, '')
  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: radius,
        overflow: 'hidden',
        flex: '0 0 auto',
        boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.08)',
        ...style,
      }}
    >
      <svg width="100%" height="100%" viewBox="0 0 44 44" preserveAspectRatio="xMidYMid slice" aria-hidden>
        {scene === 'mountain' ? (
          <>
            <defs>
              <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#AFC9DF" />
                <stop offset="1" stopColor="#E8EEF3" />
              </linearGradient>
              <linearGradient id={`${uid}-haze`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#F5F8FA" stopOpacity="0" />
                <stop offset="1" stopColor="#F5F8FA" stopOpacity=".55" />
              </linearGradient>
            </defs>
            <rect width="44" height="44" fill={`url(#${uid}-sky)`} />
            <circle cx="32.5" cy="11.8" r="5.4" fill="#F6D28A" opacity=".25" />
            <circle cx="32.5" cy="11.8" r="3.6" fill="#F3C775" />
            <path d="M0 30.5 10.5 18l6.2 6.8L24 17l8 9.2 5-4.8 7 7.8V44H0Z" fill="#8CA3B8" />
            <path d="M0 35 12 22.8l7.6 7.5L28 24l7 7.5 9-5.2V44H0Z" fill="#6F8B78" />
            <path d="M0 39.4 9.6 32l9.2 6.4 9.8-5 15.4 8.6V44H0Z" fill="#4F6A57" />
            <rect y="26" width="44" height="9" fill={`url(#${uid}-haze)`} />
          </>
        ) : scene === 'coast' ? (
          <>
            <defs>
              <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#C9DEE9" />
                <stop offset="1" stopColor="#F4E9D5" />
              </linearGradient>
              <linearGradient id={`${uid}-sea`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#79A9BE" />
                <stop offset="1" stopColor="#4F819B" />
              </linearGradient>
            </defs>
            <rect width="44" height="44" fill={`url(#${uid}-sky)`} />
            <circle cx="14" cy="13" r="4.2" fill="#F4D18B" />
            <rect y="22" width="44" height="15" fill={`url(#${uid}-sea)`} />
            <path d="M0 22.5c6-2.4 10.4 2.1 15.6 0S25.6 20 31 22.4s8.2 1 13-1.2" fill="none" stroke="#AFD3DF" strokeWidth="1.2" opacity=".7" />
            <path d="M0 34.5c7-1 9.4-2.2 16.8-1.2 7.2 1 9.8 2.4 17 1.3 4-.6 6.3-.3 10.2.7V44H0Z" fill="#E9D3AD" />
            <path d="M27 17.5c2.6-3.2 7.4-3.4 10.3-.6" fill="none" stroke="#5D8297" strokeWidth="1" opacity=".5" />
          </>
        ) : scene === 'city' ? (
          <>
            <defs>
              <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#CED9EA" />
                <stop offset="1" stopColor="#F0E4E4" />
              </linearGradient>
            </defs>
            <rect width="44" height="44" fill={`url(#${uid}-sky)`} />
            <circle cx="33" cy="10.7" r="3.2" fill="#F3C97E" opacity=".9" />
            <path d="M2 43V23h8v20M11 43V16h9v27M21 43V26h7v17M29 43V12h10v31M39 43V21h5v22" fill="#8291A6" />
            <g fill="#FAE3A6" opacity=".9">
              <rect x="4" y="26" width="2" height="2" rx=".4" />
              <rect x="7" y="30" width="2" height="2" rx=".4" />
              <rect x="14" y="20" width="2" height="2" rx=".4" />
              <rect x="17" y="24" width="2" height="2" rx=".4" />
              <rect x="31" y="16" width="2" height="2" rx=".4" />
              <rect x="35" y="21" width="2" height="2" rx=".4" />
            </g>
            <rect y="39" width="44" height="5" fill="#617085" />
          </>
        ) : (
          <>
            <defs>
              <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#F0D2B2" />
                <stop offset="1" stopColor="#F8EADB" />
              </linearGradient>
            </defs>
            <rect width="44" height="44" fill={`url(#${uid}-sky)`} />
            <circle cx="31" cy="12" r="4.4" fill="#EFB16B" />
            <path d="M0 30c8-7.4 17.4-8.4 27-2.2 6 3.8 11 4.1 17 1.4V44H0Z" fill="#D9A96F" />
            <path d="M0 37.4c10-5.8 17.6-5.2 25.6-.5 7 4.1 12.4 3.9 18.4.2V44H0Z" fill="#BC824D" />
          </>
        )}
      </svg>
    </div>
  )
}

/* ── 基础容器 ───────────────────────────────────────── */

/** 一块 mini 屏幕：圆角白底，用来装导航栏 / 列表 / 浮层 */
export function Screen({
  children,
  w = 360,
  h,
  bg = '#fff',
  radius = 24,
  style,
  shadow = true,
}: {
  children?: ReactNode
  w?: number
  h?: number
  bg?: string
  radius?: number
  style?: CSSProperties
  shadow?: boolean
}) {
  return (
    <div
      style={{
        width: w,
        height: h,
        background: bg,
        borderRadius: radius,
        overflow: 'hidden',
        position: 'relative',
        fontFamily: FONT,
        color: ios.label,
        boxShadow: shadow
          ? '0 0 0 1px rgba(0,0,0,0.06), 0 10px 30px -12px rgba(15,23,42,0.25)'
          : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  )
}

/** 液态玻璃容器：refract=true 时挂载真实 SVG Snell 折射滤镜（仅用于非嵌套顶层浮层） */
export function Glass({
  children,
  radius = 999,
  style,
  contentStyle,
  tint,
  interactive = false,
  refract = false,
}: {
  children?: ReactNode
  radius?: number
  style?: CSSProperties
  contentStyle?: CSSProperties
  tint?: string
  interactive?: boolean
  refract?: boolean
}) {
  const background = tint
    ? `color-mix(in srgb, ${tint} 9%, rgba(250,250,252,0.68))`
    : 'rgba(250,250,252,0.36)'
  const boxShadow =
    'inset 0 0.75px 0 rgba(255,255,255,0.84), inset 0 -0.75px 0 rgba(60,60,67,0.14), 0 1px 2px rgba(0,0,0,0.08), 0 8px 20px -14px rgba(0,0,0,0.24)'
  const resolvedContentStyle =
    contentStyle ??
    (style?.display === 'flex' || style?.display === 'inline-flex'
      ? {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: style.gap,
        }
      : undefined)
  if (refract) {
    return (
      <LiquidGlass
        radius={radius}
        bezel={Math.max(6, Math.min(radius === 999 ? 11 : radius * 0.48, 16))}
        thickness={11}
        ior={1.46}
        dispersion={0.035}
        blur={12}
        saturation={1.6}
        specular={0.44}
        lightAngle={-135}
        interactive={interactive}
        tint="transparent"
        className="demo-glass demo-glass-refract"
        style={{
          borderRadius: radius,
          background,
          boxShadow,
          ...style,
        }}
        contentStyle={resolvedContentStyle}
      >
        {children}
      </LiquidGlass>
    )
  }
  return (
    <div
      className={interactive ? 'demo-glass demo-glass-interactive' : 'demo-glass'}
      style={{
        borderRadius: radius,
        background,
        boxShadow,
        backdropFilter: 'blur(16px) saturate(165%)',
        WebkitBackdropFilter: 'blur(16px) saturate(165%)',
        position: 'relative',
        cursor: interactive ? 'pointer' : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  )
}

/** 彩色胶囊标签 */
export function Pill({
  children,
  tint = ios.blue,
  solid = false,
  style,
}: {
  children?: ReactNode
  tint?: string
  solid?: boolean
  style?: CSSProperties
}) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        padding: '3px 9px',
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 600,
        lineHeight: '16px',
        color: solid ? '#fff' : tint,
        background: solid ? tint : `color-mix(in srgb, ${tint} 14%, #fff)`,
        ...style,
      }}
    >
      {children}
    </span>
  )
}

/** demo 底部小字说明 */
export function Caption({ children }: { children: ReactNode }) {
  return (
    <div
      className="demo-caption"
      style={{
        width: '100%',
        textAlign: 'center',
        fontSize: 12,
        lineHeight: '18px',
        color: '#8a8f99',
        marginTop: 4,
      }}
    >
      {children}
    </div>
  )
}

/** 结构示意图里的一层（ZStack / VStack 等） */
export function Layer({
  label,
  w = 120,
  h = 64,
  tint = ios.blue,
  radius = 12,
  style,
  dashed = false,
  children,
}: {
  label?: string
  w?: number | string
  h?: number | string
  tint?: string
  radius?: number
  style?: CSSProperties
  dashed?: boolean
  children?: ReactNode
}) {
  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: radius,
        background: `color-mix(in srgb, ${tint} 12%, #fff)`,
        border: dashed ? `1.5px dashed color-mix(in srgb, ${tint} 55%, #fff)` : `1px solid color-mix(in srgb, ${tint} 32%, #fff)`,
        color: `color-mix(in srgb, ${tint} 78%, #000)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 11.5,
        lineHeight: '14px',
        fontWeight: 600,
        fontFamily: FONT,
        textAlign: 'center',
        overflowWrap: 'anywhere',
        ...style,
      }}
    >
      {label}
      {children}
    </div>
  )
}

/** demo 里的代码小标签 */
export function Code({ children }: { children: ReactNode }) {
  return (
    <code
      style={{
        fontFamily: '"SF Mono", ui-monospace, Menlo, monospace',
        fontSize: 11,
        lineHeight: '16px',
        padding: '1px 5px',
        borderRadius: 5,
        background: 'rgba(60,60,67,0.08)',
        color: '#3a3a3c',
        overflowWrap: 'anywhere',
      }}
    >
      {children}
    </code>
  )
}

/* ── 导航栏 / 标签栏 ────────────────────────────────── */

export function BarButton({
  children,
  glass = false,
  circle = true,
  tint = ios.blue,
}: {
  children: ReactNode
  glass?: boolean
  circle?: boolean
  tint?: string
}) {
  const base: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 34,
    width: circle ? 34 : undefined,
    height: 34,
    padding: circle ? 0 : '0 10px',
    borderRadius: 999,
    color: tint,
    fontSize: 15,
    fontWeight: 500,
    whiteSpace: 'nowrap',
    flexShrink: 0,
    boxSizing: 'border-box',
  }
  if (!glass) return <span style={base}>{children}</span>
  return (
    <Glass
      refract
      interactive
      style={base}
      contentStyle={{
        display: 'grid',
        placeItems: 'center',
        width: '100%',
        height: '100%',
        lineHeight: 0,
      }}
    >
      {children}
    </Glass>
  )
}

export function NavBar({
  title,
  subtitle,
  mode = 'inline',
  leading,
  trailing,
  statusBar,
  glass = false,
  divider = false,
  bg,
  tint = ios.blue,
  surface,
  scrollEdge = 'none',
  scrim,
  compact = false,
}: {
  title?: string
  subtitle?: string
  mode?: 'inline' | 'large' | 'none'
  leading?: ReactNode
  trailing?: ReactNode
  /** 把状态栏并入同一块栏材质，避免顶部出现接缝 */
  statusBar?: ReactNode
  glass?: boolean
  divider?: boolean
  bg?: string
  tint?: string
  /** iOS 26/27 栏材质：glass 玻璃 / hidden 透明 / solid 实色 */
  surface?: 'glass' | 'hidden' | 'solid'
  /** 滚动边缘过渡：soft 渐变渐隐 / hard 截断 + 1px 线 */
  scrollEdge?: 'none' | 'soft' | 'hard'
  /** 渐变遮罩底色 */
  scrim?: string
  /** 微型示意图里的导航栏，去掉两侧 64pt 占位 */
  compact?: boolean
}) {
  const resolved = surface ?? (glass ? 'glass' : undefined)
  const material: CSSProperties =
    resolved === 'glass'
      ? {
          background:
            'linear-gradient(180deg, rgba(250,250,252,0.7) 0%, rgba(247,247,250,0.52) 100%)',
          backdropFilter: 'blur(28px) saturate(170%)',
          WebkitBackdropFilter: 'blur(28px) saturate(170%)',
          boxShadow:
            'inset 0 0.75px 0 rgba(255,255,255,0.78), inset 0 -0.5px 0 rgba(60,60,67,0.12)',
        }
      : resolved === 'solid'
        ? { background: '#F9F9F9' }
        : {}
  const resolvedBg =
    resolved === 'hidden' ? 'transparent' : (bg ?? (resolved ? undefined : 'transparent'))
  const bar = (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        height: compact ? 36 : 44,
        padding: compact ? '0 8px' : '0 12px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div
        style={{
          flex: compact ? '0 0 auto' : '0 1 74px',
          minWidth: 0,
          display: 'flex',
          gap: compact ? 4 : 6,
          color: tint,
        }}
      >
        {leading}
      </div>
      <div style={{ flex: 1, textAlign: 'center', minWidth: 0 }}>
        {mode === 'inline' && title ? (
          <>
            <div
              style={{
                fontSize: compact ? 14 : 17,
                fontWeight: 600,
                lineHeight: compact ? '18px' : '21px',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {title}
            </div>
            {subtitle ? (
              <div
                style={{
                  fontSize: 11.5,
                  lineHeight: '14px',
                  color: ios.label2,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {subtitle}
              </div>
            ) : null}
          </>
        ) : null}
      </div>
      <div
        style={{
          flex: compact ? '0 0 auto' : '0 1 74px',
          minWidth: 0,
          display: 'flex',
          gap: compact ? 4 : 6,
          justifyContent: 'flex-end',
          color: tint,
        }}
      >
        {trailing}
      </div>
    </div>
  )
  return (
    <div style={{ position: 'relative' }}>
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          background: resolvedBg,
          ...material,
        }}
      />
      {statusBar ? (
        <div style={{ position: 'relative', zIndex: 1 }}>
          {statusBar}
        </div>
      ) : null}
      {bar}
      {divider ? <div style={{ position: 'relative', zIndex: 1, height: 1, background: ios.sep }} /> : null}
      {mode === 'large' && title ? (
        <div
          style={{
            padding: '1px 16px 9px',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.7, lineHeight: '41px' }}>
            {title}
          </div>
          {subtitle ? (
            <div style={{ fontSize: 13, color: ios.label2, lineHeight: '18px' }}>{subtitle}</div>
          ) : null}
        </div>
      ) : null}
      {scrollEdge !== 'none' ? (
        <div
          aria-hidden
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: '100%',
            height: 52,
            pointerEvents: 'none',
            background: `linear-gradient(to bottom, ${scrim ?? '#F9F9F9'}A0 0%, ${scrim ?? '#F9F9F9'}38 50%, ${scrim ?? '#F9F9F9'}00 100%)`,
            ...(scrollEdge === 'soft'
              ? {
                  backdropFilter: 'blur(18px) saturate(165%)',
                  WebkitBackdropFilter: 'blur(18px) saturate(165%)',
                  maskImage:
                    'linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.86) 34%, rgba(0,0,0,0.35) 72%, rgba(0,0,0,0) 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.86) 34%, rgba(0,0,0,0.35) 72%, rgba(0,0,0,0) 100%)',
                }
              : {}),
          }}
        />
      ) : null}
      {scrollEdge === 'hard' ? (
        <div
          aria-hidden
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: '100%',
            height: 1,
            background: ios.sep,
          }}
        />
      ) : null}
    </div>
  )
}

export interface TabItem {
  icon: LucideIcon
  label: string
  badge?: string
}

export function TabBar({
  items,
  active = 0,
  glass = true,
  minimized = false,
  searchTab = false,
  dense = false,
  onSelect,
}: {
  items: TabItem[]
  active?: number
  glass?: boolean
  minimized?: boolean
  searchTab?: boolean
  /** 微型示意图使用，缩小图标、字号与间距 */
  dense?: boolean
  onSelect?: (index: number) => void
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const gestureRef = useRef<{
    id: number
    lastX: number
    lastTime: number
  } | null>(null)
  const suppressClickRef = useRef(false)
  const [localActive, setLocalActive] = useState(active)
  const [drag, setDrag] = useState<{ position: number; velocity: number } | null>(null)
  const separateSearch = glass && searchTab && !minimized
  const inlineSearch = searchTab && !separateSearch
  const slotCount = items.length + (inlineSearch ? 1 : 0)
  const visualActive = localActive
  const indicatorPosition = drag?.position ?? visualActive
  const stretch = drag ? Math.min(0.22, Math.abs(drag.velocity) * 0.024) : 0
  const indicatorSx = 1 + stretch + (drag ? 0.045 : 0)
  const indicatorSy = 1 - stretch * 0.24 + (drag ? 0.025 : 0)

  useEffect(() => {
    setLocalActive(active)
  }, [active])

  const pointerPosition = (clientX: number) => {
    const el = trackRef.current
    if (!el) return visualActive
    const rect = el.getBoundingClientRect()
    const pad = dense ? 4 : 6
    const slot = (rect.width - pad * 2) / Math.max(1, slotCount)
    return (clientX - rect.left - pad) / slot - 0.5
  }

  const pickIndex = (clientX: number) =>
    Math.max(0, Math.min(items.length - 1, Math.round(pointerPosition(clientX))))

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!onSelect || gestureRef.current) return
    gestureRef.current = {
      id: event.pointerId,
      lastX: event.clientX,
      lastTime: event.timeStamp,
    }
    event.currentTarget.setPointerCapture?.(event.pointerId)
    setDrag({ position: pointerPosition(event.clientX), velocity: 0 })
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const gesture = gestureRef.current
    if (!gesture || gesture.id !== event.pointerId) return
    const el = trackRef.current
    if (!el) return
    const pad = dense ? 4 : 6
    const slot = Math.max(1, (el.getBoundingClientRect().width - pad * 2) / slotCount)
    const dt = Math.max(8, event.timeStamp - gesture.lastTime)
    const velocity = (event.clientX - gesture.lastX) / slot / (dt / 1000)
    gesture.lastX = event.clientX
    gesture.lastTime = event.timeStamp
    const raw = pointerPosition(event.clientX)
    const end = Math.max(0, items.length - 1)
    const bounded =
      raw < 0
        ? -0.16 * Math.tanh(-raw * 3)
        : raw > end
          ? end + 0.16 * Math.tanh((raw - end) * 3)
          : raw
    setDrag({ position: bounded, velocity: Math.max(-16, Math.min(16, velocity)) })
  }

  const finishPointer = (event: React.PointerEvent<HTMLDivElement>, commit: boolean) => {
    const gesture = gestureRef.current
    if (!gesture || gesture.id !== event.pointerId) return
    gestureRef.current = null
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    const picked = pickIndex(event.clientX)
    setDrag(null)
    if (!commit) return
    setLocalActive(picked)
    suppressClickRef.current = true
    window.setTimeout(() => {
      suppressClickRef.current = false
    }, 0)
    onSelect?.(picked)
  }

  const searchNode = (
    <div
      className="demo-tab-search"
      style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: ios.label,
      }}
    >
      <span
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: dense ? 26 : 36,
          height: dense ? 26 : 36,
          borderRadius: 999,
          background: 'rgba(60,60,67,0.1)',
        }}
      >
        <Search size={dense ? 13 : 17} strokeWidth={2.15} />
      </span>
    </div>
  )
  const inner = (
    <div
      ref={trackRef}
      className="demo-tab-track"
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        height: minimized ? 36 : dense ? 34 : 54,
        padding: minimized ? '0 8px' : dense ? '2px 4px' : '4px 6px',
        touchAction: 'pan-y',
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(event) => finishPointer(event, true)}
      onPointerCancel={(event) => finishPointer(event, false)}
    >
      {glass && !minimized ? (
        <span
          aria-hidden
          className="demo-liquid-indicator"
          style={{
            position: 'absolute',
            left: dense ? 4 : 6,
            top: dense ? 3 : 4,
            bottom: dense ? 3 : 4,
            width: `calc((100% - ${dense ? 8 : 12}px) / ${slotCount})`,
            borderRadius: dense ? 11 : 18,
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.74) 0%, rgba(246,246,249,0.48) 100%)',
            boxShadow:
              'inset 0 0.75px 0 rgba(255,255,255,0.94), inset 0 -0.75px 0 rgba(60,60,67,0.14), inset 0 0 0 0.5px rgba(255,255,255,0.62), 0 2px 7px -3px rgba(0,0,0,0.22)',
            transform: `translate3d(${indicatorPosition * 100}%, 0, 0) scale(${indicatorSx}, ${indicatorSy})`,
            transition: drag
              ? 'none'
              : 'transform 0.5s cubic-bezier(0.18, 1.42, 0.3, 1)',
            willChange: 'transform',
            pointerEvents: 'none',
            zIndex: 0,
            overflow: 'hidden',
          }}
        >
          <span className="demo-liquid-indicator-glint" />
        </span>
      ) : null}
      {items.map((it, i) => {
        const Icon = it.icon
        const on = i === visualActive
        return (
          <div
            key={it.label}
            onClick={() => {
              if (suppressClickRef.current) return
              setLocalActive(i)
              onSelect?.(i)
            }}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: dense ? 1 : 2,
              minWidth: dense ? 0 : 48,
              color: on ? ios.blue : ios.gray,
              position: 'relative',
              zIndex: 1,
              cursor: onSelect ? 'pointer' : undefined,
              transition: 'color 0.2s ease',
            }}
          >
            <div style={{ position: 'relative', display: 'flex' }}>
              <Icon
                key={on ? `${it.label}-on` : it.label}
                className={on ? 'demo-tab-icon-active' : undefined}
                size={dense ? (minimized ? 13 : 16) : minimized ? 18 : 21}
                strokeWidth={on ? 2.35 : 1.95}
                style={{
                  transform: on ? 'translateY(-0.5px) scale(1.04)' : 'scale(0.96)',
                  transition: 'transform 0.36s cubic-bezier(0.18, 1.45, 0.34, 1)',
                }}
              />
              {it.badge ? (
                <span
                  style={{
                    position: 'absolute',
                    top: -5,
                    left: '100%',
                    marginLeft: -6,
                    minWidth: 15,
                    height: 15,
                    padding: '0 4px',
                    borderRadius: 999,
                    background: ios.red,
                    color: '#fff',
                    fontSize: 10,
                    fontWeight: 700,
                    lineHeight: '15px',
                    textAlign: 'center',
                  }}
                >
                  {it.badge}
                </span>
              ) : null}
            </div>
            {!minimized ? (
              <span
                style={{
                  fontSize: dense ? 8 : 10,
                  fontWeight: on ? 600 : 500,
                  lineHeight: dense ? '9px' : '12px',
                }}
              >
                {it.label}
              </span>
            ) : null}
          </div>
        )
      })}
      {inlineSearch ? searchNode : null}
    </div>
  )
  if (glass) {
    const bar = (
      <Glass
        refract
        radius={minimized ? 999 : 24}
        style={{
          overflow: 'hidden',
          boxShadow:
            '0 10px 24px -16px rgba(0,0,0,0.22), 0 1px 3px rgba(0,0,0,0.08), inset 0 0 0 0.5px rgba(255,255,255,0.46)',
        }}
        contentStyle={{ display: 'block' }}
      >
        {inner}
      </Glass>
    )
    if (!separateSearch) return bar
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: dense ? 5 : 8 }}>
        {bar}
        <Glass
          refract
          radius={999}
          interactive
          style={{
            width: dense ? 29 : 44,
            height: dense ? 29 : 44,
            flex: '0 0 auto',
            color: ios.label,
          }}
          contentStyle={{
            display: 'grid',
            placeItems: 'center',
            width: '100%',
            height: '100%',
            lineHeight: 0,
          }}
        >
          <Search size={dense ? 14 : 18} strokeWidth={2.15} />
        </Glass>
      </div>
    )
  }
  return (
    <div
      style={{
        background: 'rgba(249,249,249,0.94)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        borderTop: '0.5px solid rgba(60,60,67,0.2)',
      }}
    >
      {inner}
    </div>
  )
}

/* ── 按钮 ───────────────────────────────────────────── */

export type BtnVariant =
  | 'plain'
  | 'tinted'
  | 'gray'
  | 'filled'
  | 'borderless'
  | 'bordered'
  | 'borderedTinted'
  | 'borderedProminent'
  | 'glass'
  | 'prominentGlass'
  | 'clearGlass'
  | 'prominentClearGlass'

export type BtnShape = 'capsule' | 'rounded' | 'circle'

export function Btn({
  children,
  variant = 'filled',
  shape = 'capsule',
  size = 'medium',
  tint = ios.blue,
  icon,
  style,
}: {
  children?: ReactNode
  variant?: BtnVariant
  shape?: BtnShape
  size?: 'mini' | 'small' | 'medium' | 'large'
  tint?: string
  icon?: LucideIcon
  style?: CSSProperties
}) {
  const h = { mini: 26, small: 30, medium: 36, large: 44 }[size]
  const fs = { mini: 12, small: 13, medium: 15, large: 17 }[size]
  const radius = shape === 'capsule' ? 999 : shape === 'circle' ? 999 : 10
  const pad = shape === 'circle' ? 0 : size === 'mini' ? '0 10px' : '0 14px'
  const Icon = icon

  const base: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    height: h,
    minWidth: shape === 'circle' ? h : undefined,
    padding: pad,
    borderRadius: radius,
    fontSize: fs,
    fontWeight: 600,
    fontFamily: FONT,
    whiteSpace: 'nowrap',
    ...style,
  }

  switch (variant) {
    case 'plain':
    case 'borderless':
      return <span style={{ ...base, color: tint }}>{Icon ? <Icon size={fs + 2} /> : null}{children}</span>
    case 'tinted':
      return (
        <span
          style={{
            ...base,
            color: tint,
            background: `color-mix(in srgb, ${tint} 16%, #fff)`,
          }}
        >
          {Icon ? <Icon size={fs + 2} /> : null}
          {children}
        </span>
      )
    case 'gray':
      return (
        <span style={{ ...base, color: ios.label, background: 'rgba(60,60,67,0.12)' }}>
          {Icon ? <Icon size={fs + 2} /> : null}
          {children}
        </span>
      )
    case 'filled':
      return (
        <span style={{ ...base, color: '#fff', background: tint }}>
          {Icon ? <Icon size={fs + 2} /> : null}
          {children}
        </span>
      )
    case 'bordered':
      return (
        <span style={{ ...base, color: tint, border: `1px solid color-mix(in srgb, ${tint} 40%, #fff)` }}>
          {Icon ? <Icon size={fs + 2} /> : null}
          {children}
        </span>
      )
    case 'borderedTinted':
      return (
        <span
          style={{
            ...base,
            color: tint,
            background: `color-mix(in srgb, ${tint} 14%, #fff)`,
            border: `1px solid color-mix(in srgb, ${tint} 35%, #fff)`,
          }}
        >
          {Icon ? <Icon size={fs + 2} /> : null}
          {children}
        </span>
      )
    case 'borderedProminent':
      return (
        <span style={{ ...base, color: '#fff', background: tint, border: `1px solid ${tint}` }}>
          {Icon ? <Icon size={fs + 2} /> : null}
          {children}
        </span>
      )
    case 'glass':
      return <Glass style={{ ...base, color: tint }}>{Icon ? <Icon size={fs + 2} /> : null}{children}</Glass>
    case 'prominentGlass':
      return (
        <Glass tint={tint} style={{ ...base, color: '#fff', background: tint }}>
          {Icon ? <Icon size={fs + 2} /> : null}
          {children}
        </Glass>
      )
    case 'clearGlass':
      return (
        <Glass style={{ ...base, color: tint, background: 'rgba(255,255,255,0.28)' }}>
          {Icon ? <Icon size={fs + 2} /> : null}
          {children}
        </Glass>
      )
    case 'prominentClearGlass':
      return (
        <Glass style={{ ...base, color: '#fff', background: `color-mix(in srgb, ${tint} 72%, transparent)` }}>
          {Icon ? <Icon size={fs + 2} /> : null}
          {children}
        </Glass>
      )
  }
}

/* ── 列表 ───────────────────────────────────────────── */

export function Row({
  title,
  sub,
  leading,
  trailing,
  accessory,
  destructive = false,
  style,
}: {
  title: ReactNode
  sub?: ReactNode
  leading?: ReactNode
  trailing?: ReactNode
  accessory?: 'chevron' | 'check' | 'detail' | 'none'
  destructive?: boolean
  style?: CSSProperties
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        minHeight: 44,
        padding: '8px 14px',
        background: '#fff',
        borderBottom: `1px solid ${ios.gray5}`,
        fontFamily: FONT,
        ...style,
      }}
    >
      {leading ? <span style={{ display: 'flex', color: ios.blue }}>{leading}</span> : null}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 15,
            lineHeight: '20px',
            color: destructive ? ios.red : ios.label,
          }}
        >
          {title}
        </div>
        {sub ? (
          <div style={{ fontSize: 12, lineHeight: '16px', color: ios.label2 }}>{sub}</div>
        ) : null}
      </div>
      {trailing ? (
        <span style={{ fontSize: 14, color: ios.label2, display: 'flex' }}>{trailing}</span>
      ) : null}
      {accessory === 'chevron' ? <ChevronRight size={16} color={ios.gray3} /> : null}
      {accessory === 'check' ? <Check size={17} color={ios.blue} strokeWidth={2.6} /> : null}
      {accessory === 'detail' ? (
        <span
          style={{
            width: 20,
            height: 20,
            borderRadius: 999,
            border: `1.5px solid ${ios.gray3}`,
            color: ios.gray,
            fontSize: 12,
            fontWeight: 700,
            lineHeight: '17px',
            textAlign: 'center',
          }}
        >
          i
        </span>
      ) : null}
    </div>
  )
}

export function List({
  children,
  style = 'insetGrouped',
  header,
  w = 300,
}: {
  children: ReactNode
  style?: 'plain' | 'grouped' | 'insetGrouped'
  header?: string
  w?: number
}) {
  const radius = style === 'plain' ? 0 : style === 'grouped' ? 0 : 12
  return (
    <div style={{ width: w, fontFamily: FONT }}>
      {header ? (
        <div
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: ios.label2,
            padding: style === 'insetGrouped' ? '0 14px 6px' : '0 16px 6px',
            textTransform: 'uppercase',
            letterSpacing: 0.4,
          }}
        >
          {header}
        </div>
      ) : null}
      <div
        style={{
          borderRadius: radius,
          overflow: 'hidden',
          background: '#fff',
          boxShadow: style === 'insetGrouped' ? '0 0 0 1px rgba(0,0,0,0.04)' : undefined,
          borderTop: style === 'plain' ? `1px solid ${ios.gray5}` : undefined,
        }}
      >
        {children}
      </div>
    </div>
  )
}

/* ── 浮层 ───────────────────────────────────────────── */

export function Sheet({
  children,
  detent = 'medium',
  grabber = true,
  title,
  dim = true,
  w = 320,
  radius = 20,
}: {
  children?: ReactNode
  detent?: 'medium' | 'large' | 'full'
  grabber?: boolean
  title?: string
  dim?: boolean
  w?: number
  radius?: number
}) {
  const h = detent === 'medium' ? 150 : detent === 'large' ? 230 : 300
  return (
    <div style={{ position: 'relative', width: w, fontFamily: FONT }}>
      {dim ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 20,
            background: 'rgba(0,0,0,0.22)',
          }}
        />
      ) : null}
      <div
        style={{
          position: 'relative',
          marginTop: detent === 'full' ? 0 : 40,
          height: h,
          background: frostedFill,
          backdropFilter: 'blur(34px) saturate(190%)',
          WebkitBackdropFilter: 'blur(34px) saturate(190%)',
          borderRadius: `${radius}px ${radius}px 0 0`,
          boxShadow:
            '0 -18px 48px -18px rgba(15,23,42,0.42), inset 0 1px 0 rgba(255,255,255,0.9), 0 0 0 0.5px rgba(60,60,67,0.12)',
          overflow: 'hidden',
        }}
      >
        {grabber ? (
          <div
            style={{
              width: 36,
              height: 5,
              borderRadius: 999,
              background: 'rgba(60,60,67,0.3)',
              margin: '6px auto 0',
            }}
          />
        ) : null}
        {title ? (
          <div
            style={{
              textAlign: 'center',
              fontSize: 16,
              fontWeight: 600,
              padding: '10px 16px 6px',
            }}
          >
            {title}
          </div>
        ) : null}
        {children}
      </div>
    </div>
  )
}

export function Alert({
  title,
  message,
  buttons,
  textField,
  w = 260,
}: {
  title: string
  message?: string
  buttons: { label: string; style?: 'default' | 'cancel' | 'destructive' | 'preferred' }[]
  textField?: string
  w?: number
}) {
  const horizontal = buttons.length <= 2 && !textField
  return (
    <div
      style={{
        width: w,
        borderRadius: 14,
        background: frostedFill,
        backdropFilter: 'blur(36px) saturate(190%)',
        WebkitBackdropFilter: 'blur(36px) saturate(190%)',
        boxShadow: frostedShadow,
        fontFamily: FONT,
        overflow: 'hidden',
        textAlign: 'center',
      }}
    >
      <div style={{ padding: '18px 16px 14px' }}>
        <div style={{ fontSize: 17, fontWeight: 600, lineHeight: '22px' }}>{title}</div>
        {message ? (
          <div style={{ fontSize: 13, lineHeight: '18px', color: ios.label2, marginTop: 4 }}>
            {message}
          </div>
        ) : null}
        {textField ? (
          <div
            style={{
              marginTop: 12,
              height: 32,
              borderRadius: 8,
              border: `1px solid ${ios.gray4}`,
              background: '#fff',
              display: 'flex',
              alignItems: 'center',
              padding: '0 10px',
              fontSize: 14,
              color: ios.label3,
            }}
          >
            {textField}
          </div>
        ) : null}
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: horizontal ? 'row' : 'column',
          borderTop: `1px solid ${ios.sep}`,
        }}
      >
        {buttons.map((b, i) => (
          <div
            key={b.label}
            style={{
              flex: 1,
              padding: '11px 8px',
              fontSize: 17,
              lineHeight: '22px',
              color: b.style === 'destructive' ? ios.red : ios.blue,
              fontWeight: b.style === 'preferred' ? 600 : 400,
              borderLeft: horizontal && i > 0 ? `1px solid ${ios.sep}` : undefined,
              borderTop: !horizontal && i > 0 ? `1px solid ${ios.sep}` : undefined,
              textAlign: 'center',
            }}
          >
            {b.label}
          </div>
        ))}
      </div>
    </div>
  )
}

export function ActionSheet({
  title,
  message,
  actions,
  cancel = '取消',
}: {
  title?: string
  message?: string
  actions: { label: string; destructive?: boolean; preferred?: boolean }[]
  cancel?: string | null
}) {
  return (
    <div style={{ width: 280, fontFamily: FONT, display: 'grid', gap: 8 }}>
      <div
        style={{
          borderRadius: 14,
          background: frostedFill,
          backdropFilter: 'blur(34px) saturate(190%)',
          WebkitBackdropFilter: 'blur(34px) saturate(190%)',
          overflow: 'hidden',
          boxShadow: frostedShadow,
        }}
      >
        {title || message ? (
          <div
            style={{
              padding: '12px 16px',
              textAlign: 'center',
              borderBottom: `1px solid ${ios.sep}`,
            }}
          >
            {title ? <div style={{ fontSize: 13, fontWeight: 600, color: ios.label2 }}>{title}</div> : null}
            {message ? (
              <div style={{ fontSize: 12, color: ios.label2, marginTop: 2 }}>{message}</div>
            ) : null}
          </div>
        ) : null}
        {actions.map((a, i) => (
          <div
            key={a.label}
            style={{
              padding: '13px 16px',
              textAlign: 'center',
              fontSize: 18,
              lineHeight: '24px',
              color: a.destructive ? ios.red : ios.blue,
              fontWeight: a.preferred ? 600 : 400,
              borderTop: i > 0 ? `1px solid ${ios.sep}` : undefined,
            }}
          >
            {a.label}
          </div>
        ))}
      </div>
      {cancel ? (
        <div
          style={{
            borderRadius: 14,
            background: frostedFill,
            backdropFilter: 'blur(34px) saturate(190%)',
            WebkitBackdropFilter: 'blur(34px) saturate(190%)',
            padding: '13px 16px',
            textAlign: 'center',
            fontSize: 18,
            fontWeight: 600,
            color: ios.blue,
            boxShadow: frostedShadow,
          }}
        >
          {cancel}
        </div>
      ) : null}
    </div>
  )
}

export function Popover({
  children,
  arrow = 'top',
  arrowLeft,
  w = 220,
}: {
  children?: ReactNode
  arrow?: 'top' | 'bottom' | 'left' | 'right'
  arrowLeft?: number
  w?: number
}) {
  const arrowStyle: CSSProperties =
    arrow === 'top'
      ? {
          top: -7,
          left: arrowLeft ?? '50%',
          marginLeft: arrowLeft === undefined ? -7 : 0,
          transform: 'rotate(45deg)',
        }
      : arrow === 'bottom'
        ? {
            bottom: -7,
            left: arrowLeft ?? '50%',
            marginLeft: arrowLeft === undefined ? -7 : 0,
            transform: 'rotate(45deg)',
          }
        : arrow === 'left'
          ? { left: -7, top: '50%', marginTop: -7, transform: 'rotate(45deg)' }
          : { right: -7, top: '50%', marginTop: -7, transform: 'rotate(45deg)' }
  return (
    <div style={{ position: 'relative', width: w, fontFamily: FONT }}>
      <div
        style={{
          borderRadius: 14,
          background: frostedFill,
          backdropFilter: 'blur(34px) saturate(190%)',
          WebkitBackdropFilter: 'blur(34px) saturate(190%)',
          boxShadow: frostedShadow,
          overflow: 'hidden',
        }}
      >
        {children}
      </div>
      <div
        style={{
          position: 'absolute',
          width: 14,
          height: 14,
          background: 'rgba(250,250,252,0.78)',
          boxShadow: '0 0 0 0.5px rgba(60,60,67,0.14), inset 0 1px 0 rgba(255,255,255,0.85)',
          borderRadius: 3,
          ...arrowStyle,
        }}
      />
    </div>
  )
}

export interface MenuItem {
  label: string
  icon?: LucideIcon
  checked?: boolean
  destructive?: boolean
  submenu?: boolean
  dividerBefore?: boolean
}

export function EditMenu({
  items,
  arrow = 'top',
  arrowLeft,
  trailingMore = false,
}: {
  items: Array<{
    label: string
    icon?: LucideIcon
    destructive?: boolean
    dividerBefore?: boolean
    active?: boolean
    onSelect?: () => void
  }>
  arrow?: 'top' | 'bottom'
  arrowLeft?: number
  trailingMore?: boolean
}) {
  return (
    <div
      className="demo-edit-menu"
      style={{ position: 'relative', display: 'inline-flex', fontFamily: FONT }}
    >
      <Glass
        refract
        radius={16}
        style={{
          position: 'relative',
          zIndex: 1,
          boxShadow:
            '0 18px 42px -18px rgba(15,23,42,0.42), 0 2px 7px rgba(15,23,42,0.12), inset 0 0 0 0.5px rgba(255,255,255,0.52)',
        }}
        contentStyle={{
          display: 'flex',
          alignItems: 'center',
          height: 40,
          padding: '0 4px',
        }}
      >
        {items.map((item, index) => {
          const Icon = item.icon
          return (
            <Fragment key={item.label}>
              {item.dividerBefore && index > 0 ? (
                <span
                  aria-hidden
                  style={{
                    width: 1,
                    height: 18,
                    margin: '0 2px',
                    background: 'rgba(60,60,67,0.16)',
                  }}
                />
              ) : null}
              <button
                type="button"
                onClick={item.onSelect}
                style={{
                  height: 32,
                  padding: '0 11px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  border: 0,
                  borderRadius: 12,
                  background: item.active ? 'rgba(0,122,255,0.14)' : 'transparent',
                  whiteSpace: 'nowrap',
                  fontSize: 15,
                  fontFamily: FONT,
                  fontWeight: 500,
                  letterSpacing: -0.1,
                  color: item.destructive ? ios.red : ios.label,
                  cursor: item.onSelect ? 'pointer' : 'default',
                }}
              >
                {Icon ? <Icon size={15} strokeWidth={2} color={item.destructive ? ios.red : ios.label2} /> : null}
                {item.label}
              </button>
            </Fragment>
          )
        })}
        {trailingMore ? (
          <span
            aria-hidden
            style={{
              width: 24,
              height: 32,
              marginRight: 1,
              marginLeft: -2,
              display: 'grid',
              placeItems: 'center',
              color: ios.label2,
            }}
          >
            <ChevronRight size={15} strokeWidth={2.2} />
          </span>
        ) : null}
      </Glass>
      <span
        aria-hidden
        className="demo-menu-arrow"
        style={{
          position: 'absolute',
          zIndex: 2,
          left: arrowLeft ?? '50%',
          top: arrow === 'top' ? -6 : undefined,
          bottom: arrow === 'bottom' ? -6 : undefined,
          width: 14,
          height: 8,
          marginLeft: -7,
          background: 'rgba(249,249,251,0.92)',
          clipPath:
            arrow === 'top'
              ? 'polygon(50% 0, 100% 100%, 0 100%)'
              : 'polygon(0 0, 100% 0, 50% 100%)',
          filter:
            'drop-shadow(0 -0.5px 0 rgba(255,255,255,0.92)) drop-shadow(0 1px 1.5px rgba(15,23,42,0.16))',
        }}
      />
    </div>
  )
}

export function Menu({
  title,
  items,
  w = 230,
  palette = false,
}: {
  title?: string
  items: MenuItem[]
  w?: number
  palette?: boolean
}) {
  if (palette) {
    return (
      <div
        style={{
          width: w,
          padding: 10,
          borderRadius: 14,
          background: frostedFill,
          backdropFilter: 'blur(34px) saturate(190%)',
          WebkitBackdropFilter: 'blur(34px) saturate(190%)',
          boxShadow: frostedShadow,
          display: 'flex',
          gap: 8,
          justifyContent: 'center',
          fontFamily: FONT,
        }}
      >
        {items.map((it) => {
          const Icon = it.icon
          return (
            <div
              key={it.label}
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: it.checked ? ios.blue : 'rgba(60,60,67,0.1)',
                color: it.checked ? '#fff' : ios.label,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {Icon ? <Icon size={19} /> : null}
            </div>
          )
        })}
      </div>
    )
  }
  return (
    <div
      style={{
        width: w,
        borderRadius: 14,
        background: frostedFill,
        backdropFilter: 'blur(34px) saturate(190%)',
        WebkitBackdropFilter: 'blur(34px) saturate(190%)',
        boxShadow: frostedShadow,
        fontFamily: FONT,
        overflow: 'hidden',
        padding: 5,
      }}
    >
      {title ? (
        <div style={{ padding: '6px 10px 4px', fontSize: 12, color: ios.label2 }}>{title}</div>
      ) : null}
      {items.map((it, i) => {
        const Icon = it.icon
        return (
          <div key={it.label}>
            {it.dividerBefore && i > 0 ? (
              <div style={{ height: 1, background: ios.sep, margin: '5px 0' }} />
            ) : null}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 9,
                padding: '8px 10px',
                borderRadius: 8,
                fontSize: 15,
                lineHeight: '20px',
                color: it.destructive ? ios.red : ios.label,
              }}
            >
              <span style={{ flex: 1 }}>{it.label}</span>
              {it.checked ? <Check size={16} color={ios.blue} strokeWidth={2.6} /> : null}
              {it.submenu ? <ChevronRight size={15} color={ios.gray2} /> : null}
              {Icon ? <Icon size={17} color={ios.label2} /> : null}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function SearchField({
  placeholder = '搜索',
  mode = 'stacked',
  scope,
  tokens,
  cancel = false,
  w = 300,
}: {
  placeholder?: string
  mode?: 'stacked' | 'integrated'
  scope?: string[]
  tokens?: string[]
  cancel?: boolean
  w?: number
}) {
  return (
    <div style={{ width: w, fontFamily: FONT }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            height: 36,
            padding: '0 10px',
            borderRadius: 10,
            background: 'rgba(60,60,67,0.08)',
          }}
        >
          <Search size={15} color={ios.gray} />
          {tokens?.map((t) => (
            <span
              key={t}
              style={{
                padding: '2px 7px',
                borderRadius: 6,
                background: 'rgba(0,122,255,0.14)',
                color: ios.blue,
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              {t}
            </span>
          ))}
          <span style={{ fontSize: 15, color: ios.label3 }}>{placeholder}</span>
          {mode === 'integrated' ? (
            <span
              style={{
                marginLeft: 'auto',
                width: 18,
                height: 18,
                borderRadius: 999,
                background: 'rgba(60,60,67,0.3)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={11} strokeWidth={3} />
            </span>
          ) : null}
        </div>
        {cancel ? <span style={{ fontSize: 15, color: ios.blue }}>取消</span> : null}
      </div>
      {scope ? (
        <div style={{ display: 'flex', gap: 14, marginTop: 10, paddingBottom: 6, borderBottom: `1px solid ${ios.gray5}` }}>
          {scope.map((s, i) => (
            <span
              key={s}
              style={{
                fontSize: 14,
                fontWeight: i === 0 ? 600 : 400,
                color: i === 0 ? ios.label : ios.label2,
                paddingBottom: 6,
                borderBottom: i === 0 ? `2px solid ${ios.label}` : undefined,
              }}
            >
              {s}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  )
}

/** 收藏星标等小图标按钮 */
export function StarButton({ on = false }: { on?: boolean }) {
  return <Star size={15} fill={on ? ios.orange : 'none'} color={on ? ios.orange : ios.gray2} />
}

export function Dot({ tint = ios.gray3, size = 6 }: { tint?: string; size?: number }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        background: tint,
        display: 'inline-block',
      }}
    />
  )
}

export function Ring({ size = 18, tint = ios.blue }: { size?: number; tint?: string }) {
  return (
    <Circle
      size={size}
      color={tint}
      strokeWidth={2.4}
      style={{ fill: 'none' }}
    />
  )
}
