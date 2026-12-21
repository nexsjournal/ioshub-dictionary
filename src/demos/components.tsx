/**
 * 系统组件分类的 demo。每个词条一个 key，与 data/entries/components.ts 的 entry.demo 对应。
 * 统一用 kit.tsx 的积木拼，设计宽度 360px。
 */
import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { useLocale } from '../lib/useLocale'
import { translateDemoString } from '../lib/demoText'
import {
  ArrowUp,
  Bell,
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Circle,
  Copy,
  Flame,
  Grid2x2,
  Ellipsis,
  FileText,
  Globe,
  GripVertical,
  House,
  Image as ImageIcon,
  List,
  MessageCircle,
  Mic,
  Minus,
  Moon,
  MoveVertical,
  Person,
  Plus,
  QrCode,
  Search,
  Share,
  SlidersHorizontal,
  SquarePen,
  Star,
  Sun,
  Trash,
  Volume2,
  Wallet,
  X,
} from 'lucide-react'
import {
  ActionSheet,
  Alert,
  BarButton,
  Btn,
  Caption,
  Code,
  Dot,
  EditMenu,
  FONT,
  Glass,
  HomeIndicator,
  Layer,
  Menu,
  NavBar,
  PhotoThumb,
  Pill,
  Popover,
  Row,
  Screen,
  SearchField,
  StatusBar,
  TabBar,
  ios,
} from './kit'

/* ── demo 内部的小积木 ─────────────────────────────── */

/** 一个并排状态格：上面是小标题，下面是内容 */
function Cell({
  label,
  children,
  w,
  h,
  bg = '#fff',
  radius = 12,
  style,
}: {
  label?: string
  children?: ReactNode
  w?: number | string
  h?: number | string
  bg?: string
  radius?: number
  style?: CSSProperties
}) {
  return (
    <div style={{ width: w, fontFamily: FONT }}>
      {label ? (
        <div style={{ fontSize: 11, lineHeight: '15px', color: ios.label2, marginBottom: 5 }}>{label}</div>
      ) : null}
      <div
        style={{
          background: bg,
          borderRadius: radius,
          boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
          padding: 8,
          height: h,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          ...style,
        }}
      >
        {children}
      </div>
    </div>
  )
}

function SelectionHandle({ side }: { side: 'start' | 'end' }) {
  const isStart = side === 'start'
  return (
    <i
      aria-hidden
      style={{
        position: 'absolute',
        top: '-4%',
        bottom: '-4%',
        [isStart ? 'left' : 'right']: -2,
        width: 2.2,
        borderRadius: 2,
        background: ios.blue,
        boxShadow: '0 1px 3px rgba(0,72,170,0.24)',
        pointerEvents: 'none',
      }}
    >
      <b
        style={{
          position: 'absolute',
          left: -2.6,
          [isStart ? 'top' : 'bottom']: -5,
          width: 7.5,
          height: 7.5,
          borderRadius: '50%',
          background: ios.blue,
          boxShadow: '0 1px 2px rgba(0,72,170,0.28)',
          display: 'block',
        }}
      />
    </i>
  )
}

/** 原生 12 瓣 UIActivityIndicatorView 菊花转圈 SVG */
function IOSSpinner({ size = 22, color = ios.gray }: { size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden
      style={{ display: 'block', flex: '0 0 auto' }}
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <rect
          key={i}
          x="10.9"
          y="2.2"
          width="2.2"
          height="5.6"
          rx="1.1"
          fill={color}
          className="demo-loop-petal"
          style={{ animationDelay: `${-((11 - i) * 0.08).toFixed(2)}s` }}
          transform={`rotate(${i * 30} 12 12)`}
        />
      ))}
    </svg>
  )
}

function ringStyle(offset: number, from: number): CSSProperties {
  return {
    strokeDashoffset: offset,
    '--demo-ring-from': from,
  } as CSSProperties
}

/** demo 里的系统小图标（状态栏 / 键盘按键用） */
function SysIcon({ children }: { children: ReactNode }) {
  return <span style={{ display: 'inline-flex', color: ios.label }}>{children}</span>
}

/** 开关 */
function Switch({
  on,
  tint = ios.green,
  disabled = false,
}: {
  on: boolean
  tint?: string
  disabled?: boolean
}) {
  return (
    <span
      role="switch"
      aria-checked={on}
      style={{
        position: 'relative',
        display: 'inline-block',
        width: 51,
        height: 31,
        borderRadius: 999,
        background: disabled
          ? on
            ? `color-mix(in srgb, ${tint} 42%, #E5E5EA)`
            : 'rgba(120,120,128,0.13)'
          : on
            ? tint
            : 'rgba(120,120,128,0.16)',
        boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.04)',
        transition: 'background .24s cubic-bezier(.3,.8,.4,1)',
        flex: '0 0 auto',
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: 2,
          left: on ? 22 : 2,
          width: 27,
          height: 27,
          borderRadius: 999,
          background: '#fff',
          boxShadow:
            '0 3px 8px rgba(0,0,0,0.15), 0 3px 1px rgba(0,0,0,0.06), 0 0 0 0.5px rgba(0,0,0,0.04)',
          transition: 'left .28s cubic-bezier(.22,1.25,.36,1)',
        }}
      />
    </span>
  )
}

/** 分段控件（带滑块弹簧过渡与段间细分割线） */
function Segments({
  items,
  active,
  onPick,
  w = 240,
}: {
  items: string[]
  active: number
  onPick?: (i: number) => void
  w?: number
}) {
  return (
    <div
      style={{
        position: 'relative',
        width: w,
        display: 'flex',
        padding: 2,
        borderRadius: 10,
        background: 'rgba(118,118,128,0.12)',
        fontFamily: FONT,
        height: 32,
      }}
    >
      <span
        aria-hidden
        style={{
          position: 'absolute',
          left: 2,
          top: 2,
          bottom: 2,
          width: `calc((100% - 4px) / ${items.length})`,
          borderRadius: 8,
          background: '#fff',
          boxShadow:
            '0 3px 8px rgba(0,0,0,0.12), 0 3px 1px rgba(0,0,0,0.04), 0 0 0 0.5px rgba(0,0,0,0.04)',
          transform: `translateX(${active * 100}%)`,
          transition: 'transform .34s cubic-bezier(.24,1.18,.34,1)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      {items.map((t, i) => (
        <div
          key={t}
          onClick={() => onPick?.(i)}
          style={{
            position: 'relative',
            zIndex: 1,
            flex: 1,
            textAlign: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 13,
            fontWeight: i === active ? 600 : 400,
            color: ios.label,
            cursor: onPick ? 'pointer' : undefined,
            transition: 'font-weight .18s ease',
          }}
        >
          {i > 0 && i !== active && i - 1 !== active ? (
            <span
              aria-hidden
              style={{
                position: 'absolute',
                left: 0,
                top: 6,
                bottom: 6,
                width: 0.5,
                background: 'rgba(60,60,67,0.22)',
              }}
            />
          ) : null}
          {t}
        </div>
      ))}
    </div>
  )
}

/** 键盘按键 */
function Key({ children, w = 30, h = 30, dark = false }: { children: ReactNode; w?: number; h?: number; dark?: boolean }) {
  return (
    <span
      style={{
        width: w,
        height: h,
        borderRadius: 5,
        background: dark ? 'rgba(60,60,67,0.3)' : '#fff',
        boxShadow: '0 1px 0 rgba(0,0,0,0.25)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 15,
        color: ios.label,
      }}
    >
      {children}
    </span>
  )
}

/** 详情页 demo 底部的状态切换器（标题 / 栏背景 / 滚动边缘） */
function StatePicker<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: { value: T; label: string }[]
  onChange: (v: T) => void
}) {
  return (
    <div className="demo-controls" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <span
        style={{
          width: 44,
          fontSize: 10,
          lineHeight: '12px',
          color: '#8a8f99',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
      <div
        style={{
          display: 'flex',
          padding: 2,
          borderRadius: 8,
          background: 'rgba(118,118,128,0.12)',
        }}
      >
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            style={{
              height: 20,
              padding: '0 8px',
              borderRadius: 6,
              fontSize: 10.5,
              fontWeight: value === o.value ? 600 : 500,
              background: value === o.value ? '#fff' : 'transparent',
              color: value === o.value ? '#1C1C1E' : '#686e79',
              boxShadow: value === o.value ? '0 1px 2px rgba(0,0,0,0.12)' : undefined,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}

/** 原生 UIStepper 比例：一粒 94×32 的分段胶囊，中间一条细分隔线 */
function NativeStepper({
  value,
  min = 1,
  max = 99,
  onChange,
  tint = ios.blue,
}: {
  value: number
  min?: number
  max?: number
  onChange?: (v: number) => void
  tint?: string
}) {
  const decOff = value <= min
  const incOff = value >= max
  return (
    <div
      style={{
        width: 94,
        height: 32,
        display: 'flex',
        alignItems: 'stretch',
        borderRadius: 9,
        background: 'rgba(118,118,128,0.12)',
        overflow: 'hidden',
        flex: '0 0 auto',
      }}
    >
      <button
        type="button"
        aria-label="减少"
        disabled={decOff}
        onClick={() => onChange?.(Math.max(min, value - 1))}
        style={{
          flex: 1,
          display: 'grid',
          placeItems: 'center',
          color: decOff ? ios.gray3 : tint,
          cursor: decOff ? 'default' : 'pointer',
        }}
      >
        <Minus size={16} strokeWidth={2.4} />
      </button>
      <span style={{ width: 0.5, background: 'rgba(60,60,67,0.22)', margin: '7px 0' }} />
      <button
        type="button"
        aria-label="增加"
        disabled={incOff}
        onClick={() => onChange?.(Math.min(max, value + 1))}
        style={{
          flex: 1,
          display: 'grid',
          placeItems: 'center',
          color: incOff ? ios.gray3 : tint,
          cursor: incOff ? 'default' : 'pointer',
        }}
      >
        <Plus size={16} strokeWidth={2.4} />
      </button>
    </div>
  )
}

/** iOS 27 横向 Slider：4pt 轨道 + 28pt 白色滑块，可带两端标签 */
function NativeSlider({
  value,
  min = 0,
  max = 100,
  tint = ios.blue,
  disabled = false,
  leading,
  trailing,
  onChange,
}: {
  value: number
  min?: number
  max?: number
  tint?: string
  disabled?: boolean
  leading?: ReactNode
  trailing?: ReactNode
  onChange?: (v: number) => void
}) {
  const [dragging, setDragging] = useState(false)
  const pct = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100))
  const pickAt = (clientX: number, el: HTMLDivElement) => {
    if (disabled || !onChange) return
    const r = el.getBoundingClientRect()
    const p = Math.max(0, Math.min(1, (clientX - r.left) / r.width))
    onChange(Math.round(min + p * (max - min)))
  }
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', fontFamily: FONT }}>
      {leading ? <span style={{ display: 'flex', color: disabled ? ios.gray3 : ios.gray, flex: '0 0 auto' }}>{leading}</span> : null}
      <div
        onPointerDown={(e) => {
          if (disabled || !onChange) return
          setDragging(true)
          e.currentTarget.setPointerCapture(e.pointerId)
          pickAt(e.clientX, e.currentTarget)
        }}
        onPointerMove={(e) => {
          if (!dragging) return
          pickAt(e.clientX, e.currentTarget)
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        style={{ position: 'relative', height: 30, flex: 1, cursor: disabled ? 'default' : 'pointer', touchAction: 'none' }}
      >
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 13,
            height: 4,
            borderRadius: 999,
            background: disabled ? 'rgba(118,118,128,0.1)' : 'rgba(118,118,128,0.18)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${pct}%`,
              height: '100%',
              borderRadius: 999,
              background: disabled ? 'rgba(118,118,128,0.22)' : tint,
              transition: dragging ? 'none' : 'width .18s var(--ease)',
            }}
          />
        </div>
        <span
          style={{
            position: 'absolute',
            top: 1,
            left: `calc(${pct}% - 14px)`,
            width: 28,
            height: 28,
            borderRadius: 999,
            background: disabled ? '#E9E9EE' : '#fff',
            boxShadow: disabled
              ? '0 0 0 0.5px rgba(0,0,0,0.06)'
              : '0 3px 9px rgba(0,0,0,0.18), 0 3px 1px rgba(0,0,0,0.05), 0 0 0 0.5px rgba(0,0,0,0.04)',
            transform: dragging ? 'scale(1.08)' : 'scale(1)',
            transition: dragging ? 'transform .14s ease' : 'left .18s var(--ease), transform .18s ease',
          }}
        />
      </div>
      {trailing ? <span style={{ display: 'flex', color: disabled ? ios.gray3 : ios.gray, flex: '0 0 auto' }}>{trailing}</span> : null}
    </div>
  )
}

/** 设置页的分组卡片，统一 16px 外边距与 12pt 圆角 */
function Group({
  header,
  footer,
  children,
}: {
  header?: string
  footer?: string
  children: ReactNode
}) {
  return (
    <div style={{ margin: '0 16px 16px' }}>
      {header ? (
        <div
          style={{
            fontSize: 12,
            fontWeight: 500,
            color: ios.label2,
            padding: '0 16px 6px',
            letterSpacing: 0.1,
          }}
        >
          {header}
        </div>
      ) : null}
      <div
        style={{
          borderRadius: 12,
          overflow: 'hidden',
          background: '#fff',
          boxShadow: '0 0 0 0.5px rgba(60,60,67,0.08)',
        }}
      >
        {children}
      </div>
      {footer ? (
        <div style={{ fontSize: 11.5, lineHeight: '16px', color: ios.label2, padding: '6px 16px 0' }}>
          {footer}
        </div>
      ) : null}
    </div>
  )
}

/** 原生滚轮选择器的一列：5 行可见，中间高亮 */
function WheelColumn({
  values,
  active,
  width = 62,
}: {
  values: string[]
  active: string
  width?: number
}) {
  const index = Math.max(0, values.indexOf(active))
  const shown = values.slice(Math.max(0, index - 2), Math.max(5, index + 3))
  while (shown.length < 5) shown.push('')
  return (
    <div
      style={{
        width,
        display: 'grid',
        gridTemplateRows: 'repeat(5, 34px)',
        textAlign: 'center',
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      {shown.map((v, i) => (
        <span
          key={`${v}-${i}`}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: i === 2 ? 24 : 20,
            fontWeight: i === 2 ? 600 : 400,
            whiteSpace: 'nowrap',
            color: i === 2 ? ios.label : 'rgba(60,60,67,0.36)',
            transform: i === 2 ? undefined : `scale(${i === 1 || i === 3 ? 0.86 : 0.72})`,
            transition: 'color .2s var(--ease)',
          }}
        >
          {v}
        </span>
      ))}
    </div>
  )
}

function useWeekdayLabels() {
  const { locale } = useLocale()
  return [...(locale === 'en' ? translateDemoString('一二三四五六日') : '一二三四五六日')]
}

/** 内联日历：和 iOS Calendar / DatePicker 一致的 7 列网格 */
function MiniCalendar({
  selected = 13,
  compact = false,
  tint = ios.red,
}: {
  selected?: number
  compact?: boolean
  tint?: string
}) {
  const weekdays = useWeekdayLabels()
  const leading = (new Date(2026, 11, 1).getDay() + 6) % 7
  const prevMonthDays = new Date(2026, 11, 0).getDate()
  const cells = [
    ...Array.from({ length: leading }, (_, i) => prevMonthDays - leading + i + 1),
    ...Array.from({ length: 31 }, (_, i) => i + 1),
  ]
  while (cells.length < 35) cells.push(0)
  return (
    <div style={{ fontFamily: FONT, padding: compact ? '2px 0 0' : '8px 12px 4px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: compact ? '2px 2px 7px' : '2px 4px 10px',
        }}
      >
        <span style={{ fontSize: compact ? 13.5 : 15, fontWeight: 600 }}>2026 年 12 月</span>
        <span style={{ display: 'flex', gap: 12, color: ios.blue }}>
          <ChevronLeft size={compact ? 14 : 16} />
          <ChevronRight size={compact ? 14 : 16} />
        </span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: compact ? 2 : 3 }}>
        {weekdays.map((d, i) => (
          <span
            key={`${d}-${i}`}
            style={{
              textAlign: 'center',
              fontSize: compact ? 9.5 : 10.5,
              fontWeight: 600,
              color: ios.label2,
              paddingBottom: 4,
            }}
          >
            {d}
          </span>
        ))}
        {cells.map((d, i) => {
          const on = d === selected
          return (
            <span
              key={`${d}-${i}`}
              style={{
                height: compact ? 24 : 29,
                borderRadius: 999,
                display: 'grid',
                placeItems: 'center',
                fontSize: compact ? 11.5 : 13,
                fontWeight: on ? 600 : 400,
                color: d === 0 ? 'transparent' : on ? '#fff' : i < leading ? ios.label3 : ios.label,
                background: on ? tint : 'transparent',
              }}
            >
              {d === 0 ? '·' : d}
            </span>
          )
        })}
      </div>
    </div>
  )
}

/** 锁屏 / 主屏用的抽象壁纸，避免把内容误认成控件渐变 */
function Wallpaper({ tone = 'night' }: { tone?: 'night' | 'day' }) {
  return (
    <div
      aria-hidden
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        background:
          tone === 'night'
            ? 'radial-gradient(120% 78% at 12% 0%, #40566E 0%, rgba(64,86,110,0) 58%), radial-gradient(70% 55% at 88% 26%, #7C6A5A 0%, rgba(124,106,90,0) 54%), linear-gradient(160deg, #141D2A 0%, #090B10 100%)'
            : 'radial-gradient(120% 82% at 14% 0%, #7FB2D9 0%, rgba(127,178,217,0) 58%), radial-gradient(76% 62% at 86% 30%, #F0CF9C 0%, rgba(240,207,156,0) 56%), linear-gradient(165deg, #B9D5EA 0%, #E7D8C4 54%, #8EAFC2 100%)',
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: 220,
          height: 220,
          borderRadius: '50%',
          left: -70,
          top: 260,
          background: tone === 'night' ? 'rgba(56,96,112,0.38)' : 'rgba(255,255,255,0.22)',
          filter: 'blur(36px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 180,
          height: 180,
          borderRadius: '50%',
          right: -50,
          bottom: 80,
          background: tone === 'night' ? 'rgba(176,120,64,0.2)' : 'rgba(255,223,180,0.32)',
          filter: 'blur(34px)',
        }}
      />
    </div>
  )
}

export const demos = {
  'navigation-bar': () => {
    const [titleMode, setTitleMode] = useState<'large' | 'inline' | 'none'>('large')
    const [surface, setSurface] = useState<'glass' | 'hidden' | 'solid'>('glass')
    const [edge, setEdge] = useState<'soft' | 'hard' | 'none'>('soft')
    const [buttons, setButtons] = useState<'circles' | 'capsule'>('circles')
    const navH = titleMode === 'large' ? 96 : 44
    const groups: [string, string][][] = [
      [
        ['关于本机', 'iPhone 17 Pro'],
        ['软件更新', '1 项可用'],
        ['存储空间', '128 GB'],
      ],
      [
        ['日期与时间', '自动设置'],
        ['键盘', '2 种语言'],
        ['语言与地区', '简体中文'],
      ],
    ]
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={380} radius={30} bg={ios.bgGrouped}>
          <div style={{ position: 'relative', height: 356, overflow: 'hidden' }}>
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: navH + 14,
                bottom: 0,
              }}
            >
              <div
                style={{
                  margin: '0 16px 18px',
                  borderRadius: 12,
                  background: '#fff',
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  boxShadow: '0 0 0 0.5px rgba(60,60,67,0.08)',
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 999,
                    background: '#C7C7CC',
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: 16,
                    fontWeight: 600,
                    color: '#fff',
                  }}
                >
                  L
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>Lex</div>
                  <div style={{ fontSize: 12, color: ios.label2 }}>
                    Apple 账户、iCloud 与订阅
                  </div>
                </div>
                <ChevronRight size={16} color={ios.gray3} />
              </div>
              {groups.map((group, gi) => (
                <div
                  key={gi}
                  style={{
                    margin: '0 16px 18px',
                    borderRadius: 12,
                    background: '#fff',
                    overflow: 'hidden',
                    boxShadow: '0 0 0 0.5px rgba(60,60,67,0.08)',
                  }}
                >
                  {group.map(([label, value], i) => (
                    <div
                      key={label}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        height: 44,
                        padding: '0 14px',
                        fontSize: 15,
                        borderBottom:
                          i < group.length - 1 ? '0.5px solid rgba(60,60,67,0.18)' : 'none',
                      }}
                    >
                      <span>{label}</span>
                      <span
                        style={{
                          marginLeft: 'auto',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 5,
                          fontSize: 14,
                          color: ios.label2,
                        }}
                      >
                        {value}
                        <ChevronRight size={15} color={ios.gray3} />
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 2 }}>
              <NavBar
                mode={titleMode}
                title="通用"
                statusBar={<StatusBar />}
                surface={surface}
                scrollEdge={edge}
                scrim="#F2F2F7"
                leading={
                  <BarButton glass>
                    <ChevronLeft size={17} />
                  </BarButton>
                }
                trailing={
                  buttons === 'circles' ? (
                    <>
                      <BarButton glass>
                        <Search size={15} />
                      </BarButton>
                      <BarButton glass>
                        <Ellipsis size={15} />
                      </BarButton>
                    </>
                  ) : (
                    <Glass
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        height: 34,
                        padding: '0 4px',
                        borderRadius: 999,
                      }}
                      contentStyle={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 2,
                        width: '100%',
                        height: '100%',
                        lineHeight: 0,
                      }}
                    >
                      <BarButton>
                        <Search size={14} />
                      </BarButton>
                      <BarButton>
                        <Ellipsis size={14} />
                      </BarButton>
                    </Glass>
                  )
                }
              />
            </div>
          </div>
          <HomeIndicator />
        </Screen>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '5px 12px',
            marginTop: 8,
          }}
        >
          <StatePicker
            label="标题"
            value={titleMode}
            options={[
              { value: 'large', label: 'large' },
              { value: 'inline', label: 'inline' },
              { value: 'none', label: '无' },
            ]}
            onChange={setTitleMode}
          />
          <StatePicker
            label="栏背景"
            value={surface}
            options={[
              { value: 'glass', label: '玻璃' },
              { value: 'hidden', label: '隐藏' },
              { value: 'solid', label: '实色' },
            ]}
            onChange={setSurface}
          />
          <StatePicker
            label="滚动边缘"
            value={edge}
            options={[
              { value: 'soft', label: 'soft' },
              { value: 'hard', label: 'hard' },
              { value: 'none', label: 'none' },
            ]}
            onChange={setEdge}
          />
          <StatePicker
            label="按钮"
            value={buttons}
            options={[
              { value: 'circles', label: '两个圆' },
              { value: 'capsule', label: '共用胶囊' },
            ]}
            onChange={setButtons}
          />
        </div>
        <Caption>
          Navigation bar · 标题模式 / 栏背景 / 滚动边缘三个变量组合出不同外观
        </Caption>
      </div>
    )
  },
  'tab-bar': () => {
    const [active, setActive] = useState(0)
    const [mode, setMode] = useState<'floating' | 'minimized' | 'opaque'>('floating')
    const tabs = [
      { icon: House, label: '今天' },
      { icon: Calendar, label: '日程' },
      { icon: Bell, label: '通知', badge: '5' },
      { icon: Person, label: '我的' },
    ]
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={352} radius={30} bg={ios.bgGrouped}>
          <StatusBar />
          <div style={{ position: 'relative', height: 316 }}>
            <div style={{ padding: '6px 18px 0' }}>
              <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.7, lineHeight: '41px' }}>
                今天
              </div>
              <div style={{ fontSize: 12.5, color: ios.label2, marginTop: 2 }}>
                12 月 13 日 · 上海
              </div>
            </div>
            <div style={{ margin: '14px 16px 0', display: 'grid', gap: 10 }}>
              {[
                ['设计评审', '10:00 – 10:45', '会议室 3'],
                ['周会', '14:30 – 15:00', '线上'],
                ['迭代复盘', '16:00 – 16:30', '线上'],
              ].map(([title, time, place], i) => (
                <div
                  key={title}
                  className="demo-in-fade-up"
                  style={{
                    animationDelay: `${i * 90}ms`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '12px 14px',
                    borderRadius: 14,
                    background: '#fff',
                    boxShadow: '0 0 0 0.5px rgba(60,60,67,0.08)',
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: 'rgba(0,122,255,0.12)',
                      color: ios.blue,
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <Calendar size={18} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 15, fontWeight: 600 }}>{title}</div>
                    <div style={{ fontSize: 12, color: ios.label2 }}>{time}</div>
                  </div>
                  <div style={{ fontSize: 12, color: ios.label2 }}>{place}</div>
                </div>
              ))}
            </div>
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: mode === 'opaque' ? 0 : 12,
                display: 'flex',
                justifyContent: 'center',
                padding: mode === 'opaque' ? 0 : '0 12px',
              }}
            >
              {mode === 'opaque' ? (
                <div style={{ width: '100%', paddingBottom: 16 }}>
                  <TabBar active={active} items={tabs} glass={false} onSelect={setActive} />
                </div>
              ) : (
                <div style={{ width: 'fit-content' }}>
                  <TabBar
                    active={active}
                    items={tabs}
                    minimized={mode === 'minimized'}
                    searchTab={mode === 'floating'}
                    onSelect={setActive}
                  />
                </div>
              )}
            </div>
          </div>
          <HomeIndicator />
        </Screen>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '6px 12px',
            marginTop: 8,
          }}
        >
          <StatePicker
            label="形态"
            value={mode}
            options={[
              { value: 'floating', label: '玻璃浮动' },
              { value: 'minimized', label: '滚动收起' },
              { value: 'opaque', label: '不透明' },
            ]}
            onChange={setMode}
          />
          <div className="demo-controls" style={{ display: 'flex', gap: 4 }}>
            {['今天', '日程', '通知', '我的'].map((t, i) => (
              <div
                key={t}
                onClick={() => setActive(i)}
                style={{
                  cursor: 'pointer',
                  padding: '2px 9px',
                  borderRadius: 999,
                  fontSize: 10.5,
                  background: active === i ? ios.blue : 'rgba(60,60,67,0.1)',
                  color: active === i ? '#fff' : ios.label2,
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>
        <Caption>
          Tab bar · Liquid Glass 浮动栏 / 滚动收起 / 不透明三种形态，独立 Search tab 与角标
        </Caption>
      </div>
    )
  },
  'toolbar': () => {
    const [place, setPlace] = useState<'bottom' | 'top'>('bottom')
    const [style, setStyle] = useState<'icons' | 'text'>('icons')
    const [starred, setStarred] = useState(true)
    const actions = [
      { label: '编辑', icon: SquarePen },
      { label: '分享', icon: Share },
      { label: '收藏', icon: Star, tint: starred ? ios.orange : ios.blue, toggleStar: true },
      { label: '更多', icon: Ellipsis },
    ]
    const toolbar = (
      <Glass
        refract
        radius={999}
        contentStyle={{ display: 'flex', alignItems: 'center', gap: 1, padding: 4 }}
      >
        {actions.map(({ label, icon: Icon, tint, toggleStar }) => (
          <span
            key={label}
            onClick={toggleStar ? () => setStarred(!starred) : undefined}
            style={{ cursor: toggleStar ? 'pointer' : undefined, display: 'inline-flex' }}
          >
            <BarButton tint={tint ?? ios.blue} circle={style === 'icons'}>
              {style === 'icons' ? (
                <Icon
                  size={15}
                  fill={toggleStar && starred ? ios.orange : 'none'}
                  style={{
                    color: tint ?? ios.blue,
                    transform: toggleStar && starred ? 'scale(1.12) rotate(-5deg)' : 'scale(0.96)',
                    transition: 'transform 0.38s cubic-bezier(0.18, 1.45, 0.34, 1)',
                  }}
                />
              ) : (
                <span style={{ fontSize: 12.5, fontWeight: 500 }}>{label}</span>
              )}
            </BarButton>
          </span>
        ))}
      </Glass>
    )
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={place === 'top' ? 376 : 338} radius={30} bg={ios.bgGrouped}>
          <StatusBar />
          <div style={{ position: 'relative', height: place === 'top' ? 352 : 314, overflow: 'hidden' }}>
            <NavBar
              mode="inline"
              title="会议纪要"
              surface="glass"
              leading={
                <BarButton glass>
                  <ChevronLeft size={16} />
                </BarButton>
              }
              trailing={
                place === 'top' ? undefined : (
                  <BarButton glass>
                    <Share size={15} />
                  </BarButton>
                )
              }
            />
            {place === 'top' ? (
              <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '0 12px' }}>
                {toolbar}
              </div>
            ) : null}
            <div style={{ padding: '10px 18px', display: 'grid', gap: 8 }}>
              <div style={{ fontSize: 11.5, color: ios.label2, textAlign: 'center' }}>
                12 月 13 日 10:00
              </div>
              {['本周迭代目标', '1. 词典内容补齐', '2. 组件演示重做', '3. 液态玻璃性能验收'].map(
                (t, i) => (
                  <div
                    key={t}
                    style={{
                      fontSize: i === 0 ? 15 : 13.5,
                      fontWeight: i === 0 ? 600 : 400,
                      color: i === 0 ? ios.label : ios.label2,
                      lineHeight: '22px',
                    }}
                  >
                    {t}
                  </div>
                ),
              )}
              <div style={{ height: 0.5, background: ios.sep, margin: '6px 0' }} />
              <div style={{ fontSize: 13.5, color: ios.label2, lineHeight: '22px' }}>
                工具栏负责当前页的动作，不负责层级。多个 bar button item 放进 ToolbarItemGroup
                时共用一个玻璃胶囊。
              </div>
            </div>
            {place === 'bottom' ? (
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 14,
                  display: 'flex',
                  justifyContent: 'center',
                }}
              >
                {toolbar}
              </div>
            ) : null}
            <HomeIndicator />
          </div>
        </Screen>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '5px 12px',
            marginTop: 8,
          }}
        >
          <StatePicker
            label="位置"
            value={place}
            options={[
              { value: 'bottom', label: '底部浮动' },
              { value: 'top', label: '顶部栏' },
            ]}
            onChange={setPlace}
          />
          <StatePicker
            label="样式"
            value={style}
            options={[
              { value: 'icons', label: '图标' },
              { value: 'text', label: '文字' },
            ]}
            onChange={setStyle}
          />
        </div>
        <Caption>
          Toolbar · 当前页动作栏：可浮在内容上、也可放进 Navigation bar，多个 item 共用一个胶囊
        </Caption>
      </div>
    )
  },
  'sheet': () => {
    const [detent, setDetent] = useState<'medium' | 'large'>('medium')
    const [grabber, setGrabber] = useState(true)
    const [dim, setDim] = useState(true)
    const sheetH = detent === 'medium' ? 238 : 318
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={400} radius={30} bg={ios.bgGrouped}>
          <StatusBar />
          <div style={{ position: 'relative', height: 376, overflow: 'hidden' }}>
            <div
              style={{
                padding: '6px 18px 0',
                transform: detent === 'large' ? 'scale(0.93) translateY(6px)' : 'scale(1)',
                transformOrigin: 'top center',
                transition: 'transform .42s cubic-bezier(.2,1.06,.32,1)',
              }}
            >
              <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.6, lineHeight: '37px' }}>
                日历
              </div>
              <div style={{ fontSize: 12.5, color: ios.label2, marginTop: 2 }}>
                12 月 13 日 · 周日
              </div>
              <div style={{ display: 'grid', gap: 8, marginTop: 12 }}>
                {[
                  ['设计评审', '10:00 – 10:45', '会议室 3'],
                  ['周会', '14:30 – 15:00', '线上'],
                ].map(([t, time, place]) => (
                  <div
                    key={t}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 12px',
                      background: '#fff',
                      borderRadius: 12,
                      boxShadow: '0 0 0 0.5px rgba(60,60,67,0.08)',
                    }}
                  >
                    <div style={{ width: 3, height: 30, borderRadius: 2, background: ios.blue }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{t}</div>
                      <div style={{ fontSize: 12, color: ios.label2 }}>{time}</div>
                    </div>
                    <div style={{ fontSize: 12, color: ios.label2 }}>{place}</div>
                  </div>
                ))}
              </div>
            </div>

            {dim ? (
              <div
                aria-hidden
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(0,0,0,0.2)',
                }}
              />
            ) : null}

            <div
              className="demo-sheet-panel demo-in-sheet"
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                height: sheetH,
                background: 'rgba(248,248,250,0.92)',
                backdropFilter: 'blur(30px) saturate(170%) brightness(1.04)',
                WebkitBackdropFilter: 'blur(30px) saturate(170%) brightness(1.04)',
                borderRadius: '22px 22px 30px 30px',
                boxShadow:
                  '0 -18px 42px -20px rgba(0,0,0,0.34), 0 -1px 4px rgba(0,0,0,0.08), inset 0 0.75px 0 rgba(255,255,255,0.86)',
                padding: '6px 16px 16px',
                transition: 'height .56s cubic-bezier(.16,1.14,.28,1)',
              }}
            >
              {grabber ? (
                <div
                  style={{
                    width: 36,
                    height: 5,
                    borderRadius: 999,
                    background: 'rgba(60,60,67,0.32)',
                    margin: '0 auto',
                  }}
                />
              ) : null}
              <div style={{ display: 'flex', alignItems: 'center', height: 40, marginTop: 2 }}>
                <span style={{ fontSize: 15, color: ios.blue }}>取消</span>
                <span style={{ flex: 1, textAlign: 'center', fontSize: 16, fontWeight: 600 }}>
                  新建日程
                </span>
                <span style={{ fontSize: 15, color: ios.blue, fontWeight: 600 }}>添加</span>
              </div>
              <div style={{ display: 'grid', gap: 8, marginTop: 2 }}>
                {[
                  ['标题', '与设计团队评审'],
                  ['地点', '会议室 3'],
                  ['提醒', '提前 10 分钟'],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      minHeight: 40,
                      padding: '0 12px',
                      background: 'rgba(118,118,128,0.08)',
                      borderRadius: 10,
                      fontSize: 14,
                    }}
                  >
                    <span style={{ color: ios.label2, width: 48 }}>{label}</span>
                    <span style={{ flex: 1, color: ios.label }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
            <HomeIndicator />
          </div>
        </Screen>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '5px 12px',
            marginTop: 8,
          }}
        >
          <StatePicker
            label="高度"
            value={detent}
            options={[
              { value: 'medium', label: 'medium' },
              { value: 'large', label: 'large' },
            ]}
            onChange={setDetent}
          />
          <StatePicker
            label="grabber"
            value={grabber ? 'on' : 'off'}
            options={[
              { value: 'on', label: '显示' },
              { value: 'off', label: '隐藏' },
            ]}
            onChange={(v) => setGrabber(v === 'on')}
          />
          <StatePicker
            label="背景"
            value={dim ? 'dim' : 'live'}
            options={[
              { value: 'dim', label: '变暗' },
              { value: 'live', label: '可点' },
            ]}
            onChange={(v) => setDim(v === 'dim')}
          />
        </div>
        <Caption>
          Sheet · medium / large detent · grabber · background 可点（largestUndimmedDetent）
        </Caption>
      </div>
    )
  },
  'alert': () => {
    const [kind, setKind] = useState<'two' | 'three' | 'text'>('two')
    const alert =
      kind === 'two' ? (
        <Alert
          w={268}
          title="删除这条记录？"
          message="删除后无法恢复。"
          buttons={[
            { label: '取消', style: 'cancel' },
            { label: '删除', style: 'destructive' },
          ]}
        />
      ) : kind === 'three' ? (
        <Alert
          w={268}
          title="保存更改"
          message="当前内容尚未保存。"
          buttons={[
            { label: '不保存', style: 'destructive' },
            { label: '取消', style: 'cancel' },
            { label: '保存', style: 'preferred' },
          ]}
        />
      ) : (
        <Alert
          w={268}
          title="重命名"
          textField="未命名文件"
          buttons={[
            { label: '取消', style: 'cancel' },
            { label: '确定', style: 'preferred' },
          ]}
        />
      )
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={330} radius={30} bg="#F2F2F7">
          <StatusBar />
          <div style={{ position: 'relative', height: 294, overflow: 'hidden' }}>
            <div style={{ padding: '6px 18px 0', opacity: 0.85 }}>
              <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.6, lineHeight: '37px' }}>
                备忘录
              </div>
              <div style={{ display: 'grid', gap: 8, marginTop: 12 }}>
                {['会议纪要', '购物清单', '旅行计划', '读书笔记'].map((t) => (
                  <div
                    key={t}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      height: 42,
                      padding: '0 12px',
                      borderRadius: 12,
                      background: '#fff',
                      boxShadow: '0 0 0 0.5px rgba(60,60,67,0.08)',
                      fontSize: 14,
                    }}
                  >
                    <FileText size={16} color={ios.label2} />
                    {t}
                    <ChevronRight size={15} color={ios.gray3} style={{ marginLeft: 'auto' }} />
                  </div>
                ))}
              </div>
            </div>
            <div
              aria-hidden
              style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.26)' }}
            />
            <div
              key={kind}
              className="demo-in-pop"
              style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}
            >
              {alert}
            </div>
            <HomeIndicator />
          </div>
        </Screen>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
          <StatePicker
            label="按钮"
            value={kind}
            options={[
              { value: 'two', label: '双按钮' },
              { value: 'three', label: '多按钮' },
              { value: 'text', label: '输入框' },
            ]}
            onChange={setKind}
          />
        </div>
        <Caption>
          Alert · 2 按钮横向 / 3 按钮纵向 + preferredAction / addTextField 输入框
        </Caption>
      </div>
    )
  },
  'action-sheet': () => {
    const [detail, setDetail] = useState<'title' | 'plain'>('title')
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={360} radius={30} bg="#F2F2F7">
          <StatusBar />
          <div style={{ position: 'relative', height: 324, overflow: 'hidden' }}>
            <div style={{ padding: '6px 16px 0' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.6 }}>照片</div>
                <div style={{ marginLeft: 'auto' }}>
                  <BarButton glass>
                    <Ellipsis size={15} />
                  </BarButton>
                </div>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: 6,
                  marginTop: 10,
                }}
              >
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <PhotoThumb key={i} w="100%" h={82} radius={8} />
                ))}
              </div>
            </div>
            <div
              aria-hidden
              style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.28)' }}
            />
            <div
              key={detail}
              className="demo-in-slide-up"
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                display: 'flex',
                justifyContent: 'center',
                padding: '0 12px 26px',
              }}
            >
              <ActionSheet
                title={detail === 'title' ? '照片操作' : undefined}
                message={detail === 'title' ? '选择要对这张照片执行的操作' : undefined}
                actions={[
                  { label: '存储到相册' },
                  { label: '复制链接' },
                  { label: '删除照片', destructive: true },
                ]}
              />
            </div>
            <HomeIndicator />
          </div>
        </Screen>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
          <StatePicker
            label="头部"
            value={detail}
            options={[
              { value: 'title', label: '标题 + 说明' },
              { value: 'plain', label: '只有选项' },
            ]}
            onChange={setDetail}
          />
        </div>
        <Caption>
          Action sheet · 从底部弹出，独立「取消」组，destructive 选项；宽屏会自动适配成 Popover
        </Caption>
      </div>
    )
  },
  'popover': () => (
    <div style={{ width: 360 }}>
      <Screen w={360} h={432} radius={30} bg="#F2F2F7">
        <NavBar
          mode="inline"
          title="附近房源"
          statusBar={<StatusBar />}
          leading={
            <BarButton glass>
              <ChevronLeft size={16} />
            </BarButton>
          }
          trailing={
            <BarButton glass>
              <SlidersHorizontal size={15} />
            </BarButton>
          }
        />
        <div style={{ padding: '10px 16px 0' }}>
          <SearchField w={328} placeholder="搜索小区或地铁站" />
          <div style={{ display: 'grid', gap: 10, marginTop: 14 }}>
            {[
              ['静安 · 一室一厅', '步行 6 分钟到地铁', '¥ 6,800 / 月', 'city'],
              ['徐汇 · 梧桐公寓', '朝南 · 带阳台', '¥ 8,200 / 月', 'mountain'],
            ].map(([title, sub, price, scene]) => (
              <div
                key={title}
                style={{
                  display: 'flex',
                  gap: 11,
                  padding: 10,
                  borderRadius: 14,
                  background: '#fff',
                  boxShadow: '0 0 0 0.5px rgba(60,60,67,0.08)',
                }}
              >
                <PhotoThumb scene={scene as 'mountain'} w={95} h={78} radius={10} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{title}</div>
                  <div style={{ fontSize: 11.5, color: ios.label2, marginTop: 3 }}>{sub}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: ios.blue, marginTop: 9 }}>{price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div
          className="demo-in-pop"
          style={{ position: 'absolute', top: 60, right: 10, width: 238, zIndex: 3 }}
        >
          <Popover w={238} arrowLeft={202}>
            <div style={{ padding: 5 }}>
              {['价格从低到高', '距离最近', '评分最高'].map((t, i) => (
                <div
                  key={t}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '10px 10px',
                    borderRadius: 8,
                    fontSize: 15,
                  }}
                >
                  <span style={{ flex: 1 }}>{t}</span>
                  {i === 1 ? <Check size={16} color={ios.blue} strokeWidth={2.6} /> : null}
                </div>
              ))}
              <div style={{ height: 0.5, background: ios.sep, margin: '4px 8px' }} />
              <div style={{ padding: '8px 10px', fontSize: 12.5, color: ios.label2 }}>
                你还可以放筛选表单、日期或任意内容
              </div>
            </div>
          </Popover>
        </div>
        <HomeIndicator />
      </Screen>
      <Caption>Popover · 从筛选按钮弹出，箭头对准锚点；内容可放列表，不限于命令</Caption>
    </div>
  ),
  'menu': () => {
    const [mode, setMode] = useState<'full' | 'single' | 'palette'>('full')
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={432} radius={30} bg="#F2F2F7">
          <NavBar
            mode="inline"
            title="文件"
            statusBar={<StatusBar />}
            leading={
              <BarButton glass>
                <ChevronLeft size={16} />
              </BarButton>
            }
            trailing={
              <BarButton glass>
                <Ellipsis size={15} />
              </BarButton>
            }
          />
          <div style={{ padding: '10px 16px 0', display: 'grid', gap: 9 }}>
            {[
              ['设计规范.pdf', '2.4 MB · 今天', FileText, ios.red],
              ['组件清单.numbers', '840 KB · 昨天', List, ios.green],
              ['图标导出.zip', '12.8 MB · 周二', Grid2x2, ios.blue],
              ['会议纪要.pages', '128 KB · 12 月 9 日', BookOpen, ios.orange],
            ].map(([name, sub, Icon, tint]) => {
              const I = Icon as typeof FileText
              return (
                <div
                  key={name as string}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 11,
                    padding: '10px 12px',
                    borderRadius: 12,
                    background: '#fff',
                    boxShadow: '0 0 0 0.5px rgba(60,60,67,0.08)',
                  }}
                >
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 8,
                      background: tint as string,
                      color: '#fff',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <I size={18} />
                  </span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{name as string}</div>
                    <div style={{ fontSize: 11, color: ios.label2, marginTop: 2 }}>{sub as string}</div>
                  </div>
                  <ChevronRight size={14} color={ios.gray3} />
                </div>
              )
            })}
          </div>
          <div
            key={mode}
            className="demo-in-pop"
            style={{ position: 'absolute', top: 60, right: 10, zIndex: 3, width: mode === 'single' ? 196 : mode === 'palette' ? 220 : 238 }}
          >
            {mode === 'full' ? (
              <Menu
                w={238}
                title="排序方式"
                items={[
                  { label: '最新', icon: Calendar, checked: true },
                  { label: '最热', icon: Flame },
                  { label: '关注', icon: Star, dividerBefore: true },
                  { label: '分享', icon: Share, dividerBefore: true },
                  { label: '更多', icon: Ellipsis, submenu: true },
                  { label: '删除', icon: Trash, destructive: true, dividerBefore: true },
                ]}
              />
            ) : mode === 'single' ? (
              <Menu
                w={196}
                title="排序方式"
                items={[
                  { label: '按时间', checked: true },
                  { label: '按热度' },
                  { label: '按名称' },
                ]}
              />
            ) : (
              <Menu
                w={220}
                palette
                items={[
                  { label: 'black', icon: Circle, checked: true },
                  { label: 'blue', icon: Circle },
                  { label: 'orange', icon: Circle },
                  { label: 'green', icon: Circle },
                ]}
              />
            )}
          </div>
          <HomeIndicator />
        </Screen>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
          <StatePicker
            label="样式"
            value={mode}
            options={[
              { value: 'full', label: '完整菜单' },
              { value: 'single', label: '单选' },
              { value: 'palette', label: '调色板' },
            ]}
            onChange={setMode}
          />
        </div>
        <Caption>Menu · 从工具栏按钮弹出，平铺 / 单选 / 调色板共用同一套菜单材质</Caption>
      </div>
    )
  },
  'context-menu': () => {
    const [rich, setRich] = useState(true)
    return (
      <div style={{ width: 360 }}>
        <div
          style={{
            position: 'relative',
            width: 360,
            height: 300,
            borderRadius: 22,
            overflow: 'hidden',
            background: '#fff',
            boxShadow: '0 0 0 0.5px rgba(60,60,67,0.1)',
          }}
        >
          <div
            style={{
              height: 44,
              padding: '0 14px',
              display: 'flex',
              alignItems: 'center',
              gap: 9,
              borderBottom: '0.5px solid rgba(60,60,67,0.18)',
            }}
          >
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: 999,
                background: '#D8DEE6',
                color: '#5C6B7A',
                display: 'grid',
                placeItems: 'center',
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              M
            </div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>周末徒步</div>
            <div style={{ marginLeft: 'auto', fontSize: 13, color: ios.blue }}>编辑</div>
          </div>

          <div style={{ padding: '14px 14px', display: 'grid', gap: 9, opacity: 0.6 }}>
            <div
              style={{
                justifySelf: 'start',
                maxWidth: 210,
                padding: '8px 12px',
                borderRadius: 16,
                borderBottomLeftRadius: 5,
                background: '#E9E9EB',
                fontSize: 14,
              }}
            >
              这周末去爬山？
            </div>
            <div
              style={{
                justifySelf: 'end',
                padding: '8px 12px',
                borderRadius: 16,
                borderBottomRightRadius: 5,
                background: ios.blue,
                color: '#fff',
                fontSize: 14,
              }}
            >
              走，几点？
            </div>
            <PhotoThumb w={150} h={100} radius={14} style={{ marginTop: 2 }} />
          </div>

          <div
            aria-hidden
            style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.16)' }}
          />

          <div
            className="demo-in-pop"
            style={{
              position: 'absolute',
              left: 55,
              top: rich ? 24 : 52,
              width: 250,
              zIndex: 2,
            }}
          >
            <div
              style={{
                borderRadius: 16,
                overflow: 'hidden',
                background: 'rgba(249,249,249,0.95)',
                backdropFilter: 'blur(26px) saturate(180%)',
                WebkitBackdropFilter: 'blur(26px) saturate(180%)',
                boxShadow:
                  '0 24px 60px -18px rgba(15,23,42,0.45), 0 0 0 0.5px rgba(0,0,0,0.1)',
              }}
            >
              {rich ? <PhotoThumb w="100%" h={82} radius={0} /> : null}
              <div style={{ padding: 5 }}>
                {[
                  { label: '回复', icon: MessageCircle },
                  { label: '拷贝', icon: Copy },
                  { label: '置顶', icon: ArrowUp },
                ].map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '7px 10px',
                      fontSize: 15,
                    }}
                  >
                    <Icon size={17} color={ios.label2} />
                    <span style={{ flex: 1 }}>{label}</span>
                  </div>
                ))}
                <div style={{ height: 0.5, background: ios.sep, margin: '5px 8px' }} />
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '7px 10px',
                    fontSize: 15,
                    color: ios.red,
                  }}
                >
                  <Trash size={17} />
                  <span style={{ flex: 1 }}>删除</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
          <StatePicker
            label="样式"
            value={rich ? 'rich' : 'compact'}
            options={[
              { value: 'rich', label: 'rich 预览' },
              { value: 'compact', label: 'compact' },
            ]}
            onChange={(v) => setRich(v === 'rich')}
          />
        </div>
        <Caption>
          Context menu · 长按具体内容呼出；rich 带预览，compact 只留命令，次要操作分组
        </Caption>
      </div>
    )
  },
  'search-field': () => {
    const [mode, setMode] = useState<'stacked' | 'integrated' | 'tokens' | 'scope'>('stacked')
    const title = mode === 'integrated' ? '邮件' : mode === 'tokens' ? '订单' : '搜索'
    const placeholder =
      mode === 'integrated' ? '搜索邮件' : mode === 'tokens' ? '搜索订单' : '搜索订单、客户或商品'
    const rows =
      mode === 'tokens'
        ? [
            ['已发货订单', '共 12 条', '顺丰 SF1234567890'],
            ['待发货订单', '共 3 条', '预计今天发出'],
            ['退款记录', '共 1 条', '¥128.00 已到账'],
          ]
        : [
            ['订单 #2026-1213', '已发货', '今天 09:41'],
            ['客户 林小满', 'VIP 客户', '最近联系 周一'],
            ['商品 玻璃杯', '库存 18 件', '¥ 128'],
          ]
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={402} radius={30} bg="#F2F2F7">
          <NavBar
            mode={mode === 'integrated' ? 'inline' : 'large'}
            title={title}
            statusBar={<StatusBar />}
            trailing={
              mode === 'integrated' ? (
                <BarButton>
                  <Ellipsis size={16} />
                </BarButton>
              ) : undefined
            }
          />
          <div style={{ padding: '8px 16px 0' }}>
            <SearchField
              w={328}
              placeholder={placeholder}
              mode={mode === 'integrated' ? 'integrated' : 'stacked'}
              scope={mode === 'scope' ? ['全部', '订单', '客服'] : undefined}
              tokens={mode === 'tokens' ? ['待发货', '近 7 天'] : undefined}
              cancel={mode === 'integrated' || mode === 'tokens'}
            />
          </div>
          <div style={{ padding: '18px 16px 0' }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: ios.label2,
                letterSpacing: 0.2,
                margin: '0 4px 7px',
              }}
            >
              {mode === 'stacked' ? '最近搜索' : mode === 'integrated' ? '消息' : '搜索结果'}
            </div>
            <div
              style={{
                borderRadius: 12,
                overflow: 'hidden',
                background: '#fff',
                boxShadow: '0 0 0 0.5px rgba(60,60,67,0.08)',
              }}
            >
              {rows.map(([a, b, c], i) => (
                <div
                  key={a}
                  className="demo-in-fade-up"
                  style={{
                    animationDelay: `${i * 70}ms`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 11,
                    height: 48,
                    padding: '0 13px',
                    borderBottom: i < rows.length - 1 ? '0.5px solid rgba(60,60,67,0.15)' : undefined,
                  }}
                >
                  <span
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 8,
                      display: 'grid',
                      placeItems: 'center',
                      background: mode === 'stacked' ? 'rgba(118,118,128,0.1)' : 'rgba(0,122,255,0.12)',
                      color: mode === 'stacked' ? ios.label2 : ios.blue,
                    }}
                  >
                    {mode === 'stacked' ? <Search size={14} /> : mode === 'integrated' ? <MessageCircle size={14} /> : <List size={14} />}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 500 }}>{a}</div>
                    <div style={{ fontSize: 11.5, color: ios.label2, marginTop: 1 }}>{b}</div>
                  </div>
                  <span style={{ fontSize: 11.5, color: ios.label2 }}>{c}</span>
                </div>
              ))}
            </div>
          </div>
          {mode === 'stacked' ? (
            <div style={{ textAlign: 'center', fontSize: 11.5, color: ios.label2, marginTop: 14 }}>
              输入时结果会替换当前内容
            </div>
          ) : null}
          <HomeIndicator />
        </Screen>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
          <StatePicker
            label="形态"
            value={mode}
            options={[
              { value: 'stacked', label: 'stacked' },
              { value: 'integrated', label: 'integrated' },
              { value: 'tokens', label: 'tokens' },
              { value: 'scope', label: 'scope bar' },
            ]}
            onChange={setMode}
          />
        </div>
        <Caption>Search field · 通栏 / 导航栏抽屉 / token / scope bar 都是同一个搜索控件</Caption>
      </div>
    )
  },
  'picker': () => {
    const [kind, setKind] = useState<'wheels' | 'compact' | 'inline' | 'palette'>('wheels')
    const [color, setColor] = useState<string>(ios.blue)
    const { locale } = useLocale()
    const periodWidth = locale === 'en' ? 170 : 62
    const colors = [ios.red, ios.orange, ios.yellow, ios.green, ios.teal, ios.blue, ios.indigo, ios.purple, ios.pink]
    const rowStyle: CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      minHeight: 44,
      padding: '0 14px',
      borderBottom: '0.5px solid rgba(60,60,67,0.16)',
      fontSize: 15,
    }
    const form = (
      <>
        <Group header="提醒">
          <div style={rowStyle}>
            <span style={{ color: ios.label2, width: 46 }}>标题</span>
            <span style={{ flex: 1 }}>与设计团队评审</span>
          </div>
          <div style={rowStyle}>
            <span style={{ color: ios.label2, width: 46 }}>日期</span>
            <span style={{ flex: 1 }}>今天</span>
            <span
              style={{
                padding: '4px 9px',
                borderRadius: 7,
                background: 'rgba(118,118,128,0.12)',
                color: ios.blue,
                fontSize: 14,
              }}
            >
              12 月 13 日
            </span>
          </div>
          <div style={rowStyle}>
            <span style={{ color: ios.label2, width: 46 }}>时间</span>
            <span style={{ flex: 1 }}>09:41</span>
            <ChevronRight size={15} color={ios.gray3} />
          </div>
          <div style={rowStyle}>
            <span style={{ color: ios.label2, width: 46 }}>重复</span>
            <span style={{ flex: 1, color: ios.label2 }}>不重复</span>
            <ChevronRight size={15} color={ios.gray3} />
          </div>
          <div style={{ ...rowStyle, borderBottom: 'none' }}>
            <span style={{ color: ios.label2, width: 46 }}>标签</span>
            <span style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Dot tint={color} size={9} />
              工作
            </span>
            <ChevronRight size={15} color={ios.gray3} />
          </div>
        </Group>
        <Group footer="滚动边缘、弹出位置与辅助功能都由系统 Picker 统一处理。">
          <div style={{ ...rowStyle, borderBottom: 'none' }}>
            <span style={{ color: ios.label2, width: 76 }}>日历</span>
            <span style={{ flex: 1 }}>工作日历</span>
            <span style={{ color: ios.label2 }}>上海</span>
          </div>
        </Group>
      </>
    )
    const wheel = (
      <div
        style={{
          position: 'relative',
          width: locale === 'en' ? 306 : 290,
          height: 170,
          margin: '2px auto 0',
        }}
      >
        <div
          aria-hidden
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 68,
            height: 34,
            borderRadius: 9,
            background: 'rgba(118,118,128,0.12)',
          }}
        />
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', gap: 4 }}>
          <WheelColumn values={['07', '08', '09', '10', '11']} active="09" />
          <WheelColumn values={['39', '40', '41', '42', '43']} active="41" />
          <WheelColumn
            values={['清晨', '早间', '上午', '午后', '傍晚']}
            active="上午"
            width={periodWidth}
          />
        </div>
        <div
          aria-hidden
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 0,
            height: 34,
            background: 'linear-gradient(#FBFBFD, rgba(251,251,253,0))',
            pointerEvents: 'none',
          }}
        />
        <div
          aria-hidden
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 34,
            background: 'linear-gradient(rgba(251,251,253,0), #FBFBFD)',
            pointerEvents: 'none',
          }}
        />
      </div>
    )
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={418} radius={30} bg="#F2F2F7">
          <NavBar
            mode="inline"
            title="新建提醒"
            statusBar={<StatusBar />}
            leading={
              <BarButton circle={false} tint={ios.blue}>
                取消
              </BarButton>
            }
            trailing={
              <BarButton circle={false} tint={ios.blue}>
                添加
              </BarButton>
            }
          />
          {form}

          {kind === 'compact' ? (
            <div
              className="demo-in-pop"
              style={{ position: 'absolute', right: 18, top: 108, width: 286, zIndex: 3 }}
            >
              <Popover w={286} arrow="top">
                <MiniCalendar selected={13} compact />
              </Popover>
            </div>
          ) : null}

          {kind === 'palette' ? (
            <div
              className="demo-in-pop"
              style={{ position: 'absolute', left: 36, top: 190, width: 292, zIndex: 3 }}
            >
              <Popover w={292} arrow="top">
                <div style={{ padding: 12 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: ios.label2, marginBottom: 10 }}>
                    标签颜色
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 12 }}>
                    {colors.map((c) => (
                      <button
                        type="button"
                        key={c}
                        aria-label={c}
                        onClick={() => setColor(c)}
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 999,
                          background: c,
                          display: 'grid',
                          placeItems: 'center',
                          color: '#fff',
                          boxShadow: color === c ? `0 0 0 2px #fff, 0 0 0 4px ${ios.label}` : undefined,
                        }}
                      >
                        {color === c ? <Check size={15} strokeWidth={3} /> : null}
                      </button>
                    ))}
                  </div>
                </div>
              </Popover>
            </div>
          ) : null}

          {kind === 'wheels' || kind === 'inline' ? (
            <>
              <div
                aria-hidden
                style={{
                  position: 'absolute',
                  inset: 0,
                  zIndex: 1,
                  background: 'rgba(0,0,0,0.18)',
                }}
              />
              <div
                className="demo-sheet-panel demo-in-sheet"
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 0,
                  zIndex: 2,
                  height: kind === 'wheels' ? 276 : 318,
                  borderRadius: '20px 20px 30px 30px',
                  background:
                    'linear-gradient(180deg, rgba(251,251,253,0.94) 0%, rgba(242,242,247,0.9) 100%)',
                  backdropFilter: 'blur(34px) saturate(190%)',
                  WebkitBackdropFilter: 'blur(34px) saturate(190%)',
                  boxShadow:
                    '0 -20px 50px -18px rgba(15,23,42,0.44), inset 0 1px 0 rgba(255,255,255,0.92), 0 0 0 0.5px rgba(60,60,67,0.12)',
                  overflow: 'hidden',
                }}
              >
                <div style={{ width: 36, height: 5, borderRadius: 999, background: 'rgba(60,60,67,0.3)', margin: '6px auto 0' }} />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px 4px' }}>
                  <span style={{ fontSize: 15, color: ios.blue }}>取消</span>
                  <span style={{ fontSize: 16, fontWeight: 600 }}>{kind === 'wheels' ? '提醒时间' : '选择日期'}</span>
                  <span style={{ fontSize: 15, color: ios.blue, fontWeight: 600 }}>完成</span>
                </div>
                {kind === 'wheels' ? wheel : <MiniCalendar selected={13} />}
              </div>
            </>
          ) : null}
          <HomeIndicator />
        </Screen>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
          <StatePicker
            label="样式"
            value={kind}
            options={[
              { value: 'wheels', label: 'wheels' },
              { value: 'compact', label: 'compact' },
              { value: 'inline', label: 'inline' },
              { value: 'palette', label: 'palette' },
            ]}
            onChange={setKind}
          />
        </div>
        <Caption>Picker · 滚轮 / 紧凑弹层 / 内联日历 / 调色板，共用同一套选择语义</Caption>
      </div>
    )
  },
  'segmented-control': () => {
    const [mode, setMode] = useState<'photos' | 'icons' | 'tinted'>('photos')
    const [seg, setSeg] = useState(0)
    const weekdays = useWeekdayLabels()
    const titles = { photos: '图库', icons: '文件', tinted: '日历' }
    const scenes: ('mountain' | 'coast' | 'city' | 'desert')[] = [
      'mountain',
      'coast',
      'city',
      'desert',
      'mountain',
      'coast',
    ]
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={420} radius={30} bg="#F2F2F7">
          <NavBar
            mode="large"
            title={titles[mode]}
            statusBar={<StatusBar />}
            trailing={
              <>
                <BarButton glass>
                  <Search size={15} />
                </BarButton>
                <BarButton glass>
                  <Ellipsis size={15} />
                </BarButton>
              </>
            }
          />
          <div style={{ padding: '8px 16px 0' }}>
            {mode === 'photos' ? (
              <Segments items={['全部', '照片', '视频']} active={seg} onPick={setSeg} w={328} />
            ) : mode === 'icons' ? (
              <div
                style={{
                  width: 328,
                  height: 32,
                  display: 'flex',
                  padding: 2,
                  borderRadius: 10,
                  background: 'rgba(118,118,128,0.12)',
                }}
              >
                {[List, Grid2x2, ImageIcon].map((Icon, i) => (
                  <button
                    type="button"
                    key={i}
                    aria-label={['列表', '网格', '画报'][i]}
                    onClick={() => setSeg(i)}
                    style={{
                      flex: 1,
                      borderRadius: 8,
                      display: 'grid',
                      placeItems: 'center',
                      color: i === seg ? ios.label : ios.gray,
                      background: i === seg ? '#fff' : 'transparent',
                      boxShadow:
                        i === seg
                          ? '0 3px 8px rgba(0,0,0,0.12), 0 3px 1px rgba(0,0,0,0.04), 0 0 0 0.5px rgba(0,0,0,0.04)'
                          : undefined,
                    }}
                  >
                    <Icon size={16} strokeWidth={i === seg ? 2.4 : 2} />
                  </button>
                ))}
              </div>
            ) : (
              <div
                style={{
                  width: 328,
                  height: 32,
                  display: 'flex',
                  padding: 2,
                  borderRadius: 10,
                  background: 'rgba(0,122,255,0.13)',
                }}
              >
                {['日', '周', '月'].map((t, i) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setSeg(i)}
                    style={{
                      flex: 1,
                      borderRadius: 8,
                      fontSize: 13,
                      fontWeight: i === seg ? 600 : 500,
                      color: i === seg ? '#fff' : ios.blue,
                      background: i === seg ? ios.blue : 'transparent',
                      boxShadow: i === seg ? '0 2px 6px rgba(0,64,160,0.24)' : undefined,
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
          </div>

          {mode === 'photos' ? (
            <div style={{ padding: '16px 16px 0' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 7 }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>今天</span>
                <span style={{ marginLeft: 'auto', fontSize: 12, color: ios.blue }}>选择</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 5 }}>
                {scenes.map((scene, i) => (
                  <PhotoThumb
                    key={`${scene}-${i}`}
                    scene={scene}
                    w="100%"
                    h={86}
                    radius={7}
                    style={{ display: i === 2 && seg === 2 ? 'none' : undefined }}
                  />
                ))}
              </div>
            </div>
          ) : mode === 'icons' ? (
            <div style={{ padding: '18px 16px 0' }}>
              <div
                style={{
                  display: seg === 1 ? 'grid' : 'block',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 10,
                }}
              >
                {[
                  ['设计稿', '12 个项目', 'mountain'],
                  ['旅行照片', '48 个项目', 'coast'],
                  ['会议纪要', '6 个文件', 'city'],
                  ['发票扫描', '9 个文件', 'desert'],
                ].map(([name, sub, scene]) =>
                  seg === 0 ? (
                    <div
                      key={name}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '8px 11px',
                        borderRadius: 10,
                        background: '#fff',
                        boxShadow: '0 0 0 0.5px rgba(60,60,67,0.08)',
                        marginBottom: 8,
                      }}
                    >
                      <PhotoThumb scene={scene as 'mountain'} w={34} h={34} radius={7} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13.5, fontWeight: 500 }}>{name}</div>
                        <div style={{ fontSize: 11, color: ios.label2 }}>{sub}</div>
                      </div>
                      <ChevronRight size={14} color={ios.gray3} />
                    </div>
                  ) : (
                    <div
                      key={name}
                      style={{
                        borderRadius: 12,
                        overflow: 'hidden',
                        background: '#fff',
                        boxShadow: '0 0 0 0.5px rgba(60,60,67,0.08)',
                      }}
                    >
                      <PhotoThumb scene={scene as 'mountain'} w="100%" h={seg === 2 ? 92 : 62} radius={0} />
                      <div style={{ padding: '6px 8px 7px' }}>
                        <div style={{ fontSize: 11.5, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {name}
                        </div>
                        <div style={{ fontSize: 10, color: ios.label2, marginTop: 1 }}>{sub}</div>
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>
          ) : (
            <div style={{ padding: '16px 16px 0' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '0 4px 10px',
                  fontSize: 11,
                  color: ios.label2,
                }}
              >
                {weekdays.map((d, i) => (
                  <span key={`${d}-${i}`} style={{ width: 32, textAlign: 'center' }}>
                    {d}
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                {[
                  ['7', false],
                  ['8', false],
                  ['9', false],
                  ['10', false],
                  ['11', false],
                  ['12', false],
                  ['13', true],
                ].map(([d, on]) => (
                  <span
                    key={d as string}
                    style={{
                      width: 32,
                      height: 38,
                      borderRadius: 10,
                      display: 'grid',
                      placeItems: 'center',
                      fontSize: 14,
                      fontWeight: on ? 600 : 400,
                      background: on ? ios.blue : 'transparent',
                      color: on ? '#fff' : ios.label,
                    }}
                  >
                    {d as string}
                  </span>
                ))}
              </div>
              <div
                style={{
                  borderRadius: 12,
                  background: '#fff',
                  boxShadow: '0 0 0 0.5px rgba(60,60,67,0.08)',
                  overflow: 'hidden',
                }}
              >
                {[
                  ['09:00', '设计评审', '会议室 3', ios.blue],
                  ['11:30', '午餐', '楼下咖啡店', ios.orange],
                  ['14:30', '周会', '线上会议', ios.green],
                ].map(([time, title, place, tint], i) => (
                  <div
                    key={title as string}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      height: 48,
                      padding: '0 12px',
                      borderBottom: i < 2 ? '0.5px solid rgba(60,60,67,0.15)' : undefined,
                    }}
                  >
                    <span style={{ width: 36, fontSize: 11, color: ios.label2 }}>{time as string}</span>
                    <span style={{ width: 3, height: 28, borderRadius: 2, background: tint as string }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{title as string}</div>
                      <div style={{ fontSize: 10.5, color: ios.label2 }}>{place as string}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <HomeIndicator />
        </Screen>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
          <StatePicker
            label="样式"
            value={mode}
            options={[
              { value: 'photos', label: '文字段' },
              { value: 'icons', label: '图标段' },
              { value: 'tinted', label: '着色' },
            ]}
            onChange={(v) => {
              setMode(v)
              setSeg(v === 'tinted' ? 1 : 0)
            }}
          />
        </div>
        <Caption>Segmented control · 文字 / 图标 / 着色三种原生外观，切换同一页面的展示方式</Caption>
      </div>
    )
  },
  'toggle': () => {
    const [notifications, setNotifications] = useState(true)
    const [sound, setSound] = useState(true)
    const icon = (node: ReactNode, tint: string) => (
      <span
        style={{
          width: 29,
          height: 29,
          borderRadius: 7,
          background: tint,
          color: '#fff',
          display: 'grid',
          placeItems: 'center',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.22)',
        }}
      >
        {node}
      </span>
    )
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={456} radius={30} bg="#F2F2F7">
          <NavBar
            mode="large"
            title="通知"
            statusBar={<StatusBar />}
            leading={
              <BarButton glass>
                <ChevronLeft size={16} />
              </BarButton>
            }
          />
          <Group header="通知">
            <Row
              title="允许通知"
              sub="订单状态与配送进度"
              leading={icon(<Bell size={15} />, '#FF3B30')}
              trailing={
                <span
                  role="switch"
                  aria-checked={notifications}
                  tabIndex={0}
                  onClick={() => setNotifications(!notifications)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setNotifications(!notifications)
                  }}
                  style={{ cursor: 'pointer', display: 'flex' }}
                >
                  <Switch on={notifications} />
                </span>
              }
            />
            <Row
              title="声音"
              leading={icon(<Volume2 size={15} />, '#FF9500')}
              trailing={
                <span onClick={() => setSound(!sound)} style={{ cursor: 'pointer', display: 'flex' }}>
                  <Switch on={sound} />
                </span>
              }
            />
          </Group>
          <Group header="显示">
            <Row title="深色外观" leading={icon(<Moon size={15} />, '#1C1C1E')} trailing={<Switch on={false} />} />
            <Row
              title="跟随系统"
              leading={icon(<Sun size={15} />, '#0A84FF')}
              trailing={<Switch on tint={ios.blue} />}
            />
            <Row
              title="自动下载"
              sub="仅在 Wi-Fi 下"
              leading={icon(<ArrowUp size={15} />, 'rgba(118,118,128,0.9)')}
              trailing={<Switch on={false} disabled />}
            />
          </Group>
          <HomeIndicator />
        </Screen>
        <Caption>Toggle · 开 / 关 / 自定义着色 / 禁用，都放在真实设置列表里，点击即时生效</Caption>
      </div>
    )
  },
  'slider': () => {
    const [volume, setVolume] = useState(62)
    const [step, setStep] = useState(4)
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={462} radius={30} bg="#F2F2F7">
          <NavBar
            mode="large"
            title="声音与触感"
            statusBar={<StatusBar />}
            leading={
              <BarButton glass>
                <ChevronLeft size={16} />
              </BarButton>
            }
          />
          <Group header="音量">
            <div style={{ padding: '10px 14px 12px' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: 1 }}>
                <span style={{ fontSize: 15, fontWeight: 500 }}>铃声和提醒</span>
                <span
                  style={{
                    marginLeft: 'auto',
                    fontSize: 12,
                    color: ios.label2,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {volume}%
                </span>
              </div>
              <NativeSlider
                value={volume}
                leading={<Volume2 size={14} />}
                trailing={<Volume2 size={19} />}
                onChange={setVolume}
              />
            </div>
            <div style={{ height: 0.5, background: 'rgba(60,60,67,0.16)', marginLeft: 14 }} />
            <div style={{ padding: '10px 14px 12px' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: 1 }}>
                <span style={{ fontSize: 15, fontWeight: 500 }}>播放速度</span>
                <span
                  style={{
                    marginLeft: 'auto',
                    fontSize: 12,
                    color: ios.label2,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {step} / 10 级
                </span>
              </div>
              <NativeSlider
                value={step}
                min={0}
                max={10}
                tint={ios.orange}
                onChange={(v) => setStep(Math.round(v))}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1px 2px 0' }}>
                {Array.from({ length: 11 }).map((_, i) => (
                  <button
                    type="button"
                    key={i}
                    aria-label={`${i} 级`}
                    onClick={() => setStep(i)}
                    style={{
                      width: 16,
                      height: 12,
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <span
                      style={{
                        width: i === step ? 4 : 2,
                        height: i === step ? 7 : 4,
                        borderRadius: 999,
                        background: i <= step ? ios.orange : ios.gray4,
                        transition: 'height .16s var(--ease), width .16s var(--ease)',
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>
          </Group>
          <Group header="视频自动播放">
            <div style={{ padding: '9px 14px 8px' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: 1 }}>
                <span style={{ fontSize: 15, color: ios.label2 }}>自动播放</span>
                <span style={{ marginLeft: 'auto', fontSize: 12, color: ios.label3 }}>已关闭</span>
              </div>
              <NativeSlider value={35} disabled />
            </div>
          </Group>
          <HomeIndicator />
        </Screen>
        <Caption>Slider · 连续取值 / 分档吸附 / 禁用状态；滑块与轨道按 iOS 27 比例重画</Caption>
      </div>
    )
  },
  'stepper': () => {
    const [count, setCount] = useState(3)
    const [preset, setPreset] = useState<'standard' | 'min' | 'max'>('standard')
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={538} radius={30} bg="#F2F2F7">
          <NavBar
            mode="large"
            title="购物车"
            statusBar={<StatusBar />}
            trailing={
              <BarButton circle={false} tint={ios.blue}>
                编辑
              </BarButton>
            }
          />
          <Group>
            <div style={{ padding: 14, display: 'flex', gap: 13 }}>
              <PhotoThumb scene="coast" w={82} h={96} radius={12} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>Origin 玻璃杯</div>
                <div style={{ fontSize: 12, color: ios.label2, marginTop: 2 }}>透明 · 350 ml</div>
                <div style={{ display: 'flex', alignItems: 'center', marginTop: 8 }}>
                  <span style={{ fontSize: 16, fontWeight: 600 }}>¥ 128</span>
                  <span style={{ marginLeft: 7, fontSize: 11, color: ios.label2 }}>含税</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', marginTop: 9 }}>
                  <span style={{ fontSize: 12, color: ios.label2 }}>数量</span>
                  <span
                    style={{
                      marginLeft: 5,
                      minWidth: 18,
                      fontSize: 13,
                      fontWeight: 600,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {count}
                  </span>
                  <span style={{ marginLeft: 'auto' }}>
                    <NativeStepper
                      value={count}
                      min={1}
                      max={99}
                      onChange={(v) => {
                        setCount(v)
                        setPreset('standard')
                      }}
                    />
                  </span>
                </div>
              </div>
            </div>
          </Group>
          <Group header="订单摘要">
            <div style={{ display: 'flex', height: 44, alignItems: 'center', padding: '0 14px', fontSize: 14 }}>
              <span style={{ color: ios.label2 }}>商品小计</span>
              <span style={{ marginLeft: 'auto', fontVariantNumeric: 'tabular-nums' }}>¥ {(128 * count).toLocaleString()}</span>
            </div>
            <div
              style={{
                display: 'flex',
                height: 44,
                alignItems: 'center',
                padding: '0 14px',
                fontSize: 14,
                borderTop: '0.5px solid rgba(60,60,67,0.16)',
              }}
            >
              <span style={{ color: ios.label2 }}>运费</span>
              <span style={{ marginLeft: 'auto', color: ios.green }}>免费</span>
            </div>
            <div
              style={{
                display: 'flex',
                height: 48,
                alignItems: 'center',
                padding: '0 14px',
                fontSize: 16,
                fontWeight: 600,
                borderTop: '0.5px solid rgba(60,60,67,0.16)',
              }}
            >
              <span>总计</span>
              <span style={{ marginLeft: 'auto', fontVariantNumeric: 'tabular-nums' }}>
                ¥ {(128 * count).toLocaleString()}
              </span>
            </div>
          </Group>
          <div style={{ margin: '0 16px 26px', height: 46, borderRadius: 999, background: ios.blue, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 16, fontWeight: 600 }}>
            去结算
          </div>
          <HomeIndicator />
        </Screen>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
          <StatePicker
            label="边界"
            value={preset}
            options={[
              { value: 'standard', label: '常规 3' },
              { value: 'min', label: '到最小值' },
              { value: 'max', label: '到最大值' },
            ]}
            onChange={(v) => {
              setPreset(v)
              setCount(v === 'min' ? 1 : v === 'max' ? 99 : 3)
            }}
          />
        </div>
        <Caption>Stepper · 原生 94×32 分段胶囊，减号与加号共用一个控件；到边界时自动置灰</Caption>
      </div>
    )
  },
  'text-field': () => {
    const { locale } = useLocale()
    const rowStyle: CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      minHeight: 52,
      padding: '0 14px',
      borderBottom: '0.5px solid rgba(60,60,67,0.15)',
      fontSize: 15,
    }
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={locale === 'en' ? 540 : 506} radius={30} bg="#F2F2F7">
          <NavBar
            mode="inline"
            title="登录"
            statusBar={<StatusBar />}
            leading={
              <BarButton circle={false} tint={ios.blue}>
                取消
              </BarButton>
            }
            trailing={
              <BarButton circle={false} tint={ios.blue}>
                下一步
              </BarButton>
            }
          />
          <div style={{ padding: '22px 20px 0' }}>
            <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: -0.5, lineHeight: '32px' }}>
              使用手机号登录
            </div>
            <div style={{ fontSize: 13, lineHeight: '19px', color: ios.label2, marginTop: 6 }}>
              验证码将发送到你的手机。此设备会保留登录状态。
            </div>
          </div>
          <div
            style={{
              margin: '18px 16px 0',
              borderRadius: 12,
              background: '#fff',
              overflow: 'hidden',
              boxShadow: '0 0 0 0.5px rgba(60,60,67,0.08)',
            }}
          >
            <div style={rowStyle}>
              <span style={{ width: 64, color: ios.label2 }}>姓名</span>
              <span style={{ flex: 1, color: ios.label3 }}>选填</span>
            </div>
            <div style={rowStyle}>
              <span style={{ width: 64, color: ios.label2 }}>手机号</span>
              <span style={{ flex: 1, fontVariantNumeric: 'tabular-nums' }}>138 0013 8000</span>
              <span
                className="demo-loop-caret"
                style={{ width: 2, height: 19, background: ios.blue, marginRight: 8 }}
              />
              <span
                aria-label="清除"
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 999,
                  background: 'rgba(118,118,128,0.35)',
                  color: '#fff',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <X size={11} strokeWidth={3} />
              </span>
            </div>
            <div style={rowStyle}>
              <span style={{ width: 64, color: ios.label2 }}>密码</span>
              <span style={{ flex: 1, fontSize: 17, letterSpacing: 3, paddingTop: 1 }}>••••••••</span>
              <span style={{ fontSize: 13, color: ios.blue }}>显示</span>
            </div>
            <div style={{ ...rowStyle, borderBottom: 'none' }}>
              <span style={{ width: 64, color: ios.label2 }}>验证码</span>
              <span style={{ flex: 1, fontSize: 16, letterSpacing: 2.6, fontVariantNumeric: 'tabular-nums' }}>
                4 2 8 1 6 0
              </span>
              <span style={{ fontSize: 13, color: ios.blue }}>重新发送</span>
            </div>
          </div>
          <div
            style={{
              margin: '16px 16px 0',
              height: 50,
              borderRadius: 999,
              background: ios.blue,
              color: '#fff',
              display: 'grid',
              placeItems: 'center',
              fontSize: 16,
              fontWeight: 600,
              boxShadow: '0 8px 18px -8px rgba(0,64,160,0.5)',
            }}
          >
            继续
          </div>
          <div
            style={{
              margin: '14px 30px 0',
              textAlign: 'center',
              fontSize: 11.5,
              lineHeight: '17px',
              color: ios.label2,
            }}
          >
            继续即表示你同意服务条款和隐私政策。验证码输入框将打开数字键盘。
          </div>
          <HomeIndicator />
        </Screen>
        <Caption>Text field · 占位 / 聚焦光标与清除 / 安全文本 / 验证码数字输入，都放进了真实登录表单</Caption>
      </div>
    )
  },
  'list-table': () => {
    const [style, setStyle] = useState<'inset' | 'plain' | 'editing'>('inset')
    const [picked, setPicked] = useState(0)
    const orders = [
      ['Origin 玻璃杯', '订单 #2048 · 今天 09:41', '已发货', '¥128', 'coast'],
      ['羊毛混纺毯', '订单 #2047 · 昨天', '运输中', '¥399', 'mountain'],
      ['陶瓷手冲壶', '订单 #2046 · 12 月 11 日', '已完成', '¥268', 'desert'],
      ['城市速写本', '订单 #2045 · 12 月 8 日', '已完成', '¥68', 'city'],
    ] as const
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={436} radius={30} bg="#F2F2F7">
          <NavBar
            mode="large"
            title="订单"
            statusBar={<StatusBar />}
            trailing={
              <BarButton circle={false} tint={ios.blue}>
                {style === 'editing' ? '完成' : '编辑'}
              </BarButton>
            }
          />
          <div
            style={{
              margin: style === 'plain' ? '0' : '4px 16px 0',
              borderRadius: style === 'plain' ? 0 : 12,
              overflow: 'hidden',
              background: '#fff',
              boxShadow: style === 'plain' ? '0 0.5px 0 rgba(60,60,67,0.16)' : '0 0 0 0.5px rgba(60,60,67,0.08)',
            }}
          >
            {orders.map((o, i) => (
              <div
                key={o[0]}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  minHeight: 66,
                  padding: style === 'plain' ? '9px 16px' : '9px 13px',
                  borderBottom: i < orders.length - 1 ? '0.5px solid rgba(60,60,67,0.15)' : 'none',
                }}
              >
                {style === 'editing' ? (
                  <button
                    type="button"
                    aria-label="选择"
                    onClick={() => setPicked(i)}
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 999,
                      border: `1.5px solid ${picked === i ? ios.blue : ios.gray3}`,
                      background: picked === i ? ios.blue : 'transparent',
                      color: '#fff',
                      display: 'grid',
                      placeItems: 'center',
                      flex: '0 0 auto',
                    }}
                  >
                    {picked === i ? <Check size={12} strokeWidth={3} /> : null}
                  </button>
                ) : null}
                <PhotoThumb scene={o[4]} w={46} h={46} radius={9} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14.5, fontWeight: 500 }}>{o[0]}</div>
                  <div style={{ fontSize: 11.5, color: ios.label2, marginTop: 2 }}>{o[1]}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 12, color: i < 2 ? ios.blue : ios.label2 }}>{o[2]}</div>
                  <div style={{ fontSize: 11.5, color: ios.label2, marginTop: 2 }}>{o[3]}</div>
                </div>
                {style === 'editing' ? (
                  <GripVertical size={16} color={ios.gray2} />
                ) : (
                  <ChevronRight size={15} color={ios.gray3} />
                )}
              </div>
            ))}
          </div>
          {style === 'plain' ? (
            <div
              style={{
                padding: '14px 16px',
                fontSize: 11.5,
                lineHeight: '17px',
                color: ios.label2,
                borderBottom: '0.5px solid rgba(60,60,67,0.15)',
              }}
            >
              最后同步：今天 09:41
            </div>
          ) : null}
          <div style={{ padding: '13px 20px 0', fontSize: 11.5, color: ios.label2 }}>
            左滑可删除 · 长按可排序 · 编辑时可多选
          </div>
          <HomeIndicator />
        </Screen>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
          <StatePicker
            label="样式"
            value={style}
            options={[
              { value: 'inset', label: 'insetGrouped' },
              { value: 'plain', label: 'plain' },
              { value: 'editing', label: '编辑态' },
            ]}
            onChange={setStyle}
          />
        </div>
        <Caption>Lists and tables · plain / insetGrouped / 编辑多选，行高、缩略图与配件按原生列表重排</Caption>
      </div>
    )
  },
  'collection': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="orthogonal scrolling 横向分组">
          <div style={{ display: 'flex', gap: 8, overflow: 'hidden' }}>
            {['附近', '热门', '新品', '特价'].map((t, i) => (
              <div
                key={t}
                className="demo-in-slide-right"
                style={{
                  animationDelay: `${i * 90}ms`,
                  flex: '0 0 68px',
                  height: 56,
                  borderRadius: 10,
                  background: i === 1 ? ios.blue : ios.gray6,
                  color: i === 1 ? '#fff' : ios.label,
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: 13,
                  fontWeight: i === 1 ? 600 : 400,
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </Cell>
        <Cell label="grid layout 网格排布（2 列）+ group header">
          <div style={{ fontSize: 11, fontWeight: 600, color: ios.label2, marginBottom: 5 }}>今日推荐</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {[
              ['拿铁', '¥28'],
              ['美式', '¥22'],
              ['燕麦拿铁', '¥32'],
              ['冷萃', '¥30'],
            ].map(([t, p], i) => (
              <div
                key={t}
                className="demo-in-fade-up"
                style={{
                  animationDelay: `${i * 80}ms`,
                  borderRadius: 10,
                  background: '#fff',
                  boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
                  padding: 8,
                }}
              >
                <PhotoThumb
                  scene={(['mountain', 'coast', 'city', 'desert'] as const)[i]}
                  w="100%"
                  h={48}
                  radius={8}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 5 }}>
                  <span style={{ fontSize: 12 }}>{t}</span>
                  <span style={{ fontSize: 12, color: ios.label2 }}>{p}</span>
                </div>
              </div>
            ))}
          </div>
        </Cell>
      </div>
      <Caption>Collections · 横向滚动分组 + 网格排布 + 分组头</Caption>
    </div>
  ),
  'scroll-view': () => (
    <div style={{ width: 360 }}>
      <Screen w={360} radius={18} bg="#fff">
        <div
          style={{
            height: 34,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 14,
            fontWeight: 600,
            background: 'rgba(255,255,255,0.8)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            boxShadow: '0 1px 0 rgba(0,0,0,0.06)',
          }}
        >
          滚动视图
        </div>
        <div style={{ position: 'relative', height: 150, overflow: 'hidden' }}>
          <div
            className="demo-loop-float"
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: -36,
              display: 'grid',
              gap: 8,
              padding: '8px 14px 0',
            }}
          >
            {['第一节 概述', '第二节 组件名', '第三节 外观状态', '第四节 实现名', '第五节 常见误称'].map(
              (t, i) => (
                <div
                  key={t}
                  style={{
                    height: 34,
                    borderRadius: 10,
                    background: ios.gray6,
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 12px',
                    fontSize: 13,
                    opacity: i === 0 ? 0.45 : 1,
                  }}
                >
                  {t}
                </div>
              ),
            )}
          </div>
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 0,
              height: 26,
              background: 'linear-gradient(rgba(255,255,255,0.95), rgba(255,255,255,0))',
            }}
          />
        </div>
        <div style={{ padding: '0 14px 10px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            className="demo-loop-spin"
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              border: `2px solid ${ios.gray5}`,
              borderTopColor: ios.gray,
              display: 'inline-block',
            }}
          />
          <span style={{ fontSize: 12, color: ios.label2 }}>refresh control 下拉刷新</span>
          <span style={{ marginLeft: 'auto', fontSize: 12, color: ios.label2 }}>bounce 回弹</span>
        </div>
      </Screen>
      <Caption>Scroll view · 内容滚到栏下时的边缘过渡 + 下拉刷新圈</Caption>
    </div>
  ),
  'activity-view': () => (
    <div style={{ width: 360 }}>
      <Screen w={360} h={482} radius={30} bg="#0C1118">
        <PhotoThumb
          scene="coast"
          w="100%"
          h="100%"
          radius={0}
          style={{ position: 'absolute', inset: 0, boxShadow: 'none' }}
        />
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(6,10,16,0.28) 0%, rgba(6,10,16,0.08) 44%, rgba(6,10,16,0.3) 100%)',
          }}
        />
        <StatusBar dark />
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            padding: '8px 14px 0',
          }}
        >
          <BarButton glass>
            <X size={16} />
          </BarButton>
          <div
            style={{
              flex: 1,
              textAlign: 'center',
              fontSize: 15,
              fontWeight: 600,
              color: '#fff',
              textShadow: '0 1px 8px rgba(0,0,0,0.35)',
            }}
          >
            1 张照片
          </div>
          <span style={{ width: 30 }} />
        </div>
        <div
          className="demo-in-slide-up"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 330,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            borderBottomLeftRadius: 30,
            borderBottomRightRadius: 30,
            background: 'rgba(250,250,252,0.94)',
            backdropFilter: 'blur(30px) saturate(180%)',
            WebkitBackdropFilter: 'blur(30px) saturate(180%)',
            boxShadow: '0 -18px 50px -22px rgba(0,0,0,0.55)',
            overflow: 'hidden',
          }}
        >
          <div style={{ width: 36, height: 5, borderRadius: 999, background: 'rgba(60,60,67,0.26)', margin: '6px auto 0' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 16px 10px' }}>
            <PhotoThumb scene="coast" w={40} h={40} radius={8} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14.5, fontWeight: 600 }}>周末徒步</div>
              <div style={{ fontSize: 11, color: ios.label2, marginTop: 1 }}>86 KB · JPEG</div>
            </div>
            <span
              style={{
                width: 24,
                height: 24,
                borderRadius: 999,
                background: 'rgba(118,118,128,0.12)',
                display: 'grid',
                placeItems: 'center',
                color: ios.label2,
              }}
            >
              <Ellipsis size={15} />
            </span>
          </div>
          <div style={{ display: 'flex', gap: 4, padding: '0 12px 13px' }}>
            {[
              [MessageCircle, '信息', '#34C759'],
              [Share, '隔空投送', '#0A84FF'],
              [Copy, '拷贝', '#8E8E93'],
              [BookOpen, '备忘录', '#FF9500'],
              [Ellipsis, '更多', '#8E8E93'],
            ].map(([Icon, label, tint]) => {
              const I = Icon as typeof MessageCircle
              return (
                <div key={label as string} style={{ flex: 1, display: 'grid', justifyItems: 'center', gap: 5 }}>
                  <span
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 12,
                      background: tint as string,
                      color: '#fff',
                      display: 'grid',
                      placeItems: 'center',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.24)',
                    }}
                  >
                    <I size={22} />
                  </span>
                  <span style={{ fontSize: 10, color: ios.label2 }}>{label as string}</span>
                </div>
              )
            })}
          </div>
          <div style={{ height: 0.5, background: 'rgba(60,60,67,0.16)', margin: '0 16px' }} />
          {[
            [ImageIcon, '存储到相册'],
            [List, '添加到我的清单'],
            [FileText, '打印'],
          ].map(([Icon, label], i) => {
            const I = Icon as typeof ImageIcon
            return (
              <div
                key={label as string}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  height: 46,
                  padding: '0 18px',
                  borderBottom: i < 2 ? '0.5px solid rgba(60,60,67,0.13)' : undefined,
                }}
              >
                <I size={18} color={ios.label2} />
                <span style={{ fontSize: 14 }}>{label as string}</span>
                <ChevronRight size={14} color={ios.gray3} style={{ marginLeft: 'auto' }} />
              </div>
            )
          })}
          <HomeIndicator />
        </div>
      </Screen>
      <Caption>Activity view · 照片分享面板：预览、系统 App、自定义动作，材质从底部弹出</Caption>
    </div>
  ),
  'button': () => {
    const [variant, setVariant] = useState<'filled' | 'tinted' | 'bordered' | 'glass' | 'prominentGlass'>('filled')
    const [shape, setShape] = useState<'capsule' | 'rounded' | 'circle'>('capsule')
    const [size, setSize] = useState<'mini' | 'small' | 'medium' | 'large'>('large')
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={486} radius={30} bg="#F2F2F7">
          <NavBar
            mode="inline"
            title="Origin 玻璃杯"
            statusBar={<StatusBar />}
            leading={
              <BarButton glass>
                <ChevronLeft size={16} />
              </BarButton>
            }
            trailing={
              <>
                <BarButton glass>
                  <Star size={15} />
                </BarButton>
                <BarButton glass>
                  <Share size={15} />
                </BarButton>
              </>
            }
          />
          <div style={{ padding: '14px 16px 0' }}>
            <PhotoThumb scene="coast" w="100%" h={132} radius={16} />
            <div style={{ display: 'flex', alignItems: 'flex-start', marginTop: 14 }}>
              <div>
                <div style={{ fontSize: 21, fontWeight: 700, letterSpacing: -0.3 }}>Origin 玻璃杯</div>
                <div style={{ fontSize: 12.5, color: ios.label2, marginTop: 3 }}>
                  手工吹制 · 350 ml · 透明
                </div>
              </div>
              <div style={{ marginLeft: 'auto', fontSize: 20, fontWeight: 650 }}>¥ 128</div>
            </div>
            <div
              style={{
                marginTop: 12,
                padding: 10,
                borderRadius: 12,
                background: '#fff',
                boxShadow: '0 0 0 0.5px rgba(60,60,67,0.08)',
                fontSize: 12,
                lineHeight: '18px',
                color: ios.label2,
              }}
            >
              一只适合日常使用的耐热玻璃杯。杯壁做了加厚处理，可以进洗碗机。
            </div>
            <div style={{ display: 'grid', gap: 9, marginTop: 16, paddingBottom: 22 }}>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <Btn
                  variant={variant}
                  shape={shape}
                  size={size}
                  tint={ios.blue}
                  icon={shape === 'circle' ? Plus : undefined}
                  style={shape === 'circle' ? undefined : { width: '100%' }}
                >
                  {shape === 'circle' ? null : '加入购物车'}
                </Btn>
              </div>
              <div style={{ display: 'flex', gap: 9 }}>
                <Btn variant="gray" size="medium" style={{ flex: 1 }}>
                  稍后再说
                </Btn>
                <Btn variant="plain" size="medium" style={{ flex: 1 }}>
                  查看配送
                </Btn>
              </div>
            </div>
          </div>
          <HomeIndicator />
        </Screen>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '6px 12px',
            marginTop: 8,
          }}
        >
          <StatePicker
            label="材质"
            value={variant}
            options={[
              { value: 'filled', label: 'filled' },
              { value: 'tinted', label: 'tinted' },
              { value: 'bordered', label: 'bordered' },
              { value: 'glass', label: 'glass' },
              { value: 'prominentGlass', label: 'prominent' },
            ]}
            onChange={setVariant}
          />
          <StatePicker
            label="形状"
            value={shape}
            options={[
              { value: 'capsule', label: 'capsule' },
              { value: 'rounded', label: 'rounded' },
              { value: 'circle', label: 'circle' },
            ]}
            onChange={setShape}
          />
          <StatePicker
            label="尺寸"
            value={size}
            options={[
              { value: 'mini', label: 'mini' },
              { value: 'small', label: 'small' },
              { value: 'medium', label: 'medium' },
              { value: 'large', label: 'large' },
            ]}
            onChange={setSize}
          />
        </div>
        <Caption>Buttons · 同一颗主按钮切换材质与形状，尺寸、图标和次要动作放在真实商品页里</Caption>
      </div>
    )
  },
  'label': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="single line 单行（超长省略）">
          <div
            style={{
              fontSize: 15,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            这是一段很长的标题文字超出之后会在尾部省略掉
          </div>
        </Cell>
        <Cell label="multi line 多行 + secondary 次要文字">
          <div style={{ fontSize: 15, lineHeight: '21px' }}>标题</div>
          <div style={{ fontSize: 12, lineHeight: '17px', color: ios.label2, marginTop: 2 }}>
            说明文字可以换行，行数不设上限，支持动态类型缩放
          </div>
        </Cell>
        <Cell label="dynamic type 动态文字尺寸">
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
            {[
              ['xSmall', 11],
              ['default', 15],
              ['xxLarge', 22],
            ].map(([t, fs]) => (
              <div key={t as string} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: fs as number, fontWeight: 600 }}>文字</div>
                <div style={{ fontSize: 10, color: ios.label2 }}>{t as string}</div>
              </div>
            ))}
          </div>
        </Cell>
      </div>
      <Caption>Labels · 只读文字：单行省略 / 多行 / 动态类型</Caption>
    </div>
  ),
  'image-view': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="content mode：aspectFit 完整显示 / aspectFill 裁切填满 / scaleToFill 拉伸">
          <div style={{ display: 'flex', gap: 8 }}>
            {[
              ['aspectFit', 'contain'],
              ['aspectFill', 'cover'],
              ['scaleToFill', 'fill'],
            ].map(([t, fit]) => (
              <div key={t} style={{ flex: 1, textAlign: 'center' }}>
                <div
                  style={{
                    height: 54,
                    borderRadius: 8,
                    background: ios.gray6,
                    display: 'grid',
                    placeItems: 'center',
                    overflow: 'hidden',
                  }}
                >
                  <PhotoThumb
                    w={fit === 'contain' ? 54 : 96}
                    h={fit === 'contain' ? 36 : 54}
                    radius={4}
                    style={{
                      outline: `1.5px dashed ${ios.blue}`,
                      outlineOffset: 1,
                      transform: fit === 'fill' ? 'scaleX(1.15)' : undefined,
                    }}
                  />
                </div>
                <div style={{ fontSize: 10, color: ios.label2, marginTop: 4 }}>{t}</div>
              </div>
            ))}
          </div>
        </Cell>
        <div style={{ display: 'flex', gap: 10 }}>
          <Cell label="placeholder 占位" w={110} h={72}>
            <div
              className="demo-loop-shimmer"
              style={{
                height: 46,
                borderRadius: 8,
                background: `linear-gradient(100deg, ${ios.gray6} 30%, #FAFAFC 50%, ${ios.gray6} 70%)`,
              }}
            />
          </Cell>
          <Cell label="clipped 圆角裁切" w={110} h={72}>
            <div
              style={{ display: 'grid', placeItems: 'center' }}
            >
              <PhotoThumb w={46} h={46} radius={999} />
            </div>
          </Cell>
          <Cell label="zoomable 可缩放" w={110} h={72}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
              <MoveVertical size={15} color={ios.label2} />
              <span style={{ fontSize: 11, color: ios.label2 }}>双指缩放</span>
            </div>
          </Cell>
        </div>
      </div>
      <Caption>Image views · 缩放模式 / 占位 / 圆角裁切 / 可缩放预览</Caption>
    </div>
  ),
  'text-view': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="editable 多行可滚动输入（Text view，不是 Text field）">
          <div
            style={{
              minHeight: 84,
              borderRadius: 10,
              background: ios.gray6,
              padding: 10,
              fontSize: 14,
              lineHeight: '20px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <span>今天把三层名字对齐了：</span>
            <span style={{ color: ios.label2 }}>
              组件名 → 外观状态 → 实现名，后面写需求就照这个顺序说。
            </span>
            <span className="demo-loop-caret" style={{ display: 'inline-block', width: 2, height: 16, background: ios.blue, verticalAlign: 'text-bottom' }} />
          </div>
        </Cell>
        <Cell label="read-only + data detectors 只读富文本与数据识别">
          <div style={{ fontSize: 14, lineHeight: '21px' }}>
            官网 <span style={{ color: ios.blue, textDecoration: 'underline' }}>developer.apple.com</span>
            <br />
            电话 <span style={{ color: ios.blue, textDecoration: 'underline' }}>400 000 0000</span>
            <br />
            地址 <span style={{ color: ios.blue, textDecoration: 'underline' }}>上海市浦东新区</span>
          </div>
        </Cell>
      </div>
      <Caption>Text views · 多行可滚动 + 富文本 + 链接 / 电话 / 地址识别</Caption>
    </div>
  ),
  'web-view': () => (
    <div style={{ width: 360 }}>
      <Screen w={360} radius={24} bg="#fff">
        <NavBar
          title="用户协议"
          statusBar={<StatusBar />}
          surface="glass"
          leading={<BarButton glass><ChevronLeft size={16} /></BarButton>}
          trailing={<BarButton glass><Globe size={15} /></BarButton>}
        />
        <div style={{ height: 3, background: ios.gray5 }}>
          <div
            className="demo-loop-shimmer"
            style={{
              width: '62%',
              height: 3,
              background: `linear-gradient(100deg, ${ios.blue} 30%, #9CCBFF 50%, ${ios.blue} 70%)`,
            }}
          />
        </div>
        <div style={{ padding: '12px 16px', display: 'grid', gap: 8 }}>
          <div style={{ fontSize: 18, fontWeight: 700 }}>服务条款</div>
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="demo-in-fade-up"
              style={{
                animationDelay: `${i * 90}ms`,
                height: 10,
                borderRadius: 999,
                background: ios.gray6,
                width: i === 3 ? '64%' : '100%',
              }}
            />
          ))}
          <div
            style={{
              marginTop: 6,
              borderRadius: 10,
              background: ios.gray6,
              padding: 10,
              fontSize: 12,
              color: ios.label2,
            }}
          >
            loading：顶部进度条 + 网页内容
          </div>
          <div
            style={{
              borderRadius: 10,
              background: '#FFF1F0',
              padding: 10,
              fontSize: 12,
              color: ios.red,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <X size={13} />
            error：加载失败 + 重试
          </div>
        </div>
      </Screen>
      <Caption>Web view · 加载进度条 + 网页内容 + 错误态（WKWebView）</Caption>
    </div>
  ),
  'progress-indicator': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="determinate 确定进度（ProgressView）" radius={14}>
          <div style={{ height: 5, borderRadius: 999, background: ios.gray5, overflow: 'hidden' }}>
            <div
              className="demo-in-progress"
              style={{
                width: '62%',
                height: 5,
                borderRadius: 999,
                background: 'linear-gradient(90deg, #007AFF 0%, #3498FF 100%)',
              }}
            />
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 11.5,
              color: ios.label2,
              marginTop: 6,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            <span>上传中 · 24.8 MB</span>
            <span>62%</span>
          </div>
        </Cell>
        <div style={{ display: 'flex', gap: 10 }}>
          <Cell label="indeterminate 菊花" w={110} h={80} radius={14}>
            <div style={{ display: 'grid', placeItems: 'center' }}>
              <IOSSpinner size={26} color="#636366" />
            </div>
          </Cell>
          <Cell label="circular 环形进度" w={110} h={80} radius={14}>
            <svg width={38} height={38} viewBox="0 0 38 38" style={{ display: 'block', margin: '0 auto' }}>
              <circle cx={19} cy={19} r={14.5} fill="none" stroke={ios.gray5} strokeWidth={4} />
              <circle
                className="demo-in-ring"
                cx={19}
                cy={19}
                r={14.5}
                fill="none"
                stroke={ios.blue}
                strokeWidth={4}
                strokeLinecap="round"
                strokeDasharray={91.1}
                style={ringStyle(34.6, 91.1)}
                transform="rotate(-90 19 19)"
              />
              <text
                x="19"
                y="22.5"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="600"
                fill={ios.label}
              >
                62
              </text>
            </svg>
          </Cell>
          <Cell label="refreshControl" w={110} h={80} radius={14}>
            <div style={{ display: 'grid', justifyItems: 'center', gap: 5 }}>
              <IOSSpinner size={20} color="#636366" />
              <span style={{ fontSize: 10.5, color: ios.label2 }}>下拉刷新</span>
            </div>
          </Cell>
        </div>
      </div>
      <Caption>Progress indicators · 确定进度条 / 12 瓣菊花指示器 / 环形进度</Caption>
    </div>
  ),
  'activity-ring': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'stretch', justifyContent: 'center' }}>
        <div
          style={{
            width: 172,
            height: 152,
            borderRadius: 18,
            background: '#141518',
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: '0 8px 22px -12px rgba(0,0,0,0.45)',
            fontFamily: FONT,
          }}
        >
          <span style={{ fontSize: 10.5, fontWeight: 600, color: 'rgba(255,255,255,0.62)' }}>
            健身圆环 · 今日
          </span>
          <svg width={108} height={108} viewBox="0 0 112 112" style={{ display: 'block', margin: '0 auto' }}>
            <defs>
              <linearGradient id="ring-move" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FA114F" />
                <stop offset="100%" stopColor="#FF5277" />
              </linearGradient>
              <linearGradient id="ring-ex" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#92E82A" />
                <stop offset="100%" stopColor="#C8FF4D" />
              </linearGradient>
              <linearGradient id="ring-stand" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00D8FF" />
                <stop offset="100%" stopColor="#64F3FF" />
              </linearGradient>
            </defs>
            {[
              { r: 47, grad: 'url(#ring-move)', bg: 'rgba(250,17,79,0.22)', pct: 0.82 },
              { r: 35.5, grad: 'url(#ring-ex)', bg: 'rgba(146,232,42,0.22)', pct: 0.56 },
              { r: 24, grad: 'url(#ring-stand)', bg: 'rgba(0,216,255,0.22)', pct: 0.94 },
            ].map((ring) => (
              <g key={ring.r}>
                <circle
                  cx={56}
                  cy={56}
                  r={ring.r}
                  fill="none"
                  stroke={ring.bg}
                  strokeWidth={9.5}
                />
                <circle
                  className="demo-in-ring"
                  cx={56}
                  cy={56}
                  r={ring.r}
                  fill="none"
                  stroke={ring.grad}
                  strokeWidth={9.5}
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * ring.r}
                  style={ringStyle(
                    2 * Math.PI * ring.r * (1 - ring.pct),
                    2 * Math.PI * ring.r,
                  )}
                  transform="rotate(-90 56 56)"
                />
              </g>
            ))}
          </svg>
        </div>
        <div style={{ display: 'grid', gap: 10 }}>
          <div
            style={{
              width: 178,
              height: 71,
              borderRadius: 16,
              background: '#141518',
              padding: '10px 12px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontFamily: FONT,
            }}
          >
            <svg width={42} height={42} viewBox="0 0 42 42">
              <circle cx={21} cy={21} r={16} fill="none" stroke="rgba(146,232,42,0.22)" strokeWidth={5.5} />
              <circle
                className="demo-in-ring"
                cx={21}
                cy={21}
                r={16}
                fill="none"
                stroke="#A4F434"
                strokeWidth={5.5}
                strokeLinecap="round"
                strokeDasharray={100.5}
                style={ringStyle(44, 100.5)}
                transform="rotate(-90 21 21)"
              />
            </svg>
            <div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.58)' }}>锻炼时长</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#A4F434', fontVariantNumeric: 'tabular-nums' }}>
                17 / 30 分
              </div>
            </div>
          </div>
          <div
            style={{
              width: 178,
              height: 71,
              borderRadius: 16,
              background: '#141518',
              padding: '10px 12px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontFamily: FONT,
            }}
          >
            <svg width={42} height={42} viewBox="0 0 42 42">
              <circle cx={21} cy={21} r={16} fill="none" stroke="rgba(250,17,79,0.24)" strokeWidth={5.5} />
              <circle cx={21} cy={21} r={16} fill="none" stroke="#FA114F" strokeWidth={5.5} />
              <circle
                className="demo-in-ring"
                cx={21}
                cy={21}
                r={16}
                fill="none"
                stroke="#FF5C87"
                strokeWidth={5.5}
                strokeLinecap="round"
                strokeDasharray={100.5}
                style={ringStyle(70, 100.5)}
                transform="rotate(-90 21 21)"
              />
            </svg>
            <div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.58)' }}>超额完成</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#FF5C87', fontVariantNumeric: 'tabular-nums' }}>
                130%
              </div>
            </div>
          </div>
        </div>
      </div>
      <Caption>Activity rings · 活动 / 锻炼 / 站立三环梯度渐变与超额叠环</Caption>
    </div>
  ),
  'gauge': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'stretch' }}>
        <Cell label="accessoryCircular 表盘" w={128} h={124} radius={16}>
          <div style={{ position: 'relative', width: 88, height: 88, margin: '0 auto' }}>
            <svg width={88} height={88} viewBox="0 0 84 84">
              <defs>
                <linearGradient id="gauge-arc-grad" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#34C759" />
                  <stop offset="52%" stopColor="#FFCC00" />
                  <stop offset="100%" stopColor="#FF3B30" />
                </linearGradient>
              </defs>
              <path
                d="M 14 66 A 36 36 0 1 1 70 66"
                fill="none"
                stroke="rgba(118,118,128,0.16)"
                strokeWidth={7.5}
                strokeLinecap="round"
              />
              <path
                className="demo-in-ring"
                d="M 14 66 A 36 36 0 1 1 70 66"
                fill="none"
                stroke="url(#gauge-arc-grad)"
                strokeWidth={7.5}
                strokeLinecap="round"
                strokeDasharray={164}
                style={ringStyle(0, 164)}
              />
              <circle cx="72.4" cy="22.6" r="5" fill="#fff" stroke="#FF7A1A" strokeWidth="2.4" />
            </svg>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                paddingTop: 4,
              }}
            >
              <span style={{ fontSize: 21, fontWeight: 700, lineHeight: '22px', fontVariantNumeric: 'tabular-nums' }}>
                72
              </span>
              <span style={{ fontSize: 9.5, color: ios.label2 }}>AQI</span>
            </div>
          </div>
        </Cell>
        <div style={{ display: 'grid', gap: 10, flex: 1 }}>
          <Cell label="accessoryLinear 区间标尺" w="100%" h={57} radius={16}>
            <div style={{ position: 'relative', height: 8, borderRadius: 999, background: 'linear-gradient(90deg, #34C759 0%, #FFCC00 55%, #FF3B30 100%)' }}>
              <span
                style={{
                  position: 'absolute',
                  top: -2,
                  left: 'calc(72% - 6px)',
                  width: 12,
                  height: 12,
                  borderRadius: 999,
                  background: '#fff',
                  border: '2px solid #FF8A00',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.28)',
                }}
              />
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 10,
                color: ios.label2,
                marginTop: 5,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              <span>15°</span>
              <span style={{ fontWeight: 600, color: ios.label }}>22°</span>
              <span>28°</span>
            </div>
          </Cell>
          <Cell label="accessoryCapacity 分段容量" w="100%" h={57} radius={16}>
            <div style={{ display: 'flex', gap: 3 }}>
              {Array.from({ length: 10 }).map((_, i) => (
                <span
                  key={i}
                  style={{
                    flex: 1,
                    height: 12,
                    borderRadius: 3.5,
                    background: i < 6 ? ios.green : i < 8 ? ios.orange : ios.red,
                    opacity: i < 9 ? 1 : 0.25,
                  }}
                />
              ))}
            </div>
          </Cell>
        </div>
      </div>
      <Caption>Gauges · 渐变弧形表盘 + 当前值指示点 / 线性区间 / 分段容量条</Caption>
    </div>
  ),
  'color-well': () => {
    const [color, setColor] = useState<string>(ios.blue)
    const [alpha, setAlpha] = useState(85)
    const swatches = [ios.red, ios.orange, ios.yellow, ios.green, ios.teal, ios.blue, ios.indigo, ios.purple]
    return (
      <div style={{ width: 360 }}>
        <div style={{ display: 'grid', gap: 10 }}>
          <Cell label="UIColorWell 彩虹取色环（点色点切换）" radius={14}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 15, fontWeight: 500 }}>画笔颜色</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                {[ios.blue, ios.orange, ios.green, ios.purple].map((c) => (
                  <span
                    key={c}
                    onClick={() => setColor(c)}
                    style={{
                      cursor: 'pointer',
                      width: 22,
                      height: 22,
                      borderRadius: 999,
                      background: c,
                      boxShadow:
                        color === c ? `0 0 0 2px #fff, 0 0 0 3.5px ${c}` : '0 0 0 0.5px rgba(0,0,0,0.12)',
                      transition: 'box-shadow .18s ease',
                    }}
                  />
                ))}
                <span
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 999,
                    background:
                      'conic-gradient(#FF3B30, #FF9500, #FFCC00, #34C759, #30B0C7, #007AFF, #AF52DE, #FF2D55, #FF3B30)',
                    display: 'grid',
                    placeItems: 'center',
                    boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.1)',
                  }}
                >
                  <span
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 999,
                      background: '#fff',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <span style={{ width: 17, height: 17, borderRadius: 999, background: color }} />
                  </span>
                </span>
              </div>
            </div>
          </Cell>
          <div className="demo-in-pop">
            <Popover w={360}>
              <div style={{ padding: 11, display: 'grid', gap: 9 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: ios.label2 }}>颜色</span>
                  <span style={{ fontSize: 11, color: ios.label2, fontVariantNumeric: 'tabular-nums' }}>
                    {alpha}%
                  </span>
                </div>
                <div
                  style={{
                    position: 'relative',
                    height: 38,
                    borderRadius: 9,
                    background:
                      'linear-gradient(to bottom, rgba(255,255,255,0.65), rgba(0,0,0,0.22)), linear-gradient(90deg, #FF3B30, #FF9500, #FFCC00, #34C759, #30B0C7, #007AFF, #AF52DE, #FF2D55)',
                    boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.1)',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      left: '70%',
                      top: '50%',
                      width: 14,
                      height: 14,
                      marginLeft: -7,
                      marginTop: -7,
                      borderRadius: 999,
                      border: '2.5px solid #fff',
                      background: color,
                      boxShadow: '0 1px 4px rgba(0,0,0,0.35)',
                    }}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8,1fr)', gap: 6 }}>
                  {swatches.map((c) => (
                    <span
                      key={c}
                      onClick={() => setColor(c)}
                      style={{
                        cursor: 'pointer',
                        height: 22,
                        borderRadius: 6,
                        background: c,
                        boxShadow:
                          color === c ? `0 0 0 2px #fff, 0 0 0 3.5px ${c}` : 'inset 0 0 0 0.5px rgba(0,0,0,0.08)',
                      }}
                    />
                  ))}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 11, color: ios.label2 }}>透明度</span>
                  <div
                    onClick={(e) => {
                      const r = e.currentTarget.getBoundingClientRect()
                      setAlpha(Math.round(Math.max(10, Math.min(100, ((e.clientX - r.left) / r.width) * 100))))
                    }}
                    style={{
                      cursor: 'pointer',
                      position: 'relative',
                      flex: 1,
                      height: 12,
                      borderRadius: 999,
                      background: `linear-gradient(90deg, transparent, ${color}), repeating-conic-gradient(#E5E5EA 0% 25%, #fff 0% 50%) 50% / 8px 8px`,
                      boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.1)',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        top: -2,
                        left: `calc(${alpha}% - 8px)`,
                        width: 16,
                        height: 16,
                        borderRadius: 999,
                        background: '#fff',
                        boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
                      }}
                    />
                  </div>
                </div>
              </div>
            </Popover>
          </div>
        </div>
        <Caption>Color well · 彩虹取色环 + 交互色板与透明度滑条</Caption>
      </div>
    )
  },
  'page-control': () => {
    const [page, setPage] = useState(1)
    const scenes = [
      ['海岸线', '周末徒步 · 12 月 13 日', 'coast'],
      ['山谷', '清晨 07:20 · 杭州', 'mountain'],
      ['沙丘', '戈壁公路 · 18:42', 'desert'],
    ] as const
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={440} radius={30} bg="#0A0C10">
          <div style={{ position: 'relative', height: 440, overflow: 'hidden' }}>
            <div
              style={{
                display: 'flex',
                height: '100%',
                transform: `translateX(-${page * 360}px)`,
                transition: 'transform .42s cubic-bezier(.22,.9,.24,1)',
              }}
            >
              {scenes.map(([title, , scene]) => (
                <div key={title} style={{ flex: '0 0 360px', height: 440, position: 'relative' }}>
                  <PhotoThumb
                    scene={scene}
                    w="100%"
                    h="100%"
                    radius={0}
                    style={{ position: 'absolute', inset: 0, boxShadow: 'none' }}
                  />
                  <div
                    aria-hidden
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(0,0,0,0.24) 0%, rgba(0,0,0,0) 38%, rgba(0,0,0,0.58) 100%)',
                    }}
                  />
                </div>
              ))}
            </div>
            <div style={{ position: 'absolute', inset: 0 }}>
              <StatusBar dark />
              <div style={{ display: 'flex', alignItems: 'center', padding: '8px 14px 0' }}>
                <BarButton glass>
                  <ChevronLeft size={16} />
                </BarButton>
                <div style={{ flex: 1, textAlign: 'center', color: '#fff', fontSize: 14, fontWeight: 600 }}>
                  {page + 1} / {scenes.length}
                </div>
                <BarButton glass>
                  <Ellipsis size={16} />
                </BarButton>
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: 20,
                  right: 20,
                  bottom: 54,
                  color: '#fff',
                  textShadow: '0 2px 12px rgba(0,0,0,0.45)',
                }}
              >
                <div style={{ fontSize: 24, fontWeight: 650, letterSpacing: -0.4 }}>{scenes[page][0]}</div>
                <div style={{ fontSize: 12, opacity: 0.72, marginTop: 2 }}>{scenes[page][1]}</div>
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 18,
                  display: 'flex',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 7,
                    height: 24,
                    padding: '0 11px',
                    borderRadius: 999,
                    background: 'rgba(20,22,27,0.34)',
                    backdropFilter: 'blur(16px) saturate(160%)',
                    WebkitBackdropFilter: 'blur(16px) saturate(160%)',
                  }}
                >
                  {scenes.map(([title], i) => (
                    <button
                      type="button"
                      key={title}
                      aria-label={`第 ${i + 1} 页`}
                      onClick={() => setPage(i)}
                      style={{
                        width: i === page ? 7 : 5,
                        height: i === page ? 7 : 5,
                        borderRadius: 999,
                        background: i === page ? '#fff' : 'rgba(255,255,255,0.5)',
                        transition: 'width .2s var(--ease), height .2s var(--ease)',
                      }}
                    />
                  ))}
                </div>
              </div>
              <HomeIndicator dark />
            </div>
          </div>
        </Screen>
        <Caption>Page control · 悬浮在照片上的玻璃页码胶囊，点圆点切换分页</Caption>
      </div>
    )
  },
  'virtual-keyboard': () => {
    const [kind, setKind] = useState<'qwerty' | 'number'>('qwerty')
    const rows = [
      ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
      ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
    ]
    const bottomKeys = (
      <div style={{ display: 'flex', gap: 5, justifyContent: 'center' }}>
        <Key w={40} h={40} dark>
          123
        </Key>
        <Key w={30} h={40} dark>
          <Globe size={15} />
        </Key>
        <Key w={150} h={40}>
          空格
        </Key>
        <Key w={58} h={40} dark>
          <span style={{ fontSize: 13, fontWeight: 500 }}>换行</span>
        </Key>
      </div>
    )
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={454} radius={30} bg="#fff">
          <NavBar
            mode="inline"
            title="林小满"
            statusBar={<StatusBar />}
            leading={
              <BarButton glass>
                <ChevronLeft size={16} />
              </BarButton>
            }
            trailing={
              <BarButton>
                <Share size={16} />
              </BarButton>
            }
          />
          <div style={{ padding: '8px 14px 0', display: 'grid', gap: 7 }}>
            <div
              style={{
                justifySelf: 'start',
                maxWidth: 210,
                padding: '7px 11px',
                borderRadius: 16,
                borderBottomLeftRadius: 4,
                background: '#E9E9EB',
                fontSize: 14,
              }}
            >
              今晚见？
            </div>
            <div
              style={{
                justifySelf: 'end',
                maxWidth: 210,
                padding: '7px 11px',
                borderRadius: 16,
                borderBottomRightRadius: 4,
                background: ios.blue,
                color: '#fff',
                fontSize: 14,
              }}
            >
              好，7 点。
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 12px',
              background: '#F2F2F7',
            }}
          >
            <span
              style={{
                width: 30,
                height: 30,
                borderRadius: 999,
                display: 'grid',
                placeItems: 'center',
                background: 'rgba(118,118,128,0.14)',
                color: ios.label2,
              }}
            >
              <Plus size={17} />
            </span>
            <div
              style={{
                flex: 1,
                height: 34,
                borderRadius: 999,
                border: '0.5px solid rgba(60,60,67,0.18)',
                background: '#fff',
                display: 'flex',
                alignItems: 'center',
                padding: '0 11px',
                fontSize: 14,
                color: ios.label,
              }}
            >
              我在楼下等你
              <span className="demo-loop-caret" style={{ width: 2, height: 16, background: ios.blue, marginLeft: 2 }} />
            </div>
            <span
              style={{
                width: 30,
                height: 30,
                borderRadius: 999,
                display: 'grid',
                placeItems: 'center',
                background: ios.blue,
                color: '#fff',
              }}
            >
              <ArrowUp size={16} />
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 9,
              height: 30,
              padding: '0 12px',
              background: '#D1D3D9',
              color: ios.blue,
            }}
          >
            <ChevronUp size={14} />
            <ChevronDown size={14} />
            <span style={{ marginLeft: 'auto', fontSize: 12.5, fontWeight: 600 }}>完成</span>
          </div>
          <div
            className="demo-in-slide-up"
            style={{
              height: 240,
              background: '#D1D3D9',
              padding: '5px 6px 0',
            }}
          >
            {kind === 'qwerty' ? (
              <div style={{ display: 'grid', gap: 5, justifyItems: 'center' }}>
                <div style={{ display: 'flex', gap: 3 }}>
                  {rows[0].map((k) => (
                    <Key key={k} w={30} h={40}>
                      {k}
                    </Key>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 3 }}>
                  {rows[1].map((k) => (
                    <Key key={k} w={30} h={40}>
                      {k}
                    </Key>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
                  <Key w={40} h={40} dark>
                    <ArrowUp size={15} />
                  </Key>
                  {['z', 'x', 'c', 'v', 'b', 'n', 'm'].map((k) => (
                    <Key key={k} w={30} h={40}>
                      {k}
                    </Key>
                  ))}
                  <Key w={40} h={40} dark>
                    <span style={{ fontSize: 16 }}>⌫</span>
                  </Key>
                </div>
                {bottomKeys}
              </div>
            ) : (
              <div style={{ display: 'grid', gap: 5, justifyItems: 'center' }}>
                {[
                  ['1', '2', '3'],
                  ['4', '5', '6'],
                  ['7', '8', '9'],
                ].map((row) => (
                  <div key={row[0]} style={{ display: 'flex', gap: 7 }}>
                    {row.map((k) => (
                      <Key key={k} w={96} h={40}>
                        {k}
                      </Key>
                    ))}
                  </div>
                ))}
                <div style={{ display: 'flex', gap: 7 }}>
                  <Key w={96} h={40} dark>
                    <Globe size={15} />
                  </Key>
                  <Key w={96} h={40}>
                    0
                  </Key>
                  <Key w={96} h={40} dark>
                    <span style={{ fontSize: 16 }}>⌫</span>
                  </Key>
                </div>
              </div>
            )}
          </div>
          <HomeIndicator />
        </Screen>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
          <StatePicker
            label="键盘"
            value={kind}
            options={[
              { value: 'qwerty', label: 'QWERTY' },
              { value: 'number', label: '数字键盘' },
            ]}
            onChange={setKind}
          />
        </div>
        <Caption>Virtual keyboard · 输入框聚焦后由系统键盘顶起页面；切换数字键盘时输入配件条保持不动</Caption>
      </div>
    )
  },
  'status-bar': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="light content 浅色内容（深色背景）" bg="#1C1C1E" radius={16} style={{ padding: '4px 6px' }}>
          <StatusBar dark />
        </Cell>
        <Cell label="dark content 深色内容（浅色背景）" bg="#fff" radius={16} style={{ padding: '4px 6px' }}>
          <StatusBar />
        </Cell>
        <div style={{ display: 'flex', gap: 10 }}>
          <Cell label="hidden 隐藏" w={164} h={58} bg="#1C1C1E" radius={16}>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.88)', textAlign: 'center' }}>
              全屏视频：状态栏隐藏
            </span>
          </Cell>
          <Cell label="灵动岛系统状态" w={186} h={58} bg="#fff" radius={16}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  height: 22,
                  padding: '0 8px',
                  borderRadius: 999,
                  background: ios.green,
                  color: '#fff',
                  fontSize: 11,
                  fontWeight: 600,
                }}
              >
                02:14
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  height: 22,
                  padding: '0 8px',
                  borderRadius: 999,
                  background: ios.blue,
                  color: '#fff',
                  fontSize: 11,
                  fontWeight: 600,
                }}
              >
                定位
              </span>
              <span
                aria-hidden
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: 999,
                  background: ios.orange,
                }}
              />
            </div>
          </Cell>
        </div>
      </div>
      <Caption>Status bars · 浅色 / 深色内容、隐藏与灵动岛系统状态胶囊</Caption>
    </div>
  ),
  'sidebar': () => {
    const [pick, setPick] = useState(0)
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} radius={18} bg="#fff">
          <div style={{ display: 'flex', height: 168 }}>
            <div
              style={{
                width: 132,
                background: ios.bgGrouped,
                padding: '10px 8px',
                display: 'grid',
                gap: 3,
                alignContent: 'start',
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 600, color: ios.label2, padding: '0 6px 2px' }}>邮箱</div>
              {['收件箱', '已加星标', '草稿'].map((t, i) => (
                <div
                  key={t}
                  onClick={() => setPick(i)}
                  style={{
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 7,
                    padding: '7px 8px',
                    borderRadius: 8,
                    fontSize: 13,
                    fontWeight: i === pick ? 600 : 400,
                    background: i === pick ? 'rgba(0,122,255,0.14)' : 'transparent',
                    color: i === pick ? ios.blue : ios.label,
                  }}
                >
                  <FileText size={14} />
                  {t}
                </div>
              ))}
            </div>
            <div style={{ flex: 1, padding: 10, display: 'grid', gap: 6, alignContent: 'start' }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{['收件箱', '已加星标', '草稿'][pick]}</div>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="demo-in-fade-up"
                  style={{
                    animationDelay: `${i * 80}ms`,
                    height: 30,
                    borderRadius: 8,
                    background: ios.gray6,
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 8px',
                    fontSize: 12,
                    color: ios.label2,
                  }}
                >
                  邮件 {i + 1}
                </div>
              ))}
            </div>
          </div>
        </Screen>
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginTop: 6 }}>
          {['expanded 展开', 'collapsed 折叠'].map((t, i) => (
            <span
              key={t}
              style={{
                padding: '2px 9px',
                borderRadius: 999,
                fontSize: 11,
                background: i === 0 ? ios.blue : 'rgba(60,60,67,0.1)',
                color: i === 0 ? '#fff' : ios.label2,
              }}
            >
              {t}
            </span>
          ))}
        </div>
        <Caption>Sidebar · 左侧层级导航列 + 右侧内容（点左侧切换）</Caption>
      </div>
    )
  },
  'split-view': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="two column 双栏（主栏 + 详情栏）" h={118}>
          <div style={{ display: 'flex', gap: 6, height: '100%' }}>
            <div
              style={{
                flex: '0 0 96px',
                borderRadius: 8,
                background: ios.bgGrouped,
                padding: 6,
                display: 'grid',
                gap: 4,
                alignContent: 'start',
              }}
            >
              {['分类 A', '分类 B'].map((t, i) => (
                <div
                  key={t}
                  style={{
                    fontSize: 11,
                    padding: '4px 6px',
                    borderRadius: 6,
                    background: i === 0 ? '#fff' : 'transparent',
                    fontWeight: i === 0 ? 600 : 400,
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
            <div
              style={{
                flex: 1,
                borderRadius: 8,
                background: ios.gray6,
                display: 'grid',
                placeItems: 'center',
                fontSize: 12,
                color: ios.label2,
              }}
            >
              detail 详情
            </div>
          </div>
        </Cell>
        <div style={{ display: 'flex', gap: 10 }}>
          <Cell label="three column 三栏" w={174} h={78}>
            <div style={{ display: 'flex', gap: 4, height: 44 }}>
              {['侧栏', '内容', '详情'].map((t, i) => (
                <div
                  key={t}
                  style={{
                    flex: i === 2 ? 1.3 : 1,
                    borderRadius: 6,
                    background: [ios.bgGrouped, '#fff', ios.gray6][i],
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: 10,
                    color: ios.label2,
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
          </Cell>
          <Cell label="compact 单栏" w={166} h={78}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, height: 44 }}>
              <ChevronLeft size={15} color={ios.blue} />
              <div
                style={{
                  flex: 1,
                  borderRadius: 6,
                  background: ios.gray6,
                  height: 34,
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: 11,
                  color: ios.label2,
                }}
              >
                主栏 + 返回
              </div>
            </div>
          </Cell>
        </div>
      </div>
      <Caption>Split views · 双栏 / 三栏 / 窄屏合并成单栏</Caption>
    </div>
  ),
  'charts': () => {
    const weekdays = useWeekdayLabels()
    const [picked, setPicked] = useState(3)
    const values = [38, 52, 30, 64, 44, 58, 26]
    return (
      <div style={{ width: 360 }}>
        <div style={{ display: 'grid', gap: 10 }}>
          <Cell label="bar 柱状（BarMark · 点柱切换选中）" radius={14}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 86, padding: '0 4px' }}>
              {values.map((v, i) => (
                <div
                  key={i}
                  onClick={() => setPicked(i)}
                  style={{
                    cursor: 'pointer',
                    flex: 1,
                    minWidth: 0,
                    display: 'grid',
                    justifyItems: 'center',
                    gap: 4,
                  }}
                >
                  <div
                    className="demo-in-fade-up"
                    style={{
                      animationDelay: `${i * 55}ms`,
                      width: '100%',
                      height: v,
                      borderRadius: '5px 5px 2px 2px',
                      background:
                        i === picked
                          ? 'linear-gradient(180deg, #0A84FF 0%, #0066D6 100%)'
                          : 'rgba(0,122,255,0.22)',
                      transition: 'background .18s ease',
                    }}
                  />
                  <span
                    style={{
                      fontSize: 9.5,
                      fontWeight: i === picked ? 600 : 400,
                      lineHeight: '12px',
                      whiteSpace: 'nowrap',
                      color: i === picked ? ios.blue : ios.label2,
                    }}
                  >
                    {weekdays[i]}
                  </span>
                </div>
              ))}
            </div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                marginTop: 7,
                padding: '3px 9px',
                borderRadius: 999,
                background: 'rgba(0,122,255,0.1)',
                fontSize: 11,
                fontWeight: 600,
                color: ios.blue,
                width: 'fit-content',
              }}
            >
              <Dot tint={ios.blue} />
              {weekdays[picked]} · {values[picked]}
            </div>
          </Cell>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 10 }}>
            <Cell label="line 折线（LineMark + Area）" w="100%" h={84} radius={14}>
              <svg width="100%" height={48} viewBox="0 0 150 48">
                <defs>
                  <linearGradient id="chart-area-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={ios.orange} stopOpacity="0.28" />
                    <stop offset="100%" stopColor={ios.orange} stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <path
                  d="M4 36 C16 26, 20 22, 28 24 C38 26, 42 32, 52 28 C64 22, 66 12, 76 13 C88 14, 90 22, 100 19 C112 16, 114 7, 124 8 C134 9, 138 14, 144 13 L144 46 L4 46 Z"
                  fill="url(#chart-area-grad)"
                />
                <path
                  d="M4 36 C16 26, 20 22, 28 24 C38 26, 42 32, 52 28 C64 22, 66 12, 76 13 C88 14, 90 22, 100 19 C112 16, 114 7, 124 8 C134 9, 138 14, 144 13"
                  fill="none"
                  stroke={ios.orange}
                  strokeWidth={2.5}
                  strokeLinecap="round"
                />
                <circle cx="144" cy="13" r="3.5" fill="#fff" stroke={ios.orange} strokeWidth="2.2" />
              </svg>
            </Cell>
            <Cell label="sector 扇形（SectorMark）" w="100%" h={84} radius={14}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                <svg width={50} height={50} viewBox="0 0 50 50">
                  <circle
                    cx={25}
                    cy={25}
                    r={18}
                    fill="none"
                    stroke={ios.green}
                    strokeWidth={11}
                    strokeDasharray="67 113"
                    transform="rotate(-90 25 25)"
                  />
                  <circle
                    cx={25}
                    cy={25}
                    r={18}
                    fill="none"
                    stroke={ios.blue}
                    strokeWidth={11}
                    strokeDasharray="26 113"
                    strokeDashoffset={-70}
                    transform="rotate(-90 25 25)"
                  />
                  <circle
                    cx={25}
                    cy={25}
                    r={18}
                    fill="none"
                    stroke={ios.orange}
                    strokeWidth={11}
                    strokeDasharray="14 113"
                    strokeDashoffset={-99}
                    transform="rotate(-90 25 25)"
                  />
                </svg>
                <div style={{ display: 'grid', gap: 2, fontSize: 10.5, color: ios.label2 }}>
                  <span><b style={{ color: ios.green }}>●</b> 62%</span>
                  <span><b style={{ color: ios.blue }}>●</b> 24%</span>
                  <span><b style={{ color: ios.orange }}>●</b> 14%</span>
                </div>
              </div>
            </Cell>
          </div>
        </div>
        <Caption>Charts · 交互柱状图 / 平滑折线面积图 / 多段扇形环（Swift Charts）</Caption>
      </div>
    )
  },
  'disclosure-control': () => {
    const [open, setOpen] = useState(true)
    return (
      <div style={{ width: 360 }}>
        <div style={{ display: 'grid', gap: 10 }}>
          <Cell label="collapsed / expanded 展开指示器（点击切换）">
            <div
              onClick={() => setOpen(!open)}
              style={{
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '4px 2px',
                fontSize: 15,
              }}
            >
              <span style={{ flex: 1 }}>高级选项</span>
              <span
                style={{
                  color: ios.gray,
                  transform: open ? 'rotate(90deg)' : 'none',
                  transition: 'transform .2s',
                  display: 'flex',
                }}
              >
                <ChevronRight size={16} />
              </span>
            </div>
            {open ? (
              <div style={{ display: 'grid', gap: 4, marginTop: 6 }}>
                {['显示调试信息', '允许后台刷新'].map((t) => (
                  <div
                    key={t}
                    className="demo-in-fade-up"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: 13,
                      color: ios.label2,
                      padding: '4px 2px',
                    }}
                  >
                    {t}
                    <Switch on={t === '显示调试信息'} />
                  </div>
                ))}
              </div>
            ) : null}
          </Cell>
          <Cell label="disclosure indicator 进入下级（语义不同，不会展开）">
            <Row title="关于本机" accessory="chevron" />
          </Cell>
        </div>
        <Caption>Disclosure control · V 形箭头原地展开 / 收起；右箭头表示进入下一级</Caption>
      </div>
    )
  },
  'boxes': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="titled 带标题的盒子（页面内的静态分组）">
          <div style={{ fontSize: 12, fontWeight: 600, color: ios.label2, marginBottom: 6 }}>本月概览</div>
          <div style={{ display: 'grid', gap: 5 }}>
            {[
              ['订单', '128'],
              ['退款', '3'],
              ['收入', '¥8,420'],
            ].map(([t, v]) => (
              <div key={t} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                <span style={{ color: ios.label2 }}>{t}</span>
                <span style={{ fontWeight: 600 }}>{v}</span>
              </div>
            ))}
          </div>
        </Cell>
        <div style={{ display: 'flex', gap: 10 }}>
          <Cell label="bordered 描边" w={174} h={72}>
            <div style={{ fontSize: 12, color: ios.label2 }}>1px 描边 + 圆角 12</div>
          </Cell>
          <Cell label="glass 玻璃材质" w={166} h={72} bg="#ECEEF3">
            <Glass radius={12} style={{ padding: 10, fontSize: 12, color: ios.label }}>
              容器套 Liquid Glass
            </Glass>
          </Cell>
        </div>
        <Cell label="它不是浮层：Sheet / Popover 会浮起，Box 留在页面里">
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <Layer label="Box" w={96} h={40} tint={ios.blue} />
            <Layer label="Sheet / Popover" w={150} h={40} tint={ios.orange} dashed />
          </div>
        </Cell>
      </div>
      <Caption>Boxes · 带标题 / 描边 / 玻璃材质的静态分组容器</Caption>
    </div>
  ),
  'scroll-edge-effect': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="soft 柔和渐隐：模糊渐隐，无分割线" radius={14}>
          <div style={{ position: 'relative', height: 92, borderRadius: 10, overflow: 'hidden', background: '#F2F2F7' }}>
            <div style={{ padding: '6px 10px 0', display: 'grid', gap: 6, transform: 'translateY(-10px)' }}>
              {['设计评审 · 10:00', '需求对齐 · 14:30', '周会总结 · 17:00'].map((t) => (
                <div
                  key={t}
                  style={{
                    height: 28,
                    borderRadius: 8,
                    background: '#fff',
                    boxShadow: '0 0 0 0.5px rgba(60,60,67,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 10px',
                    fontSize: 12,
                    color: ios.label,
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
            <div
              aria-hidden
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 0,
                height: 54,
                background:
                  'linear-gradient(to bottom, rgba(242,242,247,0.92) 0%, rgba(242,242,247,0.5) 55%, rgba(242,242,247,0) 100%)',
                backdropFilter: 'blur(14px) saturate(160%)',
                WebkitBackdropFilter: 'blur(14px) saturate(160%)',
                maskImage: 'linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.85) 45%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.85) 45%, transparent 100%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 0,
                height: 32,
                display: 'grid',
                placeItems: 'center',
                fontSize: 13.5,
                fontWeight: 600,
              }}
            >
              日程
            </div>
          </div>
        </Cell>
        <Cell label="hard 硬截断：栏底截断并带 1px dividing line" radius={14}>
          <div style={{ position: 'relative', height: 92, borderRadius: 10, overflow: 'hidden', background: '#F2F2F7' }}>
            <div style={{ padding: '38px 10px 0', display: 'grid', gap: 6 }}>
              {['需求对齐 · 14:30', '周会总结 · 17:00'].map((t) => (
                <div
                  key={t}
                  style={{
                    height: 28,
                    borderRadius: 8,
                    background: '#fff',
                    boxShadow: '0 0 0 0.5px rgba(60,60,67,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 10px',
                    fontSize: 12,
                    color: ios.label,
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 0,
                height: 32,
                background: 'rgba(249,249,251,0.92)',
                borderBottom: `0.5px solid ${ios.sep}`,
                display: 'grid',
                placeItems: 'center',
                fontSize: 13.5,
                fontWeight: 600,
              }}
            >
              日程
            </div>
          </div>
        </Cell>
        <Cell label="它挂在 Scroll view 上，不在 Navigation bar 上" radius={12}>
          <Code>.scrollEdgeEffectStyle(.soft, for: .top)</Code>
        </Cell>
      </div>
      <Caption>Scroll edge effect · soft 渐隐 / hard 截断 + dividing line</Caption>
    </div>
  ),
  'liquid-glass': () => (
    <div style={{ width: 360 }}>
      <div
        style={{
          position: 'relative',
          borderRadius: 22,
          overflow: 'hidden',
          padding: 16,
          background: '#6E8CA4',
          boxShadow: '0 14px 30px -16px rgba(15,23,42,0.38)',
        }}
      >
        <PhotoThumb
          scene="coast"
          w="100%"
          h="100%"
          radius={0}
          style={{ position: 'absolute', inset: 0, boxShadow: 'none' }}
        />
        <div
          style={{
            position: 'relative',
            fontSize: 12,
            fontWeight: 600,
            color: 'rgba(255,255,255,0.95)',
            marginBottom: 10,
            textShadow: '0 1px 6px rgba(0,0,0,0.35)',
          }}
        >
          折射背景光影与文字
        </div>
        <div style={{ position: 'relative', display: 'grid', gap: 11 }}>
          <Glass
            refract
            radius={22}
            contentStyle={{ display: 'flex', alignItems: 'center', gap: 8, padding: '11px 14px' }}
          >
            <span style={{ fontSize: 14, fontWeight: 600, color: ios.label }}>regular 常规玻璃</span>
            <span style={{ marginLeft: 'auto', display: 'flex' }}>
              <Search size={15} color={ios.label} />
            </span>
          </Glass>
          <div style={{ display: 'flex', gap: 8 }}>
            <Glass
              refract
              tint={ios.blue}
              radius={999}
              style={{ flex: 1, background: 'rgba(0,122,255,0.72)' }}
              contentStyle={{ padding: '9px 0', textAlign: 'center', fontSize: 13, fontWeight: 600, color: '#fff' }}
            >
              prominent 强调
            </Glass>
            <Glass
              refract
              radius={999}
              style={{ flex: 1, background: 'rgba(255,255,255,0.28)' }}
              contentStyle={{ padding: '9px 0', textAlign: 'center', fontSize: 13, fontWeight: 600, color: ios.label }}
            >
              clear 通透
            </Glass>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Glass
              refract
              radius={999}
              contentStyle={{ display: 'flex', gap: 6, padding: 5 }}
            >
              <BarButton><Share size={15} /></BarButton>
              <BarButton><Star size={15} /></BarButton>
              <BarButton><Ellipsis size={15} /></BarButton>
            </Glass>
          </div>
        </div>
      </div>
      <Caption>Liquid Glass · 真实 Snell 折射 + 色散 + 高光（避免玻璃嵌套）</Caption>
    </div>
  ),
  'live-activity': () => (
    <div style={{ width: 360 }}>
      <Screen w={360} h={456} radius={30} bg="#10151F">
        <Wallpaper tone="night" />
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(8,12,20,0.62) 0%, rgba(8,12,20,0.18) 34%, rgba(8,12,20,0.74) 100%)',
          }}
        />
        <StatusBar dark />
        <div
          style={{
            position: 'relative',
            textAlign: 'center',
            color: '#fff',
            paddingTop: 24,
            textShadow: '0 2px 14px rgba(0,0,0,0.28)',
          }}
        >
          <div style={{ fontSize: 12.5, fontWeight: 500, opacity: 0.82 }}>12 月 13 日 星期日</div>
          <div
            style={{
              fontSize: 68,
              fontWeight: 600,
              lineHeight: '76px',
              letterSpacing: -2.4,
              fontVariantNumeric: 'tabular-nums',
              marginTop: 2,
            }}
          >
            9:41
          </div>
        </div>
        <div
          className="demo-in-slide-up"
          style={{
            position: 'absolute',
            left: 16,
            right: 16,
            bottom: 34,
            borderRadius: 24,
            padding: '14px 14px 12px',
            background: 'rgba(26,28,34,0.58)',
            backdropFilter: 'blur(28px) saturate(180%)',
            WebkitBackdropFilter: 'blur(28px) saturate(180%)',
            border: '0.5px solid rgba(255,255,255,0.13)',
            boxShadow: '0 20px 40px -22px rgba(0,0,0,0.8)',
            color: '#fff',
            overflow: 'hidden',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 11 }}>
            <span
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: ios.orange,
                display: 'grid',
                placeItems: 'center',
                flex: '0 0 auto',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.25)',
              }}
            >
              <MessageCircle size={18} color="#fff" />
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span
                  className="demo-loop-pulse"
                  aria-hidden
                  style={{
                    width: 5.5,
                    height: 5.5,
                    borderRadius: 999,
                    background: '#34C759',
                    boxShadow: '0 0 8px rgba(52,199,89,0.62)',
                  }}
                />
                <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 0.3, opacity: 0.68 }}>
                  饿了么
                </span>
                <span style={{ width: 3, height: 3, borderRadius: 999, background: 'rgba(255,255,255,0.4)' }} />
                <span style={{ fontSize: 11.5, opacity: 0.66 }}>订单 #2048</span>
              </div>
              <div style={{ fontSize: 16, fontWeight: 600, marginTop: 3 }}>骑手正在赶往商家</div>
              <div style={{ fontSize: 12, opacity: 0.7, marginTop: 2 }}>距你 800m · 预计 12 分钟送达</div>
            </div>
            <span style={{ fontSize: 22, fontWeight: 700, color: '#FFB340', letterSpacing: -0.4 }}>
              12′
            </span>
          </div>
          <div
            style={{
              height: 5,
              borderRadius: 999,
              background: 'rgba(255,255,255,0.16)',
              marginTop: 13,
              overflow: 'hidden',
            }}
          >
            <div
              className="demo-in-progress"
              style={{ width: '58%', height: '100%', borderRadius: 999, overflow: 'hidden' }}
            >
              <i
                className="demo-loop-shimmer"
                style={{
                  display: 'block',
                  width: '100%',
                  height: '100%',
                  borderRadius: 999,
                  background:
                    'linear-gradient(90deg, #FF9F0A 0%, #FFC15A 42%, #FF9F0A 76%)',
                  boxShadow: '0 0 10px rgba(255,159,10,0.42)',
                }}
              />
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              gap: 8,
              marginTop: 12,
              paddingTop: 10,
              borderTop: '0.5px solid rgba(255,255,255,0.13)',
            }}
          >
            {['查看订单', '联系骑手'].map((t) => (
              <span
                key={t}
                style={{
                  flex: 1,
                  height: 32,
                  borderRadius: 999,
                  background: 'rgba(255,255,255,0.1)',
                  color: '#FFB340',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <HomeIndicator dark />
      </Screen>
      <Caption>Live Activity · 锁屏实时活动卡片，深色玻璃、进度与两个快捷操作</Caption>
    </div>
  ),
  'widget': () => {
    const AppIcon = ({
      label,
      tint,
      children,
    }: {
      label: string
      tint: string
      children: ReactNode
    }) => (
      <div style={{ display: 'grid', justifyItems: 'center', gap: 5, width: 58 }}>
        <span
          style={{
            width: 52,
            height: 52,
            borderRadius: 14,
            background: tint,
            color: '#fff',
            display: 'grid',
            placeItems: 'center',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.25), 0 8px 18px -12px rgba(0,0,0,0.5)',
          }}
        >
          {children}
        </span>
        <span style={{ fontSize: 10, color: '#fff', textShadow: '0 1px 3px rgba(0,0,0,0.24)' }}>
          {label}
        </span>
      </div>
    )
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={470} radius={30} bg="#8EAFC2">
          <Wallpaper tone="day" />
          <StatusBar dark />
          <div style={{ position: 'relative', padding: '12px 16px 0' }}>
            <div
              style={{
                height: 150,
                borderRadius: 22,
                padding: '13px 15px',
                background: 'rgba(255,255,255,0.82)',
                backdropFilter: 'blur(28px) saturate(180%)',
                WebkitBackdropFilter: 'blur(28px) saturate(180%)',
                border: '0.5px solid rgba(255,255,255,0.65)',
                boxShadow: '0 16px 34px -22px rgba(18,30,48,0.55)',
                color: '#171A1F',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <Sun size={13} color={ios.orange} />
                <span style={{ fontSize: 13, fontWeight: 600 }}>上海</span>
                <span style={{ marginLeft: 'auto', fontSize: 10.5, color: 'rgba(60,60,67,0.58)' }}>
                  局部多云
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14 }}>
                <div style={{ fontSize: 42, fontWeight: 600, letterSpacing: -1.5, lineHeight: '48px' }}>
                  21°
                </div>
                <div style={{ paddingBottom: 6, fontSize: 10.5, color: 'rgba(60,60,67,0.58)' }}>
                  最高 24° · 最低 15°
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  borderTop: '0.5px solid rgba(60,60,67,0.12)',
                  paddingTop: 8,
                  marginTop: 6,
                }}
              >
                {[
                  ['现在', '21°'],
                  ['11 时', '22°'],
                  ['12 时', '24°'],
                  ['13 时', '23°'],
                  ['14 时', '22°'],
                ].map(([t, v], i) => (
                  <div key={t} style={{ textAlign: 'center', minWidth: 40 }}>
                    <div style={{ fontSize: 9.5, color: 'rgba(60,60,67,0.56)' }}>{t}</div>
                    <Sun size={12} color={i === 0 ? ios.orange : '#F5B748'} style={{ margin: '3px auto 2px' }} />
                    <div style={{ fontSize: 11.5, fontWeight: 600 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18, padding: '0 2px' }}>
              <AppIcon label="信息" tint="#34C759">
                <MessageCircle size={24} fill="#fff" strokeWidth={0} />
              </AppIcon>
              <AppIcon label="照片" tint="#0A84FF">
                <ImageIcon size={24} />
              </AppIcon>
              <AppIcon label="日历" tint="#FF3B30">
                <Calendar size={24} />
              </AppIcon>
              <AppIcon label="设置" tint="#636366">
                <SlidersHorizontal size={23} />
              </AppIcon>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
              <div
                style={{
                  width: 156,
                  height: 118,
                  borderRadius: 20,
                  background: 'rgba(255,255,255,0.84)',
                  backdropFilter: 'blur(26px) saturate(180%)',
                  WebkitBackdropFilter: 'blur(26px) saturate(180%)',
                  border: '0.5px solid rgba(255,255,255,0.65)',
                  padding: '11px 12px',
                  color: '#171A1F',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline' }}>
                  <span style={{ fontSize: 10.5, fontWeight: 600, color: ios.red, letterSpacing: 0.4 }}>周日</span>
                  <span style={{ marginLeft: 'auto', fontSize: 9.5, color: 'rgba(60,60,67,0.5)' }}>12 月</span>
                </div>
                <div style={{ fontSize: 30, fontWeight: 600, lineHeight: '34px', letterSpacing: -1 }}>13</div>
                <div style={{ fontSize: 10.5, color: 'rgba(60,60,67,0.62)', marginTop: 2 }}>设计评审 10:00</div>
                <div style={{ fontSize: 10.5, color: 'rgba(60,60,67,0.62)' }}>周会 14:30</div>
              </div>
              <div
                style={{
                  width: 158,
                  height: 118,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 58px)',
                  gap: '10px 29.5px',
                  justifyContent: 'end',
                  justifyItems: 'center',
                  alignContent: 'center',
                }}
              >
                <AppIcon label="钱包" tint="#1C1C1E">
                  <Wallet size={23} />
                </AppIcon>
                <AppIcon label="阅读" tint="#FF9500">
                  <BookOpen size={23} />
                </AppIcon>
                <AppIcon label="浏览器" tint="#30B0C7">
                  <Globe size={23} />
                </AppIcon>
                <AppIcon label="语音" tint="#AF52DE">
                  <Mic size={23} />
                </AppIcon>
              </div>
            </div>
          </div>
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 25,
              display: 'flex',
              justifyContent: 'center',
              gap: 6,
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: 999,
                  background: i === 0 ? '#fff' : 'rgba(255,255,255,0.42)',
                }}
              />
            ))}
          </div>
          <HomeIndicator dark />
        </Screen>
        <Caption>Widgets · 主屏幕 medium 天气组件 + small 日历组件，背景与 App 图标保持真实桌面层级</Caption>
      </div>
    )
  },
  'notification': () => {
    const card = (
      title: string,
      message: string,
      time: string,
      tint: string,
      icon: ReactNode,
      extra?: ReactNode,
      actions?: ReactNode,
      delay = 0,
    ) => (
      <div
        className="demo-in-slide-up"
        style={{
          borderRadius: 20,
          overflow: 'hidden',
          background: 'rgba(250,250,252,0.82)',
          backdropFilter: 'blur(28px) saturate(180%)',
          WebkitBackdropFilter: 'blur(28px) saturate(180%)',
          border: '0.5px solid rgba(255,255,255,0.55)',
          boxShadow: '0 16px 32px -24px rgba(0,0,0,0.55)',
          animationDelay: `${delay}ms`,
        }}
      >
        <div style={{ display: 'flex', gap: 10, padding: '11px 12px' }}>
          <span
            style={{
              width: 34,
              height: 34,
              borderRadius: 8,
              background: tint,
              color: '#fff',
              display: 'grid',
              placeItems: 'center',
              flex: '0 0 auto',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.24)',
            }}
          >
            {icon}
          </span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 13.5, fontWeight: 600, color: ios.label }}>{title}</span>
              {extra}
              <span style={{ marginLeft: 'auto', fontSize: 10.5, color: ios.label2 }}>{time}</span>
            </div>
            <div style={{ fontSize: 12, lineHeight: '16px', color: ios.label2, marginTop: 2 }}>
              {message}
            </div>
          </div>
        </div>
        {actions ? (
          <div
            style={{
              display: 'flex',
              gap: 7,
              padding: '0 12px 11px 56px',
            }}
          >
            {actions}
          </div>
        ) : null}
      </div>
    )
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={472} radius={30} bg="#10151F">
          <Wallpaper tone="night" />
          <div
            aria-hidden
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(8,12,20,0.38) 0%, rgba(8,12,20,0.16) 38%, rgba(8,12,20,0.56) 100%)',
            }}
          />
          <StatusBar dark />
          <div
            style={{
              position: 'relative',
              textAlign: 'center',
              color: '#fff',
              paddingTop: 22,
              textShadow: '0 2px 14px rgba(0,0,0,0.24)',
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 500, opacity: 0.82 }}>12 月 13 日 星期日</div>
            <div
              style={{
                fontSize: 64,
                fontWeight: 600,
                lineHeight: '72px',
                letterSpacing: -2.2,
                fontVariantNumeric: 'tabular-nums',
                marginTop: 1,
              }}
            >
              9:41
            </div>
          </div>
          <div
            style={{
              position: 'relative',
              display: 'grid',
              gap: 9,
              padding: '14px 16px 0',
            }}
          >
            {card(
              '订单已发货',
              '顺丰 SF1234567890 · 预计明天送达',
              '现在',
              '#0A84FF',
              <MessageCircle size={17} />,
              undefined,
              <>
                <span
                  style={{
                    height: 26,
                    padding: '0 10px',
                    borderRadius: 999,
                    background: 'rgba(118,118,128,0.12)',
                    color: ios.blue,
                    display: 'inline-flex',
                    alignItems: 'center',
                    fontSize: 11.5,
                    fontWeight: 500,
                  }}
                >
                  查看物流
                </span>
                <span
                  style={{
                    height: 26,
                    padding: '0 10px',
                    borderRadius: 999,
                    background: 'rgba(118,118,128,0.12)',
                    color: ios.label,
                    display: 'inline-flex',
                    alignItems: 'center',
                    fontSize: 11.5,
                    fontWeight: 500,
                  }}
                >
                  不再提醒
                </span>
              </>,
              0,
            )}
            {card(
              '日历',
              '设计评审 10:00 · 会议室 3',
              '9:30',
              '#FF3B30',
              <Calendar size={17} />,
              undefined,
              undefined,
              80,
            )}
            {card(
              '提醒事项',
              '该提交本周迭代目标了',
              '9:12',
              '#FF9500',
              <Bell size={17} />,
              <span
                style={{
                  padding: '1px 5px',
                  borderRadius: 4,
                  background: 'rgba(255,59,48,0.12)',
                  color: ios.red,
                  fontSize: 9,
                  fontWeight: 600,
                }}
              >
                时效性
              </span>,
              undefined,
              160,
            )}
          </div>
          <HomeIndicator dark />
        </Screen>
        <Caption>Notifications · 锁屏通知堆栈 + 操作按钮 / 时效性标记，材质与深色壁纸同步</Caption>
      </div>
    )
  },
  'app-shortcut': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="siri phrase 语音短语 + spotlight 搜索建议">
          <div style={{ display: 'grid', gap: 6 }}>
            {['用 iOSHUB 扫一扫', '用 iOSHUB 看账单'].map((t) => (
              <div
                key={t}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '7px 10px',
                  borderRadius: 10,
                  background: ios.gray6,
                  fontSize: 13,
                }}
              >
                <Search size={14} color={ios.gray} />
                {t}
              </div>
            ))}
          </div>
        </Cell>
        <Cell label="long press menu 长按图标入口">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: 'linear-gradient(135deg,#F75C03,#FFB37A)',
                display: 'grid',
                placeItems: 'center',
                color: '#fff',
              }}
            >
              <SysIcon>
                <Wallet size={20} color="#fff" />
              </SysIcon>
            </div>
            <Menu
              w={210}
              items={[
                { label: '扫一扫', icon: QrCode },
                { label: '查看今日账单', icon: Wallet },
              ]}
            />
          </div>
        </Cell>
      </div>
      <Caption>App Shortcuts · Siri 短语 + 聚焦搜索 + 长按图标入口</Caption>
    </div>
  ),
  'control-widget': () => {
    const [lamp, setLamp] = useState(true)
    const [timerOn, setTimerOn] = useState(false)
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={238} radius={24} bg="#10151F">
          <Wallpaper tone="night" />
          <div
            aria-hidden
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(12,16,24,0.34)',
              backdropFilter: 'blur(22px)',
              WebkitBackdropFilter: 'blur(22px)',
            }}
          />
          <StatusBar dark />
          <div
            style={{
              position: 'relative',
              padding: '12px 16px 0',
              display: 'grid',
              gap: 10,
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 68px', gap: 10 }}>
              <div
                onClick={() => setLamp(!lamp)}
                style={{
                  cursor: 'pointer',
                  height: 68,
                  borderRadius: 999,
                  padding: '0 14px 0 10px',
                  background: lamp ? 'rgba(255,255,255,0.88)' : 'rgba(255,255,255,0.16)',
                  border: '0.5px solid rgba(255,255,255,0.22)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  transition: 'background .22s ease',
                }}
              >
                <span
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 999,
                    display: 'grid',
                    placeItems: 'center',
                    background: lamp ? ios.orange : 'rgba(255,255,255,0.16)',
                    color: '#fff',
                    boxShadow: lamp ? '0 4px 12px rgba(255,149,0,0.42)' : undefined,
                  }}
                >
                  {lamp ? <Sun size={20} /> : <Moon size={20} />}
                </span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: lamp ? ios.label : '#fff' }}>书房灯</div>
                  <div style={{ fontSize: 12, color: lamp ? ios.label2 : 'rgba(255,255,255,0.68)' }}>
                    {lamp ? '已开启' : '已关闭'}
                  </div>
                </div>
              </div>
              <div
                onClick={() => setTimerOn(!timerOn)}
                style={{
                  cursor: 'pointer',
                  width: 68,
                  height: 68,
                  borderRadius: 999,
                  background: timerOn ? ios.blue : 'rgba(255,255,255,0.16)',
                  border: '0.5px solid rgba(255,255,255,0.22)',
                  color: '#fff',
                  display: 'grid',
                  placeItems: 'center',
                  transition: 'background .22s ease',
                }}
              >
                <Bell size={22} />
              </div>
            </div>
            <div
              style={{
                borderRadius: 20,
                padding: '12px 14px',
                background: 'rgba(255,255,255,0.15)',
                border: '0.5px solid rgba(255,255,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                color: '#fff',
              }}
            >
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>开始番茄钟</div>
                <div style={{ fontSize: 11.5, opacity: 0.72, marginTop: 2 }}>
                  {timerOn ? '专注计时中 · 25:00' : '执行后系统重新渲染控件'}
                </div>
              </div>
              <span
                style={{
                  padding: '3px 8px',
                  borderRadius: 8,
                  background: 'rgba(255,255,255,0.14)',
                  fontFamily: '"SF Mono", ui-monospace, monospace',
                  fontSize: 10.5,
                }}
              >
                ControlValueProvider
              </span>
            </div>
          </div>
          <HomeIndicator dark />
        </Screen>
        <Caption>Controls · 控制中心毛玻璃开关与按钮控件（点书房灯或铃铛切换）</Caption>
      </div>
    )
  },
  'snippet': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Cell label="search result snippet 搜索结果片段" radius={14}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <span style={{ width: 22, height: 22, borderRadius: 6, background: ios.gray6, display: 'grid', placeItems: 'center' }}>
              <Search size={12} color={ios.gray} />
            </span>
            <span style={{ fontSize: 13, color: ios.label2 }}>账单</span>
          </div>
          <div style={{ borderRadius: 12, background: ios.gray6, padding: 10, display: 'grid', gap: 4 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>今日支出 ¥128.00</div>
            <div style={{ fontSize: 12, color: ios.label2 }}>最近一笔：咖啡 ¥28</div>
          </div>
        </Cell>
        <div style={{ display: 'flex', gap: 10 }}>
          <Cell label="siri answer" w={174} h={64} radius={14}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Pill tint={ios.indigo}>Siri</Pill>
              <span style={{ fontSize: 12, color: ios.label2 }}>今日账单</span>
            </div>
          </Cell>
          <Cell label="shortcut output" w={166} h={64} radius={14}>
            <div style={{ fontSize: 12, color: ios.label2 }}>快捷指令执行后的返回内容</div>
          </Cell>
        </div>
      </div>
      <Caption>Snippets · 系统搜索 / Siri / 快捷指令结果里的一段内容</Caption>
    </div>
  ),
  'pull-down-button': () => {
    const [sort, setSort] = useState('最新')
    const options = [
      { label: '最新', icon: Calendar },
      { label: '最热', icon: Flame },
      { label: '关注', icon: Star },
    ]
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={244} radius={24} bg="#F2F2F7">
          <NavBar
            title="动态"
            statusBar={<StatusBar />}
            surface="glass"
            trailing={
              <Btn variant="tinted" size="mini" icon={ChevronDown}>
                {sort}
              </Btn>
            }
          />
          <div style={{ position: 'relative', padding: '10px 16px' }}>
            <div style={{ display: 'grid', gap: 8, opacity: 0.45 }}>
              {['设计系统周报', '组件交互笔记'].map((t) => (
                <div
                  key={t}
                  style={{
                    height: 44,
                    borderRadius: 12,
                    background: '#fff',
                    padding: '0 14px',
                    display: 'flex',
                    alignItems: 'center',
                    fontSize: 14,
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
            <div className="demo-in-pop" style={{ position: 'absolute', top: 6, right: 14 }}>
              <Menu
                w={190}
                items={options.map((o) => ({
                  label: o.label,
                  icon: o.icon,
                  checked: o.label === sort,
                }))}
              />
            </div>
          </div>
          <div style={{ position: 'absolute', left: 16, bottom: 20, display: 'flex', gap: 6 }}>
            {options.map((o) => (
              <span
                key={o.label}
                onClick={() => setSort(o.label)}
                style={{
                  cursor: 'pointer',
                  padding: '3px 10px',
                  borderRadius: 999,
                  fontSize: 11,
                  fontWeight: 500,
                  background: sort === o.label ? ios.blue : 'rgba(60,60,67,0.1)',
                  color: sort === o.label ? '#fff' : ios.label2,
                }}
              >
                {o.label}
              </span>
            ))}
          </div>
          <HomeIndicator />
        </Screen>
        <Caption>Pull-down button · 按钮拉出一列命令（iOS 用 Menu 实现，点底部标签切换）</Caption>
      </div>
    )
  },
  'pop-up-button': () => {
    const [size, setSize] = useState(14)
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={244} radius={24} bg="#F2F2F7">
          <StatusBar />
          <div style={{ padding: '14px 16px 0', display: 'grid', gap: 10 }}>
            <div
              style={{
                borderRadius: 12,
                background: '#fff',
                padding: '0 14px',
                height: 44,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: '0 0 0 0.5px rgba(60,60,67,0.08)',
              }}
            >
              <span style={{ fontSize: 15 }}>字号</span>
              <Btn variant="gray" size="small" icon={ChevronDown}>
                {size}
              </Btn>
            </div>
            <div className="demo-in-pop" style={{ justifySelf: 'end', marginTop: -4 }}>
              <Menu
                w={150}
                title="当前值打勾"
                items={[12, 14, 16, 18].map((v) => ({
                  label: String(v),
                  checked: v === size,
                }))}
              />
            </div>
          </div>
          <div style={{ position: 'absolute', left: 16, bottom: 20, display: 'flex', gap: 6 }}>
            {[12, 14, 16, 18].map((v) => (
              <span
                key={v}
                onClick={() => setSize(v)}
                style={{
                  cursor: 'pointer',
                  padding: '3px 10px',
                  borderRadius: 999,
                  fontSize: 11,
                  fontWeight: 500,
                  background: size === v ? ios.blue : 'rgba(60,60,67,0.1)',
                  color: size === v ? '#fff' : ios.label2,
                }}
              >
                {v}
              </span>
            ))}
          </div>
          <HomeIndicator />
        </Screen>
        <Caption>Pop-up button · 按钮显示当前值，点开是一组互斥的值（点数字切换）</Caption>
      </div>
    )
  },
  'edit-menu': () => (
    <div style={{ width: 360 }}>
      <Screen w={360} h={250} radius={30} bg="#F2F2F7">
        <StatusBar />
        <div style={{ padding: '16px 16px 0' }}>
          <div style={{ fontSize: 12, color: ios.label2, margin: '0 4px 8px' }}>周日徒步</div>
          <div
            style={{
              minHeight: 92,
              padding: '15px 15px 18px',
              borderRadius: 14,
              background: '#fff',
              boxShadow: '0 0 0 0.5px rgba(60,60,67,0.1), 0 2px 8px rgba(15,23,42,0.035)',
              fontSize: 15.5,
              lineHeight: '26px',
              letterSpacing: -0.1,
            }}
          >
            长按选中
            <span
              style={{
                position: 'relative',
                padding: '1px 1px 2px',
                borderRadius: 3,
                background: 'rgba(0,122,255,0.24)',
                boxShadow: '0 0 0 1px rgba(0,122,255,0.06)',
              }}
            >
              这段文字
              <SelectionHandle side="start" />
              <SelectionHandle side="end" />
            </span>
            后出现编辑菜单
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 22 }}>
            <EditMenu
              arrow="top"
              arrowLeft={120}
              trailingMore
              items={[
                { label: '剪切' },
                { label: '拷贝' },
                { label: '粘贴' },
                { label: '查询', dividerBefore: true },
                { label: '加入生词本', dividerBefore: true },
              ]}
            />
          </div>
        </div>
        <HomeIndicator />
      </Screen>
      <Caption>Edit menu · 紧凑横向浮层：剪切 / 拷贝 / 粘贴 / 查询 + 自定义项（系统项不可删）</Caption>
    </div>
  ),
  'home-screen-quick-action': () => (
    <div style={{ width: 360 }}>
      <Screen w={360} h={310} radius={28} bg="#7BA0B8">
        <Wallpaper tone="day" />
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(15,23,42,0.18)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
          }}
        />
        <StatusBar dark />
        <div style={{ position: 'relative', padding: '18px 22px 0' }}>
          <div style={{ display: 'flex', gap: 22, alignItems: 'center' }}>
            <div
              className="demo-loop-float"
              style={{
                width: 60,
                height: 60,
                borderRadius: 16,
                background: 'linear-gradient(135deg,#F75C03,#FFB37A)',
                display: 'grid',
                placeItems: 'center',
                color: '#fff',
                boxShadow: '0 14px 26px -10px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.35)',
              }}
            >
              <Wallet size={26} color="#fff" />
            </div>
            <div style={{ display: 'flex', gap: 22, opacity: 0.35 }}>
              {[ios.blue, ios.green, ios.indigo].map((c, idx) => (
                <span
                  key={idx}
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: 14,
                    background: c,
                    display: 'block',
                  }}
                />
              ))}
            </div>
          </div>
          <div className="demo-in-pop" style={{ marginTop: 12 }}>
            <Menu
              w={230}
              items={[
                { label: '扫一扫', icon: QrCode },
                { label: '新建订单', icon: Plus },
                { label: '我的钱包', icon: Wallet },
              ]}
            />
          </div>
        </div>
        <HomeIndicator dark />
      </Screen>
      <Caption>Home Screen quick actions · 模糊桌面背景下长按图标的快捷入口（最多 4 项）</Caption>
    </div>
  ),
  'text-input-menu': () => {
    const [inserted, setInserted] = useState(false)
    return (
      <div style={{ width: 360 }}>
        <Screen w={360} h={228} radius={30} bg="#F2F2F7">
          <StatusBar />
          <div style={{ padding: '18px 16px 0' }}>
            <div style={{ fontSize: 12, color: ios.label2, margin: '0 4px 8px' }}>
              信息 · 选中文字后出现
            </div>
            <div
              role={inserted ? 'button' : undefined}
              tabIndex={inserted ? 0 : undefined}
              aria-label={inserted ? '再次选择文字' : undefined}
              onClick={() => setInserted(false)}
              style={{
                height: 42,
                borderRadius: 13,
                background: '#fff',
                boxShadow: '0 0 0 0.5px rgba(60,60,67,0.12), 0 2px 8px rgba(15,23,42,0.04)',
                display: 'flex',
                alignItems: 'center',
                padding: '0 12px',
                fontSize: 15,
                letterSpacing: -0.1,
                cursor: inserted ? 'pointer' : 'default',
              }}
            >
              {inserted ? (
                <span className="demo-in-fade-up">您好，请问在吗？</span>
              ) : (
                <>
                  <span
                    style={{
                      position: 'relative',
                      padding: '1px 1px 2px',
                      background: 'rgba(0,122,255,0.24)',
                      borderRadius: 3,
                    }}
                  >
                    您好
                    <SelectionHandle side="start" />
                    <SelectionHandle side="end" />
                  </span>
                  <span>，请问在吗</span>
                </>
              )}
            </div>
            {inserted ? (
              <div
                className="demo-in-fade-up"
                style={{
                  margin: '16px 4px 0',
                  fontSize: 11.5,
                  color: ios.label2,
                  textAlign: 'center',
                }}
              >
                已插入常用语 · 点输入框重新选择
              </div>
            ) : (
              <div style={{ margin: '18px 0 0 10px' }}>
                <EditMenu
                  arrow="top"
                  arrowLeft={17}
                  items={[
                    { label: '粘贴' },
                    { label: '替换' },
                    { label: '听写' },
                    { label: '插入常用语', dividerBefore: true, onSelect: () => setInserted(true) },
                  ]}
                />
              </div>
            )}
          </div>
          <HomeIndicator />
        </Screen>
        <Caption>Text input menu · 粘贴 / 替换 / 听写 + 自定义项，横向单行浮层</Caption>
      </div>
    )
  },
} as const
