/**
 * 图标与符号分类的 demo。每个词条一个 key，与 data/entries/icons.ts 的 entry.demo 对应。
 * 统一用 kit.tsx 的积木拼，设计宽度 360px；同一个 lucide 图标并排展示参数差异。
 */
import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import {
  Battery,
  Bell,
  Cloud,
  Folder,
  Heart,
  Image as ImageIcon,
  Ruler,
  Star,
  Type,
  Volume2,
  Wifi,
  X,
  Zap,
} from 'lucide-react'
import { Caption, Code, Layer, Pill, ios } from './kit'

/** 并排展示同一个图标的参数差异 */
function Spec({
  label,
  children,
  w,
  h,
  bg = '#fff',
}: {
  label?: string
  children?: ReactNode
  w?: number | string
  h?: number
  bg?: string
}) {
  return (
    <div style={{ width: w, fontFamily: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif' }}>
      {label ? (
        <div style={{ fontSize: 11, lineHeight: '15px', color: ios.label2, marginBottom: 5 }}>{label}</div>
      ) : null}
      <div
        style={{
          background: bg,
          borderRadius: 12,
          boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
          padding: 8,
          height: h,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        {children}
      </div>
    </div>
  )
}

const row: CSSProperties = { display: 'flex', alignItems: 'center', justifyContent: 'space-around' }

export const demos = {
  'sf-symbols': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Spec label="systemName：同一个符号，多种形态（.fill / .circle / .slash）">
          <div style={row}>
            {[
              ['heart', 0],
              ['heart.fill', 1],
              ['heart.circle', 2],
              ['heart.slash', 3],
            ].map(([name, i]) => (
              <div key={name as string} style={{ textAlign: 'center' }}>
                <Heart
                  size={26}
                  fill={i === 1 ? ios.red : 'none'}
                  color={i === 3 ? ios.gray : ios.red}
                />
                <div style={{ fontSize: 9, color: ios.label2, marginTop: 3 }}>{name as string}</div>
              </div>
            ))}
          </div>
        </Spec>
        <div style={{ display: 'flex', gap: 10 }}>
          <Spec label="availability 可用性" w={174} h={70}>
            <div style={{ fontSize: 12, color: ios.label2, lineHeight: '18px' }}>
              新符号老系统上为空
              <div style={{ marginTop: 3 }}>
                <Code>if #available</Code>
              </div>
            </div>
          </Spec>
          <Spec label="自定义符号" w={166} h={70}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <Zap size={20} color={ios.orange} />
              <Code>Image("my.symbol")</Code>
            </div>
          </Spec>
        </div>
        <Spec label="三层名字：组件名 → 外观参数 → 实现名">
          <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Pill tint={ios.blue}>SF Symbols</Pill>
            <Pill tint={ios.orange}>weight / scale / mode</Pill>
            <Code>Image(systemName:)</Code>
          </div>
        </Spec>
      </div>
      <Caption>SF Symbols · 同一个符号换后缀就是不同形态，参数与文字排版共用一套规则</Caption>
    </div>
  ),
  'symbol-name': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Spec label="命名规律：基础名 + 后缀">
          <div style={{ display: 'grid', gap: 4 }}>
            {[
              ['heart', '轮廓'],
              ['heart.fill', '实心'],
              ['heart.circle', '外加形状'],
              ['heart.slash', '斜线划掉'],
            ].map(([name, zh], i) => (
              <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Heart
                  size={16}
                  color={i === 3 ? ios.gray : ios.red}
                  fill={i === 1 ? ios.red : 'none'}
                />
                <Code>{name}</Code>
                <span style={{ fontSize: 12, color: ios.label2, marginLeft: 'auto' }}>{zh}</span>
              </div>
            ))}
          </div>
        </Spec>
        <Spec label="写错名字只会得到一个空图标（不会报错）">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
            <div style={{ width: 26, height: 26, borderRadius: 6, border: `1.5px dashed ${ios.gray3}` }} />
            <Code>Image(systemName: "hart")</Code>
            <X size={14} color={ios.red} />
          </div>
        </Spec>
      </div>
      <Caption>Symbol name · Image(systemName:) 的参数，后缀有固定规律</Caption>
    </div>
  ),
  'symbol-weight': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Spec label="weight 9 档：同一个符号的线条粗细">
          <div style={row}>
            {[
              ['ultraLight', 1],
              ['thin', 1.4],
              ['light', 1.8],
              ['regular', 2.2],
              ['medium', 2.6],
              ['semibold', 3],
              ['bold', 3.4],
              ['heavy', 3.8],
              ['black', 4.2],
            ].map(([name, sw]) => (
              <div key={name as string} style={{ textAlign: 'center' }}>
                <Heart size={22} strokeWidth={sw as number} color={ios.label} />
                <div style={{ fontSize: 8, color: ios.label2, marginTop: 2 }}>{(name as string).slice(0, 5)}</div>
              </div>
            ))}
          </div>
        </Spec>
        <div style={{ display: 'flex', gap: 10 }}>
          <Spec label="与文字字重对齐" w={150} h={64}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Bell size={18} strokeWidth={3} color={ios.label} />
              <span style={{ fontSize: 16, fontWeight: 600, color: ios.label }}>通知</span>
            </div>
          </Spec>
          <Spec label="不是描边加粗" w={190} h={64}>
            <div style={{ fontSize: 12, color: ios.label2 }}>
              每个字重是重新设计的轮廓
              <div style={{ marginTop: 3 }}>
                <Code>.fontWeight(.semibold)</Code>
              </div>
            </div>
          </Spec>
        </div>
      </div>
      <Caption>Symbol weight · ultraLight → black 共 9 档，和文字字重同一套档位</Caption>
    </div>
  ),
  'symbol-scale': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Spec label="scale 三档：相对文字的大小">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around' }}>
            {[
              ['small', 16],
              ['medium', 22],
              ['large', 30],
            ].map(([name, size]) => (
              <div key={name as string} style={{ textAlign: 'center' }}>
                <Folder size={size as number} color={ios.blue} />
                <div style={{ fontSize: 11, color: ios.label2, marginTop: 3 }}>{name as string}</div>
              </div>
            ))}
          </div>
        </Spec>
        <div style={{ display: 'flex', gap: 10 }}>
          <Spec label="scale 是相对比例" w={174} h={64}>
            <Code>.imageScale(.large)</Code>
          </Spec>
          <Spec label="绝对尺寸用 font size" w={166} h={64}>
            <Code>.font(.system(size: 24))</Code>
          </Spec>
        </div>
      </div>
      <Caption>Symbol scale · small / medium / large 三档，不是任意点数</Caption>
    </div>
  ),
  'symbol-rendering-mode': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Spec label="同一个符号的四种渲染模式">
          <div style={row}>
            {[
              ['monochrome', ios.blue, '#fff'],
              ['hierarchical', ios.blue, 'rgba(0,122,255,0.35)'],
              ['palette', ios.red, ios.orange],
              ['multicolor', '#34C759', '#FFCC00'],
            ].map(([name, fg, bg]) => (
              <div key={name as string} style={{ textAlign: 'center' }}>
                <div style={{ position: 'relative', width: 30, height: 30, margin: '0 auto' }}>
                  <Folder size={30} color={bg as string} />
                  <Folder
                    size={30}
                    color={fg as string}
                    style={{ position: 'absolute', left: 0, top: 0, clipPath: 'inset(0 0 42% 0)' }}
                  />
                </div>
                <div style={{ fontSize: 9, color: ios.label2, marginTop: 3 }}>{name as string}</div>
              </div>
            ))}
          </div>
        </Spec>
        <Spec label="写在图片上，不是写在颜色上">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <Code>.symbolRenderingMode(.hierarchical)</Code>
          </div>
        </Spec>
      </div>
      <Caption>Rendering mode · monochrome / hierarchical / palette / multicolor 四种上色方式</Caption>
    </div>
  ),
  'hierarchical-rendering': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Spec label="只给一个主色，系统按层次算深浅">
          <div style={row}>
            {[1, 0.62, 0.34].map((alpha, i) => (
              <div key={alpha} style={{ textAlign: 'center' }}>
                <div style={{ position: 'relative', width: 40, height: 40, margin: '0 auto' }}>
                  <Bell size={40} color={ios.blue} opacity={alpha} />
                </div>
                <div style={{ fontSize: 10, color: ios.label2, marginTop: 2 }}>
                  {['主层', '次层', '第三层'][i]}
                </div>
              </div>
            ))}
          </div>
        </Spec>
        <Spec label="vs palette：hierarchical 只要一个色，palette 要逐层给色">
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
            <Pill tint={ios.blue}>hierarchical</Pill>
            <Pill tint={ios.orange}>palette</Pill>
          </div>
        </Spec>
      </div>
      <Caption>Hierarchical rendering · 一个主色 → 主层 / 次层 / 第三层由深到浅</Caption>
    </div>
  ),
  'palette-rendering': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Spec label="给每一层指定颜色（前景一层、背景一层）">
          <div style={row}>
            {[
              ['两层', ios.blue, '#fff'],
              ['三层', ios.green, '#fff'],
            ].map(([name, fg, bg]) => (
              <div key={name as string} style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 12,
                    background: fg as string,
                    display: 'grid',
                    placeItems: 'center',
                    margin: '0 auto',
                  }}
                >
                  <Zap size={22} color={bg as string} fill={bg as string} />
                </div>
                <div style={{ fontSize: 10, color: ios.label2, marginTop: 3 }}>{name as string}</div>
              </div>
            ))}
          </div>
        </Spec>
        <Spec label="颜色顺序 = 分层顺序，给反了会前景背景互换">
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Code>.foregroundStyle(.white, .green)</Code>
          </div>
        </Spec>
      </div>
      <Caption>Palette rendering · 逐层给色（UIKit：SymbolConfiguration(paletteColors:)）</Caption>
    </div>
  ),
  'multicolor-rendering': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Spec label="用符号自带的固定配色（不可逐层改）">
          <div style={row}>
            {[
              [Wifi, 'wifi', ios.blue],
              [Battery, 'battery', ios.green],
              [Cloud, 'cloud', ios.teal],
            ].map(([Icon, name, tint]) => {
              const I = Icon as typeof Wifi
              return (
                <div key={name as string} style={{ textAlign: 'center' }}>
                  <I size={28} color={tint as string} />
                  <div style={{ fontSize: 10, color: ios.label2, marginTop: 3 }}>{name as string}</div>
                </div>
              )
            })}
          </div>
        </Spec>
        <Spec label="要换品牌色就得改用 palette">
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Code>.symbolRenderingMode(.multicolor)</Code>
          </div>
        </Spec>
      </div>
      <Caption>Multicolor rendering · 颜色由符号定义，不是每个符号都支持</Caption>
    </div>
  ),
  'symbol-variant': () => {
    const [on, setOn] = useState(true)
    return (
      <div style={{ width: 360 }}>
        <div style={{ display: 'grid', gap: 10 }}>
          <Spec label="variant 开关：none / fill / slash / circle（点击切换）">
            <div
              onClick={() => setOn(!on)}
              style={{ ...row, cursor: 'pointer', justifyContent: 'center', gap: 18 }}
            >
              {[
                ['none', 'none', false],
                ['fill', 'fill', true],
                ['slash', 'slash', false],
                ['circle', 'circle', false],
              ].map(([name, v, filled]) => (
                <div key={name as string} style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: v === 'circle' ? 999 : 8,
                      border: v === 'circle' ? `1.5px solid ${ios.label}` : '1.5px solid transparent',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <Heart
                      size={22}
                      color={v === 'slash' ? ios.gray : ios.red}
                      fill={filled ? ios.red : 'none'}
                    />
                    {v === 'slash' ? (
                      <span
                        style={{
                          position: 'absolute',
                          width: 26,
                          height: 2,
                          background: ios.gray,
                          transform: 'rotate(-45deg)',
                        }}
                      />
                    ) : null}
                  </div>
                  <div style={{ fontSize: 10, color: ios.label2, marginTop: 3 }}>{name as string}</div>
                </div>
              ))}
            </div>
          </Spec>
          <Spec label="选中态 = variant(.fill)，不是换一个符号">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <Heart size={18} color={on ? ios.red : ios.gray} fill={on ? ios.red : 'none'} />
              <Code>.symbolVariant(.fill)</Code>
            </div>
          </Spec>
        </div>
        <Caption>Symbol variant · 同一个符号的轮廓开关：fill / slash / circle（点上面切换选中态）</Caption>
      </div>
    )
  },
  'symbol-effect': () => {
    const [count, setCount] = useState(0)
    return (
      <div style={{ width: 360 }}>
        <div style={{ display: 'grid', gap: 10 }}>
          <Spec label="inactive 一次性：bounce（点击播放）">
            <div
              onClick={() => setCount(count + 1)}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, cursor: 'pointer' }}
            >
              <span key={count} className="demo-in-spring" style={{ display: 'flex' }}>
                <Heart size={26} color={ios.red} fill={ios.red} />
              </span>
              <span style={{ fontSize: 12, color: ios.label2 }}>点我：value 变化触发一次</span>
            </div>
          </Spec>
          <div style={{ display: 'flex', gap: 10 }}>
            <Spec label="active 持续：pulse" w={110} h={70}>
              <span className="demo-loop-pulse" style={{ display: 'grid', placeItems: 'center' }}>
                <Wifi size={24} color={ios.blue} />
              </span>
            </Spec>
            <Spec label="replace 替换过渡" w={120} h={70}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                <Heart size={20} color={ios.gray} />
                <span style={{ fontSize: 11, color: ios.label2 }}>→</span>
                <Heart size={20} color={ios.red} fill={ios.red} />
              </div>
            </Spec>
            <Spec label="draw 绘制" w={100} h={70}>
              <svg width={30} height={30} viewBox="0 0 30 30">
                <circle
                  cx={15}
                  cy={15}
                  r={11}
                  fill="none"
                  stroke={ios.green}
                  strokeWidth={2.6}
                  strokeLinecap="round"
                  className="demo-loop-dash"
                />
              </svg>
            </Spec>
          </div>
        </div>
        <Caption>Symbol effect · bounce（一次性）/ pulse（持续）/ replace / draw</Caption>
      </div>
    )
  },
  'variable-symbol': () => {
    const [vol, setVol] = useState(0.6)
    return (
      <div style={{ width: 360 }}>
        <div style={{ display: 'grid', gap: 10 }}>
          <Spec label="variableValue 0–1 驱动符号形状">
            <div style={row}>
              {[0, 0.33, 0.66, 1].map((v) => (
                <div key={v} style={{ textAlign: 'center' }}>
                  <Volume2 size={26} color={ios.label} opacity={0.35 + v * 0.65} />
                  <div style={{ fontSize: 10, color: ios.label2, marginTop: 3 }}>{v}</div>
                </div>
              ))}
            </div>
          </Spec>
          <Spec label="当前值（点下面的数值切换）">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Volume2 size={20} color={ios.blue} opacity={0.35 + vol * 0.65} />
              <div style={{ flex: 1, height: 4, borderRadius: 999, background: ios.gray5 }}>
                <div style={{ width: `${vol * 100}%`, height: 4, borderRadius: 999, background: ios.blue }} />
              </div>
              <span style={{ fontSize: 12, color: ios.label2 }}>{vol.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginTop: 6 }}>
              {[0, 0.33, 0.66, 1].map((v) => (
                <span
                  key={v}
                  onClick={() => setVol(v)}
                  style={{
                    cursor: 'pointer',
                    padding: '2px 9px',
                    borderRadius: 999,
                    fontSize: 11,
                    background: vol === v ? ios.blue : 'rgba(60,60,67,0.1)',
                    color: vol === v ? '#fff' : ios.label2,
                  }}
                >
                  {v}
                </span>
              ))}
            </div>
          </Spec>
          <Spec label="只有标注为 variable 的符号支持">
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <Code>Image(systemName: "speaker.wave.3", variableValue: v)</Code>
            </div>
          </Spec>
        </div>
        <Caption>Variable symbol · 数值驱动形状（音量 / 信号 / 电量），不需要切多张图</Caption>
      </div>
    )
  },
  'symbol-configuration': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Spec label="一套配置，多处复用：pointSize + weight + scale">
          <div style={row}>
            {[
              ['20 / semibold / large', 24, 3],
              ['17 / regular / medium', 20, 2],
              ['13 / light / small', 16, 1.6],
            ].map(([name, size, sw]) => (
              <div key={name as string} style={{ textAlign: 'center' }}>
                <Bell size={size as number} strokeWidth={sw as number} color={ios.label} />
                <div style={{ fontSize: 9, color: ios.label2, marginTop: 3 }}>{name as string}</div>
              </div>
            ))}
          </div>
        </Spec>
        <Spec label="配置可以合并，后者覆盖前者">
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Code>config.applying(other)</Code>
          </div>
        </Spec>
      </div>
      <Caption>Symbol configuration · 把字号、字重、缩放打包，避免每个图标各写一遍</Caption>
    </div>
  ),
  'image-rendering-mode': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Spec label="original 保留原色 / template 只取轮廓、由前景色着色">
          <div style={row}>
            {[
              ['original', '#F75C03', '#7FB2FF'],
              ['template', ios.blue, ios.blue],
            ].map(([name, c1, c2]) => (
              <div key={name as string} style={{ textAlign: 'center' }}>
                <svg width={46} height={46} viewBox="0 0 46 46">
                  <rect x={4} y={10} width={38} height={28} rx={6} fill={c1 as string} />
                  <circle cx={23} cy={24} r={8} fill={c2 as string} />
                </svg>
                <div style={{ fontSize: 10, color: ios.label2, marginTop: 3 }}>{name as string}</div>
              </div>
            ))}
          </div>
        </Spec>
        <Spec label="template 让图标跟随主题变色（深色模式不用另备一套）">
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Code>.renderingMode(.template)</Code>
          </div>
        </Spec>
      </div>
      <Caption>Image rendering mode · 针对普通图片；符号的渲染模式是另一回事</Caption>
    </div>
  ),
  'template-image': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Spec label="同一张模板图，不同前景色">
          <div style={row}>
            {[ios.blue, ios.red, ios.green, ios.label].map((c) => (
              <div key={c} style={{ textAlign: 'center' }}>
                <ImageIcon size={28} color={c} />
                <div style={{ fontSize: 9, color: ios.label2, marginTop: 3 }}>{c}</div>
              </div>
            ))}
          </div>
        </Spec>
        <div style={{ display: 'flex', gap: 10 }}>
          <Spec label="有 alpha 才能做模板" w={174} h={64}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 26, height: 26, borderRadius: 6, background: `linear-gradient(90deg, ${ios.label} 50%, transparent 50%)`, border: `1px dashed ${ios.gray3}` }} />
              <span style={{ fontSize: 12, color: ios.label2 }}>形状来自 alpha</span>
            </div>
          </Spec>
          <Spec label="能换 SF Symbols 就换" w={166} h={64}>
            <div style={{ fontSize: 12, color: ios.label2 }}>
              符号支持字重和动效
              <div style={{ marginTop: 3 }}>
                <Code>withRenderingMode</Code>
              </div>
            </div>
          </Spec>
        </div>
      </div>
      <Caption>Template image · 只取形状，颜色由 foregroundStyle / tintColor 决定</Caption>
    </div>
  ),
  'app-icon': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Spec label="你提交方形图，系统裁成 squircle 超椭圆">
          <div style={row}>
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: 54,
                  height: 54,
                  background: 'linear-gradient(135deg,#F75C03,#FFB37A)',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 15,
                    boxShadow: '0 0 0 2px #fff, 0 0 0 3px rgba(0,0,0,0.25)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'grid',
                    placeItems: 'center',
                    color: '#fff',
                  }}
                >
                  <Star size={20} fill="#fff" />
                </div>
              </div>
              <div style={{ fontSize: 10, color: ios.label2, marginTop: 3 }}>方形原图</div>
            </div>
            <span style={{ fontSize: 16, color: ios.gray }}>→</span>
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 15,
                  background: 'linear-gradient(135deg,#F75C03,#FFB37A)',
                  display: 'grid',
                  placeItems: 'center',
                  color: '#fff',
                  boxShadow: '0 6px 14px -6px rgba(0,0,0,0.4)',
                }}
              >
                <Star size={20} fill="#fff" />
              </div>
              <div style={{ fontSize: 10, color: ios.label2, marginTop: 3 }}>系统裁切后</div>
            </div>
          </div>
        </Spec>
        <Spec label="light / dark / tinted 三套外观">
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
            {[
              ['light', '#fff', ios.label],
              ['dark', '#1C1C1E', '#fff'],
              ['tinted', '#007AFF', '#fff'],
            ].map(([name, bg, fg]) => (
              <div key={name as string} style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 11,
                    background: bg as string,
                    boxShadow: '0 0 0 1px rgba(0,0,0,0.08)',
                    display: 'grid',
                    placeItems: 'center',
                    color: fg as string,
                  }}
                >
                  <Star size={17} />
                </div>
                <div style={{ fontSize: 10, color: ios.label2, marginTop: 3 }}>{name as string}</div>
              </div>
            ))}
          </div>
        </Spec>
      </div>
      <Caption>App icon · 提交 1024×1024 方形图，不要自己切圆角</Caption>
    </div>
  ),
  'icon-grid': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Spec label="画布 / 安全区 / 关键线">
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div
              style={{
                position: 'relative',
                width: 132,
                height: 132,
                background: 'linear-gradient(135deg,#F75C03,#FFB37A)',
                boxShadow: '0 0 0 1px rgba(0,0,0,0.08)',
              }}
            >
              <div style={{ position: 'absolute', inset: 0, border: `1.5px dashed rgba(255,255,255,0.9)` }} />
              <div
                style={{
                  position: 'absolute',
                  inset: 16,
                  border: `1.5px dashed rgba(255,255,255,0.75)`,
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <Star size={30} color="#fff" fill="#fff" />
              </div>
              <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1, background: 'rgba(255,255,255,0.45)' }} />
              <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 1, background: 'rgba(255,255,255,0.45)' }} />
            </div>
          </div>
        </Spec>
        <Spec label="主体大小一致 > 画布尺寸一致">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <Ruler size={16} color={ios.label2} />
            <Code>1024 × 1024</Code>
            <span style={{ fontSize: 12, color: ios.label2 }}>只导出一张</span>
          </div>
        </Spec>
      </div>
      <Caption>Icon grid · 画布、安全区与关键线（Apple Design Resources 模板）</Caption>
    </div>
  ),
  'glyph-vs-symbol': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Spec label="glyph 来自字体 / symbol 带语义 / 位图图标不参与排版">
          <div style={{ display: 'grid', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Type size={18} color={ios.label} />
              <span style={{ fontSize: 15 }}>glyph 字形</span>
              <Code>San Francisco</Code>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Heart size={18} color={ios.red} />
              <span style={{ fontSize: 15 }}>symbol 符号</span>
              <Code>Image(systemName:)</Code>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 18, height: 18, background: ios.gray4, borderRadius: 2 }} />
              <span style={{ fontSize: 15 }}>位图图标</span>
              <span style={{ fontSize: 11, color: ios.label2 }}>基线对不齐</span>
            </div>
          </div>
        </Spec>
        <Spec label="符号与文字共用基线、字重和缩放规则">
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 4 }}>
            <Heart size={17} color={ios.red} style={{ transform: 'translateY(2px)' }} />
            <span style={{ fontSize: 17, fontWeight: 600 }}>收藏</span>
            <span style={{ fontSize: 13, color: ios.label2 }}>12 条</span>
          </div>
        </Spec>
      </div>
      <Caption>Glyph vs symbol · 符号被拉进文字排版体系，位图图标需要手动对齐</Caption>
    </div>
  ),
  'custom-symbol': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <Spec label="把品牌矢量图标按模板分层导出 → 运行时就是一枚 SF Symbol">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
            <Layer label="矢量原稿" w={84} h={46} tint={ios.orange} />
            <span style={{ fontSize: 14, color: ios.gray }}>→</span>
            <Layer label="分层导出" w={84} h={46} tint={ios.blue} dashed />
            <span style={{ fontSize: 14, color: ios.gray }}>→</span>
            <div style={{ width: 46, height: 46, borderRadius: 12, background: ios.gray6, display: 'grid', placeItems: 'center' }}>
              <Zap size={20} color={ios.orange} />
            </div>
          </div>
        </Spec>
        <Spec label="导出后和其他符号用法一致（字重 / 渲染模式都生效）">
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Code>Image("brand.symbol")</Code>
          </div>
        </Spec>
      </div>
      <Caption>Custom symbol · 用 SF Symbols App 按模板导出，别做成 PNG</Caption>
    </div>
  ),
  'symbol-animation-trigger': () => {
    const [loading, setLoading] = useState(true)
    return (
      <div style={{ width: 360 }}>
        <div style={{ display: 'grid', gap: 10 }}>
          <Spec label="inactive：给一个会变化的 value，变化时播一次">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <Code>.symbolEffect(.bounce, value: count)</Code>
              <span style={{ fontSize: 12, color: ios.label2 }}>count 变了才播</span>
            </div>
          </Spec>
          <Spec label="active：isActive 为 true 时持续播（点一下切换）">
            <div
              onClick={() => setLoading(!loading)}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, cursor: 'pointer' }}
            >
              <span className={loading ? 'demo-loop-pulse' : undefined} style={{ display: 'grid', placeItems: 'center' }}>
                <Wifi size={22} color={loading ? ios.blue : ios.gray} />
              </span>
              <span style={{ fontSize: 12, color: ios.label2 }}>isActive: {loading ? 'true' : 'false'}</span>
            </div>
          </Spec>
          <Spec label="只写 symbolEffect 不给 value / isActive → 永远不播">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <X size={14} color={ios.red} />
              <Code>.symbolEffect(.bounce)</Code>
            </div>
          </Spec>
        </div>
        <Caption>Symbol animation trigger · 什么时候播：value 变化（一次性）或 isActive（持续）</Caption>
      </div>
    )
  },
  'symbol-color': () => {
    const [on, setOn] = useState(true)
    return (
      <div style={{ width: 360 }}>
        <div style={{ display: 'grid', gap: 10 }}>
          <Spec label="语义色 / 强调色 / 状态色（点图标切换状态）">
            <div style={row}>
              <div style={{ textAlign: 'center' }}>
                <Heart size={26} color={ios.label} />
                <div style={{ fontSize: 9, color: ios.label2, marginTop: 3 }}>.primary</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <Heart size={26} color={ios.label2} />
                <div style={{ fontSize: 9, color: ios.label2, marginTop: 3 }}>.secondary</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <Heart size={26} color={ios.orange} />
                <div style={{ fontSize: 9, color: ios.label2, marginTop: 3 }}>accent</div>
              </div>
              <div
                onClick={() => setOn(!on)}
                style={{ textAlign: 'center', cursor: 'pointer' }}
              >
                <Heart size={26} color={on ? ios.red : ios.gray} fill={on ? ios.red : 'none'} />
                <div style={{ fontSize: 9, color: ios.label2, marginTop: 3 }}>{on ? '选中' : '未选中'}</div>
              </div>
            </div>
          </Spec>
          <Spec label="颜色来自语义色，不要写死十六进制（深色模式会失效）">
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <Code>.foregroundStyle(isOn ? .blue : .secondary)</Code>
            </div>
          </Spec>
        </div>
        <Caption>Symbol color · 上色方式取决于渲染模式；状态换色要连同 variant 一起换</Caption>
      </div>
    )
  },
} as const
