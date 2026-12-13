/**
 * 页面切换分类的 demo。每个词条一个 key，与 data/entries/navigation.ts 的 entry.demo 对应。
 * 统一用 kit.tsx 的积木拼，设计宽度 360px；用小方块 + 箭头画「栈的变化」，并标上 API 名。
 */
import type { CSSProperties, ReactNode } from 'react'
import { Alert, Caption, Code, FONT, Layer, NavBar, Pill, Popover, TabBar, ios } from './kit'
import { Bell, House, Person, Search } from 'lucide-react'

/** 一块 mini 屏幕 */
function Mini({
  w = 100,
  h = 80,
  bg = '#fff',
  children,
  style,
}: {
  w?: number
  h?: number
  bg?: string
  children?: ReactNode
  style?: CSSProperties
}) {
  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: 12,
        background: bg,
        boxShadow: '0 0 0 1px rgba(0,0,0,0.06)',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: FONT,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

/** 栈里的一页 */
function PageBox({
  label,
  tint = ios.blue,
  w = 80,
  h = 20,
  dashed = false,
}: {
  label: string
  tint?: string
  w?: number
  h?: number
  dashed?: boolean
}) {
  return <Layer label={label} w={w} h={h} tint={tint} radius={6} dashed={dashed} />
}

/** 文字箭头 */
function Arrow({ dir = 'right', label }: { dir?: 'right' | 'left' | 'up' | 'down'; label?: string }) {
  const glyph = { right: '→', left: '←', up: '↑', down: '↓' }[dir]
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
        minWidth: 18,
      }}
    >
      <span style={{ fontSize: 16, lineHeight: '18px', color: ios.gray }}>{glyph}</span>
      {label ? (
        <span style={{ fontFamily: FONT, fontSize: 10, lineHeight: '12px', color: ios.gray }}>
          {label}
        </span>
      ) : null}
    </div>
  )
}

/** 一行示意图 */
function Line({
  children,
  gap = 8,
  align = 'flex-start',
}: {
  children: ReactNode
  gap?: number
  align?: 'flex-start' | 'center' | 'flex-end'
}) {
  return (
    <div style={{ display: 'flex', gap, justifyContent: 'center', alignItems: align }}>
      {children}
    </div>
  )
}

/** 一列：示意 + 代码标签 */
function Col({
  children,
  label,
  w = 100,
}: {
  children: ReactNode
  label: ReactNode
  w?: number
}) {
  return (
    <div
      style={{
        width: w,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
      }}
    >
      {children}
      {typeof label === 'string' ? <Code>{label}</Code> : label}
    </div>
  )
}

interface StackPage {
  label: string
  tint?: string
  dashed?: boolean
}

/** 一列导航栈：根页在下，新页压在上面 */
function StackCol({
  pages,
  label,
  w = 100,
  h = 84,
}: {
  pages: StackPage[]
  label: string
  w?: number
  h?: number
}) {
  return (
    <Col w={w} label={label}>
      <Mini
        w={w}
        h={h}
        style={{
          display: 'flex',
          flexDirection: 'column-reverse',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: 4,
          padding: 6,
        }}
      >
        {pages.map((p, i) => (
          <PageBox
            key={`${p.label}-${i}`}
            label={p.label}
            tint={p.tint ?? ios.blue}
            w={w - 20}
            h={20}
            dashed={p.dashed}
          />
        ))}
      </Mini>
    </Col>
  )
}

/** mini 浮层：dim + 底部面板 */
function MiniSheet({
  h = 84,
  panel = 40,
  tint = ios.blue,
  label,
  grabber = true,
  full = false,
}: {
  h?: number
  panel?: number
  tint?: string
  label?: string
  grabber?: boolean
  full?: boolean
}) {
  return (
    <Mini w={100} h={h} bg={ios.bgGrouped}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.22)' }} />
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: panel,
          background: 'rgba(250,250,252,0.96)',
          borderRadius: full ? 0 : '10px 10px 0 0',
          boxShadow: '0 -4px 12px -6px rgba(15,23,42,0.3)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: 4,
        }}
      >
        {grabber ? (
          <div
            style={{ width: 22, height: 3, borderRadius: 2, background: 'rgba(60,60,67,0.3)' }}
          />
        ) : null}
        {label ? (
          <div style={{ marginTop: 4 }}>
            <PageBox label={label} tint={tint} w={76} h={16} />
          </div>
        ) : null}
      </div>
    </Mini>
  )
}

const TAB_ITEMS = [
  { icon: House, label: '首页' },
  { icon: Search, label: '搜索' },
  { icon: Bell, label: '通知' },
  { icon: Person, label: '我的' },
]

export const demos = {
  'navigation-stack': () => (
    <div style={{ width: 360 }}>
      <Line>
        <StackCol pages={[{ label: '根页' }]} label="path = [root]" w={96} />
        <Arrow dir="right" label="push" />
        <StackCol
          pages={[{ label: '根页' }, { label: '详情', tint: ios.teal }]}
          label="path.append"
          w={96}
        />
        <Arrow dir="left" label="pop" />
        <StackCol
          pages={[{ label: '根页' }, { label: '详情', tint: ios.teal }, { label: '预订', tint: ios.orange }]}
          label="removeLast()"
          w={96}
          h={96}
        />
      </Line>
      <Caption>NavigationStack(path:) · push 压栈 / pop 弹栈，栈顶那页决定当前界面</Caption>
    </div>
  ),
  'navigation-split-view': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={212} label="sidebar: content: detail:">
          <Mini w={212} h={84} style={{ display: 'flex', gap: 4, padding: 6 }}>
            <PageBox label="sidebar" tint={ios.indigo} w={56} h={68} />
            <PageBox label="content" tint={ios.blue} w={66} h={68} />
            <PageBox label="detail" tint={ios.teal} w={66} h={68} />
          </Mini>
        </Col>
        <Arrow dir="right" label="窄屏" />
        <Col w={100} label="折叠成栈">
          <Mini
            w={100}
            h={84}
            style={{
              display: 'flex',
              flexDirection: 'column-reverse',
              justifyContent: 'flex-start',
              alignItems: 'center',
              gap: 4,
              padding: 6,
            }}
          >
            <PageBox label="sidebar" tint={ios.indigo} w={80} h={20} />
            <PageBox label="content" tint={ios.blue} w={80} h={20} />
            <PageBox label="detail" tint={ios.teal} w={80} h={20} />
          </Mini>
        </Col>
      </Line>
      <Caption>NavigationSplitView · 宽屏并排成栏，compact 宽度自动折叠成层级栈</Caption>
    </div>
  ),
  'navigation-link': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={150} label="NavigationLink(value:)">
          <Mini w={150} h={84} style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 5 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <PageBox label="行 A" tint={ios.blue} w={78} h={20} />
              <span style={{ fontSize: 12, color: ios.gray3 }}>›</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <PageBox label="行 B" tint={ios.gray} w={78} h={20} />
              <span style={{ fontSize: 12, color: ios.gray3 }}>›</span>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 10, color: ios.gray }}>
              只带数据，目标页在路由表
            </div>
          </Mini>
        </Col>
        <Arrow dir="right" label="点击" />
        <Col w={150} label=".navigationDestination(for:)">
          <Mini w={150} h={84} style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 5 }}>
            <PageBox label="详情页" tint={ios.teal} w={134} h={28} />
            <div style={{ fontFamily: FONT, fontSize: 10, color: ios.gray }}>
              按值的类型分发目标页
            </div>
          </Mini>
        </Col>
      </Line>
      <Caption>value 型链接由路由表提供目标页 · destination 型把目标页内嵌在链接里</Caption>
    </div>
  ),
  'navigation-path': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={120} label="NavigationPath">
          <Mini
            w={120}
            h={96}
            style={{
              display: 'flex',
              flexDirection: 'column-reverse',
              justifyContent: 'flex-start',
              alignItems: 'center',
              gap: 4,
              padding: 6,
            }}
          >
            <PageBox label="根页" tint={ios.gray} w={100} h={20} />
            <PageBox label="详情" tint={ios.blue} w={100} h={20} />
            <PageBox label="预订" tint={ios.teal} w={100} h={20} />
            <PageBox label="支付" tint={ios.orange} w={100} h={20} />
          </Mini>
        </Col>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: 200 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Code>path.append(route)</Code>
            <span style={{ fontFamily: FONT, fontSize: 11, color: ios.gray }}>推入一层</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Code>path.removeLast(2)</Code>
            <span style={{ fontFamily: FONT, fontSize: 11, color: ios.gray }}>弹两层</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Code>path.count</Code>
            <span style={{ fontFamily: FONT, fontSize: 11, color: ios.gray }}>当前深度</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Code>path.codable</Code>
            <span style={{ fontFamily: FONT, fontSize: 11, color: ios.gray }}>可编码恢复</span>
          </div>
          <Pill tint={ios.orange}>类型擦除：同一个栈可混放不同路由</Pill>
        </div>
      </Line>
      <Caption>NavigationPath 保存「栈里有哪些页面」· 是状态，不是控件</Caption>
    </div>
  ),
  'tab-view': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={160} label="selection: .home">
          <Mini w={160} h={86}>
            <div style={{ padding: 8 }}>
              <PageBox label="首页内容" tint={ios.blue} w={144} h={24} />
            </div>
            <div style={{ position: 'absolute', left: 6, right: 6, bottom: 6 }}>
              <TabBar items={TAB_ITEMS} active={0} glass={false} dense />
            </div>
          </Mini>
        </Col>
        <Col w={160} label="selection: .search">
          <Mini w={160} h={86}>
            <div style={{ padding: 8 }}>
              <PageBox label="搜索内容" tint={ios.teal} w={144} h={24} />
            </div>
            <div style={{ position: 'absolute', left: 6, right: 6, bottom: 6 }}>
              <TabBar items={TAB_ITEMS} active={1} glass={false} dense />
            </div>
          </Mini>
        </Col>
      </Line>
      <Caption>TabView(selection:) · Tab 之间并列切换，不产生层级关系</Caption>
    </div>
  ),
  'sheet-presentation': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col label="[.medium]" w={104}>
          <MiniSheet h={84} panel={42} label="半高" tint={ios.blue} />
        </Col>
        <Col label="[.medium, .large]" w={104}>
          <MiniSheet h={84} panel={56} label="可拖拽" tint={ios.teal} />
        </Col>
        <Col label="[.large]" w={104}>
          <MiniSheet h={84} panel={76} label="全高" tint={ios.orange} />
        </Col>
      </Line>
      <Caption>.presentationDetents(_:) 决定停靠档位 · .presentationDragIndicator(.visible) 显示拖拽横线</Caption>
    </div>
  ),
  'full-screen-cover': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={150} label=".sheet">
          <Mini w={150} h={88} bg={ios.bgGrouped}>
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.22)' }} />
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                height: 46,
                background: 'rgba(250,250,252,0.96)',
                borderRadius: '10px 10px 0 0',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                paddingTop: 4,
              }}
            >
              <div style={{ width: 24, height: 3, borderRadius: 2, background: 'rgba(60,60,67,0.3)' }} />
              <div style={{ marginTop: 4 }}>
                <PageBox label="可下拉关闭" tint={ios.blue} w={110} h={18} />
              </div>
            </div>
          </Mini>
        </Col>
        <Col w={150} label=".fullScreenCover">
          <Mini w={150} h={88} bg="#fff">
            <div style={{ position: 'absolute', inset: 0, background: `color-mix(in srgb, ${ios.orange} 14%, #fff)` }} />
            <div style={{ position: 'absolute', top: 6, right: 6 }}>
              <PageBox label="✕ 关闭" tint={ios.red} w={50} h={18} />
            </div>
            <div style={{ position: 'absolute', top: 30, left: 20, right: 20 }}>
              <PageBox label="盖满全屏" tint={ios.orange} w={110} h={24} />
            </div>
            <div
              style={{
                position: 'absolute',
                bottom: 6,
                left: 0,
                right: 0,
                textAlign: 'center',
                fontFamily: FONT,
                fontSize: 10,
                color: ios.gray,
              }}
            >
              无下拉手势，必须自己提供退出
            </div>
          </Mini>
        </Col>
      </Line>
      <Caption>.fullScreenCover 盖满全屏且不能下拉关闭 · 页面里必须放关闭按钮</Caption>
    </div>
  ),
  'popover-presentation': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={200} label=".popover(arrowEdge:)">
          <Mini w={200} h={96} bg={ios.bgGrouped} style={{ padding: 8 }}>
            <PageBox label="触发按钮" tint={ios.blue} w={70} h={18} />
            <div style={{ position: 'absolute', top: 34, left: 40 }}>
              <Popover arrow="top" w={130}>
                <div style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <PageBox label="选项 1" tint={ios.teal} w={114} h={16} />
                  <PageBox label="选项 2" tint={ios.gray} w={114} h={16} />
                </div>
              </Popover>
            </div>
          </Mini>
        </Col>
        <Arrow dir="right" label="窄屏" />
        <Col w={110} label=".sheet 适配">
          <MiniSheet h={96} panel={52} label="自动降级" tint={ios.teal} />
        </Col>
      </Line>
      <Caption>.popover 锚定在控件旁并带箭头 · iPhone 上默认降级成 sheet，可用 .presentationCompactAdaptation 关闭</Caption>
    </div>
  ),
  'alert-presentation': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={150} label=".alert（2 个按钮）">
          <div style={{ height: 96, display: 'flex', alignItems: 'center' }}>
            <Alert
              title="删除这张照片？"
              message="删除后无法恢复"
              buttons={[{ label: '取消', style: 'cancel' }, { label: '删除', style: 'destructive' }]}
              w={150}
            />
          </div>
        </Col>
        <Col w={150} label=".confirmationDialog">
          <div style={{ height: 96, display: 'flex', alignItems: 'center' }}>
            <div
              style={{
                width: 150,
                borderRadius: 12,
                background: 'rgba(250,250,252,0.92)',
                boxShadow: '0 10px 24px -12px rgba(15,23,42,0.3), 0 0 0 1px rgba(0,0,0,0.05)',
                overflow: 'hidden',
                fontFamily: FONT,
              }}
            >
              {['分享', '复制链接', '删除'].map((t, i) => (
                <div
                  key={t}
                  style={{
                    padding: '7px 8px',
                    textAlign: 'center',
                    fontSize: 13,
                    lineHeight: '18px',
                    color: t === '删除' ? ios.red : ios.blue,
                    borderTop: i > 0 ? `1px solid ${ios.sep}` : undefined,
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
          </div>
        </Col>
      </Line>
      <Caption>.alert 打断流程必须回应 · .confirmationDialog 是动作后的分支选择</Caption>
    </div>
  ),
  'deep-link': () => (
    <div style={{ width: 360 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Code>myapp://order/123</Code>
          <Arrow dir="down" label="onOpenURL" />
          <Code>path.append(.order)</Code>
        </div>
        <Line>
          <Col w={110} label="冷启动：先存链接">
            <Mini w={110} h={70} style={{ padding: 6, display: 'flex', flexDirection: 'column', gap: 4, justifyContent: 'center', alignItems: 'center' }}>
              <PageBox label="待处理链接" tint={ios.orange} w={90} h={20} />
              <div style={{ fontFamily: FONT, fontSize: 10, color: ios.gray }}>根视图挂载后再追加</div>
            </Mini>
          </Col>
          <Arrow dir="right" label="解析" />
          <StackCol
            pages={[{ label: '根页', tint: ios.gray }, { label: '订单详情', tint: ios.teal }]}
            label="直接进入深层"
            w={120}
            h={70}
          />
        </Line>
      </div>
      <Caption>Deep link = 外部入口 → 内部路由 · 解析失败要回落到首页</Caption>
    </div>
  ),
  'scene-phase': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={104} label="scenePhase == .active">
          <Mini w={104} h={72} style={{ padding: 6 }}>
            <PageBox label="可交互" tint={ios.green} w={92} h={24} />
            <div style={{ fontFamily: FONT, fontSize: 10, color: ios.gray, marginTop: 4 }}>
              回到前台刷新
            </div>
          </Mini>
        </Col>
        <Col w={104} label="== .inactive">
          <Mini w={104} h={72} style={{ padding: 6 }}>
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.18)' }} />
            <PageBox label="系统弹层" tint={ios.orange} w={92} h={24} />
            <div style={{ fontFamily: FONT, fontSize: 10, color: ios.gray, marginTop: 4 }}>
              别在这里做重活
            </div>
          </Mini>
        </Col>
        <Col w={104} label="== .background">
          <Mini w={104} h={72} bg="#1C1C1E" style={{ padding: 6 }}>
            <PageBox label="已进后台" tint={ios.gray} w={92} h={24} />
            <div style={{ fontFamily: FONT, fontSize: 10, color: '#AEAEB2', marginTop: 4 }}>
              保存状态
            </div>
          </Mini>
        </Col>
      </Line>
      <Caption>ScenePhase · 进后台保存、回前台刷新，按阶段而不是按 App 级别判断</Caption>
    </div>
  ),
  'modal-presentation-style': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={80} label=".fullScreen" >
          <Mini w={80} h={76} bg={ios.bgGrouped}>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: `color-mix(in srgb, ${ios.blue} 18%, #fff)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <PageBox label="盖满" tint={ios.blue} w={60} h={18} />
            </div>
          </Mini>
        </Col>
        <Col w={80} label=".pageSheet">
          <Mini w={80} h={76} bg={ios.bgGrouped}>
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                top: 10,
                background: `color-mix(in srgb, ${ios.teal} 18%, #fff)`,
                borderRadius: '8px 8px 0 0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <PageBox label="卡片" tint={ios.teal} w={56} h={18} />
            </div>
          </Mini>
        </Col>
        <Col w={80} label=".formSheet">
          <Mini w={80} h={76} bg={ios.bgGrouped}>
            <div
              style={{
                position: 'absolute',
                left: 12,
                right: 12,
                top: 20,
                bottom: 20,
                borderRadius: 8,
                background: `color-mix(in srgb, ${ios.orange} 18%, #fff)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <PageBox label="居中" tint={ios.orange} w={44} h={18} />
            </div>
          </Mini>
        </Col>
        <Col w={80} label=".overFullScreen">
          <Mini w={80} h={76} bg="#fff">
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(0,122,255,0.18)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <PageBox label="下层仍在" tint={ios.indigo} w={64} h={18} />
            </div>
          </Mini>
        </Col>
      </Line>
      <Caption>UIModalPresentationStyle · 默认是 .pageSheet，想全屏必须显式设置</Caption>
    </div>
  ),
  'page-sheet': () => (
    <div style={{ width: 360 }}>
      <Line gap={8}>
        <Col
          w={168}
          label={
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
              <Code>pageSheet</Code>
              <span style={{ fontFamily: FONT, fontSize: 10, color: ios.gray }}>
                默认形态 · 可下拉
              </span>
            </div>
          }
        >
          <Mini w={168} h={104} bg={ios.bgGrouped}>
            <div
              aria-hidden
              style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.12)' }}
            />
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 14,
                bottom: 0,
                background: 'rgba(250,250,252,0.98)',
                borderRadius: '14px 14px 0 0',
                boxShadow: '0 -4px 12px -6px rgba(15,23,42,0.3)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                paddingTop: 6,
              }}
            >
              <div style={{ width: 26, height: 3, borderRadius: 2, background: 'rgba(60,60,67,0.3)' }} />
              <div style={{ marginTop: 8 }}>
                <PageBox label="全高卡片" tint={ios.teal} w={112} h={24} />
              </div>
              <div style={{ fontFamily: FONT, fontSize: 10, lineHeight: '13px', color: ios.gray, marginTop: 6 }}>
                下层露出顶部一条
              </div>
            </div>
          </Mini>
        </Col>
        <Col
          w={168}
          label={
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
              <div
                style={{
                  fontFamily: '"SF Mono", ui-monospace, Menlo, monospace',
                  fontSize: 9.3,
                  lineHeight: '14px',
                  padding: '2px 6px',
                  borderRadius: 5,
                  background: 'rgba(60,60,67,0.08)',
                  color: '#3a3a3c',
                  whiteSpace: 'nowrap',
                }}
              >
                <div>.interactiveDismissDisabled</div>
                <div>(true)</div>
              </div>
              <span style={{ fontFamily: FONT, fontSize: 10, color: ios.gray }}>
                禁止下拉 · 需自放关闭按钮
              </span>
            </div>
          }
        >
          <Mini w={168} h={104} bg={ios.bgGrouped}>
            <div
              aria-hidden
              style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.12)' }}
            />
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 14,
                bottom: 0,
                background: 'rgba(250,250,252,0.98)',
                borderRadius: '14px 14px 0 0',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                paddingTop: 6,
              }}
            >
              <div style={{ width: 26, height: 3, borderRadius: 2, background: 'rgba(60,60,67,0.15)' }} />
              <div style={{ marginTop: 8 }}>
                <PageBox label="不可下拉" tint={ios.red} w={112} h={24} />
              </div>
              <div style={{ marginTop: 6 }}>
                <PageBox label="关闭按钮" tint={ios.blue} w={78} h={20} />
              </div>
            </div>
          </Mini>
        </Col>
      </Line>
      <Caption>page sheet = 全高卡片 + 圆角 + 可下拉关闭 · 禁止手势后必须自己放关闭按钮</Caption>
    </div>
  ),
  'hero-transition': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={104} label="列表缩略图">
          <Mini w={104} h={80} style={{ padding: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <PageBox label="源" tint={ios.blue} w={34} h={34} />
          </Mini>
        </Col>
        <Arrow dir="right" label="push" />
        <Col w={104} label="详情大图">
          <Mini w={104} h={80} style={{ padding: 8 }}>
            <PageBox label="目标" tint={ios.blue} w={88} h={64} />
          </Mini>
        </Col>
        <Arrow dir="left" label="pop" />
        <Col w={104} label="缩回原位">
          <Mini w={104} h={80} style={{ padding: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <PageBox label="源" tint={ios.blue} w={34} h={34} />
          </Mini>
        </Col>
      </Line>
      <Caption>hero transition · 同一个对象在两页之间连续变形；UIKit 需自定义转场动画控制器</Caption>
    </div>
  ),
  'zoom-transition': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={160} label=".matchedTransitionSource(id:in:)">
          <Mini w={160} h={78} style={{ padding: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
            <PageBox label="id: A" tint={ios.teal} w={34} h={34} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
              <span style={{ fontFamily: FONT, fontSize: 11, fontWeight: 600, lineHeight: '13px' }}>
                标题
              </span>
              <span style={{ fontFamily: FONT, fontSize: 9, lineHeight: '11px', color: ios.label2 }}>
                副标题
              </span>
            </div>
          </Mini>
        </Col>
        <Arrow dir="right" label="push" />
        <Col w={160} label=".navigationTransition(.zoom(sourceID:in:))">
          <Mini w={160} h={78} style={{ padding: 8 }}>
            <PageBox label="id: A" tint={ios.teal} w={144} h={62} />
          </Mini>
        </Col>
      </Line>
      <Caption>zoom 转场要写两半：源视图 + 目标视图，同一个 id 和 Namespace，只认 push / pop</Caption>
    </div>
  ),
  'interactive-dismiss': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={150} label="默认：可下拉关闭">
          <Mini w={150} h={88} bg={ios.bgGrouped}>
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.22)' }} />
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                height: 50,
                background: 'rgba(250,250,252,0.96)',
                borderRadius: '10px 10px 0 0',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                paddingTop: 4,
              }}
            >
              <div style={{ width: 24, height: 3, borderRadius: 2, background: 'rgba(60,60,67,0.3)' }} />
              <div style={{ marginTop: 6 }}>
                <PageBox label="↓ 下拉即关" tint={ios.green} w={110} h={20} />
              </div>
            </div>
          </Mini>
        </Col>
        <Col w={150} label=".interactiveDismissDisabled(true)">
          <Mini w={150} h={88} bg={ios.bgGrouped}>
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.22)' }} />
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                height: 50,
                background: 'rgba(250,250,252,0.96)',
                borderRadius: '10px 10px 0 0',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                paddingTop: 4,
              }}
            >
              <div style={{ width: 24, height: 3, borderRadius: 2, background: 'rgba(60,60,67,0.12)' }} />
              <div style={{ marginTop: 6, display: 'flex', gap: 5 }}>
                <PageBox label="取消" tint={ios.gray} w={46} h={20} />
                <PageBox label="保存" tint={ios.blue} w={46} h={20} />
              </div>
            </div>
          </Mini>
        </Col>
      </Line>
      <Caption>禁止手势关闭后必须提供显式关闭按钮 · UIKit 用 UIAdaptivePresentationControllerDelegate 拦截</Caption>
    </div>
  ),
  'programmatic-navigation': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={104} label="path.append(route)">
          <Mini
            w={104}
            h={82}
            style={{
              display: 'flex',
              flexDirection: 'column-reverse',
              justifyContent: 'flex-start',
              alignItems: 'center',
              gap: 4,
              padding: 6,
            }}
          >
            <PageBox label="根页" tint={ios.gray} w={84} h={18} />
            <PageBox label="详情" tint={ios.blue} w={84} h={18} />
            <PageBox label="目标页" tint={ios.teal} w={84} h={18} />
          </Mini>
        </Col>
        <Arrow dir="right" label="代码" />
        <Col w={104} label="path.removeLast(2)">
          <Mini
            w={104}
            h={82}
            style={{
              display: 'flex',
              flexDirection: 'column-reverse',
              justifyContent: 'flex-start',
              alignItems: 'center',
              gap: 4,
              padding: 6,
            }}
          >
            <PageBox label="根页" tint={ios.gray} w={84} h={18} />
            <PageBox label="详情" tint={ios.gray3} w={84} h={18} dashed />
            <PageBox label="目标页" tint={ios.gray3} w={84} h={18} dashed />
          </Mini>
        </Col>
        <Col w={104} label="path = NavigationPath()">
          <Mini
            w={104}
            h={82}
            style={{
              display: 'flex',
              flexDirection: 'column-reverse',
              justifyContent: 'flex-start',
              alignItems: 'center',
              gap: 4,
              padding: 6,
            }}
          >
            <PageBox label="回到根页" tint={ios.gray} w={84} h={18} />
          </Mini>
        </Col>
      </Line>
      <Caption>代码驱动跳转 · 路径里没有对应 navigationDestination 时不会有任何反应</Caption>
    </div>
  ),
  'state-restoration': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={104} label="运行时">
          <Mini
            w={104}
            h={82}
            style={{
              display: 'flex',
              flexDirection: 'column-reverse',
              justifyContent: 'flex-start',
              alignItems: 'center',
              gap: 4,
              padding: 6,
            }}
          >
            <PageBox label="根页" tint={ios.gray} w={84} h={18} />
            <PageBox label="详情" tint={ios.blue} w={84} h={18} />
            <PageBox label="支付" tint={ios.orange} w={84} h={18} />
          </Mini>
        </Col>
        <Arrow dir="right" label="编码" />
        <Col w={104} label="@SceneStorage">
          <Mini w={104} h={82} style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 4, justifyContent: 'center' }}>
            <Code>path.codable</Code>
            <div style={{ fontFamily: FONT, fontSize: 10, color: ios.gray }}>存成轻量数据</div>
          </Mini>
        </Col>
        <Arrow dir="right" label="重启" />
        <Col w={104} label="解码回路径">
          <Mini
            w={104}
            h={82}
            style={{
              display: 'flex',
              flexDirection: 'column-reverse',
              justifyContent: 'flex-start',
              alignItems: 'center',
              gap: 4,
              padding: 6,
            }}
          >
            <PageBox label="根页" tint={ios.gray} w={84} h={18} />
            <PageBox label="详情" tint={ios.blue} w={84} h={18} />
            <PageBox label="支付" tint={ios.orange} w={84} h={18} />
          </Mini>
        </Col>
      </Line>
      <Caption>只存路径不够：页面数据也要能重新拿到，否则恢复出来是空页面</Caption>
    </div>
  ),
  'back-button-behavior': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={150} label="默认返回按钮">
          <Mini w={150} h={96}>
            <NavBar
              compact
              title="详情"
              leading={<span style={{ fontSize: 12, color: ios.blue }}>‹ 列表</span>}
            />
            <div style={{ padding: 8 }}>
              <PageBox label="pop 一层" tint={ios.blue} w={134} h={22} />
            </div>
          </Mini>
        </Col>
        <Col w={150} label=".navigationBarBackButtonHidden(true)">
          <Mini w={150} h={96}>
            <NavBar
              compact
              title="结算"
              leading={<span style={{ fontSize: 12, color: ios.red }}>取消</span>}
            />
            <div style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <PageBox label="自定义返回入口" tint={ios.red} w={134} h={18} />
              <div style={{ fontFamily: FONT, fontSize: 10, color: ios.gray }}>
                UIKit 里侧滑返回可能失效
              </div>
            </div>
          </Mini>
        </Col>
      </Line>
      <Caption>返回按钮属于 Navigation bar · 隐藏后必须给替代入口</Caption>
    </div>
  ),
  'tab-sidebar': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={160} label="compact：底部 Tab bar">
          <Mini w={160} h={90}>
            <div style={{ padding: 8 }}>
              <PageBox label="首页内容" tint={ios.blue} w={144} h={22} />
            </div>
            <div style={{ position: 'absolute', left: 6, right: 6, bottom: 6 }}>
              <TabBar items={TAB_ITEMS} active={0} glass={false} dense />
            </div>
          </Mini>
        </Col>
        <Col w={160} label=".tabViewStyle(.sidebarAdaptable)">
          <Mini w={160} h={90} style={{ display: 'flex', gap: 5, padding: 6 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: 62 }}>
              <PageBox label="首页" tint={ios.blue} w={62} h={16} />
              <PageBox label="搜索" tint={ios.gray} w={62} h={16} />
              <PageBox label="通知" tint={ios.gray} w={62} h={16} />
              <PageBox label="我的" tint={ios.gray} w={62} h={16} />
            </div>
            <div style={{ flex: 1 }}>
              <PageBox label="内容区" tint={ios.teal} w={80} h={76} />
            </div>
          </Mini>
        </Col>
      </Line>
      <Caption>tab sidebar 是 TabView 的宽屏形态 · Tab 仍是并列关系，不产生层级</Caption>
    </div>
  ),
} as const
