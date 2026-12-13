/**
 * 布局结构分类的 demo。每个词条一个 key，与 data/entries/layout.ts 的 entry.demo 对应。
 * 统一用 kit.tsx 的积木拼，设计宽度 360px；结构类用 Layer 画示意图 + Code 标 API 名。
 */
import type { CSSProperties, ReactNode } from 'react'
import { Caption, Code, FONT, Layer, Pill, ios } from './kit'

/** 示意图里的一块画板 */
function Board({
  w = 104,
  h = 76,
  children,
  style,
}: {
  w?: number
  h?: number
  children?: ReactNode
  style?: CSSProperties
}) {
  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: 10,
        background: '#fff',
        boxShadow: '0 0 0 1px rgba(0,0,0,0.06)',
        position: 'relative',
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

/** 一列：画板 + 代码标签 */
function Col({
  children,
  label,
  w = 104,
}: {
  children: ReactNode
  label: string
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
      <Code>{label}</Code>
    </div>
  )
}

/** 一行示意图 */
function Line({
  children,
  gap = 12,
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

/** 图例小字 */
function Tiny({
  children,
  tint = ios.label2,
  style,
}: {
  children: ReactNode
  tint?: string
  style?: CSSProperties
}) {
  return (
    <div style={{ fontFamily: FONT, fontSize: 11, lineHeight: '15px', color: tint, ...style }}>
      {children}
    </div>
  )
}

/** ZStack 示意：两个子视图叠在同一格，按 alignment 对齐 */
function ZCol({
  align,
  label,
}: {
  align: 'center' | 'topLeading' | 'bottomTrailing'
  label: string
}) {
  const pos: Record<
    'center' | 'topLeading' | 'bottomTrailing',
    { j: CSSProperties['justifyItems']; a: CSSProperties['alignItems'] }
  > = {
    center: { j: 'center', a: 'center' },
    topLeading: { j: 'start', a: 'start' },
    bottomTrailing: { j: 'end', a: 'end' },
  }
  const p = pos[align]
  return (
    <Col label={label}>
      <Board
        w={104}
        h={76}
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gridTemplateRows: '1fr',
          justifyItems: p.j,
          alignItems: p.a,
          padding: 6,
        }}
      >
        <Layer label="底图" w={72} h={48} tint={ios.gray} style={{ gridArea: '1 / 1' }} />
        <Layer label="标题" w={36} h={20} tint={ios.blue} style={{ gridArea: '1 / 1' }} />
      </Board>
    </Col>
  )
}

/** VStack 示意：alignment 管左右，spacing 管行距 */
function VCol({
  align,
  spacing,
  label,
}: {
  align: 'center' | 'leading' | 'trailing'
  spacing: number
  label: string
}) {
  const items = align === 'center' ? 'center' : align === 'leading' ? 'flex-start' : 'flex-end'
  return (
    <Col label={label}>
      <Board
        w={104}
        h={84}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: items,
          justifyContent: 'center',
          gap: spacing,
          padding: 6,
        }}
      >
        <Layer w={64} h={14} tint={ios.blue} radius={5} />
        <Layer w={44} h={14} tint={ios.teal} radius={5} />
        <Layer w={52} h={14} tint={ios.orange} radius={5} />
      </Board>
    </Col>
  )
}

/** HStack 示意：alignment 是纵向的 */
function HCol({
  align,
  label,
}: {
  align: 'center' | 'top' | 'bottom'
  label: string
}) {
  const items = align === 'center' ? 'center' : align === 'top' ? 'flex-start' : 'flex-end'
  return (
    <Col label={label}>
      <Board
        w={104}
        h={76}
        style={{ display: 'flex', alignItems: items, gap: 6, padding: 6 }}
      >
        <Layer label="图标" w={30} h={30} tint={ios.orange} radius={8} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Layer w={44} h={10} tint={ios.blue} radius={4} />
          <Layer w={32} h={8} tint={ios.gray} radius={4} />
        </div>
      </Board>
    </Col>
  )
}

/** Grid 列定义示意：fixed / flexible / adaptive */
function GCol({ kind, label }: { kind: 'fixed' | 'flexible' | 'adaptive'; label: string }) {
  return (
    <Col label={label}>
      <Board w={104} h={70} style={{ display: 'flex', gap: 4, padding: 6, alignItems: 'stretch' }}>
        {kind === 'fixed' ? (
          <>
            <Layer label="80" w={40} h="100%" tint={ios.blue} radius={6} />
            <Layer label="80" w={40} h="100%" tint={ios.teal} radius={6} />
          </>
        ) : null}
        {kind === 'flexible' ? (
          <>
            <Layer label="flex" w={0} h="100%" tint={ios.blue} radius={6} style={{ flex: 1 }} />
            <Layer label="flex" w={0} h="100%" tint={ios.teal} radius={6} style={{ flex: 1 }} />
          </>
        ) : null}
        {kind === 'adaptive' ? (
          <>
            <Layer label="a" w={26} h="100%" tint={ios.blue} radius={6} />
            <Layer label="a" w={26} h="100%" tint={ios.teal} radius={6} />
            <Layer label="a" w={26} h="100%" tint={ios.orange} radius={6} />
          </>
        ) : null}
      </Board>
    </Col>
  )
}

/** 安全区示意：默认 / 忽略 / 内插 */
function SafeCol({
  mode,
  label,
}: {
  mode: 'default' | 'ignore' | 'inset'
  label: string
}) {
  return (
    <Col label={label}>
      <Board w={104} h={84} style={{ overflow: 'hidden', background: mode === 'ignore' ? '#DCE8FF' : '#fff' }}>
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            marginLeft: -14,
            width: 28,
            height: 6,
            borderRadius: 4,
            background: ios.label,
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 12,
            left: 6,
            right: 6,
            bottom: 12,
            border: `1px dashed ${ios.blue}`,
            borderRadius: 4,
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 16,
            left: 10,
            right: 10,
            bottom: mode === 'inset' ? 32 : 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 3,
          }}
        >
          <Layer w="100%" h={8} tint={ios.blue} radius={3} />
          <Layer w="70%" h={8} tint={ios.gray} radius={3} />
        </div>
        {mode === 'inset' ? (
          <div
            style={{
              position: 'absolute',
              left: 6,
              right: 6,
              bottom: 12,
              height: 14,
              borderRadius: 4,
              background: ios.green,
              color: '#fff',
              fontSize: 9,
              fontFamily: FONT,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            inset
          </div>
        ) : null}
        <div
          style={{
            position: 'absolute',
            bottom: 3,
            left: '50%',
            marginLeft: -16,
            width: 32,
            height: 3,
            borderRadius: 2,
            background: ios.label,
          }}
        />
      </Board>
    </Col>
  )
}

export const demos = {
  'zstack': () => (
    <div style={{ width: 360 }}>
      <Line>
        <ZCol align="center" label=".center" />
        <ZCol align="topLeading" label=".topLeading" />
        <ZCol align="bottomTrailing" label=".bottomTrailing" />
      </Line>
      <Caption>ZStack(alignment:) · 后写的子视图在上层，alignment 决定所有子视图的对齐基准</Caption>
    </div>
  ),
  'vstack': () => (
    <div style={{ width: 360 }}>
      <Line>
        <VCol align="center" spacing={4} label="spacing: 4" />
        <VCol align="leading" spacing={4} label=".leading" />
        <VCol align="leading" spacing={12} label=".leading, 12" />
      </Line>
      <Caption>VStack(alignment:spacing:) · alignment 管左右对齐，spacing 只加在子视图之间</Caption>
    </div>
  ),
  'hstack': () => (
    <div style={{ width: 360 }}>
      <Line>
        <HCol align="center" label=".center" />
        <HCol align="top" label=".top" />
        <HCol align="bottom" label=".bottom" />
      </Line>
      <Caption>HStack(alignment:spacing:) · alignment 是纵向对齐，写 .leading 无效</Caption>
    </div>
  ),
  'lazy-vstack': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={160} label="VStack">
          <Board
            w={160}
            h={96}
            style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: 8 }}
          >
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <Layer key={i} w="100%" h={7} tint={ios.blue} radius={3} />
            ))}
          </Board>
          <Tiny>8 行一次建完</Tiny>
        </Col>
        <Col w={160} label="LazyVStack">
          <Board
            w={160}
            h={96}
            style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: 8 }}
          >
            {[0, 1, 2].map((i) => (
              <Layer key={i} w="100%" h={7} tint={ios.blue} radius={3} />
            ))}
            {[3, 4, 5, 6, 7].map((i) => (
              <Layer key={i} w="100%" h={7} tint={ios.gray3} radius={3} dashed />
            ))}
          </Board>
          <Tiny>只建可见行（虚线未创建）</Tiny>
        </Col>
      </Line>
      <Caption>LazyVStack 必须放进 ScrollView 才有懒加载</Caption>
    </div>
  ),
  'lazy-hstack': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={160} label="HStack">
          <Board
            w={160}
            h={66}
            style={{ display: 'flex', alignItems: 'center', gap: 5, padding: 8, overflow: 'hidden' }}
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <Layer key={i} w={26} h={44} tint={ios.blue} radius={6} />
            ))}
          </Board>
          <Tiny>5 张一次建完</Tiny>
        </Col>
        <Col w={160} label="LazyHStack">
          <Board
            w={160}
            h={66}
            style={{ display: 'flex', alignItems: 'center', gap: 5, padding: 8, overflow: 'hidden' }}
          >
            {[0, 1].map((i) => (
              <Layer key={i} w={26} h={44} tint={ios.blue} radius={6} />
            ))}
            {[2, 3, 4].map((i) => (
              <Layer key={i} w={26} h={44} tint={ios.gray3} radius={6} dashed />
            ))}
          </Board>
          <Tiny>只建可见卡片</Tiny>
        </Col>
      </Line>
      <Caption>ScrollView(.horizontal) + LazyHStack · 配合 .scrollTargetBehavior(.viewAligned) 吸附</Caption>
    </div>
  ),
  'grid': () => (
    <div style={{ width: 360 }}>
      <Line>
        <GCol kind="fixed" label=".fixed(80)" />
        <GCol kind="flexible" label=".flexible()" />
        <GCol kind="adaptive" label=".adaptive" />
      </Line>
      <Caption>GridItem(.fixed / .flexible / .adaptive) 决定列宽与列数</Caption>
    </div>
  ),
  'grid-row': () => (
    <div style={{ width: 360 }}>
      <Board
        w={336}
        h={92}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 4,
          padding: 8,
        }}
      >
        <Layer
          label="gridCellColumns(3)"
          w="100%"
          h={20}
          tint={ios.indigo}
          radius={6}
          style={{ gridColumn: '1 / span 3' }}
        />
        <Layer label="1" w="100%" h={22} tint={ios.blue} radius={6} />
        <Layer label="2" w="100%" h={22} tint={ios.blue} radius={6} />
        <Layer label="3" w="100%" h={22} tint={ios.blue} radius={6} />
        <Layer
          label="span 2"
          w="100%"
          h={22}
          tint={ios.teal}
          radius={6}
          style={{ gridColumn: '1 / span 2' }}
        />
        <Layer label="3" w="100%" h={22} tint={ios.gray} radius={6} />
      </Board>
      <Caption>GridRow · 跨列用 .gridCellColumns(_:)，整列对齐用 .gridColumnAlignment(_:)</Caption>
    </div>
  ),
  'spacer': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={160} label="无 Spacer">
          <Board w={160} h={52} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: 8 }}>
            <Layer label="标题" w={52} h={22} tint={ios.blue} radius={6} />
            <Layer label="完成" w={40} h={22} tint={ios.green} radius={6} />
          </Board>
        </Col>
        <Col w={160} label="Spacer()">
          <Board w={160} h={52} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: 8 }}>
            <Layer label="标题" w={52} h={22} tint={ios.blue} radius={6} />
            <Layer
              label="Spacer"
              w={0}
              h={22}
              tint={ios.gray3}
              radius={6}
              dashed
              style={{ flex: 1, minWidth: 36, fontSize: 10.5, whiteSpace: 'nowrap' }}
            />
            <Layer label="完成" w={40} h={22} tint={ios.green} radius={6} />
          </Board>
        </Col>
      </Line>
      <Caption>Spacer(minLength:) 吃掉主轴剩余空间，把内容推到两端</Caption>
    </div>
  ),
  'divider': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={160} label="VStack → 横线">
          <Board
            w={160}
            h={66}
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 6, padding: 8 }}
          >
            <Layer label="第一段" w="100%" h={14} tint={ios.blue} radius={5} />
            <div style={{ height: 1, background: ios.sep }} />
            <Layer label="第二段" w="100%" h={14} tint={ios.teal} radius={5} />
          </Board>
        </Col>
        <Col w={160} label="HStack → 竖线">
          <Board w={160} h={66} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: 8 }}>
            <Layer label="左" w={56} h={22} tint={ios.blue} radius={5} />
            <div style={{ width: 1, alignSelf: 'stretch', background: ios.sep }} />
            <Layer label="右" w={56} h={22} tint={ios.teal} radius={5} />
          </Board>
        </Col>
      </Line>
      <Caption>Divider() 的方向由所在容器决定 · 颜色用系统 separator，深色模式自动适配</Caption>
    </div>
  ),
  'alignment-guide': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={160} label=".center">
          <Board w={160} h={64} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: 8 }}>
            <Layer label="图标" w={28} h={28} tint={ios.orange} radius={8} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Layer w={70} h={12} tint={ios.blue} radius={4} />
              <Layer w={50} h={8} tint={ios.gray} radius={4} />
            </div>
          </Board>
        </Col>
        <Col w={160} label=".firstTextBaseline">
          <Board
            w={160}
            h={64}
            style={{ display: 'flex', alignItems: 'flex-end', gap: 6, padding: 8 }}
          >
            <Layer label="图标" w={28} h={28} tint={ios.orange} radius={8} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Layer w={70} h={12} tint={ios.blue} radius={4} />
              <Layer w={50} h={8} tint={ios.gray} radius={4} />
            </div>
            <div
              style={{
                position: 'absolute',
                left: 8,
                right: 8,
                bottom: 8,
                borderTop: `1px dashed ${ios.red}`,
              }}
            />
          </Board>
        </Col>
      </Line>
      <Caption>.alignmentGuide(_:computeValue:) 改写参考线 · 文字基线对齐用 .firstTextBaseline</Caption>
    </div>
  ),
  'safe-area': () => (
    <div style={{ width: 360 }}>
      <Line>
        <SafeCol mode="default" label="默认" />
        <SafeCol mode="ignore" label=".ignoresSafeArea" />
        <SafeCol mode="inset" label=".safeAreaInset" />
      </Line>
      <Caption>Safe area · 背景铺满用 .ignoresSafeArea，加自己的栏用 .safeAreaInset(edge:)</Caption>
    </div>
  ),
  'geometry-reader': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={160} label="proxy.size">
          <Board w={160} h={70} style={{ padding: 8 }}>
            <div
              style={{
                position: 'absolute',
                inset: 8,
                border: `1px dashed ${ios.gray2}`,
                borderRadius: 6,
              }}
            />
            <Layer
              label="子视图"
              w={56}
              h={20}
              tint={ios.blue}
              radius={5}
              style={{ position: 'absolute', top: 8, left: 8 }}
            />
            <Tiny tint={ios.gray} style={{ position: 'absolute', right: 12, bottom: 10 }}>
              topLeading
            </Tiny>
          </Board>
        </Col>
        <Col w={160} label=".frame(maxWidth: .infinity)">
          <Board
            w={160}
            h={70}
            style={{ padding: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <Layer label="撑满父容器" w={144} h={20} tint={ios.teal} radius={5} />
          </Board>
        </Col>
      </Line>
      <Caption>GeometryReader 读父容器给的空间 · 子视图默认 topLeading，不会自动居中</Caption>
    </div>
  ),
  'view-that-fits': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={104} label="宽：完整版">
          <Board w={104} h={64} style={{ display: 'flex', alignItems: 'center', padding: 8 }}>
            <Layer label="完整标题" w="100%" h={22} tint={ios.blue} radius={6} />
          </Board>
        </Col>
        <Col w={104} label="中：缩写版">
          <Board w={104} h={64} style={{ display: 'flex', alignItems: 'center', padding: 8 }}>
            <Layer label="缩写" w={52} h={22} tint={ios.teal} radius={6} />
            <Layer label="…" w={22} h={22} tint={ios.gray3} radius={6} dashed />
          </Board>
        </Col>
        <Col w={104} label="窄：图标版">
          <Board
            w={104}
            h={64}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 8 }}
          >
            <Layer label="图标" w={26} h={22} tint={ios.orange} radius={6} />
          </Board>
        </Col>
      </Line>
      <Caption>ViewThatFits(in:content:) · 候选按从大到小排列，选第一个放得下的</Caption>
    </div>
  ),
  'container-relative-frame': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={160} label="width * 0.85">
          <Board w={160} h={62} style={{ display: 'flex', alignItems: 'center', padding: 8 }}>
            <Layer label="85%" w={122} h={40} tint={ios.blue} radius={6} />
          </Board>
        </Col>
        <Col w={160} label="count: 4, span: 1">
          <Board w={160} h={62} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: 8 }}>
            {[0, 1, 2, 3].map((i) => (
              <Layer key={i} label="1/4" w={0} h={40} tint={ios.teal} radius={6} style={{ flex: 1 }} />
            ))}
          </Board>
        </Col>
      </Line>
      <Caption>.containerRelativeFrame(_:alignment:_:) 按容器尺寸定比例，或用 count / span 分格</Caption>
    </div>
  ),
  'layout-priority': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={160} label="优先级相同">
          <Board w={160} h={52} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: 8 }}>
            <Layer label="标题被压缩" w={0} h={20} tint={ios.blue} radius={5} style={{ flex: 1 }} />
            <Layer label="图标" w={44} h={20} tint={ios.orange} radius={5} />
          </Board>
        </Col>
        <Col w={160} label=".layoutPriority(1)">
          <Board w={160} h={52} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: 8 }}>
            <Layer label="标题先占满" w={0} h={20} tint={ios.blue} radius={5} style={{ flex: 1 }} />
            <Layer label="图标" w={34} h={20} tint={ios.gray3} radius={5} dashed style={{ fontSize: 10 }} />
          </Board>
        </Col>
      </Line>
      <Caption>.layoutPriority(_:) · 优先级高的子视图先拿到理想尺寸；UIKit 用压缩 / 拉伸优先级</Caption>
    </div>
  ),
  'fixed-size': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={160} label="默认协商">
          <Board w={160} h={60} style={{ padding: 8 }}>
            <Layer label="文字被压缩成一行" w="100%" h={16} tint={ios.gray} radius={5} />
          </Board>
        </Col>
        <Col w={160} label=".fixedSize()">
          <Board w={160} h={60} style={{ padding: 8, overflow: 'hidden' }}>
            <Layer label="按理想尺寸" w={104} h={36} tint={ios.blue} radius={5} />
          </Board>
        </Col>
      </Line>
      <Caption>.fixedSize(horizontal:vertical:) 拒绝尺寸协商 · 可能超出父容器</Caption>
    </div>
  ),
  'padding-modifier': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={104} label="无 padding">
          <Board w={104} h={70} style={{ padding: 0 }}>
            <Layer label="内容" w="100%" h="100%" tint={ios.blue} radius={10} />
          </Board>
        </Col>
        <Col w={104} label=".padding(16)">
          <Board w={104} h={70} style={{ padding: 16 }}>
            <Layer label="内容" w="100%" h="100%" tint={ios.blue} radius={6} />
          </Board>
        </Col>
        <Col w={104} label=".padding(.horizontal, 16)">
          <Board w={104} h={70} style={{ padding: '0 16px' }}>
            <Layer label="内容" w="100%" h="100%" tint={ios.blue} radius={6} />
          </Board>
        </Col>
      </Line>
      <Caption>.padding(_:_:) 把内容往里推 · 和 spacing 分工：spacing 管子视图之间，padding 管离父容器</Caption>
    </div>
  ),
  'frame-modifier': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={104} label="width:height:">
          <Board w={104} h={76} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Layer label="120×120" w={48} h={40} tint={ios.blue} radius={8} style={{ fontSize: 10.5 }} />
          </Board>
        </Col>
        <Col w={104} label="maxWidth: .infinity">
          <Board w={104} h={76} style={{ display: 'flex', alignItems: 'center', padding: 8 }}>
            <Layer label="居中" w="100%" h={22} tint={ios.teal} radius={6} />
          </Board>
        </Col>
        <Col w={104} label="+ alignment: .leading">
          <Board
            w={104}
            h={76}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', padding: 8 }}
          >
            <Layer label="靠左" w={44} h={22} tint={ios.orange} radius={6} />
          </Board>
        </Col>
      </Line>
      <Caption>.frame(width:height:alignment:) 给绝对尺寸 · 撑满时必须显式写 alignment</Caption>
    </div>
  ),
  'overlay-background': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={160} label=".background">
          <Board w={160} h={70} style={{ overflow: 'hidden' }}>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: `linear-gradient(135deg, ${ios.indigo} 0%, ${ios.blue} 100%)`,
              }}
            />
            <Layer
              label="原视图"
              w={72}
              h={28}
              tint={ios.gray}
              radius={6}
              style={{ position: 'absolute', top: 21, left: 44 }}
            />
          </Board>
        </Col>
        <Col w={160} label=".overlay">
          <Board w={160} h={70} style={{ overflow: 'hidden' }}>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: `linear-gradient(135deg, ${ios.orange} 0%, ${ios.pink} 100%)`,
              }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)' }} />
            <Layer
              label="遮罩上的文字"
              w={78}
              h={22}
              tint={ios.blue}
              radius={6}
              style={{ position: 'absolute', bottom: 8, left: 8 }}
            />
          </Board>
        </Col>
      </Line>
      <Caption>.background(_:alignment:) 在后面 · .overlay(_:alignment:) 在前面，尺寸跟随原视图</Caption>
    </div>
  ),
  'matched-geometry-effect': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={160} label="source：列表缩略图">
          <Board w={160} h={72} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: 8 }}>
            <Layer label="id: A" w={40} h={40} tint={ios.blue} radius={8} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <Layer w={70} h={9} tint={ios.gray} radius={4} />
              <Layer w={50} h={9} tint={ios.gray3} radius={4} />
            </div>
          </Board>
        </Col>
        <Col w={160} label="isSource: false：详情大图">
          <Board w={160} h={72} style={{ padding: 8 }}>
            <Layer label="id: A" w="100%" h={56} tint={ios.blue} radius={8} />
          </Board>
        </Col>
      </Line>
      <Caption>.matchedGeometryEffect(id:in:isSource:) · 同一个 id + Namespace 配对，只有一个 source</Caption>
    </div>
  ),
  'scroll-container': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={160} label="ScrollView + LazyVStack">
          <Board w={160} h={92} style={{ overflow: 'hidden', padding: 8 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <Layer
                  key={i}
                  w="100%"
                  h={10}
                  tint={i < 4 ? ios.blue : ios.gray3}
                  radius={4}
                  dashed={i >= 4}
                />
              ))}
            </div>
            <div
              style={{
                position: 'absolute',
                top: 8,
                right: 3,
                width: 3,
                height: 30,
                borderRadius: 2,
                background: ios.gray3,
              }}
            />
          </Board>
        </Col>
        <Col w={160} label="ScrollView(.horizontal)">
          <Board
            w={160}
            h={92}
            style={{ overflow: 'hidden', padding: 8, display: 'flex', alignItems: 'center', gap: 5 }}
          >
            {[0, 1, 2, 3].map((i) => (
              <Layer key={i} label="卡片" w={44} h={64} tint={i < 2 ? ios.teal : ios.gray3} radius={8} dashed={i >= 2} />
            ))}
          </Board>
        </Col>
      </Line>
      <Caption>ScrollView 只提供滚动 · 内容交给 LazyVStack / LazyHStack / Grid</Caption>
    </div>
  ),
  'list-layout': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={160} label=".listStyle(.plain)">
          <Board w={160} h={92} style={{ overflow: 'hidden' }}>
            {['外观', '通知', '隐私'].map((t, i) => (
              <div
                key={t}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  height: 28,
                  padding: '0 10px',
                  fontFamily: FONT,
                  fontSize: 12,
                  color: ios.label,
                  borderBottom: i < 2 ? `1px solid ${ios.gray5}` : undefined,
                }}
              >
                {t}
              </div>
            ))}
          </Board>
        </Col>
        <Col w={160} label=".insetGrouped">
          <Board w={160} h={92} style={{ background: ios.bgGrouped, padding: 8 }}>
            <div
              style={{
                borderRadius: 10,
                background: '#fff',
                overflow: 'hidden',
                boxShadow: '0 0 0 1px rgba(0,0,0,0.04)',
              }}
            >
              {['外观', '通知', '隐私'].map((t, i) => (
                <div
                  key={t}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    height: 24,
                    padding: '0 10px',
                    fontFamily: FONT,
                    fontSize: 12,
                    color: ios.label,
                    borderBottom: i < 2 ? `1px solid ${ios.gray5}` : undefined,
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
          </Board>
        </Col>
      </Line>
      <Caption>List 自带行样式、分隔线、滑动操作与编辑态 · 分组用 Section</Caption>
    </div>
  ),
  'adaptive-layout': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={160} label="compact → VStack">
          <Board
            w={160}
            h={84}
            style={{ display: 'flex', flexDirection: 'column', gap: 5, padding: 8, justifyContent: 'center' }}
          >
            {[0, 1, 2].map((i) => (
              <Layer key={i} w="100%" h={16} tint={ios.blue} radius={5} />
            ))}
          </Board>
        </Col>
        <Col w={160} label="regular → HStack">
          <Board
            w={160}
            h={84}
            style={{ display: 'flex', alignItems: 'center', gap: 5, padding: 8 }}
          >
            {[0, 1, 2].map((i) => (
              <Layer key={i} w={0} h={48} tint={ios.teal} radius={5} style={{ flex: 1 }} />
            ))}
          </Board>
        </Col>
      </Line>
      <Caption>AnyLayout 按尺寸类切换容器类型 · 判断依据用 size class，不要判断机型</Caption>
    </div>
  ),
  'size-class': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={160} label="compact × regular">
          <Board w={160} h={82} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Layer label="iPhone 竖屏" w={38} h={62} tint={ios.blue} radius={8} style={{ fontSize: 10 }} />
          </Board>
          <Pill tint={ios.blue}>horizontal .compact</Pill>
        </Col>
        <Col w={160} label="regular × regular">
          <Board w={160} h={82} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Layer label="iPad 全屏" w={96} h={62} tint={ios.teal} radius={8} />
          </Board>
          <Pill tint={ios.teal}>horizontal .regular</Pill>
        </Col>
      </Line>
      <Caption>Size class 是粗粒度空间描述（compact / regular），分屏与旋转都会变</Caption>
    </div>
  ),
  'aspect-ratio': () => (
    <div style={{ width: 360 }}>
      <Line>
        <Col w={104} label="16:9 · .fit">
          <Board w={104} h={76} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 6 }}>
            <Layer label="完整显示" w={92} h={46} tint={ios.blue} radius={6} />
          </Board>
        </Col>
        <Col w={104} label="16:9 · .fill">
          <Board w={104} h={76} style={{ padding: 6, overflow: 'hidden' }}>
            <Layer label="填满裁切" w="100%" h="100%" tint={ios.orange} radius={6} />
          </Board>
        </Col>
        <Col w={104} label="1:1 · .fit">
          <Board w={104} h={76} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 6 }}>
            <Layer label="1:1" w={56} h={56} tint={ios.teal} radius={6} />
          </Board>
        </Col>
      </Line>
      <Caption>.aspectRatio(_:contentMode:) 按比例定尺寸 · .fill 要配 .clipped()，否则溢出</Caption>
    </div>
  ),
} as const
