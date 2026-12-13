/**
 * 动画与过渡分类的 demo。每个词条一个 key，与 data/entries/animation.ts 的 entry.demo 对应。
 * 统一用 kit.tsx 的积木拼，设计宽度 360px；只用 anim.css 里已有的 demo-in-* / demo-loop-* 类。
 */
import { useState } from 'react'
import { ArrowRight, Bell, Check, Star } from 'lucide-react'
import { Caption, Code, FONT, Pill, ios } from './kit'

/* ── 小积木 ─────────────────────────────────────────── */

function Wrap({ children }: { children: React.ReactNode }) {
  return <div style={{ width: 360 }}>{children}</div>
}

/** 动画舞台：浅灰圆角底，坐标以它为基准 */
function Stage({
  children,
  h = 130,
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

/** 绝对定位的小方块：动画前后的状态对比 */
function Box({
  x,
  y,
  w = 56,
  h = 40,
  label,
  tint = ios.blue,
  dashed = false,
  opacity = 1,
  scale = 1,
  rotate = 0,
}: {
  x: number
  y: number
  w?: number
  h?: number
  label?: string
  tint?: string
  dashed?: boolean
  opacity?: number
  scale?: number
  rotate?: number
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: 10,
        background: dashed ? 'transparent' : `color-mix(in srgb, ${tint} 16%, #fff)`,
        border: dashed
          ? `1.5px dashed color-mix(in srgb, ${tint} 55%, #fff)`
          : `1px solid color-mix(in srgb, ${tint} 32%, #fff)`,
        color: `color-mix(in srgb, ${tint} 82%, #000)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 11,
        fontWeight: 600,
        opacity,
        transform: `rotate(${rotate}deg) scale(${scale})`,
      }}
    >
      {label}
    </div>
  )
}

/** 箭头：从 (x, y) 出发，默认朝右，deg 旋转 */
function Arrow({
  x,
  y,
  len = 56,
  deg = 0,
  tint = ios.blue,
  dash = false,
  label,
}: {
  x: number
  y: number
  len?: number
  deg?: number
  tint?: string
  dash?: boolean
  label?: string
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: len,
        height: 10,
        transform: `rotate(${deg}deg)`,
        transformOrigin: '0 50%',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 4,
          width: len - 6,
          height: 0,
          borderTop: `2px ${dash ? 'dashed' : 'solid'} ${tint}`,
        }}
      />
      <span
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          width: 0,
          height: 0,
          borderLeft: `7px solid ${tint}`,
          borderTop: '5px solid transparent',
          borderBottom: '5px solid transparent',
        }}
      />
      {label ? (
        <span
          style={{
            position: 'absolute',
            left: -10,
            top: -15,
            width: len + 20,
            textAlign: 'center',
            fontSize: 10,
            color: ios.label2,
            transform: `rotate(${-deg}deg)`,
          }}
        >
          {label}
        </span>
      ) : null}
    </div>
  )
}

/** 曲线小图：白底圆角 + 若干条路径 */
function Chart({
  w = 120,
  h = 62,
  paths,
  dots,
}: {
  w?: number
  h?: number
  paths: { d: string; tint?: string; dash?: boolean; width?: number }[]
  dots?: { x: number; y: number; tint?: string }[]
}) {
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block' }}>
      <rect x={0.5} y={0.5} width={w - 1} height={h - 1} rx={9} fill="#fff" stroke={ios.gray5} />
      {paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          fill="none"
          stroke={p.tint ?? ios.blue}
          strokeWidth={p.width ?? 2}
          strokeLinecap="round"
          className={p.dash ? 'demo-loop-dash' : undefined}
        />
      ))}
      {dots?.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={3} fill={d.tint ?? ios.blue} />
      ))}
    </svg>
  )
}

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

/** 舞台内的一行小字 */
function Tag({
  x,
  y,
  children,
  w = 120,
  align = 'center',
  tint = ios.label2,
}: {
  x: number
  y: number
  children: React.ReactNode
  w?: number
  align?: 'left' | 'center'
  tint?: string
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        textAlign: align,
        fontSize: 10,
        lineHeight: '13px',
        color: tint,
      }}
    >
      {children}
    </div>
  )
}

/* ── 可交互 demo ───────────────────────────────────── */

function CurveDemo() {
  const [on, setOn] = useState(false)
  const lanes = [
    { name: 'linear', sub: '匀速', tint: ios.gray, timing: 'linear 0.9s' },
    { name: 'easeInOut', sub: '缓入缓出', tint: ios.blue, timing: 'cubic-bezier(.42,0,.58,1) 0.9s' },
    { name: 'spring', sub: '带过冲', tint: ios.green, timing: 'cubic-bezier(.2,1.4,.4,1) 0.9s' },
  ]
  return (
    <Wrap>
      <div
        onClick={() => setOn(!on)}
        style={{
          width: 328,
          borderRadius: 16,
          background: ios.gray6,
          padding: '10px 12px',
          display: 'grid',
          gap: 8,
          fontFamily: FONT,
          cursor: 'pointer',
        }}
      >
        {lanes.map((l) => (
          <div key={l.name} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 74 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: l.tint }}>{l.name}</div>
              <div style={{ fontSize: 10, color: ios.label2 }}>{l.sub}</div>
            </div>
            <div
              style={{
                position: 'relative',
                flex: 1,
                height: 30,
                borderRadius: 8,
                background: '#fff',
                boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  right: 4,
                  top: 4,
                  width: 22,
                  height: 22,
                  borderRadius: 6,
                  border: `1.5px dashed color-mix(in srgb, ${l.tint} 50%, #fff)`,
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  left: 4,
                  top: 4,
                  width: 22,
                  height: 22,
                  borderRadius: 6,
                  background: l.tint,
                  transform: `translateX(${on ? 168 : 0}px)`,
                  transition: `transform ${l.timing}`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <Notes>
        <Pill tint={ios.blue}>点一下看三条曲线的差别</Pill>
      </Notes>
      <Caption>Animation curve · 进度随时间怎么走：linear / easeInOut / spring</Caption>
    </Wrap>
  )
}

function WithAnimationDemo() {
  const [fav, setFav] = useState(false)
  return (
    <Wrap>
      <Stage h={140}>
        <div
          style={{
            position: 'absolute',
            left: 14,
            right: 14,
            top: 18,
            height: 62,
            borderRadius: 14,
            background: '#fff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '0 12px',
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 600 }}>iOSHUB</div>
            <div style={{ fontSize: 12, color: ios.label2 }}>这一次变化带动画</div>
          </div>
          <button
            type="button"
            onClick={() => setFav(!fav)}
            style={{
              width: 40,
              height: 40,
              border: 0,
              borderRadius: 999,
              background: fav ? 'rgba(255,149,0,0.14)' : 'rgba(60,60,67,0.08)',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
              transform: `scale(${fav ? 1.18 : 1})`,
              transition: 'transform .35s cubic-bezier(.2,1.5,.4,1), background .2s',
            }}
          >
            <Star size={20} color={fav ? ios.orange : ios.gray} fill={fav ? ios.orange : 'none'} />
          </button>
        </div>
        <div
          style={{
            position: 'absolute',
            left: 14,
            right: 14,
            top: 92,
            padding: '8px 10px',
            borderRadius: 10,
            background: '#fff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
            fontSize: 11,
            lineHeight: '17px',
            color: ios.label2,
          }}
        >
          <Code>withAnimation(.spring) &#123; isFavorite.toggle() &#125;</Code>
        </div>
      </Stage>
      <Notes>
        <Pill tint={ios.orange}>点星标：只有这一次变化带动画</Pill>
      </Notes>
      <Caption>withAnimation · 把状态改变包进动画上下文</Caption>
    </Wrap>
  )
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

function RollDigit({ value }: { value: number }) {
  return (
    <span style={{ display: 'inline-block', height: 34, overflow: 'hidden', width: 20 }}>
      <span
        style={{
          display: 'block',
          transform: `translateY(${-34 * value}px)`,
          transition: 'transform .45s cubic-bezier(.2,.9,.2,1)',
        }}
      >
        {DIGITS.map((d) => (
          <span key={d} style={{ display: 'block', height: 34, lineHeight: '34px', textAlign: 'center' }}>
            {d}
          </span>
        ))}
      </span>
    </span>
  )
}

function NumericDemo() {
  const [count, setCount] = useState(12)
  const tens = Math.floor(count / 10) % 10
  const ones = count % 10
  return (
    <Wrap>
      <Stage h={132}>
        <div
          onClick={() => setCount(count + 1)}
          style={{
            position: 'absolute',
            left: 24,
            top: 20,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            padding: '6px 14px',
            borderRadius: 14,
            background: '#fff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
            fontSize: 28,
            fontWeight: 700,
            fontVariantNumeric: 'tabular-nums',
            cursor: 'pointer',
          }}
        >
          <RollDigit value={tens} />
          <RollDigit value={ones} />
        </div>
        <Arrow x={128} y={44} len={40} label="+1" />
        <div
          style={{
            position: 'absolute',
            left: 178,
            top: 20,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            padding: '6px 14px',
            borderRadius: 14,
            border: `1.5px dashed ${ios.blue}`,
            fontSize: 28,
            fontWeight: 700,
            color: ios.blue,
            opacity: 0.6,
          }}
        >
          {tens}
          {(ones + 1) % 10}
        </div>
        <Tag x={14} y={84} w={300}>
          只有发生变化的位在滚动，其余位不动
        </Tag>
        <Tag x={14} y={102} w={300}>
          <Code>.contentTransition(.numericText(value:))</Code>
        </Tag>
      </Stage>
      <Notes>
        <Pill tint={ios.blue}>点数字 +1</Pill>
        <Pill tint={ios.gray}>等宽数字，避免宽度抖动</Pill>
      </Notes>
      <Caption>Numeric text transition · 数字逐位滚动的过渡</Caption>
    </Wrap>
  )
}

export const demos = {
  'implicit-animation': () => (
    <Wrap>
      <Stage h={136}>
        <div
          style={{
            position: 'absolute',
            left: 26,
            top: 40,
            width: 62,
            height: 36,
            borderRadius: 999,
            background: ios.gray4,
          }}
        >
          <span
            style={{
              position: 'absolute',
              left: 3,
              top: 3,
              width: 30,
              height: 30,
              borderRadius: 999,
              background: '#fff',
              boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
            }}
          />
        </div>
        <Arrow x={100} y={53} len={84} label="只改 isOn = true" />
        <div
          style={{
            position: 'absolute',
            left: 196,
            top: 40,
            width: 62,
            height: 36,
            borderRadius: 999,
            border: `1.5px dashed ${ios.green}`,
            background: 'rgba(52,199,89,0.1)',
          }}
        >
          <span
            style={{
              position: 'absolute',
              right: 3,
              top: 3,
              width: 30,
              height: 30,
              borderRadius: 999,
              background: ios.green,
              opacity: 0.55,
            }}
          />
        </div>
        <Tag x={26} y={88} w={130}>
          旧值 · 没有声明动画
        </Tag>
        <Tag x={176} y={88} w={130}>
          系统自动补出过渡
        </Tag>
      </Stage>
      <Notes>
        <Pill tint={ios.blue}>.animation(.spring, value:)</Pill>
        <Pill tint={ios.gray}>CALayer 隐式动画</Pill>
      </Notes>
      <Caption>Implicit animation · 只改可动画属性的值，由系统补动画</Caption>
    </Wrap>
  ),
  'explicit-animation': () => (
    <Wrap>
      <Stage h={150}>
        <div
          style={{
            position: 'absolute',
            left: 14,
            top: 14,
            width: 300,
            padding: '8px 10px',
            borderRadius: 12,
            background: '#fff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
            fontSize: 11,
            lineHeight: '17px',
          }}
        >
          <Code>withAnimation(.spring) &#123; isExpanded.toggle() &#125;</Code>
        </div>
        <Tag x={14} y={64} w={60} align="left" tint={ios.blue}>
          块内
        </Tag>
        <Box x={70} y={56} w={56} h={32} label="旧" />
        <Arrow x={134} y={67} len={60} />
        <Box x={204} y={56} w={56} h={32} label="新" dashed />
        <Tag x={14} y={108} w={60} align="left">
          块外
        </Tag>
        <Box x={70} y={100} w={56} h={32} label="不变" tint={ios.gray} />
        <Tag x={134} y={108} w={180} align="left">
          没有包进动画 → 直接变
        </Tag>
      </Stage>
      <Caption>Explicit animation · 由代码声明范围与参数，只有这段变化被补间</Caption>
    </Wrap>
  ),
  'spring-animation': () => (
    <Wrap>
      <Stage h={146}>
        <div style={{ position: 'absolute', left: 14, top: 16 }}>
          <Chart
            w={150}
            h={76}
            paths={[
              { d: 'M10 66 L140 14', tint: ios.gray3, dash: true, width: 1.5 },
              { d: 'M10 66 C40 66, 60 10, 84 8 S120 22, 140 14', tint: ios.blue, width: 2.5 },
            ]}
          />
        </div>
        <Tag x={14} y={98} w={150}>
          过冲后回落 · bounce
        </Tag>
        <div
          className="demo-loop-bounce"
          style={{
            position: 'absolute',
            left: 190,
            top: 44,
            width: 56,
            height: 44,
            borderRadius: 12,
            background: ios.blue,
            color: '#fff',
            display: 'grid',
            placeItems: 'center',
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          spring
        </div>
        <Tag x={176} y={98} w={140}>
          <Code>.spring(duration:bounce:)</Code>
        </Tag>
        <Tag x={176} y={116} w={140}>
          <Code>UISpringTimingParameters</Code>
        </Tag>
      </Stage>
      <Notes>
        <Pill tint={ios.blue}>能接上手势速度</Pill>
        <Pill tint={ios.gray}>dampingFraction = 1 不过冲</Pill>
      </Notes>
      <Caption>Spring animation · 按弹簧模型自然减速，可带过冲</Caption>
    </Wrap>
  ),
  'with-animation': () => <WithAnimationDemo />,
  'animation-curve': () => <CurveDemo />,
  'timing-curve': () => (
    <Wrap>
      <Stage h={150}>
        <div style={{ position: 'absolute', left: 14, top: 16 }}>
          <Chart
            w={160}
            h={96}
            paths={[
              { d: 'M16 80 L56 72', tint: ios.gray3, dash: true, width: 1.5 },
              { d: 'M144 16 L56 16', tint: ios.gray3, dash: true, width: 1.5 },
              { d: 'M16 80 C56 72, 56 16, 144 16', tint: ios.blue, width: 2.5 },
            ]}
            dots={[
              { x: 16, y: 80 },
              { x: 56, y: 72, tint: ios.orange },
              { x: 56, y: 16, tint: ios.orange },
              { x: 144, y: 16 },
            ]}
          />
        </div>
        <Tag x={14} y={118} w={160}>
          两个控制点决定起步与收尾
        </Tag>
        <div style={{ position: 'absolute', left: 188, top: 20, display: 'grid', gap: 8, fontSize: 11 }}>
          <Code>.timingCurve(0.25, 0.1, 0.25, 1)</Code>
          <div style={{ color: ios.label2 }}>duration: 0.35</div>
          <div style={{ color: ios.label2 }}>UnitCurve / CAMediaTimingFunction</div>
        </div>
        <Box x={196} y={84} w={44} h={32} label="起点" tint={ios.gray} />
        <Arrow x={246} y={95} len={36} />
        <Box x={286} y={84} w={30} h={32} label="" dashed />
      </Stage>
      <Caption>Timing curve · 用控制点自定义的三次贝塞尔时间曲线</Caption>
    </Wrap>
  ),
  'phase-animator': () => (
    <Wrap>
      <Stage h={140}>
        {[
          { name: 'phase A', sub: '静止', y: 54, tint: ios.gray },
          { name: 'phase B', sub: '上移 6pt', y: 38, tint: ios.blue },
          { name: 'phase C', sub: '回到原位', y: 54, tint: ios.green },
        ].map((p, i) => (
          <div key={p.name} style={{ position: 'absolute', left: 20 + i * 100, top: 16, width: 84 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: p.tint }}>{p.name}</div>
            <div style={{ fontSize: 10, color: ios.label2 }}>{p.sub}</div>
            <div style={{ position: 'relative', height: 54 }}>
              <Box x={12} y={p.y - 16} w={52} h={34} label={i === 1 ? '↑' : '·'} tint={p.tint} />
            </div>
          </div>
        ))}
        <div
          className="demo-loop-float"
          style={{
            position: 'absolute',
            left: 140,
            top: 96,
            padding: '4px 10px',
            borderRadius: 999,
            background: '#fff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.06)',
            fontSize: 11,
            fontWeight: 600,
            color: ios.blue,
          }}
        >
          循环播放
        </div>
        <Arrow x={84} y={40} len={30} dash />
        <Arrow x={184} y={40} len={30} dash />
      </Stage>
      <Caption>PhaseAnimator · 在多个阶段之间按顺序循环，每段可指定自己的动画</Caption>
    </Wrap>
  ),
  'keyframe-animator': () => (
    <Wrap>
      <Stage h={150}>
        <Tag x={14} y={12} w={80} align="left">
          scale 轨道
        </Tag>
        <svg width={230} height={34} viewBox="0 0 230 34" style={{ position: 'absolute', left: 84, top: 10 }}>
          <line x1={10} y1={17} x2={216} y2={17} stroke={ios.gray4} strokeWidth={2} />
          {[
            { x: 10, y: 17, label: '1.0' },
            { x: 86, y: 6, label: '1.3' },
            { x: 180, y: 17, label: '1.0' },
          ].map((k) => (
            <g key={k.x}>
              <circle cx={k.x} cy={k.y} r={4} fill={ios.blue} />
              <text x={k.x} y={k.y + 16} fontSize={9} textAnchor="middle" fill={ios.label2}>
                {k.label}
              </text>
            </g>
          ))}
        </svg>
        <Tag x={14} y={58} w={80} align="left">
          opacity 轨道
        </Tag>
        <svg width={230} height={40} viewBox="0 0 230 40" style={{ position: 'absolute', left: 84, top: 54 }}>
          <line x1={10} y1={17} x2={216} y2={17} stroke={ios.gray4} strokeWidth={2} />
          {[
            { x: 10, y: 20, label: '0' },
            { x: 180, y: 7, label: '1' },
          ].map((k) => (
            <g key={k.x}>
              <circle cx={k.x} cy={k.y} r={4} fill={ios.indigo} />
              <text x={k.x} y={k.y + 14} fontSize={9} textAnchor="middle" fill={ios.label2}>
                {k.label}
              </text>
            </g>
          ))}
        </svg>
        <div
          style={{
            position: 'absolute',
            left: 14,
            right: 14,
            top: 100,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 6,
            justifyContent: 'center',
          }}
        >
          <Code>LinearKeyframe</Code>
          <Code>CubicKeyframe</Code>
          <Code>SpringKeyframe</Code>
          <Code>MoveKeyframe</Code>
        </div>
      </Stage>
      <Caption>KeyframeAnimator · 多条轨道各自定义关键帧，值在帧之间连续插值</Caption>
    </Wrap>
  ),
  'matched-geometry': () => (
    <Wrap>
      <Stage h={156}>
        <div style={{ position: 'absolute', left: 18, top: 18, width: 116, display: 'grid', gap: 8 }}>
          {['照片 A', '照片 B'].map((t, i) => (
            <div
              key={t}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: 6,
                borderRadius: 10,
                background: '#fff',
                boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
                fontSize: 12,
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 6,
                  background: i === 0 ? 'linear-gradient(135deg,#FFB340,#FF5E3A)' : ios.gray4,
                }}
              />
              {t}
            </div>
          ))}
        </div>
        <Arrow x={140} y={48} len={40} label="同一个 id" />
        <div
          style={{
            position: 'absolute',
            left: 190,
            top: 14,
            width: 118,
            height: 108,
            borderRadius: 14,
            background: 'linear-gradient(135deg,#FFB340,#FF5E3A)',
            boxShadow: '0 12px 24px -12px rgba(15,23,42,0.5)',
            display: 'grid',
            placeItems: 'center',
            color: '#fff',
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          详情大图
        </div>
        <Tag x={18} y={126} w={292}>
          <Code>matchedGeometryEffect(id:in:)</Code> · 同一时刻只能有一个视图占用这个 id
        </Tag>
      </Stage>
      <Caption>matchedGeometryEffect · 同一事物的两种形态，位置和尺寸连续过渡</Caption>
    </Wrap>
  ),
  'content-transition': () => (
    <Wrap>
      <Stage h={142}>
        {[
          { name: 'identity', sub: '直接替换', a: '已保存', b: '同步中', mode: 'swap' },
          { name: 'opacity', sub: '淡入淡出', a: '已保存', b: '同步中', mode: 'fade' },
          { name: 'interpolate', sub: '插值', a: '已保存', b: '同步中', mode: 'mix' },
        ].map((s, i) => (
          <div
            key={s.name}
            style={{
              position: 'absolute',
              left: 14 + i * 102,
              top: 16,
              width: 92,
              padding: '8px 8px 10px',
              borderRadius: 12,
              background: '#fff',
              boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 600, color: ios.blue }}>{s.name}</div>
            <div style={{ fontSize: 10, color: ios.label2, marginBottom: 8 }}>{s.sub}</div>
            {s.mode === 'swap' ? (
              <div style={{ fontSize: 14, fontWeight: 600 }}>{s.b}</div>
            ) : (
              <div style={{ position: 'relative', height: 20 }}>
                <span
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    fontSize: 14,
                    fontWeight: 600,
                    opacity: s.mode === 'fade' ? 0.35 : 1,
                  }}
                >
                  {s.a}
                </span>
                <span
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    fontSize: 14,
                    fontWeight: 600,
                    color: ios.blue,
                    opacity: s.mode === 'fade' ? 0.65 : 0.5,
                  }}
                >
                  {s.b}
                </span>
              </div>
            )}
          </div>
        ))}
        <Tag x={14} y={106} w={300}>
          内容替换用 contentTransition；视图出现消失用 .transition
        </Tag>
      </Stage>
      <Caption>ContentTransition · 同一个视图里内容替换时的过渡</Caption>
    </Wrap>
  ),
  'numeric-text-transition': () => <NumericDemo />,
  'symbol-animation': () => (
    <Wrap>
      <Stage h={148}>
        {[
          { name: 'bounce', sub: '弹跳', cls: 'demo-loop-bounce', tint: ios.blue },
          { name: 'pulse', sub: '脉冲', cls: 'demo-loop-pulse', tint: ios.orange },
          { name: 'replace', sub: '替换', cls: '', tint: ios.green },
        ].map((s, i) => (
          <div
            key={s.name}
            style={{
              position: 'absolute',
              left: 16 + i * 102,
              top: 18,
              width: 88,
              display: 'grid',
              justifyItems: 'center',
              gap: 6,
            }}
          >
            <div
              className={s.cls || undefined}
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: `color-mix(in srgb, ${s.tint} 14%, #fff)`,
                color: s.tint,
                display: 'grid',
                placeItems: 'center',
              }}
            >
              {i === 2 ? (
                <span style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Bell size={18} />
                  <ArrowRight size={12} />
                  <Check size={18} />
                </span>
              ) : (
                <Bell size={24} />
              )}
            </div>
            <div style={{ fontSize: 12, fontWeight: 600, color: s.tint }}>{s.name}</div>
            <div style={{ fontSize: 10, color: ios.label2 }}>{s.sub}</div>
          </div>
        ))}
        <Tag x={14} y={116} w={300}>
          只作用于 SF Symbol：<Code>.symbolEffect(.bounce, value:)</Code>
        </Tag>
      </Stage>
      <Caption>Symbol effect · SF Symbol 上的弹跳、脉冲、替换等动画效果</Caption>
    </Wrap>
  ),
  'transition-modifier': () => (
    <Wrap>
      <Stage h={150}>
        <Tag x={14} y={10} w={300}>
          .transition 写在「会消失的那个视图」上
        </Tag>
        <Box x={44} y={40} w={70} h={46} label="出现" />
        <Arrow x={124} y={58} len={54} label="if isOn" />
        <Box x={190} y={40} w={70} h={46} label="消失" dashed />
        <Tag x={14} y={98} w={300}>
          没有 .transition → 直接出现和消失
        </Tag>
        <div
          style={{
            position: 'absolute',
            left: 14,
            right: 14,
            bottom: 10,
            padding: '6px 10px',
            borderRadius: 10,
            background: '#fff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
            fontSize: 11,
            color: ios.label2,
            textAlign: 'center',
          }}
        >
          <Code>.transition(.move(edge: .top))</Code>
        </div>
      </Stage>
      <Caption>Transition modifier · 决定视图插入和移除时怎么出现、消失</Caption>
    </Wrap>
  ),
  'any-transition': () => (
    <Wrap>
      <Stage h={150}>
        <Box x={26} y={34} w={70} h={46} label="slide" tint={ios.blue} />
        <div style={{ position: 'absolute', left: 106, top: 46, fontSize: 16, fontWeight: 600, color: ios.label2 }}>
          +
        </div>
        <Box x={130} y={34} w={70} h={46} label="opacity" tint={ios.indigo} opacity={0.45} />
        <div style={{ position: 'absolute', left: 210, top: 46, fontSize: 16, fontWeight: 600, color: ios.label2 }}>
          =
        </div>
        <Box x={234} y={34} w={70} h={46} label="组合" tint={ios.green} opacity={0.7} />
        <Tag x={14} y={96} w={300}>
          <Code>AnyTransition.slide.combined(with: .opacity)</Code>
        </Tag>
        <Tag x={14} y={116} w={300}>
          类型擦除后才能存进变量、跨函数传递
        </Tag>
      </Stage>
      <Caption>AnyTransition · 把具体过渡擦除成统一类型，便于组合与传递</Caption>
    </Wrap>
  ),
  'asymmetric-transition': () => (
    <Wrap>
      <Stage h={150}>
        <Tag x={14} y={10} w={300}>
          插入与移除用不同的过渡
        </Tag>
        <Tag x={20} y={34} w={120} tint={ios.blue}>
          insertion 进入
        </Tag>
        <Box x={44} y={52} w={72} h={44} label="滑入" tint={ios.blue} />
        <Arrow x={44} y={108} len={72} label="slide" />
        <Tag x={178} y={34} w={120} tint={ios.orange}>
          removal 离开
        </Tag>
        <Box x={202} y={52} w={72} h={44} label="淡出" tint={ios.orange} opacity={0.4} />
        <div
          style={{
            position: 'absolute',
            left: 14,
            right: 14,
            bottom: 8,
            textAlign: 'center',
            fontSize: 10,
            color: ios.label2,
          }}
        >
          <Code>.asymmetric(insertion: .slide, removal: .opacity)</Code>
        </div>
      </Stage>
      <Caption>Asymmetric transition · 进入是一种过渡，离开是另一种</Caption>
    </Wrap>
  ),
  'view-transition': () => (
    <Wrap>
      <Stage h={172}>
        <div
          style={{
            position: 'absolute',
            left: 16,
            top: 20,
            width: 78,
            height: 104,
            borderRadius: 12,
            background: '#fff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
            display: 'grid',
            gap: 6,
            padding: 6,
          }}
        >
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              style={{
                borderRadius: 5,
                background: i === 0 ? 'linear-gradient(135deg,#FFB340,#FF5E3A)' : ios.gray5,
              }}
            />
          ))}
        </div>
        <Arrow x={102} y={46} len={62} label="路径 1 · 整页滑动" tint={ios.gray} dash />
        <Arrow x={102} y={96} len={62} label="路径 2 · 缩放" tint={ios.blue} />
        <div
          style={{
            position: 'absolute',
            left: 176,
            top: 20,
            width: 132,
            height: 104,
            borderRadius: 14,
            background: 'linear-gradient(135deg,#FFB340,#FF5E3A)',
            display: 'grid',
            placeItems: 'center',
            color: '#fff',
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          详情页
        </div>
        <Tag x={16} y={134} w={296}>
          <Code>.navigationTransition(.zoom(sourceID:in:))</Code> · 手势可驱动进度并取消
        </Tag>
      </Stage>
      <Caption>View transition · A→B 的两种路径：整页切换与缩放转场</Caption>
    </Wrap>
  ),
  'scroll-transition': () => (
    <Wrap>
      <Stage h={146}>
        {[
          { name: 'top', scale: 0.8, opacity: 0.45 },
          { name: 'center', scale: 1, opacity: 1 },
          { name: 'bottom', scale: 0.8, opacity: 0.45 },
        ].map((p, i) => (
          <div
            key={p.name}
            style={{
              position: 'absolute',
              left: 24 + i * 96,
              top: 26,
              width: 84,
              height: 60,
              borderRadius: 12,
              background: `linear-gradient(135deg, ${ios.indigo}, color-mix(in srgb, ${ios.indigo} 55%, #fff))`,
              opacity: p.opacity,
              transform: `scale(${p.scale})`,
              display: 'grid',
              placeItems: 'center',
              color: '#fff',
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            {p.name}
          </div>
        ))}
        <Tag x={14} y={98} w={300}>
          系统按视图在滚动区域里的位置给出相位
        </Tag>
        <Tag x={14} y={116} w={300}>
          <Code>ScrollTransitionPhase</Code> · .top / .center / .bottom
        </Tag>
      </Stage>
      <Caption>Scroll transition · 视图外观随滚动相位变化</Caption>
    </Wrap>
  ),
  'scroll-driven-animation': () => (
    <Wrap>
      <Stage h={150}>
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 16,
            width: 150,
            height: 92,
            borderRadius: 12,
            background: '#fff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
            overflow: 'hidden',
          }}
        >
          <div style={{ padding: '10px 12px 4px', fontSize: 26, fontWeight: 700, lineHeight: '30px' }}>
            设置
          </div>
          <div style={{ padding: '0 12px', fontSize: 11, color: ios.label2 }}>大标题</div>
          <div style={{ height: 1, background: ios.gray5, marginTop: 6 }} />
        </div>
        <Arrow x={180} y={56} len={44} label="偏移 → 进度" />
        <div
          style={{
            position: 'absolute',
            left: 232,
            top: 16,
            width: 76,
            height: 92,
            borderRadius: 12,
            background: '#fff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: 24,
              display: 'grid',
              placeItems: 'center',
              fontSize: 12,
              fontWeight: 600,
              borderBottom: `1px solid ${ios.gray5}`,
            }}
          >
            设置
          </div>
          <div style={{ padding: '8px 8px', display: 'grid', gap: 5 }}>
            <div style={{ height: 8, borderRadius: 4, background: ios.gray5 }} />
            <div style={{ height: 8, borderRadius: 4, background: ios.gray5 }} />
          </div>
        </div>
        <Tag x={20} y={120} w={290}>
          <Code>.onScrollGeometryChange</Code> 把偏移映射成 0–1 进度
        </Tag>
      </Stage>
      <Caption>Scroll-driven animation · 滚动到哪，动画就走到哪</Caption>
    </Wrap>
  ),
  'parallax-effect': () => (
    <Wrap>
      <Stage h={156}>
        <div
          style={{
            position: 'absolute',
            left: 16,
            top: 16,
            width: 138,
            height: 104,
            borderRadius: 14,
            overflow: 'hidden',
            background: 'linear-gradient(160deg,#5E5CE6,#BF5AF2)',
          }}
        >
          <div style={{ padding: '14px 12px', color: '#fff' }}>
            <div style={{ fontSize: 18, fontWeight: 700 }}>背景层</div>
            <div style={{ fontSize: 11, opacity: 0.8 }}>0.5 倍速</div>
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            left: 44,
            top: 58,
            width: 110,
            height: 40,
            borderRadius: 10,
            background: 'rgba(255,255,255,0.92)',
            boxShadow: '0 8px 18px -10px rgba(15,23,42,0.5)',
            display: 'grid',
            placeItems: 'center',
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          前景层 · 1 倍速
        </div>
        <div style={{ position: 'absolute', left: 196, top: 24, display: 'grid', gap: 8, fontSize: 11 }}>
          <div style={{ color: ios.label2 }}>同一份滚动偏移</div>
          <Code>.visualEffect(_:)</Code>
          <Code>UIInterpolatingMotionEffect</Code>
          <div style={{ color: ios.label2 }}>系数 0.3–0.6</div>
        </div>
        <Tag x={16} y={128} w={296}>
          「减少动态效果」开启时应直接去掉视差
        </Tag>
      </Stage>
      <Caption>Parallax effect · 多层内容以不同速度移动形成的纵深感</Caption>
    </Wrap>
  ),
  'blur-transition': () => (
    <Wrap>
      <Stage h={142}>
        {[
          { r: 0, label: 'radius 0' },
          { r: 6, label: 'radius 6' },
          { r: 14, label: 'radius 14' },
        ].map((b, i) => (
          <div
            key={b.label}
            style={{
              position: 'absolute',
              left: 16 + i * 102,
              top: 22,
              width: 88,
              height: 68,
              borderRadius: 12,
              background: 'linear-gradient(135deg,#FF9F0A,#FF375F)',
              filter: `blur(${b.r}px)`,
              display: 'grid',
              placeItems: 'center',
              color: '#fff',
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            Aa
          </div>
        ))}
        <Tag x={16} y={98} w={292}>
          <Code>.blur(radius:)</Code> 是可动画属性 · 全屏模糊很贵
        </Tag>
        <Tag x={16} y={116} w={292}>
          UIKit：<Code>UIVisualEffectView</Code>
        </Tag>
      </Stage>
      <Caption>Blur transition · 用模糊半径的变化做过渡，常配半透明材质</Caption>
    </Wrap>
  ),
  'scale-transition': () => (
    <Wrap>
      <Stage h={150}>
        <Tag x={14} y={12} w={300}>
          从锚点放大出现、缩小消失
        </Tag>
        {[
          { s: 0.4, label: '0.4' },
          { s: 0.75, label: '0.75' },
          { s: 1, label: '1.0' },
        ].map((b, i) => (
          <div
            key={b.label}
            style={{
              position: 'absolute',
              left: 30 + i * 96,
              top: 44,
              width: 72,
              height: 52,
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <div
              style={{
                width: 72,
                height: 52,
                borderRadius: 12,
                background: `color-mix(in srgb, ${ios.blue} 16%, #fff)`,
                border: `1px solid color-mix(in srgb, ${ios.blue} 32%, #fff)`,
                color: `color-mix(in srgb, ${ios.blue} 82%, #000)`,
                display: 'grid',
                placeItems: 'center',
                fontSize: 11,
                fontWeight: 600,
                transform: `scale(${b.s})`,
                transformOrigin: '50% 100%',
              }}
            >
              {b.label}
            </div>
          </div>
        ))}
        <Tag x={14} y={108} w={300}>
          <Code>.transition(.scale(scale: 0.6, anchor: .bottom))</Code>
        </Tag>
      </Stage>
      <Caption>Scale transition · 单个视图自己放大缩小（区别于 matched geometry）</Caption>
    </Wrap>
  ),
  'slide-transition': () => (
    <Wrap>
      <Stage h={150}>
        <Tag x={14} y={12} w={300}>
          slide = 位移 + 淡入淡出，方向固定
        </Tag>
        <Box x={30} y={42} w={76} h={50} label="旧视图" tint={ios.gray} />
        <Arrow x={114} y={62} len={58} label="插入" />
        <Box x={182} y={42} w={76} h={50} label="新视图" />
        <div
          style={{
            position: 'absolute',
            left: 266,
            top: 42,
            width: 34,
            height: 50,
            borderRadius: 10,
            background: `color-mix(in srgb, ${ios.blue} 16%, #fff)`,
            opacity: 0.4,
          }}
        />
        <Tag x={14} y={108} w={300}>
          <Code>.transition(.slide)</Code> · 要指定方向用 .move(edge:)
        </Tag>
      </Stage>
      <Caption>Slide transition · 从边缘滑入 / 滑出，自带淡入淡出</Caption>
    </Wrap>
  ),
  'move-transition': () => (
    <Wrap>
      <Stage h={150}>
        <Tag x={14} y={12} w={300}>
          move = 只有位置变化，可指定边缘
        </Tag>
        {[
          { edge: 'top', x: 34, y: 38, label: 'top' },
          { edge: 'leading', x: 124, y: 38, label: 'leading' },
          { edge: 'trailing', x: 214, y: 38, label: 'trailing' },
          { edge: 'bottom', x: 34, y: 92, label: 'bottom' },
        ].map((e) => (
          <div
            key={e.edge}
            style={{
              position: 'absolute',
              left: e.x,
              top: e.y,
              width: 76,
              height: 36,
              borderRadius: 10,
              background: '#fff',
              boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
              display: 'grid',
              placeItems: 'center',
              fontSize: 11,
              fontWeight: 600,
              color: ios.blue,
            }}
          >
            {e.label}
          </div>
        ))}
        <Tag x={124} y={102} w={180} align="left">
          <Code>.move(edge: .bottom)</Code> · 不带淡入
        </Tag>
      </Stage>
      <Caption>Move transition · 从指定边缘位移进入或离开</Caption>
    </Wrap>
  ),
  'opacity-transition': () => (
    <Wrap>
      <Stage h={142}>
        {[
          { o: 0, label: 'opacity 0' },
          { o: 0.5, label: '0.5' },
          { o: 1, label: '1.0' },
        ].map((b, i) => (
          <div
            key={b.label}
            style={{
              position: 'absolute',
              left: 20 + i * 100,
              top: 22,
              width: 84,
              height: 60,
              borderRadius: 12,
              background: ios.teal,
              color: '#fff',
              display: 'grid',
              placeItems: 'center',
              fontSize: 11,
              fontWeight: 600,
              opacity: b.o,
            }}
          >
            {b.label}
          </div>
        ))}
        <Tag x={14} y={96} w={300}>
          <Code>.transition(.opacity)</Code> · 位置不变，只改可见度
        </Tag>
        <Tag x={14} y={114} w={300}>
          「减少动态效果」开启后的通用替代
        </Tag>
      </Stage>
      <Caption>Opacity transition · 只靠透明度变化完成出现和消失</Caption>
    </Wrap>
  ),
  'animation-delay': () => (
    <Wrap>
      <Stage h={142}>
        {[
          { t: 'delay 0', ms: '0ms', cls: 'demo-in-slide-right', delay: '0ms' },
          { t: 'delay .08', ms: '80ms', cls: 'demo-in-slide-right', delay: '80ms' },
          { t: 'delay .16', ms: '160ms', cls: 'demo-in-slide-right', delay: '160ms' },
        ].map((r, i) => (
          <div
            key={r.t}
            className={r.cls}
            style={{
              position: 'absolute',
              left: 16 + i * 100,
              top: 26,
              width: 88,
              height: 52,
              borderRadius: 12,
              background: '#fff',
              boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
              display: 'grid',
              placeItems: 'center',
              fontSize: 12,
              fontWeight: 600,
              animationDelay: r.delay,
            }}
          >
            {r.t}
          </div>
        ))}
        <Tag x={14} y={94} w={300}>
          <Code>.delay(_:)</Code> 写在动画上 · 错峰用 0.05–0.15 秒
        </Tag>
        <Tag x={14} y={112} w={300}>
          UIKit：<Code>UIView.animate(withDuration:delay:…)</Code>
        </Tag>
      </Stage>
      <Caption>Animation delay · 让动画晚一点开始，做出错峰入场</Caption>
    </Wrap>
  ),
  'animation-repeat': () => (
    <Wrap>
      <Stage h={150}>
        <div
          style={{
            position: 'absolute',
            left: 24,
            top: 24,
            width: 84,
            height: 72,
            borderRadius: 12,
            background: '#fff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <span
            className="demo-loop-pulse"
            style={{ width: 18, height: 18, borderRadius: 999, background: ios.red }}
          />
        </div>
        <Tag x={14} y={102} w={104}>
          repeatForever
        </Tag>
        <div
          style={{
            position: 'absolute',
            left: 130,
            top: 24,
            width: 84,
            height: 72,
            borderRadius: 12,
            background: '#fff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
            display: 'grid',
            placeItems: 'center',
            gap: 2,
          }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                border: `2px solid ${ios.blue}`,
                opacity: 1 - i * 0.3,
              }}
            />
          ))}
        </div>
        <Tag x={120} y={102} w={104}>
          repeatCount(3)
        </Tag>
        <div
          style={{
            position: 'absolute',
            left: 236,
            top: 24,
            width: 68,
            height: 72,
            borderRadius: 12,
            background: '#fff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
            display: 'grid',
            placeItems: 'center',
            fontSize: 11,
            color: ios.label2,
            textAlign: 'center',
          }}
        >
          减少动态
          <br />
          效果 → 停
        </div>
        <Tag x={14} y={122} w={300}>
          autoreverses 做往复 · 列表里慎用无限循环
        </Tag>
      </Stage>
      <Caption>Repeat animation · 重复次数或无限循环</Caption>
    </Wrap>
  ),
  'interruptible-animation': () => (
    <Wrap>
      <Stage h={150}>
        <Tag x={14} y={10} w={300}>
          目标在动画中途改变
        </Tag>
        <div style={{ position: 'absolute', left: 20, top: 36, width: 288, height: 40 }}>
          <div style={{ position: 'absolute', left: 0, top: 14, width: 288, height: 2, background: ios.gray4 }} />
          <span
            style={{
              position: 'absolute',
              left: 122,
              top: 6,
              width: 28,
              height: 18,
              borderRadius: 6,
              background: ios.orange,
            }}
          />
          <Arrow x={150} y={10} len={40} tint={ios.green} />
          <Arrow x={122} y={20} len={40} deg={180} tint={ios.gray} dash />
        </div>
        <Tag x={40} y={80} w={130}>
          从当前值与速度改向
        </Tag>
        <Tag x={180} y={80} w={130}>
          回到起点重播 ✗
        </Tag>
        <div
          style={{
            position: 'absolute',
            left: 14,
            right: 14,
            bottom: 10,
            textAlign: 'center',
            fontSize: 10,
            color: ios.label2,
          }}
        >
          <Code>UIViewPropertyAnimator.isInterruptible</Code>
        </div>
      </Stage>
      <Caption>Interruptible animation · 动画进行中被打断，从当前位置和速度改向</Caption>
    </Wrap>
  ),
  'uikit-property-animator': () => (
    <Wrap>
      <Stage h={160}>
        <Tag x={14} y={12} w={300}>
          动画对象可以暂停、倒退、写入进度
        </Tag>
        <div
          style={{
            position: 'absolute',
            left: 24,
            top: 40,
            width: 280,
            height: 10,
            borderRadius: 999,
            background: '#fff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
          }}
        >
          <span
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: '42%',
              height: 10,
              borderRadius: 999,
              background: ios.blue,
            }}
          />
          <span
            style={{
              position: 'absolute',
              left: 'calc(42% - 7px)',
              top: -4,
              width: 18,
              height: 18,
              borderRadius: 999,
              background: '#fff',
              boxShadow: '0 1px 4px rgba(0,0,0,0.25)',
            }}
          />
        </div>
        <Tag x={24} y={58} w={120} align="left">
          fractionComplete 0.42
        </Tag>
        <div
          style={{
            position: 'absolute',
            left: 24,
            top: 86,
            width: 280,
            display: 'flex',
            gap: 6,
            flexWrap: 'wrap',
            whiteSpace: 'nowrap',
          }}
        >
          <Code>startAnimation()</Code>
          <Code>pauseAnimation()</Code>
          <Code>continueAnimation(…)</Code>
          <Code>isInterruptible</Code>
        </div>
        <Tag x={14} y={136} w={300}>
          手势拖动时写入进度，松手后走完或退回
        </Tag>
      </Stage>
      <Caption>UIViewPropertyAnimator · 把动画变成可操控的状态</Caption>
    </Wrap>
  ),
  'core-animation': () => (
    <Wrap>
      <Stage h={160}>
        <Tag x={14} y={12} w={300}>
          三层：CALayer → CABasicAnimation → CATransaction
        </Tag>
        <div
          style={{
            position: 'absolute',
            left: 24,
            top: 44,
            width: 280,
            height: 44,
            borderRadius: 10,
            background: '#fff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
          }}
        >
          <span
            className="demo-loop-packet"
            style={
              {
                position: 'absolute',
                left: 10,
                top: 10,
                width: 24,
                height: 24,
                borderRadius: 6,
                background: ios.indigo,
                '--demo-travel': '236px',
              } as React.CSSProperties
            }
          />
          <span
            style={{
              position: 'absolute',
              right: 10,
              top: 10,
              width: 24,
              height: 24,
              borderRadius: 6,
              border: `1.5px dashed ${ios.indigo}`,
            }}
          />
        </div>
        <Tag x={24} y={96} w={130} align="left">
          fromValue → toValue
        </Tag>
        <Tag x={174} y={96} w={130}>
          提交一次事务
        </Tag>
        <Tag x={14} y={114} w={300}>
          <span style={{ display: 'block', lineHeight: '18px' }}>
            <Code>fillMode</Code> + <Code>isRemovedOnCompletion</Code>
          </span>
          <span style={{ display: 'block' }}>决定结束后停在哪</span>
        </Tag>
      </Stage>
      <Caption>Core Animation · CALayer 渲染、CABasicAnimation 描述、CATransaction 提交</Caption>
    </Wrap>
  ),
  'reduce-motion-animation': () => (
    <Wrap>
      <Stage h={190}>
        <div style={{ position: 'absolute', left: 14, top: 14, width: 144 }}>
          <div style={{ fontSize: 11, lineHeight: '13px', fontWeight: 600, color: ios.gray }}>
            关闭 · 完整动画
          </div>
          {['push 位移', 'sheet 缩放', '视差', '循环'].map((t, i) => (
            <div
              key={t}
              style={{
                marginTop: 6,
                padding: '5px 8px',
                borderRadius: 8,
                background: '#fff',
                boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
                fontSize: 11,
                lineHeight: '13px',
                color: i === 3 ? ios.label2 : ios.label,
              }}
            >
              {t}
            </div>
          ))}
        </div>
        <Arrow x={162} y={64} len={20} />
        <div style={{ position: 'absolute', left: 184, top: 14, width: 130 }}>
          <div style={{ fontSize: 11, lineHeight: '13px', fontWeight: 600, color: ios.green }}>
            开启 · 保留状态
          </div>
          {['淡入淡出', '淡入淡出', '去掉', '停止'].map((t, i) => (
            <div
              key={t}
              style={{
                marginTop: 6,
                padding: '5px 8px',
                borderRadius: 8,
                background: 'rgba(52,199,89,0.12)',
                fontSize: 11,
                lineHeight: '13px',
                color: i < 2 ? ios.green : ios.label2,
                fontWeight: 600,
              }}
            >
              {t}
            </div>
          ))}
        </div>
        <Tag x={14} y={149} w={300}>
          <span style={{ display: 'block', lineHeight: '18px' }}>
            <Code>accessibilityReduceMotion</Code>
          </span>
          <span style={{ display: 'block' }}>· 全关掉会让人以为界面坏了</span>
        </Tag>
      </Stage>
      <Caption>Reduce motion animation · 去掉运动，保留状态变化</Caption>
    </Wrap>
  ),
} as const
