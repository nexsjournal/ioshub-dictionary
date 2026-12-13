import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Bell,
  Bookmark,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Code2,
  Component,
  Copy,
  Database,
  Eye,
  FileText,
  Layers3,
  LayoutGrid,
  ListFilter,
  Moon,
  MoreHorizontal,
  Palette,
  Plus,
  Search,
  Settings2,
  SlidersHorizontal,
  Sparkles,
  Sun,
  X,
  Zap,
} from 'lucide-react'
import {
  colorTokens,
  radiusTokens,
  shadowTokens,
  spacingScale,
  tokenGroups,
  tokenRows,
  typeScale,
} from '../data/designTokens'
import '../styles/design-system.css'

const navGroups = [
  {
    label: 'Overview',
    items: [{ href: '#overview', label: '概览' }],
  },
  {
    label: 'Foundations',
    items: [
      { href: '#colors', label: '色彩' },
      { href: '#typography', label: '字体与排版' },
      { href: '#spacing', label: '间距与网格' },
      { href: '#shape', label: '圆角与阴影' },
      { href: '#icons', label: '图标' },
    ],
  },
  {
    label: 'Components',
    items: [
      { href: '#buttons', label: '按钮' },
      { href: '#forms', label: '输入与选择' },
      { href: '#selection', label: '选择控件' },
      { href: '#content-components', label: '内容组件' },
      { href: '#overlays', label: '浮层与抽屉' },
    ],
  },
  {
    label: 'Patterns',
    items: [
      { href: '#modules', label: '模块与界面' },
      { href: '#empty-state', label: '空状态' },
    ],
  },
  {
    label: 'System',
    items: [
      { href: '#dark-mode', label: '夜间模式' },
      { href: '#token-reference', label: 'Token 总表' },
    ],
  },
]

const iconSamples = [
  { icon: Search, label: 'Search' },
  { icon: Bookmark, label: 'Bookmark' },
  { icon: Bell, label: 'Notification' },
  { icon: Code2, label: 'Code' },
  { icon: Layers3, label: 'Layers' },
  { icon: LayoutGrid, label: 'Grid' },
  { icon: SlidersHorizontal, label: 'Filter' },
  { icon: Settings2, label: 'Settings' },
  { icon: Database, label: 'Data' },
  { icon: Sparkles, label: 'AI' },
  { icon: FileText, label: 'Document' },
  { icon: MoreHorizontal, label: 'More' },
]

const colorTokenCount = String(colorTokens.length).padStart(2, '0')

const metrics = [
  ['266', '术语条目'],
  ['08', '一级分类'],
  [colorTokenCount, '颜色 token'],
  ['02', '主题模式'],
]

function SectionHeader({
  index,
  title,
  description,
  meta,
}: {
  index: string
  title: string
  description: string
  meta?: string
}) {
  return (
    <header className="ds-section-head">
      <div className="ds-section-index">{index}</div>
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      {meta ? <span className="ds-section-meta">{meta}</span> : null}
    </header>
  )
}

function SubsectionHead({
  title,
  description,
  meta,
}: {
  title: string
  description: string
  meta?: string
}) {
  return (
    <div className="ds-subsection-head">
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      {meta ? <span>{meta}</span> : null}
    </div>
  )
}

function PreviewFrame({
  eyebrow,
  title,
  caption,
  children,
  className = '',
}: {
  eyebrow: string
  title: string
  caption: string
  children: ReactNode
  className?: string
}) {
  return (
    <article className={`ds-preview ${className}`.trim()}>
      <div className="ds-preview-head">
        <div>
          <span>{eyebrow}</span>
          <h4>{title}</h4>
        </div>
        <span className="ds-preview-dot" aria-hidden />
      </div>
      <div className="ds-preview-stage">{children}</div>
      <p className="ds-preview-caption">{caption}</p>
    </article>
  )
}

function ThemePreview({ theme }: { theme: 'light' | 'dark' }) {
  return (
    <div className="ds-theme-sample" data-theme={theme}>
      <div className="ds-theme-sample-nav">
        <span className="ds-theme-sample-brand">
          <img src="/logo.svg" alt="" width={20} height={20} />
          iOS 27 词典
        </span>
        <span className="ds-theme-sample-links">词典　分类　规范</span>
      </div>
      <div className="ds-theme-sample-body">
        <span className="ds-theme-eyebrow">{theme === 'light' ? 'LIGHT' : 'DARK'} / PREVIEW</span>
        <h5>组件与术语，<br />一眼找到。</h5>
        <p>中性表面承载信息，橙色只负责建立焦点。</p>
        <div className="ds-theme-sample-actions">
          <span className="ds-theme-button-primary">开始浏览</span>
          <span className="ds-theme-button-secondary">查看规范</span>
        </div>
        <div className="ds-theme-card-row">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  )
}

export function DesignSystemPage() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [checked, setChecked] = useState(true)
  const [enabled, setEnabled] = useState(true)
  const [activeTab, setActiveTab] = useState('preview')
  const [activeGroup, setActiveGroup] = useState(tokenGroups[0] ?? 'Color')

  useEffect(() => {
    document.title = '设计规范 · iOS 27 词典'
    return () => {
      document.title = 'iOS 27 词典 · iOSHub'
    }
  }, [])

  useEffect(() => {
    if (!drawerOpen) return
    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [drawerOpen])

  const visibleTokens = tokenRows.filter((token) => token.group === activeGroup)

  return (
    <div className="ds-page">
      <aside className="ds-rail">
        <Link className="ds-rail-brand" to="/">
          <img src="/logo.svg" alt="" width={30} height={30} />
          <span>
            iOS 27 词典
            <small>Design system</small>
          </span>
        </Link>

        <div className="ds-rail-meta">
          <span>v1.0</span>
          <span>DEC 2026</span>
        </div>

        <nav className="ds-rail-nav" aria-label="设计规范目录">
          {navGroups.map((group) => (
            <div key={group.label}>
              <span>{group.label}</span>
              {group.items.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                  <ChevronRight size={13} />
                </a>
              ))}
            </div>
          ))}
        </nav>

        <div className="ds-rail-note">
          <Moon size={14} />
          全站共享同一套 semantic token，支持 System / Light / Dark。
        </div>
      </aside>

      <main className="ds-main">
        <header className="ds-hero" id="overview">
          <div className="ds-hero-topline">
            <div className="ds-breadcrumb">
              <Link to="/">iOS 27 词典</Link>
              <ChevronRight size={13} />
              <span>设计规范</span>
            </div>
            <span className="ds-status">
              <i />
              System synced
            </span>
          </div>

          <div className="ds-hero-grid">
            <div className="ds-hero-copy">
              <p className="ds-kicker">DESIGN SYSTEM / 01</p>
              <h1>
                结构先于装饰，
                <br />
                <span>清晰</span>先于风格。
              </h1>
              <p className="ds-hero-lead">
                为 iOS 27 词典建立一套可扩展的界面语言。用中性表面托住高密度内容，用细线建立层级，
                把橙色留给真正需要被看见的焦点。
              </p>
              <div className="ds-hero-actions">
                <a className="ds-button ds-button-primary" href="#foundations">
                  浏览规范
                  <ArrowUpRight size={15} />
                </a>
                <Link className="ds-button ds-button-secondary" to="/">
                  返回词典
                </Link>
              </div>
            </div>

            <div className="ds-hero-board" aria-hidden>
              <div className="ds-board-axis ds-board-axis-x" />
              <div className="ds-board-axis ds-board-axis-y" />
              <div className="ds-board-node ds-board-node-a">
                <Palette size={15} />
                <span>COLOR</span>
                <strong>{colorTokenCount}</strong>
              </div>
              <div className="ds-board-node ds-board-node-b">
                <Component size={15} />
                <span>COMPONENTS</span>
                <strong>24</strong>
              </div>
              <div className="ds-board-node ds-board-node-c">
                <Zap size={15} />
                <span>MOTION</span>
                <strong>06</strong>
              </div>
              <div className="ds-board-measure ds-board-measure-a">8u</div>
              <div className="ds-board-measure ds-board-measure-b">12u</div>
              <div className="ds-board-crosshair ds-board-crosshair-a">+</div>
              <div className="ds-board-crosshair ds-board-crosshair-b">+</div>
              <div className="ds-board-center">
                <img src="/logo.svg" alt="" />
                <span>IOS 27<br />DICTIONARY</span>
              </div>
            </div>
          </div>

          <div className="ds-metric-row">
            {metrics.map(([value, label]) => (
              <div key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
            <p>
              <i />
              适用于 Web 与组件预览
            </p>
          </div>
        </header>

        <section className="ds-section" id="foundations">
          <SectionHeader
            index="01"
            title="基础 Foundations"
            description="从颜色、排版、间距和形状开始，定义页面中所有视觉决策的最小单位。"
            meta="FOUNDATION / 01—05"
          />

          <div className="ds-principle-grid">
            <article>
              <span>01 / STRUCTURE</span>
              <h3>让结构可见</h3>
              <p>用 1px 细线、留白和紧凑的元信息建立层级，不依赖大面积阴影与装饰。</p>
              <div className="ds-principle-line"><i /><i /><i /></div>
            </article>
            <article>
              <span>02 / NEUTRAL</span>
              <h3>中性承载内容</h3>
              <p>背景、面板和输入框只使用一组有层次的暖灰，避免颜色分散阅读注意力。</p>
              <div className="ds-neutral-scale">
                <i /><i /><i /><i /><i />
              </div>
            </article>
            <article>
              <span>03 / ACCENT</span>
              <h3>橙色只做焦点</h3>
              <p>品牌色用于链接、选中态与关键动作，不用于大面积渐变或背景铺色。</p>
              <div className="ds-accent-specimen">
                <span>#E95A23</span>
                <strong>Action</strong>
              </div>
            </article>
          </div>

          <div className="ds-block" id="colors">
            <SubsectionHead
              title="色彩 Color"
              description="Semantic token 同时定义 Light 与 Dark，不在组件中直接写死颜色。"
              meta={`${colorTokens.length} COLOR TOKENS`}
            />
            <div className="ds-color-grid">
              {colorTokens.map((token) => (
                <article className="ds-color-card" key={token.name}>
                  <div className="ds-color-pair">
                    <span style={{ background: token.light }} />
                    <span style={{ background: token.dark }} />
                  </div>
                  <div className="ds-color-info">
                    <div>
                      <strong>{token.label}</strong>
                      <code>{token.name}</code>
                    </div>
                    <p>{token.usage}</p>
                    <div className="ds-color-values">
                      <span>L {token.light}</span>
                      <span>D {token.dark}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="ds-block" id="typography">
            <SubsectionHead
              title="字体与排版 Type"
              description="系统字体负责可读性，等宽字体负责代码、token 与数量。"
              meta="SF PRO · PINGFANG SC"
            />
            <div className="ds-type-table">
              <div className="ds-type-row ds-type-row-head">
                <span>Token</span>
                <span>Specimen</span>
                <span>Size / Line</span>
                <span>Usage</span>
              </div>
              {typeScale.map((type) => (
                <div className="ds-type-row" key={type.name}>
                  <div>
                    <strong>{type.name}</strong>
                    <code>{type.weight}</code>
                  </div>
                  <p
                    className={type.name === 'Mono label' ? 'ds-mono-sample' : undefined}
                    style={{ fontSize: type.size, lineHeight: type.lineHeight }}
                  >
                    {type.sample}
                  </p>
                  <code>{type.size} / {type.lineHeight}</code>
                  <span>{type.usage}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="ds-block" id="spacing">
            <SubsectionHead
              title="间距与网格 Space"
              description="4px 基础单位，页面以 8px 节奏组织；内容区使用 12 列结构。"
              meta="BASE 4PX"
            />
            <div className="ds-spacing-layout">
              <div className="ds-spacing-list">
                {spacingScale.map((space) => (
                  <div key={space.name}>
                    <code>{space.name}</code>
                    <span>{space.value}</span>
                    <i style={{ width: `${parseInt(space.value, 10) * 3}px` }} />
                    <small>{space.usage}</small>
                  </div>
                ))}
              </div>
              <div className="ds-grid-demo">
                <div className="ds-grid-demo-label">
                  <span>12 COL / 24 GUTTER</span>
                  <span>1440</span>
                </div>
                <div className="ds-grid-columns">
                  {Array.from({ length: 12 }).map((_, index) => (
                    <i key={index} />
                  ))}
                </div>
                <div className="ds-grid-measure">
                  <span>32</span>
                  <b />
                  <span>24</span>
                  <b />
                  <span>32</span>
                </div>
              </div>
            </div>
          </div>

          <div className="ds-block" id="shape">
            <SubsectionHead
              title="圆角与阴影 Shape"
              description="圆角保持克制；阴影只用于真正离开文档流的浮层。"
              meta="SHAPE / 06"
            />
            <div className="ds-shape-grid">
              <div className="ds-radius-list">
                {radiusTokens.map((radius) => (
                  <div key={radius.name}>
                    <i style={{ borderRadius: radius.value }} />
                    <code>{radius.name}</code>
                    <span>{radius.value}</span>
                  </div>
                ))}
              </div>
              <div className="ds-shadow-list">
                {shadowTokens.map((shadow) => (
                  <div key={shadow.name}>
                    <i style={{ boxShadow: shadow.value }} />
                    <div>
                      <code>{shadow.name}</code>
                      <span>{shadow.usage}</span>
                    </div>
                  </div>
                ))}
                <div className="ds-shadow-flat">
                  <i />
                  <div>
                    <code>no shadow</code>
                    <span>卡片、表格、内容面板默认无阴影</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="ds-block" id="icons">
            <SubsectionHead
              title="图标 Icon"
              description="统一使用 Lucide 线性图标，默认 16px；按钮内图标不单独设置颜色。"
              meta="16 / 20 / 24"
            />
            <div className="ds-icon-grid">
              {iconSamples.map(({ icon: Icon, label }) => (
                <div key={label}>
                  <Icon size={20} strokeWidth={1.7} />
                  <span>{label}</span>
                  <code>20</code>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ds-section" id="components">
          <SectionHeader
            index="02"
            title="组件 Components"
            description="组件只消费 semantic token；同一结构在两种主题下保持相同的层级和可读性。"
            meta="COMPONENTS / 24"
          />

          <div className="ds-component-grid" id="buttons">
            <PreviewFrame
              eyebrow="ACTIONS / 01"
              title="Button"
              caption="主按钮使用反相中性色，品牌橙只用于次级强调动作。"
            >
              <div className="ds-button-showcase">
                <button type="button" className="ds-button ds-button-primary">
                  主操作
                  <ArrowUpRight size={14} />
                </button>
                <button type="button" className="ds-button ds-button-secondary">次操作</button>
                <button type="button" className="ds-button ds-button-outline">描边按钮</button>
                <button type="button" className="ds-button ds-button-ghost">Ghost</button>
                <button type="button" className="ds-button ds-button-accent">品牌动作</button>
                <button type="button" className="ds-button ds-button-danger">删除</button>
                <button type="button" className="ds-button ds-button-primary" disabled>禁用</button>
                <button type="button" className="ds-button ds-button-secondary ds-button-sm">
                  <Plus size={13} />
                  Small
                </button>
              </div>
            </PreviewFrame>

            <PreviewFrame
              eyebrow="ACTIONS / 02"
              title="Icon button"
              caption="32px 为默认尺寸，24px 用于紧凑工具栏，44px 用于移动端触控。"
            >
              <div className="ds-icon-button-showcase">
                <button type="button" aria-label="搜索" className="ds-icon-button"><Search size={16} /></button>
                <button type="button" aria-label="收藏" className="ds-icon-button"><Bookmark size={16} /></button>
                <button type="button" aria-label="更多" className="ds-icon-button"><MoreHorizontal size={16} /></button>
                <button type="button" aria-label="复制" className="ds-icon-button ds-icon-button-strong"><Copy size={16} /></button>
                <button type="button" aria-label="添加" className="ds-icon-button ds-icon-button-accent"><Plus size={16} /></button>
                <button type="button" aria-label="设置" className="ds-icon-button ds-icon-button-sm"><Settings2 size={14} /></button>
              </div>
            </PreviewFrame>
          </div>

          <div className="ds-component-grid" id="forms">
            <PreviewFrame
              eyebrow="FORMS / 01"
              title="Search field"
              caption="搜索框使用 36px 高度与 8px 圆角，快捷键提示保持低对比度。"
            >
              <div className="ds-form-stack">
                <label className="ds-field">
                  <span>搜索术语</span>
                  <div className="ds-search-field">
                    <Search size={15} />
                    <input aria-label="搜索术语示例" placeholder="导航栏、ZStack、Sheet" />
                    <kbd>/</kbd>
                  </div>
                </label>
                <label className="ds-field">
                  <span>输入框</span>
                  <input className="ds-input" aria-label="输入框示例" defaultValue="NavigationStack" />
                  <small>请输入 SwiftUI 或 UIKit 实现名。</small>
                </label>
              </div>
            </PreviewFrame>

            <PreviewFrame
              eyebrow="FORMS / 02"
              title="Select & dropdown"
              caption="原生 select 保证可访问性，自定义菜单用于多动作或筛选。"
            >
              <div className="ds-form-stack">
                <label className="ds-field">
                  <span>分类</span>
                  <div className="ds-select-wrap">
                    <select aria-label="分类选择示例" defaultValue="layout">
                      <option value="components">系统组件</option>
                      <option value="layout">布局结构</option>
                      <option value="navigation">页面切换</option>
                    </select>
                    <ChevronDown size={14} />
                  </div>
                </label>
                <details className="ds-dropdown">
                  <summary className="ds-button ds-button-secondary">
                    <ListFilter size={14} />
                    排序方式
                    <ChevronDown size={13} />
                  </summary>
                  <div className="ds-menu" role="menu">
                    <button type="button" role="menuitem">最近更新</button>
                    <button type="button" role="menuitem">按分类</button>
                    <button type="button" role="menuitem">收藏优先</button>
                  </div>
                </details>
              </div>
            </PreviewFrame>
          </div>

          <div className="ds-component-grid" id="selection">
            <PreviewFrame
              eyebrow="SELECTION / 01"
              title="Checkbox, switch & badge"
              caption="选择控件保留系统语义，状态变化必须有文字和颜色双重反馈。"
            >
              <div className="ds-selection-stack">
                <label className="ds-checkbox">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(event) => setChecked(event.target.checked)}
                  />
                  <span><Check size={12} /></span>
                  同步收藏到本机
                </label>
                <div className="ds-switch-row">
                  <div>
                    <strong>显示演示动画</strong>
                    <small>关闭后只显示静态首帧</small>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={enabled}
                    aria-label="显示演示动画"
                    className="ds-switch"
                    data-on={enabled || undefined}
                    onClick={() => setEnabled((value) => !value)}
                  >
                    <span />
                  </button>
                </div>
                <div className="ds-badge-row">
                  <span className="ds-badge">组件</span>
                  <span className="ds-badge ds-badge-accent">NEW</span>
                  <span className="ds-badge ds-badge-success">已收录</span>
                  <span className="ds-badge ds-badge-danger">Deprecated</span>
                </div>
              </div>
            </PreviewFrame>

            <PreviewFrame
              eyebrow="NAVIGATION / 02"
              title="Tabs & tooltip"
              caption="分段控件采用低对比背景；tooltip 仅补充短提示，不承载关键信息。"
            >
              <div className="ds-selection-stack">
                <div className="ds-tabs" role="tablist" aria-label="示例视图">
                  <button
                    type="button"
                    role="tab"
                    id="tab-preview"
                    aria-selected={activeTab === 'preview'}
                    aria-controls="panel-preview"
                    onClick={() => setActiveTab('preview')}
                  >
                    Preview
                  </button>
                  <button
                    type="button"
                    role="tab"
                    id="tab-code"
                    aria-selected={activeTab === 'code'}
                    aria-controls="panel-code"
                    onClick={() => setActiveTab('code')}
                  >
                    Code
                  </button>
                </div>
                <div
                  className="ds-tab-panel"
                  role="tabpanel"
                  id={activeTab === 'preview' ? 'panel-preview' : 'panel-code'}
                  aria-labelledby={activeTab === 'preview' ? 'tab-preview' : 'tab-code'}
                >
                  {activeTab === 'preview' ? (
                    <span>组件预览区域 · 保持 16px 内边距</span>
                  ) : (
                    <code>{"<Button variant=\"primary\">Action</Button>"}</code>
                  )}
                </div>
                <div className="ds-tooltip-row">
                  <span className="ds-tooltip-wrap">
                    <button type="button" className="ds-icon-button" aria-describedby="ds-tip">
                      <CircleHelp size={16} />
                    </button>
                    <span id="ds-tip" role="tooltip" className="ds-tooltip">仅在不确定时提供帮助</span>
                  </span>
                  <button type="button" className="ds-button ds-button-secondary" data-tooltip="复制当前词条">
                    <Copy size={14} />
                    Hover 提示
                  </button>
                </div>
              </div>
            </PreviewFrame>
          </div>

          <div className="ds-component-grid ds-component-grid-wide" id="content-components">
            <PreviewFrame
              eyebrow="CONTENT / 01"
              title="Breadcrumb & content card"
              caption="内容卡片使用 surface + hairline，不依赖大阴影建立层级。"
            >
              <div className="ds-content-demo">
                <div className="ds-breadcrumb ds-breadcrumb-box">
                  <Link to="/">词典</Link>
                  <ChevronRight size={13} />
                  <span>系统组件</span>
                  <ChevronRight size={13} />
                  <span>Navigation bar</span>
                </div>
                <article className="ds-content-card">
                  <div>
                    <span className="ds-badge ds-badge-accent">COMPONENT</span>
                    <h5>导航栏 <code>Navigation bar</code></h5>
                    <p>描述页面顶部栏的外观、层级和滚动边缘状态。</p>
                  </div>
                  <button type="button" aria-label="收藏导航栏" className="ds-icon-button">
                    <Bookmark size={16} />
                  </button>
                </article>
              </div>
            </PreviewFrame>

            <PreviewFrame
              eyebrow="DATA / 02"
              title="Table"
              caption="表格用于外观状态与实现名对照，行高 44px，首列固定语义。"
            >
              <div className="ds-table-wrap ds-table-demo">
                <table>
                  <thead>
                    <tr>
                      <th>外观状态</th>
                      <th>SwiftUI</th>
                      <th>UIKit</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>large title</td>
                      <td><code>.largeTitle</code></td>
                      <td><code>prefersLargeTitles</code></td>
                    </tr>
                    <tr>
                      <td>inline</td>
                      <td><code>.inline</code></td>
                      <td><code>navigationItem</code></td>
                    </tr>
                    <tr>
                      <td>scroll edge</td>
                      <td><code>.soft</code></td>
                      <td><code>scrollEdgeAppearance</code></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </PreviewFrame>
          </div>

          <div id="overlays" className="ds-block">
            <SubsectionHead
              title="浮层 Overlays"
              description="浮层从边缘进入，背景只做轻度遮罩；保持清晰的关闭入口和键盘操作。"
              meta="DRAWER / TOOLTIP / MENU"
            />
            <div className="ds-overlay-demo">
              <div>
                <span>Drawer</span>
                <h4>从右侧查看词条详情</h4>
                <p>用于筛选、设置与临时信息面板。点击遮罩或按 Esc 关闭。</p>
                <button type="button" className="ds-button ds-button-primary" onClick={() => setDrawerOpen(true)}>
                  <Eye size={15} />
                  打开 Drawer
                </button>
              </div>
              <div className="ds-overlay-scale" aria-hidden>
                <div className="ds-overlay-page">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="ds-overlay-panel">
                  <MoreHorizontal size={16} />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="ds-section" id="modules">
          <SectionHeader
            index="03"
            title="模块与界面 Modules"
            description="把基础组件组合成可预测的页面模板，覆盖词典浏览、内容阅读与空状态。"
            meta="PATTERNS / 04"
          />

          <div className="ds-block">
            <SubsectionHead
              title="页面模板 Page template"
              description="顶部导航、筛选条、侧栏锚点、内容区和页脚共享同一条 1480px 网格。"
              meta="APP SHELL"
            />
            <div className="ds-template">
              <div className="ds-template-top">
                <img src="/logo.svg" alt="" />
                <span>NAV</span>
                <span>SEARCH</span>
                <span>THEME</span>
              </div>
              <div className="ds-template-chips">
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="ds-template-body">
                <aside>
                  <span>INDEX</span>
                  <i />
                  <i />
                  <i />
                  <i />
                </aside>
                <div className="ds-template-content">
                  <div className="ds-template-hero">
                    <span>PAGE TITLE</span>
                    <b />
                    <b />
                  </div>
                  <div className="ds-template-cards">
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>
              <div className="ds-template-footer">
                <span>FOOTER</span>
                <span>@IOSHUB</span>
              </div>
            </div>
          </div>

          <div className="ds-module-grid">
            <article className="ds-module-card">
              <div className="ds-module-card-head">
                <span>MODULE / ENTRY</span>
                <StarMark />
              </div>
              <h3>导航栏 <code>Navigation bar</code></h3>
              <p>顶部那条栏，做个渐变导航栏。</p>
              <div className="ds-mini-stage">
                <div className="ds-mini-phone">
                  <span />
                  <b>通用</b>
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <small>词条卡片模块 · 266 个实例共享同一结构</small>
            </article>

            <article className="ds-module-card ds-module-card-copy">
              <span>MODULE / CONTENT</span>
              <h3>内容区模板</h3>
              <p>正文宽度控制在 72ch 内；表格、代码、提示块与正文使用同一条基线。</p>
              <div className="ds-copy-lines">
                <i /><i /><i /><i /><i />
              </div>
              <div className="ds-copy-table">
                <span /><span /><span />
                <span /><span /><span />
              </div>
              <small>Detail content · 语义 token 驱动颜色</small>
            </article>

            <article className="ds-module-card ds-module-card-cta">
              <span>MODULE / CTA</span>
              <h3>把下次开发变简单。</h3>
              <p>收藏常用词条，随时回来查阅外观状态与实现名。</p>
              <Link to="/" className="ds-button ds-button-primary">
                浏览全部词条
                <ArrowUpRight size={14} />
              </Link>
              <div className="ds-cta-index">266</div>
            </article>
          </div>

          <div className="ds-block" id="empty-state">
            <SubsectionHead
              title="空状态 Empty state"
              description="空状态不只是一句提示：说明原因、给出下一步，并保持与主界面相同的视觉语气。"
              meta="EMPTY / SEARCH / SAVED"
            />
            <div className="ds-empty-demo">
              <div className="ds-empty-icon">
                <Search size={24} />
              </div>
              <span>NO MATCHES</span>
              <h3>没有找到这个词</h3>
              <p>试试搜索英文名（Sheet、ZStack）或中文俗称（弹窗、导航栏）。</p>
              <div>
                <button type="button" className="ds-button ds-button-primary">清除筛选</button>
                <Link to="/categories" className="ds-button ds-button-secondary">浏览分类</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="ds-section" id="dark-mode">
          <SectionHeader
            index="04"
            title="夜间模式 Dark mode"
            description="深色模式使用独立的中性色阶，不做简单反色；主按钮、边框与层级都需要重新映射。"
            meta="THEME / 02"
          />

          <div className="ds-theme-board">
            <div>
              <div className="ds-theme-board-head">
                <span><Sun size={14} /> LIGHT</span>
                <code>data-theme="light"</code>
              </div>
              <ThemePreview theme="light" />
            </div>
            <div>
              <div className="ds-theme-board-head">
                <span><Moon size={14} /> DARK</span>
                <code>data-theme="dark"</code>
              </div>
              <ThemePreview theme="dark" />
            </div>
          </div>

          <div className="ds-theme-notes">
            <article>
              <span>01</span>
              <div>
                <h4>Token 驱动，不做反色</h4>
                <p>背景、面板、边框和文字分别映射；深色不是把浅色值直接取反。</p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h4>系统偏好优先</h4>
                <p>首次访问跟随 `prefers-color-scheme`，手动选择存入 `localStorage`。</p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <h4>橙色提高明度</h4>
                <p>深色模式使用更亮的 `#FF7A45`，保证链接和焦点环始终有足够对比度。</p>
              </div>
            </article>
          </div>

          <div className="ds-dark-color-grid">
            {colorTokens.slice(0, 10).map((token) => (
              <div key={token.name}>
                <span style={{ background: token.dark }} />
                <div>
                  <code>{token.name}</code>
                  <small>{token.dark}</small>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="ds-section" id="token-reference">
          <SectionHeader
            index="05"
            title="Token 总表 Reference"
            description="所有组件只引用 semantic token。修改这里，即可同步影响全站和两种主题。"
            meta={`${tokenRows.length} TOKENS`}
          />

          <div className="ds-token-toolbar">
            <div role="tablist" aria-label="Token 分组">
              {tokenGroups.map((group) => (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={activeGroup === group}
                  onClick={() => setActiveGroup(group)}
                >
                  {group}
                </button>
              ))}
            </div>
            <span>{visibleTokens.length} tokens</span>
          </div>

          <div className="ds-table-wrap ds-token-table">
            <table>
              <thead>
                <tr>
                  <th>Token</th>
                  <th>Light</th>
                  <th>Dark</th>
                  <th>用途</th>
                </tr>
              </thead>
              <tbody>
                {visibleTokens.map((token) => (
                  <tr key={token.name}>
                    <td><code>{token.name}</code></td>
                    <td><span>{token.light}</span></td>
                    <td><span>{token.dark}</span></td>
                    <td>{token.usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="ds-code-note">
            <div>
              <Code2 size={16} />
              <span>主题切换</span>
            </div>
            <pre>{`document.documentElement.dataset.theme = 'dark'`}</pre>
            <p>组件无需感知主题，只消费 `var(--ds-*)`。</p>
          </div>
        </section>

        <footer className="ds-footer">
          <div>
            <img src="/logo.svg" alt="" width={24} height={24} />
            <strong>iOS 27 词典</strong>
            <span>Design system v1.0</span>
          </div>
          <p>Neutral structure · Orange focus · Two themes</p>
          <Link to="/">
            返回词典
            <ArrowUpRight size={13} />
          </Link>
        </footer>
      </main>

      {drawerOpen ? (
        <div className="ds-drawer-layer">
          <button
            type="button"
            className="ds-drawer-backdrop"
            aria-label="关闭抽屉"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="ds-drawer" role="dialog" aria-modal="true" aria-labelledby="ds-drawer-title">
            <header>
              <div>
                <span>DRAWER / EXAMPLE</span>
                <h2 id="ds-drawer-title">筛选词条</h2>
              </div>
              <button type="button" aria-label="关闭" className="ds-icon-button" onClick={() => setDrawerOpen(false)}>
                <X size={17} />
              </button>
            </header>
            <div className="ds-drawer-body">
              <label className="ds-field">
                <span>分类</span>
                <div className="ds-select-wrap">
                  <select aria-label="抽屉分类筛选" defaultValue="all">
                    <option value="all">全部分类</option>
                    <option value="components">系统组件</option>
                    <option value="layout">布局结构</option>
                  </select>
                  <ChevronDown size={14} />
                </div>
              </label>
              <div className="ds-drawer-filter">
                <span>仅显示</span>
                <label className="ds-checkbox">
                  <input type="checkbox" defaultChecked />
                  <span><Check size={12} /></span>
                  已收藏
                </label>
                <label className="ds-checkbox">
                  <input type="checkbox" />
                  <span><Check size={12} /></span>
                  最近更新
                </label>
              </div>
            </div>
            <footer>
              <button type="button" className="ds-button ds-button-secondary" onClick={() => setDrawerOpen(false)}>
                取消
              </button>
              <button type="button" className="ds-button ds-button-primary" onClick={() => setDrawerOpen(false)}>
                应用筛选
              </button>
            </footer>
          </aside>
        </div>
      ) : null}
    </div>
  )
}

function StarMark() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
      <path d="m12 3 2.78 5.63 6.22.9-4.5 4.39 1.06 6.2L12 17.2l-5.56 2.92 1.06-6.2L3 9.53l6.22-.9L12 3Z" />
    </svg>
  )
}
