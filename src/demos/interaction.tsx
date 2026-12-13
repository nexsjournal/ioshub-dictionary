/**
 * 交互方式分类的 demo。每个词条一个 key，与 data/entries/interaction.ts 的 entry.demo 对应。
 * 统一用 kit.tsx 的积木拼，设计宽度 360px；手势类画「手指落点 + 响应」。
 */
import { useState } from 'react'
import {
  Archive,
  Bell,
  Check,
  Copy,
  Eraser,
  Folder,
  GripVertical,
  Mail,
  MessageCircle,
  Minus,
  MousePointer2,
  Pencil,
  RefreshCw,
  Share,
  Trash2,
  Undo2,
  Wifi,
  X,
} from 'lucide-react'
import {
  Caption,
  Code,
  FONT,
  Menu,
  NavBar,
  Pill,
  Screen,
  ios,
} from './kit'

/* ── 手势示意用的小积木 ─────────────────────────────── */

/** 手势舞台：浅灰圆角底，所有落点坐标都以它为基准 */
function Pad({
  children,
  h = 120,
  tint = ios.gray6,
}: {
  children?: React.ReactNode
  h?: number
  tint?: string
}) {
  return (
    <div
      style={{
        position: 'relative',
        width: 328,
        height: h,
        borderRadius: 16,
        background: tint,
        overflow: 'hidden',
        fontFamily: FONT,
        color: ios.label,
      }}
    >
      {children}
    </div>
  )
}

/** 手指落点：蓝色圆点 + 脉冲圈（0% 帧静止可读） */
function Finger({
  x,
  y,
  label,
  tint = ios.blue,
}: {
  x: number
  y: number
  label?: string
  tint?: string
}) {
  return (
    <div style={{ position: 'absolute', left: x - 15, top: y - 15, width: 30, height: 30 }}>
      <span
        className="demo-loop-pulse"
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 999,
          background: `color-mix(in srgb, ${tint} 26%, transparent)`,
        }}
      />
      <span
        style={{
          position: 'absolute',
          inset: 6,
          borderRadius: 999,
          background: tint,
          boxShadow: '0 0 0 2px #fff, 0 2px 6px rgba(15,23,42,0.25)',
        }}
      />
      {label ? (
        <span
          style={{
            position: 'absolute',
            top: 32,
            left: -34,
            width: 98,
            textAlign: 'center',
            fontSize: 10,
            lineHeight: '13px',
            color: ios.label2,
          }}
        >
          {label}
        </span>
      ) : null}
    </div>
  )
}

/** 手势轨迹：虚线路径（hover 时流动） */
function Path({
  d,
  h,
  tint = ios.blue,
  dash = true,
  width = 2,
}: {
  d: string
  h: number
  tint?: string
  dash?: boolean
  width?: number
}) {
  return (
    <svg
      width={328}
      height={h}
      viewBox={`0 0 328 ${h}`}
      style={{ position: 'absolute', left: 0, top: 0 }}
    >
      <path
        d={d}
        fill="none"
        stroke={tint}
        strokeWidth={width}
        strokeLinecap="round"
        className={dash ? 'demo-loop-dash' : undefined}
      />
    </svg>
  )
}

/** 箭头尖：默认朝右，deg 旋转 */
function Head({
  x,
  y,
  deg = 0,
  tint = ios.blue,
}: {
  x: number
  y: number
  deg?: number
  tint?: string
}) {
  return (
    <span
      style={{
        position: 'absolute',
        left: x - 4,
        top: y - 5,
        width: 0,
        height: 0,
        borderLeft: `7px solid ${tint}`,
        borderTop: '5px solid transparent',
        borderBottom: '5px solid transparent',
        transform: `rotate(${deg}deg)`,
      }}
    />
  )
}

/** 一行小标签 */
function Notes({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 6,
        justifyContent: 'center',
        marginTop: 8,
        fontFamily: FONT,
      }}
    >
      {children}
    </div>
  )
}

/** 小方块：手势前后的状态对比 */
function Tile({
  x,
  y,
  w = 92,
  h = 56,
  label,
  tint = ios.blue,
  dashed = false,
  rotate = 0,
  scale = 1,
}: {
  x: number
  y: number
  w?: number
  h?: number
  label?: string
  tint?: string
  dashed?: boolean
  rotate?: number
  scale?: number
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: 12,
        background: dashed ? 'transparent' : `color-mix(in srgb, ${tint} 14%, #fff)`,
        border: dashed
          ? `1.5px dashed color-mix(in srgb, ${tint} 55%, #fff)`
          : `1px solid color-mix(in srgb, ${tint} 30%, #fff)`,
        color: `color-mix(in srgb, ${tint} 80%, #000)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 12,
        fontWeight: 600,
        transform: `rotate(${rotate}deg) scale(${scale})`,
      }}
    >
      {label}
    </div>
  )
}

/* ── 可交互 demo ───────────────────────────────────── */

function TapDemo() {
  const [count, setCount] = useState(1)
  return (
    <div style={{ width: 360 }}>
      <Pad h={136}>
        <button
          type="button"
          onClick={() => setCount(count + 1)}
          style={{
            position: 'absolute',
            left: 14,
            right: 14,
            top: 14,
            height: 46,
            border: 0,
            borderRadius: 12,
            background: '#fff',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '0 12px',
            fontFamily: FONT,
            fontSize: 15,
            fontWeight: 500,
            color: ios.label,
            boxShadow: '0 0 0 1px rgba(0,0,0,0.06)',
            cursor: 'pointer',
          }}
        >
          <span
            style={{
              width: 20,
              height: 20,
              borderRadius: 999,
              background: ios.blue,
              color: '#fff',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <Check size={13} strokeWidth={3} />
          </span>
          已点按 {count} 次
          <span style={{ marginLeft: 'auto', display: 'flex' }}>
            <Code>onTapGesture</Code>
          </span>
        </button>
        <Path d="M92 104 L92 68" h={136} />
        <Head x={92} y={64} deg={-90} />
        <Finger x={92} y={104} label="接触 → 原地抬起" />
      </Pad>
      <Notes>
        <Pill tint={ios.blue}>抬起即触发</Pill>
        <Pill tint={ios.gray}>移出阈值 → 降级成 Drag</Pill>
      </Notes>
      <Caption>Tap gesture · 手指接触后原地抬起的最短手势（点一下试试）</Caption>
    </div>
  )
}

function SwipeActionDemo() {
  const [open, setOpen] = useState(true)
  return (
    <div style={{ width: 360 }}>
      <Pad h={128}>
        <div
          onClick={() => setOpen(!open)}
          style={{
            position: 'absolute',
            left: 14,
            top: 18,
            width: 300,
            height: 50,
            borderRadius: 12,
            overflow: 'hidden',
            background: '#fff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
            cursor: 'pointer',
          }}
        >
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 150, display: 'flex' }}>
            <div
              style={{
                flex: 1,
                background: ios.blue,
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              归档
            </div>
            <div
              style={{
                flex: 1,
                background: ios.red,
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              删除
            </div>
          </div>
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: 300,
              background: '#fff',
              transform: `translateX(${open ? -150 : 0}px)`,
              transition: 'transform .35s cubic-bezier(.2,.8,.2,1)',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '0 14px',
              fontSize: 15,
            }}
          >
            <Mail size={16} color={ios.blue} />
            会议纪要 · 周三
          </div>
        </div>
        <Path d="M120 96 L196 96" h={128} />
        <Head x={200} y={96} />
        <Finger x={104} y={96} label="横向滑动" />
      </Pad>
      <Notes>
        <Pill tint={ios.blue}>leading：右滑露出</Pill>
        <Pill tint={ios.red}>trailing：左滑露出</Pill>
        <Pill tint={ios.gray}>点一下切换</Pill>
      </Notes>
      <Caption>Swipe action · 列表行横向滑动后露出的行内动作区</Caption>
    </div>
  )
}

function ReorderDemo() {
  const [items, setItems] = useState(['常用功能', '通知', '隐私与安全性'])
  const [lifted, setLifted] = useState(1)
  const move = (i: number) => {
    if (i === 0) return
    const next = [...items]
    const [row] = next.splice(i, 1)
    next.splice(i - 1, 0, row)
    setItems(next)
    setLifted(i - 1)
  }
  return (
    <div style={{ width: 360 }}>
      <div
        style={{
          width: 300,
          margin: '0 auto',
          borderRadius: 12,
          background: '#fff',
          boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
          overflow: 'hidden',
          fontFamily: FONT,
        }}
      >
        {items.map((t, i) => (
          <div
            key={t}
            onClick={() => move(i)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              height: 44,
              padding: '0 12px',
              borderBottom: i < items.length - 1 ? `1px solid ${ios.gray5}` : undefined,
              background: i === lifted ? 'rgba(0,122,255,0.08)' : '#fff',
              transform: i === lifted ? 'scale(1.02)' : undefined,
              boxShadow: i === lifted ? '0 6px 16px -8px rgba(15,23,42,0.35)' : undefined,
              cursor: 'pointer',
            }}
          >
            <GripVertical size={16} color={ios.gray2} />
            <span style={{ fontSize: 15 }}>{t}</span>
            <span style={{ marginLeft: 'auto', fontSize: 11, color: ios.label2 }}>
              {i === lifted ? '抬起中' : ''}
            </span>
          </div>
        ))}
      </div>
      <Notes>
        <Pill tint={ios.blue}>按住 → 拖动</Pill>
        <Pill tint={ios.gray}>点一行上移</Pill>
      </Notes>
      <Caption>Drag to reorder · 编辑态下用拖拽手柄改变行顺序</Caption>
    </div>
  )
}

function RefreshDemo() {
  const [loading, setLoading] = useState(true)
  return (
    <div style={{ width: 360 }}>
      <div
        onClick={() => setLoading(!loading)}
        style={{
          position: 'relative',
          width: 300,
          margin: '0 auto',
          height: 132,
          borderRadius: 14,
          background: '#fff',
          boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
          overflow: 'hidden',
          fontFamily: FONT,
          cursor: 'pointer',
        }}
      >
        <div
          style={{
            height: loading ? 40 : 0,
            transition: 'height .3s var(--ease)',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <RefreshCw
            size={18}
            color={ios.gray}
            className={loading ? 'demo-loop-spin' : undefined}
          />
        </div>
        {['今日要闻', '订阅更新', '附近热点'].map((t, i) => (
          <div
            key={t}
            style={{
              display: 'flex',
              alignItems: 'center',
              height: 30,
              padding: '0 14px',
              fontSize: 14,
              borderTop: `1px solid ${ios.gray5}`,
              color: i === 0 ? ios.label : ios.label2,
            }}
          >
            {t}
          </div>
        ))}
      </div>
      <Notes>
        <Pill tint={ios.blue}>pulling 下拉中</Pill>
        <Pill tint={ios.green}>refreshing 刷新中</Pill>
        <Pill tint={ios.gray}>点一下切换</Pill>
      </Notes>
      <Caption>Pull to refresh · 列表顶部下拉触发重新加载（系统加载指示）</Caption>
    </div>
  )
}

function SelectionDemo() {
  const [picked, setPicked] = useState<number[]>([0, 3])
  const toggle = (i: number) =>
    setPicked(picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i])
  const tints = [ios.orange, ios.teal, ios.indigo, ios.pink, ios.green, ios.purple]
  return (
    <div style={{ width: 360 }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 8,
          width: 300,
          margin: '0 auto',
          fontFamily: FONT,
        }}
      >
        {tints.map((tint, i) => {
          const on = picked.includes(i)
          return (
            <div
              key={tint}
              onClick={() => toggle(i)}
              style={{
                position: 'relative',
                height: 54,
                borderRadius: 10,
                background: `linear-gradient(135deg, ${tint}, color-mix(in srgb, ${tint} 55%, #fff))`,
                cursor: 'pointer',
                transform: on ? 'scale(0.96)' : undefined,
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  right: 6,
                  bottom: 6,
                  width: 18,
                  height: 18,
                  borderRadius: 999,
                  background: on ? ios.blue : 'rgba(255,255,255,0.8)',
                  color: '#fff',
                  display: 'grid',
                  placeItems: 'center',
                  boxShadow: '0 0 0 1px rgba(0,0,0,0.08)',
                }}
              >
                {on ? <Check size={12} strokeWidth={3} /> : null}
              </span>
            </div>
          )
        })}
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          width: 300,
          margin: '8px auto 0',
          padding: '8px 12px',
          borderRadius: 12,
          background: 'rgba(250,250,252,0.92)',
          boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
          fontFamily: FONT,
          fontSize: 13,
        }}
      >
        已选择 {picked.length} 项
        <span style={{ marginLeft: 'auto', color: ios.blue, display: 'flex', gap: 12 }}>
          <Share size={16} />
          <Trash2 size={16} color={ios.red} />
        </span>
      </div>
      <Caption>Selection mode · 多选状态：行首勾选 + 底部带数量的操作栏</Caption>
    </div>
  )
}

function FocusDemo() {
  const [focus, setFocus] = useState<'a' | 'b'>('a')
  const field = (key: 'a' | 'b', label: string, value: string) => {
    const on = focus === key
    return (
      <div
        onClick={() => setFocus(key)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          height: 40,
          padding: '0 12px',
          borderRadius: 10,
          background: '#fff',
          boxShadow: on ? `0 0 0 2px ${ios.blue}` : '0 0 0 1px rgba(0,0,0,0.08)',
          fontSize: 15,
          cursor: 'pointer',
        }}
      >
        <span style={{ color: ios.label2, fontSize: 13 }}>{label}</span>
        <span>{value}</span>
        {on ? (
          <span
            className="demo-loop-caret"
            style={{ width: 2, height: 18, background: ios.blue, marginLeft: -4 }}
          />
        ) : null}
      </div>
    )
  }
  return (
    <div style={{ width: 360 }}>
      <div
        style={{
          display: 'grid',
          gap: 8,
          width: 300,
          margin: '0 auto',
          fontFamily: FONT,
        }}
      >
        {field('a', '账号', 'apple@example.com')}
        {field('b', '密码', '••••••••')}
      </div>
      <Notes>
        <Pill tint={ios.blue}>focused 焦点环 + 键盘</Pill>
        <Pill tint={ios.gray}>点字段切换焦点</Pill>
      </Notes>
      <Caption>Focus state · 输入焦点落在哪个控件上（@FocusState / first responder）</Caption>
    </div>
  )
}

export const demos = {
  'tap-gesture': () => <TapDemo />,
  'long-press': () => (
    <div style={{ width: 360 }}>
      <Pad h={172}>
        <div
          style={{
            position: 'absolute',
            left: 14,
            top: 16,
            width: 132,
            height: 98,
            borderRadius: 14,
            background: 'linear-gradient(135deg, #FFB340, #FF5E3A)',
            display: 'grid',
            placeItems: 'center',
            color: '#fff',
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          照片
        </div>
        <svg
          width={58}
          height={58}
          viewBox="0 0 58 58"
          style={{ position: 'absolute', left: 51, top: 36 }}
        >
          <circle
            cx={29}
            cy={29}
            r={24}
            fill="none"
            stroke={ios.blue}
            strokeWidth={3}
            strokeDasharray="150"
            transform="rotate(-90 29 29)"
          />
        </svg>
        <Finger x={80} y={65} label="按住 0.5s" />
        <div style={{ position: 'absolute', left: 164, top: 14 }}>
          <Menu
            w={150}
            items={[
              { label: '拷贝', icon: Copy },
              { label: '分享', icon: Share },
              { label: '删除', icon: Trash2, destructive: true, dividerBefore: true },
            ]}
          />
        </div>
      </Pad>
      <Notes>
        <Pill tint={ios.blue}>minimumDuration</Pill>
        <Pill tint={ios.gray}>到时长 → recognized</Pill>
      </Notes>
      <Caption>Long press gesture · 按住超过设定时长才触发，这里呼出 Context menu</Caption>
    </div>
  ),
  'drag-gesture': () => (
    <div style={{ width: 360 }}>
      <Pad h={132}>
        <Tile x={196} y={30} w={100} h={60} label="吸附位" dashed />
        <Tile x={36} y={30} w={100} h={60} label="卡片" />
        <Path d="M140 60 L190 60" h={132} />
        <Head x={194} y={60} />
        <Finger x={92} y={66} label="跟手 · translation" />
      </Pad>
      <Notes>
        <Pill tint={ios.blue}>began → changed</Pill>
        <Pill tint={ios.green}>ended → 弹簧回弹</Pill>
      </Notes>
      <Caption>Drag gesture · 全程跟手并持续回报位移（UIKit 里叫 pan）</Caption>
    </div>
  ),
  'pinch-gesture': () => (
    <div style={{ width: 360 }}>
      <Pad h={140}>
        <Tile x={48} y={42} w={64} h={48} label="1.0x" />
        <Finger x={68} y={66} />
        <Finger x={92} y={66} />
        <Tile x={190} y={24} w={100} h={76} label="1.6x" />
        <Path d="M214 108 L182 108" h={140} />
        <Head x={178} y={108} deg={180} />
        <Path d="M266 108 L298 108" h={140} />
        <Head x={302} y={108} />
        <Finger x={212} y={66} />
        <Finger x={268} y={66} />
        <span
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 6,
            textAlign: 'center',
            fontSize: 10,
            color: ios.label2,
          }}
        >
          两指分开 → scale 连续变化
        </span>
      </Pad>
      <Caption>Pinch gesture · 两指相对靠拢 / 分开，回报连续比例（UIPinchGestureRecognizer）</Caption>
    </div>
  ),
  'rotation-gesture': () => (
    <div style={{ width: 360 }}>
      <Pad h={140}>
        <Tile x={44} y={40} w={76} h={56} label="0°" />
        <Tile x={200} y={40} w={76} h={56} label="25°" rotate={25} />
        <Path d="M150 40 A44 44 0 0 1 186 78" h={140} />
        <Head x={188} y={82} deg={70} />
        <Finger x={212} y={48} />
        <Finger x={266} y={96} />
        <span
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 6,
            textAlign: 'center',
            fontSize: 10,
            color: ios.label2,
          }}
        >
          两指绕中心转动 → rotation（弧度）
        </span>
      </Pad>
      <Caption>Rotation gesture · 两指相对转动，回报连续角度；常与捏合同时成立</Caption>
    </div>
  ),
  'magnify-gesture': () => (
    <div style={{ width: 360 }}>
      <Pad h={150}>
        <div
          style={{
            position: 'absolute',
            left: 12,
            top: 12,
            width: 146,
            padding: '8px 10px',
            borderRadius: 12,
            background: '#fff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
            fontSize: 11,
            lineHeight: '17px',
          }}
        >
          <div style={{ fontWeight: 600, color: ios.label }}>HIG / UIKit</div>
          <div style={{ color: ios.label2 }}>pinch</div>
          <Code>scale</Code>
        </div>
        <div
          style={{
            position: 'absolute',
            left: 170,
            top: 12,
            width: 146,
            padding: '8px 10px',
            borderRadius: 12,
            background: '#fff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
            fontSize: 11,
            lineHeight: '17px',
          }}
        >
          <div style={{ fontWeight: 600, color: ios.label }}>SwiftUI</div>
          <div style={{ color: ios.label2 }}>MagnifyGesture</div>
          <Code>magnification</Code>
        </div>
        <Tile x={134} y={82} w={60} h={44} label="1.0x" />
        <Path d="M198 104 L224 104" h={150} />
        <Head x={228} y={104} />
        <Tile x={234} y={76} w={72} h={56} label="1.5x" />
      </Pad>
      <Caption>Magnify gesture · SwiftUI 对双指捏合缩放的命名，回报 magnification</Caption>
    </div>
  ),
  'gesture-recognizer': () => (
    <div style={{ width: 360 }}>
      <Pad h={150}>
        <div
          style={{
            position: 'absolute',
            left: 12,
            right: 12,
            top: 12,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: 11,
            color: ios.label2,
          }}
        >
          <span>触摸序列</span>
          <Code>UIGestureRecognizer.state</Code>
        </div>
        <Path d="M28 62 L296 62" h={150} />
        <Head x={300} y={62} />
        <Finger x={40} y={62} />
        {[
          { name: 'possible', x: 70, on: false },
          { name: 'began', x: 124, on: false },
          { name: 'changed', x: 178, on: false },
          { name: 'ended', x: 238, on: true },
        ].map((s) => (
          <div
            key={s.name}
            style={{
              position: 'absolute',
              left: s.x,
              top: 84,
              padding: '3px 7px',
              borderRadius: 999,
              fontSize: 10,
              fontWeight: 600,
              background: s.on ? ios.blue : 'rgba(60,60,67,0.1)',
              color: s.on ? '#fff' : ios.label2,
            }}
          >
            {s.name}
          </div>
        ))}
        <div
          style={{
            position: 'absolute',
            left: 70,
            top: 116,
            padding: '3px 7px',
            borderRadius: 999,
            fontSize: 10,
            fontWeight: 600,
            color: ios.red,
            border: `1px solid ${ios.red}`,
          }}
        >
          cancelled / failed
        </div>
        <Path d="M96 102 L96 114" h={150} tint={ios.red} />
      </Pad>
      <Caption>Gesture recognizer · 把触摸序列翻译成「手势成立 / 失败」的状态机</Caption>
    </div>
  ),
  'simultaneous-gesture': () => (
    <div style={{ width: 360 }}>
      <Pad h={150}>
        <Tile x={34} y={40} w={72} h={54} label="缩放 + 旋转" rotate={18} scale={1.12} />
        <div
          style={{
            position: 'absolute',
            left: 136,
            top: 22,
            display: 'grid',
            gap: 8,
            fontSize: 11,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Pill tint={ios.green} solid>同时成立</Pill>
            <span style={{ color: ios.label2 }}>捏合 + 旋转 + 拖拽</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Pill tint={ios.gray}>默认互斥</Pill>
            <span style={{ color: ios.label2 }}>只识别一个</span>
          </div>
          <Code>.simultaneousGesture(_:)</Code>
        </div>
        <Finger x={46} y={48} />
        <Finger x={98} y={94} />
      </Pad>
      <Caption>Simultaneous gesture · 让两个手势在同一时刻都成立，而不是互相抢先</Caption>
    </div>
  ),
  'gesture-priority': () => (
    <div style={{ width: 360 }}>
      <Pad h={150}>
        <div
          style={{
            position: 'absolute',
            left: 16,
            top: 22,
            width: 140,
            height: 100,
            borderRadius: 14,
            background: '#fff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.06)',
            fontSize: 10,
            color: ios.label2,
            padding: '6px 8px',
          }}
        >
          父视图 · 拖拽
        </div>
        <div
          style={{
            position: 'absolute',
            left: 62,
            top: 62,
            width: 78,
            height: 34,
            borderRadius: 999,
            background: ios.blue,
            color: '#fff',
            display: 'grid',
            placeItems: 'center',
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          按钮 · 点击
        </div>
        <Finger x={100} y={82} />
        <div
          style={{
            position: 'absolute',
            left: 176,
            top: 26,
            display: 'grid',
            gap: 10,
            fontSize: 11,
            lineHeight: '15px',
          }}
        >
          <div>
            <div style={{ fontWeight: 600, color: ios.label }}>默认：就近优先</div>
            <div style={{ color: ios.label2 }}>按钮的点击赢</div>
          </div>
          <div>
            <div style={{ fontWeight: 600, color: ios.label }}>highPriorityGesture</div>
            <div style={{ color: ios.label2 }}>父视图的拖拽抢先</div>
          </div>
        </div>
      </Pad>
      <Caption>Gesture priority · 多个手势竞争时谁先成立（默认离手指最近的视图优先）</Caption>
    </div>
  ),
  'pointer-hover': () => (
    <div style={{ width: 360 }}>
      <Pad h={136}>
        {[
          { name: '普通', x: 26, bg: 'transparent', shadow: 'none', tint: ios.label, scale: 1 },
          { name: 'lift 抬起', x: 124, bg: '#fff', shadow: '0 8px 18px -8px rgba(15,23,42,.4)', tint: ios.blue, scale: 1.12 },
          { name: 'highlight', x: 222, bg: 'rgba(0,122,255,0.14)', shadow: 'none', tint: ios.blue, scale: 1 },
        ].map((b) => (
          <div
            key={b.name}
            style={{
              position: 'absolute',
              left: b.x,
              top: 28,
              width: 80,
              display: 'grid',
              justifyItems: 'center',
              gap: 8,
              fontSize: 11,
              color: ios.label2,
            }}
          >
            <span
              style={{
                width: 44,
                height: 44,
                borderRadius: 999,
                background: b.bg,
                boxShadow: b.shadow,
                color: b.tint,
                display: 'grid',
                placeItems: 'center',
                transform: `scale(${b.scale})`,
              }}
            >
              <Bell size={20} />
            </span>
            {b.name}
          </div>
        ))}
        <div style={{ position: 'absolute', left: 176, top: 76, color: ios.label }}>
          <MousePointer2 size={18} />
        </div>
      </Pad>
      <Notes>
        <Pill tint={ios.blue}>lift</Pill>
        <Pill tint={ios.indigo}>highlight</Pill>
        <Pill tint={ios.gray}>触屏没有悬停，只有 pressed</Pill>
      </Notes>
      <Caption>Pointer hover · 指针停在控件上时的悬停反馈（iPadOS / macOS）</Caption>
    </div>
  ),
  'pencil-input': () => (
    <div style={{ width: 360 }}>
      <Pad h={140}>
        <svg width={328} height={140} viewBox="0 0 328 140" style={{ position: 'absolute', left: 0, top: 0 }}>
          <path
            d="M24 96 C60 40, 96 40, 120 80 S180 110, 216 60 S272 40, 300 70"
            fill="none"
            stroke={ios.label}
            strokeLinecap="round"
            strokeWidth={3}
          />
          <path
            d="M24 96 C60 40, 96 40, 120 80 S180 110, 216 60 S272 40, 300 70"
            fill="none"
            stroke={ios.blue}
            strokeLinecap="round"
            strokeWidth={11}
            opacity={0.22}
          />
        </svg>
        <Finger x={218} y={58} tint={ios.gray} label="force 压力 → 线宽" />
        <div style={{ position: 'absolute', left: 12, top: 10, display: 'flex', gap: 6 }}>
          <Pill tint={ios.blue}>force</Pill>
          <Pill tint={ios.indigo}>altitudeAngle</Pill>
        </div>
        <div
          style={{
            position: 'absolute',
            left: 14,
            right: 14,
            bottom: 8,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 11,
            color: ios.label2,
          }}
        >
          <Pencil size={13} color={ios.blue} />
          笔身双击：<Code>UIPencilInteraction</Code>
          <Eraser size={13} />
        </div>
      </Pad>
      <Caption>Pencil input · 压力、倾斜与笔身双击；线宽由 force 决定</Caption>
    </div>
  ),
  'swipe-action': () => <SwipeActionDemo />,
  'swipe-to-delete': () => (
    <div style={{ width: 360 }}>
      <Pad h={128}>
        <div
          style={{
            position: 'absolute',
            left: 14,
            top: 18,
            width: 300,
            height: 50,
            borderRadius: 12,
            overflow: 'hidden',
            background: '#fff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
            fontFamily: FONT,
          }}
        >
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              bottom: 0,
              width: 96,
              background: ios.red,
              color: '#fff',
              display: 'grid',
              placeItems: 'center',
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            删除
          </div>
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: 300,
              background: '#fff',
              transform: 'translateX(-96px)',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '0 14px',
              fontSize: 15,
            }}
          >
            <Mail size={16} color={ios.blue} />
            周报 · 待发
          </div>
        </div>
        <Path d="M118 96 L204 96" h={128} tint={ios.red} />
        <Head x={208} y={96} tint={ios.red} />
        <Finger x={102} y={96} label="继续滑到底" tint={ios.red} />
      </Pad>
      <Notes>
        <Pill tint={ios.red}>destructive</Pill>
        <Pill tint={ios.gray}>full swipe 直接删除</Pill>
        <Pill tint={ios.blue}>可撤销时再开</Pill>
      </Notes>
      <Caption>Swipe to delete · 侧滑动作里 trailing + destructive 的那一种</Caption>
    </div>
  ),
  'drag-to-reorder': () => <ReorderDemo />,
  'pull-to-refresh': () => <RefreshDemo />,
  'swipe-back': () => (
    <div style={{ width: 360 }}>
      <Screen w={328} radius={18} style={{ margin: '0 auto' }}>
        <NavBar
          title="详情"
          leading={<span style={{ fontSize: 15, color: ios.blue }}>‹ 返回</span>}
        />
        <div style={{ padding: '10px 14px 16px', display: 'grid', gap: 8 }}>
          <div style={{ height: 44, borderRadius: 10, background: ios.gray6 }} />
          <div style={{ height: 44, borderRadius: 10, background: ios.gray6 }} />
        </div>
      </Screen>
      <div style={{ position: 'relative', height: 34, width: 328, margin: '4px auto 0' }}>
        <Path d="M16 16 L96 16" h={34} />
        <Head x={100} y={16} />
        <Finger x={20} y={16} label="左边缘右滑" />
      </div>
      <Notes>
        <Pill tint={ios.blue}>interactivePopGestureRecognizer</Pill>
        <Pill tint={ios.gray}>松手可取消</Pill>
      </Notes>
      <Caption>Swipe back · 导航栈自带的边缘返回手势（自定义返回按钮会弄丢它）</Caption>
    </div>
  ),
  'scroll-edge-interaction': () => (
    <div style={{ width: 360 }}>
      <Screen w={328} radius={18} style={{ margin: '0 auto' }}>
        <NavBar title="首页" mode="inline" glass divider />
        <div style={{ position: 'relative', height: 92, overflow: 'hidden' }}>
          {['今日', '关注', '推荐', '附近'].map((t, i) => (
            <div
              key={t}
              style={{
                height: 40,
                padding: '0 14px',
                display: 'flex',
                alignItems: 'center',
                fontSize: 15,
                borderBottom: `1px solid ${ios.gray5}`,
                opacity: i === 0 ? 0.45 : 1,
              }}
            >
              {t}
            </div>
          ))}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 0,
              height: 26,
              background: 'linear-gradient(180deg, rgba(255,255,255,0.95), rgba(255,255,255,0))',
            }}
          />
        </div>
      </Screen>
      <Notes>
        <Pill tint={ios.blue}>soft 渐隐</Pill>
        <Pill tint={ios.indigo}>hard 截断 + 分隔线</Pill>
        <Pill tint={ios.gray}>bounce 回弹</Pill>
      </Notes>
      <Caption>Scroll edge interaction · 内容滚到栏下时的过渡与回弹</Caption>
    </div>
  ),
  'edit-mode': () => (
    <div style={{ width: 360 }}>
      <div
        style={{
          width: 300,
          margin: '0 auto',
          borderRadius: 14,
          background: '#fff',
          boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
          overflow: 'hidden',
          fontFamily: FONT,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            height: 38,
            padding: '0 12px',
            borderBottom: `1px solid ${ios.gray5}`,
            fontSize: 13,
          }}
        >
          编辑态
          <span style={{ marginLeft: 'auto', color: ios.blue, fontWeight: 600 }}>完成</span>
        </div>
        {['张三', '李四', '王五'].map((t, i) => (
          <div
            key={t}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              height: 40,
              padding: '0 12px',
              borderBottom: i < 2 ? `1px solid ${ios.gray5}` : undefined,
              fontSize: 15,
            }}
          >
            <span
              style={{
                width: 20,
                height: 20,
                borderRadius: 999,
                border: `1.5px solid ${i === 0 ? ios.blue : ios.gray3}`,
                background: i === 0 ? ios.blue : 'transparent',
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              {i === 0 ? <Check size={12} strokeWidth={3} /> : null}
            </span>
            {t}
            <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Minus size={16} color={ios.red} />
              <GripVertical size={16} color={ios.gray2} />
            </span>
          </div>
        ))}
      </div>
      <Notes>
        <Pill tint={ios.blue}>多选圆圈</Pill>
        <Pill tint={ios.red}>删除</Pill>
        <Pill tint={ios.gray}>重排手柄</Pill>
      </Notes>
      <Caption>Edit mode · 列表整体切到可编辑状态（setEditing / EditMode.active）</Caption>
    </div>
  ),
  'selection-mode': () => <SelectionDemo />,
  'drag-and-drop': () => (
    <div style={{ width: 360 }}>
      <Pad h={150}>
        <div
          style={{
            position: 'absolute',
            left: 18,
            top: 26,
            display: 'grid',
            gap: 8,
          }}
        >
          {[
            { c: '#FFB340', lift: false },
            { c: '#30B0C7', lift: true },
            { c: '#AF52DE', lift: false },
          ].map((it, i) => (
            <div
              key={i}
              style={{
                width: 48,
                height: 30,
                borderRadius: 8,
                background: it.c,
                transform: it.lift ? 'translate(30px, 4px) scale(1.08) rotate(-4deg)' : undefined,
                boxShadow: it.lift ? '0 10px 20px -8px rgba(15,23,42,0.5)' : undefined,
              }}
            />
          ))}
        </div>
        <Path d="M96 58 L196 58" h={150} />
        <Head x={200} y={58} />
        <Finger x={112} y={62} label="拿起 → 拖动" />
        <div
          style={{
            position: 'absolute',
            left: 208,
            top: 30,
            width: 100,
            height: 80,
            borderRadius: 14,
            border: `2px dashed ${ios.blue}`,
            background: 'rgba(0,122,255,0.08)',
            display: 'grid',
            placeItems: 'center',
            color: ios.blue,
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          <Folder size={22} />
          放下
        </div>
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 8,
            textAlign: 'center',
            fontSize: 10,
            color: ios.label2,
          }}
        >
          悬停时目标高亮 · 数据走 Transferable / NSItemProvider
        </div>
      </Pad>
      <Caption>Drag and drop · 拿起、悬停高亮、放下三个阶段，可跨 App</Caption>
    </div>
  ),
  'context-menu-preview': () => (
    <div style={{ width: 360 }}>
      <Pad h={168}>
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 24,
            width: 96,
            height: 96,
            borderRadius: 16,
            background: 'linear-gradient(135deg, #5E5CE6, #BF5AF2)',
            display: 'grid',
            placeItems: 'center',
            color: '#fff',
            fontSize: 11,
            fontWeight: 600,
            boxShadow: '0 12px 24px -12px rgba(15,23,42,0.5)',
          }}
        >
          预览
        </div>
        <div style={{ position: 'absolute', left: 136, top: 16 }}>
          <Menu
            w={172}
            items={[
              { label: '拷贝', icon: Copy },
              { label: '分享', icon: Share },
              { label: '删除', icon: Trash2, destructive: true, dividerBefore: true },
            ]}
          />
        </div>
        <Finger x={70} y={118} label="长按内容对象" />
      </Pad>
      <Notes>
        <Pill tint={ios.blue}>rich 带预览</Pill>
        <Pill tint={ios.gray}>compact 仅菜单</Pill>
      </Notes>
      <Caption>Context menu preview · 长按内容对象呼出的菜单，可带 rich 预览</Caption>
    </div>
  ),
  'haptic-feedback': () => (
    <div style={{ width: 360 }}>
      <div
        style={{
          width: 320,
          margin: '0 auto',
          display: 'grid',
          gap: 8,
          fontFamily: FONT,
        }}
      >
        {[
          {
            name: 'impact',
            zh: '碰撞',
            api: 'UIImpactFeedbackGenerator',
            use: '按钮按下 · 卡片落位',
            tint: ios.blue,
            peaks: [70, 70],
          },
          {
            name: 'notification',
            zh: '通知',
            api: 'UINotificationFeedbackGenerator',
            use: '成功 / 警告 / 错误',
            tint: ios.green,
            peaks: [36, 96, 36],
          },
          {
            name: 'selection',
            zh: '选择',
            api: 'UISelectionFeedbackGenerator',
            use: 'Picker · Segmented 换项',
            tint: ios.indigo,
            peaks: [30],
          },
        ].map((h) => (
          <div
            key={h.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 10px',
              borderRadius: 12,
              background: '#fff',
              boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
            }}
          >
            <svg width={92} height={36} viewBox="0 0 92 36">
              <line x1={0} y1={18} x2={92} y2={18} stroke={ios.gray4} strokeWidth={1} />
              {h.peaks.map((p, i) => (
                <rect
                  key={i}
                  x={10 + i * 26}
                  y={18 - p / 2}
                  width={12}
                  height={p}
                  rx={3}
                  fill={h.tint}
                />
              ))}
            </svg>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>
                {h.name} · {h.zh}
              </div>
              <div style={{ fontSize: 11, color: ios.label2 }}>{h.use}</div>
            </div>
          </div>
        ))}
      </div>
      <Notes>
        <Pill tint={ios.gray}>Taptic Engine 波形示意</Pill>
      </Notes>
      <Caption>Haptic feedback · 三类预置反馈的波形与适用场景</Caption>
    </div>
  ),
  'haptic-engine': () => (
    <div style={{ width: 360 }}>
      <Pad h={146}>
        <div style={{ position: 'absolute', left: 12, top: 10, fontSize: 11, color: ios.label2 }}>
          CHHapticEngine · 自定义图案
        </div>
        <svg width={304} height={70} viewBox="0 0 304 70" style={{ position: 'absolute', left: 12, top: 28 }}>
          <line x1={0} y1={40} x2={304} y2={40} stroke={ios.gray4} strokeWidth={1} />
          <rect x={14} y={30} width={10} height={20} rx={3} fill={ios.blue} />
          <path
            d="M44 40 C70 40, 80 6, 110 6 S150 40, 176 40"
            fill="none"
            stroke={ios.blue}
            strokeWidth={3}
            strokeLinecap="round"
          />
          <rect x={190} y={8} width={12} height={64} rx={3} fill={ios.blue} />
        </svg>
        <div style={{ position: 'absolute', left: 12, top: 100, fontSize: 10, color: ios.label2 }}>
          transient · continuous（带包络） · transient
        </div>
        <div style={{ position: 'absolute', left: 12, bottom: 10, display: 'flex', gap: 6 }}>
          <Pill tint={ios.blue}>CHHapticEvent</Pill>
          <Pill tint={ios.indigo}>CHHapticParameterCurve</Pill>
        </div>
      </Pad>
      <Caption>Haptic engine · 用 transient / continuous 事件和包络拼出自定义触觉</Caption>
    </div>
  ),
  'keyboard-shortcut': () => (
    <div style={{ width: 360 }}>
      <div
        style={{
          width: 280,
          margin: '0 auto',
          borderRadius: 14,
          background: 'rgba(250,250,252,0.92)',
          boxShadow: '0 18px 44px -14px rgba(15,23,42,0.35), 0 0 0 1px rgba(0,0,0,0.05)',
          padding: 5,
          fontFamily: FONT,
        }}
      >
        {[
          { label: '新建', keys: '⌘ N' },
          { label: '搜索', keys: '⌘ F' },
          { label: '导出', keys: '⇧ ⌘ E' },
        ].map((it) => (
          <div
            key={it.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '8px 10px',
              borderRadius: 8,
              fontSize: 15,
            }}
          >
            <span style={{ flex: 1 }}>{it.label}</span>
            <span style={{ display: 'flex', gap: 4 }}>
              {it.keys.split(' ').map((k) => (
                <span
                  key={k}
                  style={{
                    minWidth: 22,
                    height: 22,
                    padding: '0 5px',
                    borderRadius: 6,
                    background: 'rgba(60,60,67,0.1)',
                    boxShadow: 'inset 0 -1px 0 rgba(0,0,0,0.12)',
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: 12,
                    fontWeight: 600,
                    color: ios.label2,
                  }}
                >
                  {k}
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>
      <Notes>
        <Pill tint={ios.blue}>.keyboardShortcut</Pill>
        <Pill tint={ios.gray}>UIKeyCommand</Pill>
      </Notes>
      <Caption>Keyboard shortcut · 菜单与工具栏自动显示组合键（iPad / Mac）</Caption>
    </div>
  ),
  'focus-state': () => <FocusDemo />,
  'shake-to-undo': () => (
    <div style={{ width: 360 }}>
      <Pad h={128}>
        <div
          style={{
            position: 'absolute',
            left: 84,
            top: 14,
            width: 160,
            height: 92,
            borderRadius: 22,
            border: `2px solid ${ios.gray3}`,
            background: '#fff',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: ios.label2, fontSize: 12 }}>
            <X size={14} color={ios.red} />
            已删除 1 条
          </div>
        </div>
        <Path d="M62 30 A46 46 0 0 0 62 92" h={128} />
        <Head x={62} y={96} deg={100} />
        <Path d="M266 30 A46 46 0 0 1 266 92" h={128} />
        <Head x={266} y={96} deg={80} />
        <div
          className="demo-loop-float"
          style={{
            position: 'absolute',
            left: 96,
            top: 108,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '5px 10px',
            borderRadius: 999,
            background: 'rgba(250,250,252,0.95)',
            boxShadow: '0 8px 20px -10px rgba(15,23,42,0.4), 0 0 0 1px rgba(0,0,0,0.05)',
            fontSize: 12,
          }}
        >
          <Undo2 size={13} color={ios.blue} />
          撤销
        </div>
      </Pad>
      <Notes>
        <Pill tint={ios.blue}>motionShake</Pill>
        <Pill tint={ios.gray}>UndoManager</Pill>
      </Notes>
      <Caption>Shake to undo · 摇动设备触发系统撤销提示（仍要有可见入口）</Caption>
    </div>
  ),
  'share-sheet-action': () => (
    <div style={{ width: 360 }}>
      <div
        style={{
          width: 300,
          margin: '0 auto',
          borderRadius: 18,
          background: 'rgba(250,250,252,0.94)',
          boxShadow: '0 18px 44px -14px rgba(15,23,42,0.35), 0 0 0 1px rgba(0,0,0,0.05)',
          padding: '12px 12px 6px',
          fontFamily: FONT,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingBottom: 10 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              background: 'linear-gradient(135deg, #5E5CE6, #BF5AF2)',
            }}
          />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>iOS 27 组件词典</div>
            <div style={{ fontSize: 12, color: ios.label2 }}>developer.apple.com</div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-around', paddingBottom: 10 }}>
          {[
            { icon: MessageCircle, tint: ios.green, label: '信息' },
            { icon: Mail, tint: ios.blue, label: '邮件' },
            { icon: Archive, tint: ios.orange, label: '备忘录' },
            { icon: Wifi, tint: ios.indigo, label: '隔空投送' },
          ].map((a) => {
            const Icon = a.icon
            return (
              <div key={a.label} style={{ display: 'grid', justifyItems: 'center', gap: 4 }}>
                <span
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: a.tint,
                    color: '#fff',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <Icon size={20} />
                </span>
                <span style={{ fontSize: 10, color: ios.label2 }}>{a.label}</span>
              </div>
            )
          })}
        </div>
        <div style={{ borderTop: `1px solid ${ios.sep}`, padding: '8px 4px', fontSize: 14, display: 'grid', gap: 8 }}>
          <div>拷贝链接</div>
          <div style={{ color: ios.red }}>添加到个人收藏</div>
        </div>
      </div>
      <Notes>
        <Pill tint={ios.blue}>UIActivityViewController</Pill>
        <Pill tint={ios.gray}>ShareLink</Pill>
      </Notes>
      <Caption>Share sheet（Activity view）· 把内容交给别的 App 的系统面板</Caption>
    </div>
  ),
  'accessibility-label': () => (
    <div style={{ width: 360 }}>
      <Pad h={150}>
        <div
          style={{
            position: 'absolute',
            left: 12,
            right: 12,
            top: 12,
            height: 40,
            borderRadius: 10,
            background: '#fff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '0 10px',
          }}
        >
          <span
            style={{
              width: 30,
              height: 30,
              borderRadius: 999,
              background: 'rgba(60,60,67,0.1)',
              display: 'grid',
              placeItems: 'center',
              color: ios.label,
            }}
          >
            <X size={15} />
          </span>
          <span style={{ fontSize: 11, color: ios.label2 }}>无 label</span>
          <span style={{ marginLeft: 'auto', fontSize: 13, color: ios.red }}>VoiceOver：「按钮」</span>
        </div>
        <div
          style={{
            position: 'absolute',
            left: 12,
            right: 12,
            top: 62,
            height: 40,
            borderRadius: 10,
            background: '#fff',
            boxShadow: `0 0 0 2px ${ios.blue}`,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '0 10px',
          }}
        >
          <span
            style={{
              width: 30,
              height: 30,
              borderRadius: 999,
              background: 'rgba(0,122,255,0.14)',
              display: 'grid',
              placeItems: 'center',
              color: ios.blue,
            }}
          >
            <X size={15} />
          </span>
          <span style={{ fontSize: 11, color: ios.label2 }}>有 label</span>
          <span style={{ marginLeft: 'auto', fontSize: 13, color: ios.blue, fontWeight: 600 }}>
            「关闭」
          </span>
        </div>
        <div style={{ position: 'absolute', left: 12, top: 112, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <Pill tint={ios.blue}>label 名称</Pill>
          <Pill tint={ios.indigo}>value 当前值</Pill>
          <Pill tint={ios.gray}>hint 操作提示</Pill>
        </div>
      </Pad>
      <Caption>Accessibility label · 图标按钮必须补上可朗读名称</Caption>
    </div>
  ),
  'dynamic-type': () => (
    <div style={{ width: 360 }}>
      <div
        style={{
          width: 300,
          margin: '0 auto',
          display: 'grid',
          gap: 8,
          fontFamily: FONT,
        }}
      >
        {[
          { size: 'Large（默认）', fs: 17, lh: 22, rows: 1 },
          { size: 'xxxLarge', fs: 26, lh: 32, rows: 2 },
          { size: 'accessibility', fs: 34, lh: 40, rows: 3 },
        ].map((s) => (
          <div
            key={s.size}
            style={{
              padding: '8px 12px',
              borderRadius: 12,
              background: '#fff',
              boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
            }}
          >
            <div style={{ fontSize: 10, color: ios.label2, marginBottom: 2 }}>{s.size}</div>
            <div style={{ fontSize: s.fs, lineHeight: `${s.lh}px`, fontWeight: 600 }}>设置</div>
            <div
              style={{
                fontSize: Math.max(11, s.fs - 5),
                lineHeight: `${Math.max(15, s.lh - 6)}px`,
                color: ios.label2,
                display: '-webkit-box',
                WebkitLineClamp: s.rows,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              跟随系统文字大小缩放，行数放开
            </div>
          </div>
        ))}
      </div>
      <Caption>Dynamic Type · 文字与布局跟随系统「文字大小」档位</Caption>
    </div>
  ),
  'reduce-motion': () => (
    <div style={{ width: 360 }}>
      <div
        style={{
          width: 320,
          margin: '0 auto',
          display: 'grid',
          gap: 8,
          fontFamily: FONT,
        }}
      >
        {[
          { name: '关闭', rows: [['push 推入', '位移'], ['sheet 弹出', '缩放'], ['视差', '多层位移']] },
          { name: '开启', rows: [['push 推入', '淡入淡出'], ['sheet 弹出', '淡入淡出'], ['视差', '去掉']] },
        ].map((col, i) => (
          <div
            key={col.name}
            style={{
              borderRadius: 12,
              background: '#fff',
              boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                padding: '6px 10px',
                fontSize: 12,
                fontWeight: 600,
                background: i === 0 ? ios.gray6 : 'rgba(52,199,89,0.14)',
                color: i === 0 ? ios.label2 : ios.green,
              }}
            >
              减少动态效果 · {col.name}
            </div>
            {col.rows.map((r, j) => (
              <div
                key={r[0]}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '6px 10px',
                  fontSize: 12,
                  borderTop: j > 0 ? `1px solid ${ios.gray5}` : undefined,
                }}
              >
                <span>{r[0]}</span>
                <span style={{ color: i === 0 ? ios.label2 : ios.green, fontWeight: 600 }}>{r[1]}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <Caption>Reduce Motion · 开启后把位移 / 缩放 / 视差换成淡入淡出</Caption>
    </div>
  ),
} as const
