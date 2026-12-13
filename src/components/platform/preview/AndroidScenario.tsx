import {
  ArrowLeft,
  ArrowRight,
  BatteryFull,
  Bell,
  Bluetooth,
  Bookmark,
  CalendarDays,
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock3,
  CloudSun,
  Compass,
  Copy,
  Heart,
  Home,
  Image as ImageIcon,
  Layers3,
  LockKeyhole,
  MapPin,
  Menu,
  Mic,
  Minus,
  Moon,
  MoreHorizontal,
  Music2,
  Palette,
  Pause,
  Plane,
  Play,
  Plus,
  Power,
  RotateCcw,
  Search,
  Send,
  Settings,
  Share2,
  Signal,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Star,
  Sun,
  Trash2,
  User,
  Volume2,
  Wifi,
  X,
} from './androidIcons'
import { type ReactNode } from 'react'
import type {
  AndroidSkin,
  LocalizedPlatformEntry,
} from '../../../platforms/types'
import { SkinContext, usePreviewSkin } from './skinContext'

type ScenarioProps = {
  entry: LocalizedPlatformEntry
  skin: AndroidSkin
  variant: string
  state: string
  compact: boolean
}

type Flags = {
  selected: boolean
  open: boolean
  disabled: boolean
  loading: boolean
  error: boolean
  scrolled: boolean
}

const skinNames: Record<AndroidSkin, string> = {
  material: 'MATERIAL 3',
  hyperos: 'HYPEROS 4',
  coloros: 'COLOROS 17',
  originos: 'ORIGINOS 7',
}

const skinSearchTerms: Record<AndroidSkin, string> = {
  material: 'material motion',
  hyperos: 'soft light glass',
  coloros: 'fluid design',
  originos: 'atomic component',
}

function flagsFromState(state: string): Flags {
  return {
    selected: ['selected', 'checked', 'on', 'active', 'success', 'reached', 'online'].includes(state),
    open: ['open', 'expanded', 'visible', 'shown', 'suggestions', 'preview', 'partial'].includes(state),
    disabled: ['disabled', 'blocked', 'unsupported', 'hidden'].includes(state),
    loading: ['loading', 'refreshing', 'typing'].includes(state),
    error: ['error'].includes(state),
    scrolled: ['scrolled', 'collapsed'].includes(state),
  }
}

function StatusBar({ dark = false, cutout = true }: { dark?: boolean; cutout?: boolean }) {
  const skin = usePreviewSkin()
  return (
    <div
      className="ad-statusbar"
      data-dark={dark || undefined}
      data-vendor-status={skin === 'material' ? undefined : skin}
    >
      <span>{skin === 'originos' ? '9:41' : '9:41'}</span>
      {cutout ? <span className="ad-statusbar-punch" aria-hidden /> : null}
      <span className="ad-statusbar-icons" aria-hidden>
        {skin === 'coloros' || skin === 'originos' ? (
          <span className="ad-statusbar-net">5G</span>
        ) : null}
        <Signal size={12} strokeWidth={2.3} />
        <Wifi size={12} strokeWidth={2.3} />
        <BatteryFull size={14} strokeWidth={2.1} />
        {skin === 'hyperos' || skin === 'coloros' ? (
          <span className="ad-statusbar-pct">100</span>
        ) : null}
      </span>
    </div>
  )
}

function GestureBar({ dark = false }: { dark?: boolean }) {
  const skin = usePreviewSkin()
  return (
    <div
      className="ad-gesturebar"
      data-dark={dark || undefined}
      data-vendor-gesture={skin === 'material' ? undefined : skin}
      aria-hidden
    >
      <span />
    </div>
  )
}

function Screen({
  children,
  className = '',
  dark = false,
  cutout = true,
}: {
  children: ReactNode
  className?: string
  dark?: boolean
  cutout?: boolean
}) {
  return (
    <div className={`ad-screen ${className}`.trim()} data-dark={dark || undefined}>
      <StatusBar dark={dark} cutout={cutout} />
      <div className="ad-screen-body">{children}</div>
      <GestureBar dark={dark} />
    </div>
  )
}

function VendorGlyph({
  children,
  size = 'md',
  tone = 'default',
  className = '',
}: {
  children: ReactNode
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'nav'
  tone?: 'default' | 'accent' | 'success' | 'warm'
  className?: string
}) {
  const skin = usePreviewSkin()
  if (skin === 'material') return <>{children}</>
  return (
    <span
      className={`ad-vendor-glyph ${className}`.trim()}
      data-glyph={skin}
      data-size={size}
      data-tone={tone}
    >
      {children}
      <i className="ad-glyph-orbit" aria-hidden />
    </span>
  )
}

function AppBarAction({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <button className="ad-iconbutton ad-state-target" type="button" aria-label={label}>
      <VendorGlyph size="xs">{children}</VendorGlyph>
    </button>
  )
}

function AppBar({
  title = 'Project Atlas',
  large = false,
  leading = 'menu',
  centered = false,
  compact = false,
}: {
  title?: string
  large?: boolean
  leading?: 'menu' | 'back' | 'none'
  centered?: boolean
  compact?: boolean
}) {
  const skin = usePreviewSkin()
  const expandedTitle = large && !compact ? 'Inbox' : title
  const leadingIcon = leading === 'back' ? <ArrowLeft size={19} /> : <Menu size={19} />

  if (skin === 'hyperos') {
    return (
      <header
        className="ad-appbar ad-appbar-hyperos"
        data-large={large || undefined}
        data-centered={centered || undefined}
      >
        <div className="ad-hyperos-appbar-chrome">
          {leading !== 'none' ? (
            <button className="ad-iconbutton ad-state-target" type="button" aria-label="Open navigation">
              <VendorGlyph size="xs">{leadingIcon}</VendorGlyph>
            </button>
          ) : (
            <span className="ad-appbar-spacer" />
          )}
          <span className="ad-flex" />
          <div className="ad-hyperos-appbar-actions">
            <AppBarAction label="Search"><Search size={18} /></AppBarAction>
            <AppBarAction label="More"><MoreHorizontal size={19} /></AppBarAction>
          </div>
        </div>
        <div className="ad-hyperos-appbar-copy">
          {large && !compact ? <small>{title}</small> : null}
          <strong>{expandedTitle}</strong>
        </div>
      </header>
    )
  }

  if (skin === 'coloros') {
    return (
      <header
        className="ad-appbar ad-appbar-coloros"
        data-large={large || undefined}
        data-centered={centered || undefined}
      >
        <div className="ad-coloros-appbar-float">
          {leading !== 'none' ? (
            <button className="ad-iconbutton ad-state-target" type="button" aria-label="Open navigation">
              <VendorGlyph size="xs">{leadingIcon}</VendorGlyph>
            </button>
          ) : (
            <span className="ad-appbar-spacer" />
          )}
          <span className="ad-flex" />
          <div className="ad-coloros-appbar-actions">
            <AppBarAction label="Search"><Search size={18} /></AppBarAction>
            <AppBarAction label="More"><MoreHorizontal size={19} /></AppBarAction>
          </div>
        </div>
        <div className="ad-coloros-appbar-copy">
          {large && !compact ? <small>{title}</small> : null}
          <strong>{expandedTitle}</strong>
        </div>
      </header>
    )
  }

  if (skin === 'originos') {
    return (
      <header
        className="ad-appbar ad-appbar-originos"
        data-large={large || undefined}
        data-centered={centered || undefined}
      >
        <div className="ad-origin-appbar-chrome">
          {leading !== 'none' ? (
            <button className="ad-iconbutton ad-state-target" type="button" aria-label="Open navigation">
              <VendorGlyph size="xs">{leadingIcon}</VendorGlyph>
            </button>
          ) : (
            <span className="ad-appbar-spacer" />
          )}
          <span className="ad-flex" />
          <div className="ad-origin-appbar-actions">
            <AppBarAction label="Search"><Search size={18} /></AppBarAction>
            <AppBarAction label="More"><MoreHorizontal size={19} /></AppBarAction>
          </div>
        </div>
        <div className="ad-origin-appbar-copy">
          {large && !compact ? <small>{title}</small> : null}
          <strong>{expandedTitle}</strong>
        </div>
      </header>
    )
  }

  return (
    <header className="ad-appbar" data-large={large || undefined} data-centered={centered || undefined}>
      <div className="ad-appbar-row">
        {leading !== 'none' ? (
          <button className="ad-iconbutton ad-state-target" type="button" aria-label="Open navigation">
            {leading === 'back' ? <ArrowLeft size={19} /> : <Menu size={19} />}
          </button>
        ) : (
          <span className="ad-appbar-spacer" />
        )}
        <div className="ad-appbar-title">
          <strong>{large && !compact ? 'Inbox' : title}</strong>
          {large && !compact ? <span>{title}</span> : null}
        </div>
        <AppBarAction label="Search"><Search size={19} /></AppBarAction>
        <AppBarAction label="More"><MoreHorizontal size={20} /></AppBarAction>
      </div>
    </header>
  )
}

function RippleButton({
  children,
  variant = 'filled',
  loading = false,
  disabled = false,
  icon,
}: {
  children: ReactNode
  variant?: string
  loading?: boolean
  disabled?: boolean
  icon?: ReactNode
}) {
  const skin = usePreviewSkin()
  return (
    <button
      type="button"
      className="ad-button ad-state-target"
      data-variant={variant}
      data-vendor-button={skin === 'material' ? undefined : skin}
      disabled={disabled}
      aria-busy={loading || undefined}
    >
      {loading ? <span className="ad-spinner" aria-hidden /> : icon ? <VendorGlyph size="xs">{icon}</VendorGlyph> : null}
      <span>{children}</span>
      {skin === 'coloros' ? <i className="ad-button-fluid-tail" aria-hidden /> : null}
      {skin === 'originos' ? <i className="ad-button-optical-edge" aria-hidden /> : null}
    </button>
  )
}

function NavigationBar({
  variant = 'four',
  selected = 0,
}: {
  variant?: string
  selected?: number
}) {
  const skin = usePreviewSkin()
  const items = [
    ['Home', <Home size={18} />],
    ['Explore', <Compass size={18} />],
    ['Alerts', <Bell size={18} />],
    ['Profile', <User size={18} />],
  ] as const
  const visible =
    variant === 'three' ? items.slice(0, 3) : variant === 'five' ? [...items, ['Saved', <Bookmark size={18} />] as const] : items

  if (skin === 'hyperos') {
    return (
      <div className="ad-hyperos-dock">
        <nav className="ad-navbar ad-navbar-hyperos" aria-label="Bottom navigation">
          {visible.map(([label, icon], index) => (
            <span
              key={label}
              className="ad-navbar-item"
              data-active={index === selected || undefined}
              aria-current={index === selected ? 'page' : undefined}
            >
              <span className="ad-navbar-indicator">
                <VendorGlyph size="nav">{icon}</VendorGlyph>
              </span>
              <small>{label}</small>
            </span>
          ))}
        </nav>
        <button className="ad-hyperos-dock-action" type="button" aria-label="Add">
          <Plus size={20} />
        </button>
      </div>
    )
  }

  if (skin === 'coloros') {
    return (
      <div className="ad-coloros-dock">
        <nav className="ad-navbar ad-navbar-coloros" aria-label="Bottom navigation">
          {visible.map(([label, icon], index) => (
            <span
              key={label}
              className="ad-navbar-item"
              data-active={index === selected || undefined}
              aria-current={index === selected ? 'page' : undefined}
            >
              <span className="ad-navbar-indicator">
                <VendorGlyph size="nav">{icon}</VendorGlyph>
                {label === 'Alerts' ? <i className="ad-nav-badge">3</i> : null}
              </span>
              <small>{label}</small>
            </span>
          ))}
        </nav>
      </div>
    )
  }

  if (skin === 'originos') {
    return (
      <nav className="ad-navbar ad-navbar-originos" aria-label="Bottom navigation">
        {visible.map(([label, icon], index) => (
          <span
            key={label}
            className="ad-navbar-item"
            data-active={index === selected || undefined}
            aria-current={index === selected ? 'page' : undefined}
          >
            <span className="ad-navbar-indicator">
              <VendorGlyph size="nav">{icon}</VendorGlyph>
              {label === 'Alerts' ? <i className="ad-nav-badge">3</i> : null}
            </span>
            <small>{label}</small>
          </span>
        ))}
      </nav>
    )
  }

  return (
    <nav className="ad-navbar" aria-label="Bottom navigation">
      {visible.map(([label, icon], index) => (
        <span
          key={label}
          className="ad-navbar-item"
          data-active={index === selected || undefined}
          aria-current={index === selected ? 'page' : undefined}
        >
          <span className="ad-navbar-indicator">
            {icon}
            {label === 'Alerts' ? <i className="ad-nav-badge">3</i> : null}
          </span>
          <small>{label}</small>
        </span>
      ))}
    </nav>
  )
}

function ContentRows({ count = 3, compact = false }: { count?: number; compact?: boolean }) {
  const skin = usePreviewSkin()
  const rows = Array.from({ length: count }).map((_, index) => ({
    title: ['Design review', 'Weekend forecast', 'Now playing'][index % 3],
    meta: ['Mina · 10:24', '24° / 18°', 'Ambient focus'][index % 3],
    icon: index === 1 ? <CloudSun size={17} /> : index === 2 ? <Music2 size={17} /> : <Layers3 size={17} />,
    tone: index % 3,
  }))

  if (skin === 'hyperos') {
    return (
      <div className="ad-content-rows ad-hyperos-content-list">
        <div className="ad-hyperos-list-caption">
          <span>RECENT</span>
          <small>{String(count).padStart(2, '0')} ITEMS</small>
        </div>
        {rows.map((row) => (
          <div className="ad-list-row ad-state-target ad-hyperos-list-row" key={row.title}>
            <span className="ad-avatar" data-tone={row.tone}>
              <VendorGlyph size="sm">{row.icon}</VendorGlyph>
            </span>
            <span className="ad-row-copy">
              <strong>{row.title}</strong>
              {!compact ? <small>{row.meta}</small> : null}
            </span>
            <span className="ad-hyperos-row-light" aria-hidden />
            <ChevronRight size={15} className="ad-muted" />
          </div>
        ))}
      </div>
    )
  }

  if (skin === 'coloros') {
    return (
      <div className="ad-content-rows ad-coloros-content-list">
        {rows.map((row, index) => (
          <article className="ad-list-row ad-state-target ad-coloros-list-card" key={row.title}>
            <i className="ad-coloros-row-rail" data-tone={row.tone} aria-hidden />
            <span className="ad-avatar" data-tone={row.tone}>
              <VendorGlyph size="sm">{row.icon}</VendorGlyph>
            </span>
            <span className="ad-row-copy">
              <strong>{row.title}</strong>
              {!compact ? <small>{row.meta}</small> : null}
            </span>
            <span className="ad-coloros-row-pill">{index === 1 ? '24°' : 'Open'}</span>
          </article>
        ))}
      </div>
    )
  }

  if (skin === 'originos') {
    return (
      <div className="ad-origin-list-module">
        <div className="ad-content-rows ad-origin-content-list">
          {rows.map((row) => (
            <div className="ad-list-row ad-state-target ad-origin-list-row" key={row.title}>
              <span className="ad-avatar" data-tone={row.tone}>
                <VendorGlyph size="sm">{row.icon}</VendorGlyph>
              </span>
              <span className="ad-row-copy">
                <strong>{row.title}</strong>
                {!compact ? <small>{row.meta}</small> : null}
              </span>
              <ChevronRight size={15} className="ad-muted" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="ad-content-rows">
      {rows.map((row, index) => (
        <div className="ad-list-row ad-state-target" key={index}>
          <span className="ad-avatar" data-tone={row.tone}>
            {row.icon}
          </span>
          <span className="ad-row-copy">
            <strong>{row.title}</strong>
            {!compact ? <small>{row.meta}</small> : null}
          </span>
          <ChevronRight size={16} className="ad-muted" />
        </div>
      ))}
    </div>
  )
}

function FAB({
  extended = false,
  icon = <Plus size={22} />,
  label = 'New',
  size = 'regular',
}: {
  extended?: boolean
  icon?: ReactNode
  label?: string
  size?: string
}) {
  const skin = usePreviewSkin()
  const showLabel = extended || skin === 'coloros'
  return (
    <button
      className="ad-fab ad-state-target"
      data-extended={showLabel || undefined}
      data-size={size}
      data-vendor-fab={skin === 'material' ? undefined : skin}
      type="button"
    >
      {skin === 'hyperos' ? <i className="ad-hyperos-fab-halo" aria-hidden /> : null}
      {skin === 'originos' ? <i className="ad-origin-fab-orbit" aria-hidden /> : null}
      <VendorGlyph size="md">{icon}</VendorGlyph>
      {showLabel ? <span>{label}</span> : null}
    </button>
  )
}

function VendorSwitch({ on }: { on: boolean }) {
  const skin = usePreviewSkin()
  if (skin === 'material') {
    return (
      <span className="ad-switch" data-on={on || undefined}>
        <i />
      </span>
    )
  }
  return (
    <span className={`ad-switch ad-switch-${skin}`} data-on={on || undefined}>
      <i>
        {skin === 'hyperos' ? <em aria-hidden /> : null}
        {skin === 'originos' ? <b aria-hidden /> : null}
      </i>
      {skin === 'coloros' ? <span className="ad-switch-fluid" aria-hidden /> : null}
    </span>
  )
}

function HomeBackground({
  children,
  compact = false,
}: {
  children: ReactNode
  compact?: boolean
}) {
  const skin = usePreviewSkin()
  return (
    <div
      className="ad-home-bg"
      data-compact={compact || undefined}
      data-vendor-canvas={skin === 'material' ? undefined : skin}
    >
      <div className="ad-atmosphere" aria-hidden />
      {skin === 'hyperos' ? (
        <>
          <span className="ad-hyperos-softlight" aria-hidden />
          <span className="ad-hyperos-canvas-edge" aria-hidden />
        </>
      ) : null}
      {skin === 'coloros' ? (
        <>
          <span className="ad-coloros-liquid-orb" aria-hidden />
          <span className="ad-coloros-liquid-sheen" aria-hidden />
        </>
      ) : null}
      {skin === 'originos' ? (
        <>
          <span className="ad-origin-optical-ring" aria-hidden />
          <span className="ad-origin-optical-dot" aria-hidden />
        </>
      ) : null}
      {children}
    </div>
  )
}

function VendorFeatureCard() {
  const skin = usePreviewSkin()
  if (skin === 'hyperos') {
    return (
      <section className="ad-hyperos-feature">
        <div className="ad-hyperos-feature-head">
          <span>TODAY</span>
          <small>08:42</small>
        </div>
        <div className="ad-hyperos-feature-copy">
          <small>TODAY / DEEP WORK</small>
          <strong>Build with less noise.</strong>
          <p>One clear next step beats ten half-finished ideas.</p>
        </div>
        <div className="ad-hyperos-feature-foot">
          <span className="ad-hyperos-feature-weather"><Sun size={15} /> 24°</span>
          <span>25 min focus</span>
          <ArrowRight size={15} />
        </div>
      </section>
    )
  }
  if (skin === 'coloros') {
    return (
      <article className="ad-coloros-feature">
        <span className="ad-coloros-feature-orb" aria-hidden />
        <span className="ad-coloros-feature-sheen" aria-hidden />
        <div className="ad-coloros-feature-head">
          <span>NOTE</span>
          <small>09:41</small>
        </div>
        <strong>Build with less noise.</strong>
        <p>One clear next step beats ten half-finished ideas.</p>
        <div className="ad-coloros-feature-actions">
          <span>Begin focus</span>
          <button type="button" aria-label="Open focus note">
            <ArrowRight size={15} />
          </button>
        </div>
      </article>
    )
  }
  if (skin === 'originos') {
    return (
      <article className="ad-origin-feature">
        <div className="ad-origin-feature-head">
          <span>TODAY / FOCUS</span>
          <i aria-hidden />
        </div>
        <div className="ad-origin-feature-grid">
          <div>
            <strong>Build with less noise.</strong>
            <p>One clear next step beats ten half-finished ideas.</p>
          </div>
          <div className="ad-origin-feature-metric">
            <b>08</b>
            <small>MIN</small>
          </div>
        </div>
        <div className="ad-origin-feature-foot">
          <span>Begin focus</span>
          <ArrowRight size={15} />
        </div>
      </article>
    )
  }
  return (
    <div className="ad-feature-card">
      <span className="ad-eyebrow">TODAY / FOCUS</span>
      <strong>Build with less noise.</strong>
      <p>One clear next step beats ten half-finished ideas.</p>
    </div>
  )
}

function VendorNavigationHero() {
  const skin = usePreviewSkin()
  if (skin === 'hyperos') {
    return (
      <section className="ad-hyperos-nav-hero">
        <div className="ad-hyperos-nav-hero-copy">
          <span>EXPLORE</span>
          <strong>Find the right destination.</strong>
        </div>
        <div className="ad-hyperos-folder-grid" aria-hidden>
          <span><Palette size={16} /><small>Design</small></span>
          <span><Layers3 size={16} /><small>Build</small></span>
          <span><Compass size={16} /><small>Explore</small></span>
        </div>
        <div className="ad-hyperos-inline-pills"><span>Design</span><span>Engineering</span></div>
      </section>
    )
  }
  if (skin === 'coloros') {
    return (
      <section className="ad-coloros-nav-hero">
        <span className="ad-coloros-nav-blob" aria-hidden />
        <small>DISCOVER</small>
        <strong>Find the right destination.</strong>
        <div className="ad-coloros-nav-pills">
          <span>Design</span>
          <span>Engineering</span>
          <span>Research</span>
        </div>
        <span className="ad-coloros-nav-orbit" aria-hidden />
      </section>
    )
  }
  if (skin === 'originos') {
    return (
      <section className="ad-origin-nav-hero">
        <div className="ad-origin-nav-copy">
          <span>EXPLORE</span>
          <strong>Find the right destination.</strong>
          <div className="ad-origin-nav-pills"><span data-active>Design</span><span>Engineering</span></div>
        </div>
      </section>
    )
  }
  return (
    <div className="ad-hero-panel">
      <span className="ad-eyebrow">{skinNames[skin]}</span>
      <strong>Find the right destination.</strong>
      <div className="ad-pills">
        <span>Design</span>
        <span>Engineering</span>
        <span>Research</span>
      </div>
    </div>
  )
}

function VendorMediaCard({ variant }: { variant: string }) {
  const skin = usePreviewSkin()
  if (skin === 'hyperos') {
    return (
      <section className="ad-hyperos-media-card" data-tall={variant === 'primary' || undefined}>
        <div className="ad-hyperos-media-head">
          <span>FEATURED</span>
          <span className="ad-hyperos-media-lens"><Sparkles size={17} /></span>
        </div>
        <div className="ad-hyperos-media-copy">
          <small>4 MIN READ</small>
          <strong>Expressive by default</strong>
          <p>Motion, shape and color working as one system.</p>
        </div>
      </section>
    )
  }
  if (skin === 'coloros') {
    return (
      <section className="ad-coloros-media-card" data-tall={variant === 'primary' || undefined}>
        <span className="ad-coloros-media-liquid" aria-hidden />
        <div className="ad-coloros-media-top">
          <span>FEATURED</span>
          <span className="ad-coloros-media-mark"><Sparkles size={16} /></span>
        </div>
        <strong>Expressive by default</strong>
        <p>Motion, shape and color working as one system.</p>
        <span className="ad-coloros-media-capsule">Read story <ArrowRight size={13} /></span>
      </section>
    )
  }
  if (skin === 'originos') {
    return (
      <section className="ad-origin-media-card" data-tall={variant === 'primary' || undefined}>
        <div className="ad-origin-media-head">
          <span>FEATURED</span>
          <b><Sparkles size={16} /></b>
        </div>
        <strong>Expressive by default</strong>
        <p>Motion, shape and color working as one system.</p>
      </section>
    )
  }
  return (
    <div className="ad-media-card" data-tall={variant === 'primary' || undefined}>
      <span className="ad-media-orb"><Sparkles size={22} /></span>
      <strong>Expressive by default</strong>
      <p>Motion, shape and color working as one system.</p>
    </div>
  )
}

function VendorTabs({
  tabs,
  active,
  variant,
}: {
  tabs: string[]
  active: number
  variant: string
}) {
  const skin = usePreviewSkin()
  if (skin === 'hyperos') {
    return (
      <div className="ad-hyperos-tabbar" data-variant={variant}>
        <span className="ad-hyperos-tabglow" aria-hidden />
        {tabs.map((tab, index) => (
          <span key={tab} className="ad-hyperos-tab" data-active={index === active || undefined}>
            <i aria-hidden />
            {tab}
          </span>
        ))}
      </div>
    )
  }
  if (skin === 'coloros') {
    return (
      <div className="ad-coloros-tabbar" data-variant={variant}>
        <span className="ad-coloros-tab-liquid" aria-hidden />
        {tabs.map((tab, index) => (
          <span key={tab} className="ad-coloros-tab" data-active={index === active || undefined}>
            {tab}
            {index === active ? <i aria-hidden /> : null}
          </span>
        ))}
      </div>
    )
  }
  if (skin === 'originos') {
    return (
      <div className="ad-origin-tabbar" data-variant={variant}>
        {tabs.map((tab, index) => (
          <span key={tab} className="ad-origin-tab" data-active={index === active || undefined}>
            {tab}
          </span>
        ))}
      </div>
    )
  }
  return (
    <div className="ad-tabrow" data-variant={variant}>
      {tabs.map((tab, index) => (
        <span key={tab} className="ad-tab" data-active={index === active || undefined}>
          {tab}
        </span>
      ))}
    </div>
  )
}

function scenarioAppBar({ entry, variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  if (entry.id === 'android-bottom-app-bar') {
    return (
      <Screen>
        <AppBar title="Notes" leading="back" />
        <ContentRows count={compact ? 2 : 4} compact={compact} />
        <div className="ad-bottom-appbar">
          <button className="ad-iconbutton" type="button"><Heart size={18} /></button>
          <button className="ad-iconbutton" type="button"><Share2 size={18} /></button>
          <span className="ad-flex" />
          <FAB icon={<Plus size={21} />} size="small" />
        </div>
      </Screen>
    )
  }
  const large =
    ['large', 'flexible', 'two-row'].includes(variant) && !flags.scrolled
  return (
    <Screen className="ad-screen-appbar">
      <HomeBackground compact={compact}>
        <AppBar
          title="Project Atlas"
          large={large}
          leading="back"
          centered={variant === 'centered'}
          compact={compact}
        />
        <div className="ad-scroll-content">
          <VendorFeatureCard />
          <ContentRows count={compact ? 2 : 3} compact={compact} />
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioNavigation({ variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Explore" leading="menu" centered />
        <div className="ad-scroll-content">
          <VendorNavigationHero />
          <ContentRows count={compact ? 1 : 3} compact={compact} />
        </div>
        <NavigationBar
          variant={variant}
          selected={flags.selected ? 1 : 0}
        />
      </HomeBackground>
    </Screen>
  )
}

function scenarioRailDrawer({ variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  const drawer = variant === 'drawer' || flags.open
  return (
    <Screen>
      <div className="ad-adaptive-shell">
        {!drawer ? (
          <aside className="ad-rail" aria-label="Navigation rail">
            <button className="ad-iconbutton" type="button"><Menu size={18} /></button>
            <span className="ad-rail-item" data-active><Home size={19} /><small>Home</small></span>
            <span className="ad-rail-item"><Compass size={19} /><small>Explore</small></span>
            <span className="ad-rail-item"><Bell size={19} /><small>Alerts</small></span>
            <span className="ad-flex" />
            <button className="ad-iconbutton" type="button"><Settings size={18} /></button>
          </aside>
        ) : null}
        <div className="ad-adaptive-main">
          <AppBar title="Atlas" leading={drawer ? 'menu' : 'none'} />
          <ContentRows count={compact ? 2 : 4} compact={compact} />
        </div>
      </div>
      {drawer ? (
        <>
          <div className="ad-scrim" />
          <aside className="ad-drawer">
            <div className="ad-drawer-head">
              <span className="ad-avatar" data-tone="0"><User size={18} /></span>
              <span><strong>Alex Chen</strong><small>alex@studio.co</small></span>
            </div>
            <span className="ad-drawer-label">WORKSPACE</span>
            <span className="ad-drawer-item" data-active><Home size={18} /> Overview</span>
            <span className="ad-drawer-item"><Compass size={18} /> Explore</span>
            <span className="ad-drawer-item"><Bell size={18} /> Activity <i>12</i></span>
            <span className="ad-drawer-item"><Bookmark size={18} /> Saved</span>
            <span className="ad-divider" />
            <span className="ad-drawer-item"><Settings size={18} /> Settings</span>
          </aside>
        </>
      ) : null}
    </Screen>
  )
}

function scenarioTabs({ variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  const tabs = variant === 'scrollable'
    ? ['For you', 'Design', 'Engineering', 'Motion', 'Saved']
    : ['For you', 'Following']
  const active = flags.selected ? 1 : 0
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Discover" leading="menu" centered />
        <VendorTabs tabs={tabs} active={active} variant={variant} />
        <div className="ad-scroll-content">
          <VendorMediaCard variant={variant} />
          <ContentRows count={compact ? 1 : 3} compact={compact} />
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioFloatingToolbar({ state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Reader" leading="back" />
        <div className="ad-reader">
          <span className="ad-eyebrow">PRODUCT NOTE</span>
          <strong>Make the interaction feel inevitable.</strong>
          <p className="ad-selected-text">
            A toolbar should meet the user at the point of intent, not demand a trip to the top of the screen.
          </p>
          <p>Expressive components can be playful, but the hierarchy stays quiet.</p>
        </div>
        {flags.open ? (
          <div className="ad-floating-toolbar">
            <button type="button"><Copy size={18} /></button>
            <button type="button"><Share2 size={18} /></button>
            <button type="button"><Star size={18} /></button>
            <span className="ad-divider-v" />
            <button type="button"><MoreHorizontal size={19} /></button>
          </div>
        ) : (
          <div className="ad-floating-toolbar" data-quiet>
            <span>Select text to reveal actions</span>
          </div>
        )}
      </HomeBackground>
    </Screen>
  )
}

function scenarioDockedToolbar({ state, compact }: ScenarioProps) {
  const overflow = state === 'overflow'
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Editor" leading="back" />
        <div className="ad-document-page">
          <span className="ad-eyebrow">DRAFT / 14:32</span>
          <strong>Notes on quiet motion</strong>
          <p>Docked actions keep the editing tools close without covering the selection.</p>
          <p>Reserve safe space below the scroll container for the toolbar and gesture insets.</p>
        </div>
        {overflow ? (
          <div className="ad-docked-overflow">
            <button type="button">Add comment</button>
            <button type="button">Duplicate</button>
            <button type="button">Export as text</button>
          </div>
        ) : null}
        <div className="ad-docked-toolbar" data-disabled={state === 'disabled' || undefined}>
          <button type="button" aria-label="Format"><Sparkles size={18} /></button>
          <button type="button" aria-label="List"><Layers3 size={18} /></button>
          <button type="button" aria-label="Share"><Share2 size={18} /></button>
          <span className="ad-divider-v" />
          <button type="button" aria-label="More"><MoreHorizontal size={19} /></button>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioSearch({ skin, variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  const inline = variant === 'inline'
  const searchValue = flags.open || flags.loading ? skinSearchTerms[skin] : 'Search library'
  return (
    <Screen>
      <HomeBackground compact={compact}>
        {inline ? <AppBar title="Library" leading="back" /> : null}
        {skin === 'hyperos' ? (
          <div className="ad-hyperos-search-zone" data-inline={inline || undefined}>
            <div className="ad-hyperos-search-meta"><span>SEARCH</span><small>QUICK ACCESS</small></div>
            <div className="ad-hyperos-searchbar" data-focused={flags.open || flags.loading || undefined}>
              <span className="ad-hyperos-search-glyph"><Search size={17} /></span>
              <span className="ad-search-text">{searchValue}</span>
              {flags.loading ? <span className="ad-spinner" /> : <span className="ad-hyperos-voice"><Mic size={15} /></span>}
            </div>
            <div className="ad-hyperos-search-filters">
              <span><Palette size={13} /> Design</span>
              <span><Layers3 size={13} /> Motion</span>
              <span><Sparkles size={13} /> AI</span>
            </div>
          </div>
        ) : skin === 'coloros' ? (
          <div className="ad-coloros-search-zone" data-inline={inline || undefined}>
            <span className="ad-coloros-search-glow" aria-hidden />
            <div className="ad-coloros-searchbar" data-focused={flags.open || flags.loading || undefined}>
              <span className="ad-coloros-search-lead">
                {inline ? <Search size={17} /> : <ArrowLeft size={18} />}
              </span>
              <span className="ad-search-text">{searchValue}</span>
              {flags.loading ? <span className="ad-spinner" /> : (
                <span className="ad-coloros-search-tail">
                  <SlidersHorizontal size={15} />
                  <i aria-hidden />
                </span>
              )}
            </div>
            <div className="ad-coloros-search-caption">
              <span>SEARCH SETTINGS AND APPS</span>
              <span>Hold the mic to speak</span>
            </div>
          </div>
        ) : skin === 'originos' ? (
          <div className="ad-origin-search-zone" data-inline={inline || undefined}>
            <div className="ad-origin-searchbar" data-focused={flags.open || flags.loading || undefined}>
              <span className="ad-origin-search-orb"><Search size={16} /></span>
              <span className="ad-search-text">{searchValue}</span>
              {flags.loading ? <span className="ad-spinner" /> : <span className="ad-origin-scan"><Compass size={15} /></span>}
            </div>
          </div>
        ) : (
          <div className="ad-search-wrap" data-inline={inline || undefined}>
            <div className="ad-searchbar" data-focused={flags.open || flags.loading || undefined}>
              {inline ? <Search size={18} /> : <ArrowLeft size={18} />}
              <span className="ad-search-text">{searchValue}</span>
              {flags.loading ? <span className="ad-spinner" /> : <SlidersHorizontal size={17} />}
            </div>
          </div>
        )}
        <div className="ad-search-body">
          {flags.open || inline ? (
            <>
              <span className="ad-eyebrow">SUGGESTIONS</span>
              <div className="ad-suggestion-row"><Search size={16} /><span>{skinSearchTerms[skin]}</span><span className="ad-muted">8</span></div>
              <div className="ad-suggestion-row"><Search size={16} /><span>{skinSearchTerms[skin]} tokens</span><span className="ad-muted">4</span></div>
              <div className="ad-suggestion-row"><Clock3 size={16} /><span>{skinNames[skin].toLowerCase()} system</span><span className="ad-muted">recent</span></div>
              {flags.error ? <div className="ad-inline-error">Search is unavailable. Check your connection.</div> : null}
              {compact ? null : <ContentRows count={1} compact />}
            </>
          ) : (
            <div className="ad-empty-inline">
              <Search size={28} />
              <strong>Search components and APIs</strong>
              <span>Try a visual name, a system role, or an implementation symbol.</span>
            </div>
          )}
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioButton({ variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  const variants = ['filled', 'tonal', 'outlined', 'text', 'elevated']
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Actions" leading="back" />
        <div className="ad-showcase">
          <span className="ad-eyebrow">BUTTON / {variant.toUpperCase()}</span>
          <div className="ad-button-stack">
            {variants.map((item) => (
              <RippleButton
                key={item}
                variant={item}
                loading={flags.loading && item === variant}
                disabled={flags.disabled}
                icon={item === 'text' ? undefined : <Check size={17} />}
              >
                {flags.loading && item === variant ? 'Saving' : flags.error && item === variant ? 'Retry' : 'Continue'}
              </RippleButton>
            ))}
          </div>
          {compact ? null : (
            <p className="ad-caption">
              One filled action owns the screen. The others step down in emphasis.
            </p>
          )}
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioIconButton({ variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Saved" leading="back" />
        <div className="ad-showcase">
          <span className="ad-eyebrow">ICON BUTTON / {variant.toUpperCase()}</span>
          <div className="ad-icon-grid">
            {([
              ['standard', <Heart size={19} />],
              ['filled', <Bookmark size={19} />],
              ['tonal', <Bell size={19} />],
              ['outlined', <Share2 size={19} />],
            ] as Array<[string, ReactNode]>).map(([kind, icon]) => (
              <button
                key={kind}
                type="button"
                className="ad-iconbutton ad-iconbutton-large ad-state-target"
                data-variant={kind}
                data-active={(variant === kind && flags.selected) || undefined}
                aria-label={kind}
              >
                <VendorGlyph size="md">{icon}</VendorGlyph>
              </button>
            ))}
          </div>
          <div className="ad-icon-row">
            <button className="ad-iconbutton ad-state-target" type="button" aria-label="Search">
              <VendorGlyph size="xs"><Search size={18} /></VendorGlyph>
            </button>
            <button className="ad-iconbutton ad-state-target" type="button" aria-label="More">
              <VendorGlyph size="xs"><MoreHorizontal size={19} /></VendorGlyph>
            </button>
            <button className="ad-iconbutton ad-state-target" type="button" aria-label="Settings">
              <VendorGlyph size="xs"><Settings size={18} /></VendorGlyph>
            </button>
          </div>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioFAB({ variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  const extended = variant === 'extended' || variant === 'expanded'
  const size = variant === 'small' || variant === 'large' ? variant : 'regular'
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Inbox" leading="menu" />
        <div className="ad-scroll-content">
          <div className="ad-searchbar ad-searchbar-static"><Search size={17} /><span>Search messages</span></div>
          <ContentRows count={compact ? 2 : 4} compact={compact} />
        </div>
        <div className="ad-fab-anchor">
          <FAB
            extended={extended}
            size={size}
            icon={flags.open ? <X size={22} /> : <Plus size={22} />}
            label={flags.loading ? 'Sending…' : 'Compose'}
          />
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioFABMenu({ state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Files" leading="menu" />
        <ContentRows count={compact ? 2 : 3} compact={compact} />
        <div className="ad-fab-menu-anchor">
          {flags.open ? (
            <div className="ad-fab-menu">
              <button type="button"><ImageIcon size={17} /><span>Upload photo</span></button>
              <button type="button"><Camera size={17} /><span>Scan document</span></button>
              <button type="button"><Plus size={17} /><span>New folder</span></button>
            </div>
          ) : null}
          <FAB icon={flags.open ? <X size={22} /> : <Plus size={22} />} />
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioButtonGroup({ state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Document" leading="back" />
        <div className="ad-document-page">
          <span className="ad-eyebrow">NOTES</span>
          <strong>Quarterly direction</strong>
          <p>Use expressive components where they clarify action, not as decoration.</p>
          <p>Keep the reading rhythm calm and predictable.</p>
        </div>
        <div className="ad-showcase ad-showcase-bottom">
          <span className="ad-eyebrow">CONNECTED ACTION GROUP</span>
          <div className="ad-button-group" data-open={flags.open || undefined}>
            <button type="button" data-active={flags.selected || undefined}><Star size={17} /> Save</button>
            <button type="button"><Share2 size={17} /> Share</button>
            <button type="button"><MoreHorizontal size={18} /></button>
          </div>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioSplitButton({ state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Message" leading="back" />
        <div className="ad-message-card">
          <span className="ad-avatar" data-tone="1"><User size={18} /></span>
          <span><strong>Design team</strong><small>Ready to publish the new flow?</small></span>
        </div>
        <div className="ad-showcase">
          <span className="ad-eyebrow">SPLIT BUTTON</span>
          <div className="ad-split-button" aria-label="Send message">
            <button type="button" className="ad-split-primary">
              {flags.loading ? <span className="ad-spinner" /> : <Send size={17} />}
              <span>{flags.loading ? 'Sending' : 'Send now'}</span>
            </button>
            <button type="button" className="ad-split-menu" aria-label="Scheduling options">
              <ChevronDown size={17} />
            </button>
          </div>
          {flags.open ? (
            <div className="ad-inline-menu">
              <button type="button">Schedule for later</button>
              <button type="button">Send silently</button>
            </div>
          ) : null}
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioToggleButtons({ variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Format" leading="back" />
        <div className="ad-document-page">
          <span className="ad-eyebrow">RICH TEXT</span>
          <strong>Make the hierarchy visible.</strong>
          <p>Independent toggle buttons can remain active together, unlike a segmented control.</p>
        </div>
        <div className="ad-showcase">
          <span className="ad-eyebrow">TOGGLE / {variant.toUpperCase()}</span>
          <div className="ad-toggle-group" data-variant={variant}>
            <button type="button" data-active={flags.selected || undefined}><strong>B</strong></button>
            <button type="button" data-active={(flags.selected && state !== 'unchecked') || undefined}><em>I</em></button>
            <button type="button"><u>U</u></button>
            <button type="button"><Palette size={17} /></button>
          </div>
          <div className="ad-toggle-hint">
            <Check size={14} />
            <span>{flags.selected ? 'Bold and italic are active' : 'No formatting active'}</span>
          </div>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioSegmented({ variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Filters" leading="back" />
        <div className="ad-showcase">
          <span className="ad-eyebrow">SEGMENTED / {variant.toUpperCase()}</span>
          <div className="ad-segmented" data-multi={variant === 'multi' || undefined}>
            {[
              ['All', <Layers3 size={15} />],
              ['Design', <Palette size={15} />],
              ['Code', <Settings size={15} />],
            ].map(([label, icon], index) => (
              <button
                key={label as string}
                type="button"
                data-active={index === (flags.selected ? 1 : 0) || undefined}
              >
                {icon}
                <span>{label}</span>
                {variant === 'multi' && index === 1 ? <Check size={13} /> : null}
              </button>
            ))}
          </div>
          <div className="ad-filter-summary">
            <strong>{flags.selected ? 'Design' : 'All work'}</strong>
            <span>24 components · 6 families</span>
          </div>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioChip({ variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  const chips = variant === 'input'
    ? ['Figma', 'Motion', 'Token']
    : variant === 'suggestion'
      ? ['Try dark mode', 'Show states', 'Compare skins']
      : variant === 'assist'
        ? ['Add to collection', 'Open docs', 'Share']
        : ['Design', 'Engineering', 'Motion', 'Research']
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Explore" leading="menu" />
        <div className="ad-searchbar ad-searchbar-static"><Search size={17} /><span>Filter components</span></div>
        <div className="ad-chip-row" data-variant={variant}>
          {chips.map((chip, index) => (
            <span
              key={chip}
              className="ad-chip"
              data-active={(flags.selected && index === 1) || (!flags.selected && index === 0) || undefined}
            >
              {variant === 'filter' ? <Check size={14} /> : variant === 'input' ? null : <Sparkles size={14} />}
              {chip}
              {variant === 'input' ? <X size={13} /> : null}
            </span>
          ))}
        </div>
        <div className="ad-scroll-content">
          <ContentRows count={compact ? 1 : 3} compact={compact} />
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioTextField({ variant, state, compact, skin }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Profile" leading="back" />
        <div className="ad-form" data-vendor-form={skin === 'material' ? undefined : skin}>
          {skin === 'hyperos' ? (
            <div className="ad-hyperos-form-head"><span>PROFILE</span><small>3 FIELDS</small></div>
          ) : null}
          {skin === 'coloros' ? (
            <div className="ad-coloros-form-head"><i aria-hidden /><span>Profile</span><small>3 fields</small></div>
          ) : null}
          <label className="ad-field" data-variant={variant} data-focused={!flags.disabled || undefined}>
            <span>Display name</span>
            <div className="ad-field-box">
              <input value="Alex Chen" readOnly aria-label="Display name" />
              <Check size={17} className="ad-field-icon" />
            </div>
            <small>This is visible to your workspace.</small>
          </label>
          <label className="ad-field" data-variant={variant} data-error={flags.error || undefined}>
            <span>Email</span>
            <div className="ad-field-box">
              <input value={flags.error ? 'alex@' : 'alex@studio.co'} readOnly aria-label="Email" />
            </div>
            <small>{flags.error ? 'Enter a complete email address.' : 'We only use this for sign-in.'}</small>
          </label>
          <label className="ad-field" data-variant={variant} data-disabled={flags.disabled || undefined}>
            <span>Bio</span>
            <div className="ad-field-box ad-field-area">
              <textarea
                value="Designing quiet interfaces for loud problems."
                readOnly
                aria-label="Bio"
              />
            </div>
            <small className="ad-field-count">42 / 120</small>
          </label>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioCheckbox({ state, compact, skin }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Notifications" leading="back" />
        <div className={`ad-settings-list ad-settings-list-${skin}`}>
          {['Product updates', 'Weekly digest', 'Research invitations'].map((item, index) => (
            <label className="ad-check-row ad-vendor-settings-row" key={item}>
              <span className="ad-checkbox" data-checked={(flags.selected && index === 0) || (!flags.selected && index !== 1) || undefined} data-indeterminate={index === 2 && !flags.selected || undefined}>
                <Check size={14} />
              </span>
              <span><strong>{item}</strong><small>{['Major changes only', 'A short Friday summary', 'Occasional studies'][index]}</small></span>
            </label>
          ))}
          <div className="ad-divider" />
          <label className="ad-check-row ad-vendor-settings-row">
            <span className="ad-checkbox" data-checked><Check size={14} /></span>
            <span><strong>Security alerts</strong><small>Required for account safety</small></span>
          </label>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioRadio({ state, compact, skin }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Theme" leading="back" />
        <div className={`ad-settings-list ad-settings-list-${skin}`}>
          <span className="ad-eyebrow ad-section-label">APPEARANCE</span>
          {['Follow system', 'Light', 'Dark'].map((item, index) => (
            <label className="ad-radio-row ad-vendor-settings-row" key={item}>
              <span className="ad-radio" data-selected={index === (flags.selected ? 2 : 0) || undefined}><i /></span>
              <span>{item}</span>
            </label>
          ))}
          <div className="ad-radio-preview">
            <div className={flags.selected ? 'ad-dark-sample' : 'ad-light-sample'}>
              <span /><span /><span />
            </div>
          </div>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioSwitch({ state, compact, skin }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Settings" leading="back" />
        <div className={`ad-settings-list ad-settings-list-${skin}`}>
          {skin === 'hyperos' ? (
            <div className="ad-hyperos-settings-head"><span>CONNECTIVITY</span><small>3 SERVICES</small></div>
          ) : null}
          {skin === 'coloros' ? (
            <div className="ad-coloros-settings-head"><i aria-hidden /><span>Connections</span><small>3 services</small></div>
          ) : null}
          {['Wi-Fi', 'Bluetooth', 'Do not disturb'].map((item, index) => (
            <div className="ad-switch-row ad-vendor-settings-row" key={item}>
              <span className="ad-switch-copy">
                <span className="ad-setting-icon">
                  <VendorGlyph size="sm" tone={index === 0 ? 'accent' : index === 1 ? 'success' : 'warm'}>
                    {index === 0 ? <Wifi size={17} /> : index === 1 ? <Signal size={17} /> : <Bell size={17} />}
                  </VendorGlyph>
                </span>
                <span><strong>{item}</strong><small>{['Studio 5G', 'No devices', 'Priority only'][index]}</small></span>
              </span>
              <VendorSwitch on={(flags.selected && index === 2) || (!flags.selected && index === 0)} />
            </div>
          ))}
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioSlider({ variant, state, compact }: ScenarioProps) {
  const range = variant === 'range'
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Volume" leading="back" />
        <div className="ad-showcase">
          <span className="ad-eyebrow">{range ? 'PRICE RANGE' : 'CONTINUOUS VALUE'}</span>
          <strong className="ad-value-display">{range ? '$24 – $76' : '64'}</strong>
          <div className="ad-slider" data-range={range || undefined} data-dragging={state === 'dragged' || state === 'dragged-start' || undefined}>
            <span className="ad-slider-track" />
            <span className="ad-slider-active" style={{ left: range ? '24%' : '0%', right: range ? '24%' : '36%' }} />
            <i className="ad-slider-thumb" style={{ left: range ? '24%' : '64%' }} />
            {range ? <i className="ad-slider-thumb" style={{ left: '76%' }} /> : null}
          </div>
          <div className="ad-slider-labels"><span>0</span><span>100</span></div>
          <div className="ad-volume-row"><Minus size={18} /><span>Media volume</span><Plus size={18} /></div>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioStepper({ state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Your order" leading="back" />
        <div className="ad-order-card">
          <span className="ad-product-art"><Sparkles size={23} /></span>
          <span><strong>Studio light</strong><small>Warm white · 2200–5000K</small></span>
          <div className="ad-stepper">
            <button type="button" disabled={state === 'min' || flags.disabled}><Minus size={16} /></button>
            <span>{state === 'min' ? '1' : state === 'max' ? '9' : '2'}</span>
            <button type="button" disabled={state === 'max' || flags.disabled}><Plus size={16} /></button>
          </div>
        </div>
        <div className="ad-order-summary">
          <span>Subtotal <strong>$178.00</strong></span>
          <span>Shipping <strong>Free</strong></span>
          <span className="ad-total">Total <strong>$178.00</strong></span>
          <RippleButton loading={flags.loading} disabled={flags.disabled}>Checkout</RippleButton>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioPicker({ variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  const time = variant === 'time'
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title={time ? 'Select time' : 'Select date'} leading="back" />
        <div className="ad-picker">
          <div className="ad-picker-head">
            <span>{time ? 'Enter time' : 'Select date'}</span>
            <strong>{time ? '10:30' : 'Wed, Dec 16'}</strong>
          </div>
          {time ? (
            <div className="ad-clock">
              <span className="ad-clock-hand" />
              {Array.from({ length: 12 }).map((_, index) => (
                <i key={index} style={{ transform: `rotate(${index * 30}deg) translateY(-72px)` }}>
                  {index === 10 ? 10 : index === 11 ? 11 : index === 0 ? 12 : index}
                </i>
              ))}
              <span className="ad-clock-center">10</span>
              <span className="ad-clock-colon">30</span>
            </div>
          ) : (
            <div className="ad-calendar">
              <div className="ad-calendar-head">
                <ChevronDown size={17} /><strong>December 2026</strong><ChevronRight size={17} />
              </div>
              <div className="ad-weekdays">{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <span key={`${d}${i}`}>{d}</span>)}</div>
              <div className="ad-days">
                {Array.from({ length: 35 }).map((_, index) => {
                  const day = index - 2
                  const active = day === 16
                  return <span key={index} data-muted={day < 1 || day > 31 || undefined} data-active={active || undefined}>{day < 1 || day > 31 ? '' : day}</span>
                })}
              </div>
            </div>
          )}
          <div className="ad-picker-actions">
            <button type="button">Cancel</button>
            <button type="button" data-primary onClick={() => undefined}>{flags.selected ? 'Selected' : 'OK'}</button>
          </div>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioCard({ variant, state, compact, skin }: ScenarioProps) {
  const flags = flagsFromState(state)
  if (skin === 'hyperos') {
    return (
      <Screen>
        <HomeBackground compact={compact}>
          <AppBar title="For you" leading="menu" />
          <div className="ad-hyperos-card-feed">
            <article className="ad-hyperos-story-card" data-selected={flags.selected || undefined}>
              <span className="ad-hyperos-story-light" aria-hidden />
              <div className="ad-hyperos-story-head">
                <span className="ad-hyperos-story-icon"><Sparkles size={18} /></span>
                <span>
                  <small>FIELD NOTE</small>
                  <strong>Designing for attention, not addiction</strong>
                </span>
                <button type="button" aria-label="Save"><Bookmark size={16} /></button>
              </div>
              <p>Four ways to make a product feel calmer after the first week.</p>
              <div className="ad-hyperos-story-foot">
                <span>8 min read</span>
                <span>CALM / SYSTEM</span>
                <ArrowRight size={14} />
              </div>
            </article>
            <div className="ad-hyperos-card-row">
              <article className="ad-hyperos-mini-card">
                <span>WIDGET</span>
                <strong>Material 3 tokens</strong>
                <small>Color, shape and motion as one system.</small>
                <Layers3 size={18} />
              </article>
              <article className="ad-hyperos-mini-card">
                <span>FOLDER</span>
                <strong>Card anatomy</strong>
                <small>Glass, hairline and soft light.</small>
                <Palette size={18} />
              </article>
            </div>
          </div>
        </HomeBackground>
      </Screen>
    )
  }
  if (skin === 'coloros') {
    return (
      <Screen>
        <HomeBackground compact={compact}>
          <AppBar title="For you" leading="menu" />
          <div className="ad-coloros-card-feed">
            <article className="ad-coloros-story-card" data-selected={flags.selected || undefined}>
              <span className="ad-coloros-story-blob" aria-hidden />
              <span className="ad-coloros-story-sheen" aria-hidden />
              <div className="ad-coloros-story-head">
                <span>FIELD NOTE</span>
                <button type="button" aria-label="Save"><Bookmark size={15} /></button>
              </div>
              <strong>Designing for attention, not addiction</strong>
              <p>Four ways to make a product feel calmer after the first week.</p>
              <div className="ad-coloros-story-actions">
                <span>8 min read</span>
                <span>Read the flow <ArrowRight size={13} /></span>
              </div>
            </article>
            <article className="ad-coloros-inline-card">
              <span className="ad-coloros-inline-icon"><Layers3 size={17} /></span>
              <span><strong>Material 3 tokens</strong><small>Color, shape and motion as one system.</small></span>
              <ChevronRight size={15} />
            </article>
          </div>
        </HomeBackground>
      </Screen>
    )
  }
  if (skin === 'originos') {
    return (
      <Screen>
        <HomeBackground compact={compact}>
          <AppBar title="For you" leading="menu" />
          <div className="ad-origin-card-grid">
            <article className="ad-origin-story-card" data-span="4" data-selected={flags.selected || undefined}>
              <div className="ad-origin-story-head">
                <span>FIELD NOTE</span>
                <button type="button" aria-label="Save"><Bookmark size={15} /></button>
              </div>
              <div className="ad-origin-story-main">
                <strong>Designing for attention, not addiction</strong>
                <div className="ad-origin-story-metric"><b>8</b><small>MIN</small></div>
              </div>
              <p>Four ways to make a product feel calmer after the first week.</p>
              <div className="ad-origin-story-foot"><span>Read story</span><ArrowRight size={14} /></div>
            </article>
            <article className="ad-origin-mini-card" data-span="2">
              <span>TOKENS</span>
              <strong>Material 3</strong>
              <small>Color, shape and motion.</small>
            </article>
            <article className="ad-origin-mini-card" data-span="2">
              <span>SURFACES</span>
              <strong>Dynamic color</strong>
              <small>Wallpaper-led tint and tone.</small>
            </article>
          </div>
        </HomeBackground>
      </Screen>
    )
  }
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="For you" leading="menu" />
        <div className="ad-card-feed">
          <article className="ad-card" data-variant={variant} data-selected={flags.selected || undefined}>
            <div className="ad-card-media">
              <span className="ad-media-orb"><Sparkles size={26} /></span>
              <span className="ad-card-tag">FIELD NOTE</span>
            </div>
            <div className="ad-card-copy">
              <strong>Designing for attention, not addiction</strong>
              <p>Four ways to make a product feel calmer after the first week.</p>
              <span className="ad-card-meta">8 min read <ArrowRight size={14} /></span>
            </div>
            <button type="button" className="ad-iconbutton ad-card-save" aria-label="Save"><Bookmark size={17} /></button>
          </article>
          {!compact ? (
            <article className="ad-card ad-card-horizontal" data-variant={variant}>
              <span className="ad-avatar ad-avatar-square" data-tone="1"><Layers3 size={18} /></span>
              <div className="ad-card-copy">
                <strong>Material 3 tokens</strong>
                <p>Color, shape and motion as one system.</p>
              </div>
              <ChevronRight size={16} className="ad-muted" />
            </article>
          ) : null}
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioPullRefresh({ state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  const refreshing = state === 'refreshing' || state === 'pulling' || flags.loading
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Inbox" leading="menu" />
        <div className="ad-refresh-area">
          <div className="ad-refresh-indicator" data-active={refreshing || undefined}>
            <span className="ad-spinner" />
            <small>{state === 'pulling' ? 'Release to refresh' : 'Refreshing'}</small>
          </div>
          <div className="ad-refresh-list">
            <ContentRows count={compact ? 2 : 4} compact={compact} />
            {flags.error ? (
              <div className="ad-inline-error">
                Couldn’t refresh. Pull again to retry.
              </div>
            ) : null}
          </div>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioList({ state, compact, skin }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Team" leading="back" />
        <div className={`ad-settings-list ad-team-list ad-team-list-${skin}`}>
          <span className="ad-eyebrow ad-section-label">PRODUCT</span>
          {[
            ['Mina Park', 'Design lead', '0'],
            ['Theo Martins', 'Motion designer', '1'],
            ['Sara Ito', 'Android engineer', '2'],
          ].map(([name, role, tone], index) => (
            <div className="ad-list-row ad-state-target ad-vendor-settings-row" data-selected={(flags.selected && index === 1) || undefined} key={name}>
              <span className="ad-avatar" data-tone={tone}>{name.charAt(0)}</span>
              <span className="ad-row-copy"><strong>{name}</strong><small>{role}</small></span>
              <ChevronRight size={16} className="ad-muted" />
            </div>
          ))}
          <div className="ad-divider ad-divider-inset" />
          <div className="ad-list-row ad-state-target ad-vendor-settings-row">
            <span className="ad-avatar" data-tone="3"><Plus size={18} /></span>
            <span className="ad-row-copy"><strong>Invite teammate</strong><small>Send an email invitation</small></span>
          </div>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioDivider({ variant, compact }: ScenarioProps) {
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Inbox" leading="back" />
        <div className="ad-settings-list">
          <div className="ad-list-row"><span className="ad-avatar" data-tone="0"><Bell size={18} /></span><span className="ad-row-copy"><strong>Today</strong><small>3 updates</small></span></div>
          <div className="ad-divider" data-variant={variant} />
          <div className="ad-list-row"><span className="ad-avatar" data-tone="1"><Layers3 size={18} /></span><span className="ad-row-copy"><strong>Earlier</strong><small>12 updates</small></span></div>
          <div className="ad-divider ad-divider-inset" data-variant={variant === 'inset' ? 'inset' : undefined} />
          <div className="ad-list-row"><span className="ad-avatar" data-tone="2"><Bookmark size={18} /></span><span className="ad-row-copy"><strong>Saved</strong><small>7 items</small></span></div>
          <div className="ad-divider" data-variant={variant} />
          <div className="ad-list-row"><span className="ad-avatar" data-tone="3"><ArchiveIcon /></span><span className="ad-row-copy"><strong>Archive</strong><small>Everything else</small></span></div>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function ArchiveIcon() {
  return <Layers3 size={18} />
}

function scenarioBadge({ state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Activity" leading="menu" />
        <div className="ad-showcase">
          <span className="ad-eyebrow">BADGES / ATTENTION WITHOUT NOISE</span>
          <div className="ad-badge-showcase">
            <span className="ad-badge-anchor"><Bell size={25} /><i className="ad-badge-dot" /></span>
            <span className="ad-badge-anchor"><MailIcon /><i className="ad-badge-number">{flags.selected ? '99+' : '3'}</i></span>
            <span className="ad-badge-anchor"><User size={25} /><i className="ad-badge-number" data-tone="success">1</i></span>
            <span className="ad-badge-anchor"><Bookmark size={25} /></span>
          </div>
          <div className="ad-settings-list ad-badge-list">
            <div className="ad-list-row"><span className="ad-avatar" data-tone="0"><Bell size={18} /></span><span className="ad-row-copy"><strong>Comments</strong><small>Mina replied</small></span><span className="ad-badge-number">3</span></div>
            <div className="ad-list-row"><span className="ad-avatar" data-tone="1"><Heart size={18} /></span><span className="ad-row-copy"><strong>Reactions</strong><small>New activity</small></span><span className="ad-badge-dot" /></div>
          </div>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function MailIcon() {
  return <Send size={25} />
}

function scenarioAvatar({ state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Profile" leading="back" />
        <div className="ad-profile">
          <div className="ad-avatar-hero" data-online={flags.selected || undefined}>
            <span>AC</span>
            {flags.selected ? <i /> : null}
          </div>
          <strong>Alex Chen</strong>
          <span>Product designer · Shanghai</span>
        </div>
        <div className="ad-showcase">
          <span className="ad-eyebrow">AVATAR SCALE</span>
          <div className="ad-avatar-row">
            {['AC', 'MP', 'TM', '+5'].map((text, index) => (
              <span key={text} className="ad-avatar" data-size={index === 3 ? 'group' : index === 0 ? 'large' : undefined} data-tone={index % 3}>{text}</span>
            ))}
          </div>
          <div className="ad-settings-list">
            <div className="ad-list-row"><span className="ad-avatar" data-tone="1">MP</span><span className="ad-row-copy"><strong>Mina Park</strong><small>Online now</small></span><span className="ad-online-dot" /></div>
          </div>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioCarousel({ state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Stories" leading="back" />
        <div className="ad-carousel">
          <article className="ad-carousel-card" data-large>
            <div className="ad-carousel-art" data-tone="0"><span>01</span><Sparkles size={34} /></div>
            <strong>Quiet interfaces</strong>
            <p>Designing with less visual noise.</p>
          </article>
          <article className="ad-carousel-card" data-active={flags.selected || undefined}>
            <div className="ad-carousel-art" data-tone="1"><span>02</span><Layers3 size={30} /></div>
            <strong>Tokens in practice</strong>
            <p>From role to component.</p>
          </article>
          <article className="ad-carousel-card">
            <div className="ad-carousel-art" data-tone="2"><span>03</span><Palette size={30} /></div>
            <strong>Color with intent</strong>
            <p>Let one accent lead.</p>
          </article>
        </div>
        <div className="ad-pager-dots"><span data-active /><span /><span /></div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioEmpty({ variant, compact }: ScenarioProps) {
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Saved" leading="back" />
        <div className="ad-empty">
          <span className="ad-empty-art">
            {variant === 'offline' ? <Wifi size={32} /> : variant === 'permission' ? <LockKeyhole size={32} /> : <Search size={32} />}
          </span>
          <strong>{variant === 'offline' ? 'You are offline' : variant === 'permission' ? 'Access needed' : 'Nothing saved yet'}</strong>
          <p>{variant === 'offline' ? 'Reconnect to load your collection.' : variant === 'permission' ? 'Allow access to show this workspace.' : 'Save a component and it will appear here.'}</p>
          <RippleButton icon={<ArrowRight size={16} />}>Try again</RippleButton>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioSkeleton({ variant, compact }: ScenarioProps) {
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Loading" leading="back" />
        <div className="ad-skeleton-page">
          <div className="ad-skeleton-title" />
          <div className="ad-skeleton-paragraph"><span /><span /><span /></div>
          {variant === 'card' || variant === 'list' ? (
            <div className="ad-skeleton-card-row">
              <div className="ad-skeleton-card"><span /><i /><i /></div>
              <div className="ad-skeleton-card"><span /><i /><i /></div>
            </div>
          ) : null}
          <div className="ad-skeleton-list">
            {Array.from({ length: compact ? 2 : 4 }).map((_, index) => (
              <div key={index}><span className="ad-skeleton-avatar" /><i /><b /></div>
            ))}
          </div>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioProgress({ variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  const circular = variant === 'circular'
  const indeterminate = variant === 'indeterminate' || state === 'indeterminate' || flags.loading
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Export" leading="back" />
        <div className="ad-showcase">
          <span className="ad-eyebrow">PROGRESS / {variant.toUpperCase()}</span>
          {circular ? (
            <div className="ad-progress-circle" data-indeterminate={indeterminate || undefined}>
              <span>{indeterminate ? '' : state === 'complete' ? <Check size={28} /> : '68%'}</span>
            </div>
          ) : (
            <div className="ad-progress-block">
              <div className="ad-progress-header"><strong>{state === 'complete' ? 'Export complete' : 'Preparing file'}</strong><span>{indeterminate ? 'Calculating…' : '68%'}</span></div>
              <div className="ad-progress-track" data-indeterminate={indeterminate || undefined} data-error={flags.error || undefined}>
                <i style={{ width: indeterminate || flags.error ? undefined : '68%' }} />
              </div>
            </div>
          )}
          <div className="ad-progress-steps">
            <div><span data-done><Check size={14} /></span><strong>Collect assets</strong></div>
            <div><span data-active={!flags.error || undefined}><Layers3 size={14} /></span><strong>Build preview</strong></div>
            <div><span><Send size={14} /></span><strong>Deliver</strong></div>
          </div>
          {flags.error ? <div className="ad-inline-error">Export failed. Try reducing the file size.</div> : null}
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioWavyProgress({ variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  const circular = variant === 'circular'
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Sync" leading="back" />
        <div className="ad-showcase">
          <span className="ad-eyebrow">WAVY PROGRESS</span>
          {circular ? (
            <div className="ad-wavy-circle" data-error={flags.error || undefined}>
              <svg viewBox="0 0 120 120" aria-hidden>
                <circle cx="60" cy="60" r="47" />
                <path d="M13 60c8-8 16 8 24 0s16 8 24 0 16 8 24 0 16 8 24 0 16 8 24 0" />
              </svg>
              <Sparkles size={24} />
            </div>
          ) : (
            <div className="ad-wavy-linear">
              <svg viewBox="0 0 280 30" preserveAspectRatio="none" aria-hidden>
                <path d="M0 16c15-12 25 12 40 0s25 12 40 0 25 12 40 0 25 12 40 0 25 12 40 0 25 12 40 0 25 12 40 0" />
                <path className="ad-wavy-active" d="M0 16c15-12 25 12 40 0s25 12 40 0 25 12 40 0" />
              </svg>
            </div>
          )}
          <strong className="ad-wavy-title">Syncing your workspace</strong>
          <p className="ad-caption">Motion is expressive, but the status stays explicit.</p>
          {flags.error ? <div className="ad-inline-error">Sync paused. Check your network.</div> : null}
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioLoading({ state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Workspace" leading="back" />
        <div className="ad-loading-card">
          <div className="ad-loading-orbit" data-error={flags.error || undefined}>
            <span /><span /><span />
          </div>
          <strong>{flags.error ? 'Could not prepare the workspace' : 'Bringing things into focus'}</strong>
          <p>{flags.error ? 'Your files are safe. Try again in a moment.' : 'This usually takes less than a few seconds.'}</p>
          {flags.error ? <RippleButton icon={<RotateCcw size={16} />}>Retry</RippleButton> : null}
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioTooltip({ state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Editor" leading="back" />
        <div className="ad-document-page">
          <span className="ad-eyebrow">TOOLBAR</span>
          <strong>Write with clarity</strong>
          <p>Short sentences. Visible hierarchy. One idea per paragraph.</p>
        </div>
        <div className="ad-toolbar-demo">
          <button type="button" className="ad-iconbutton"><Star size={18} /></button>
          <span className="ad-tooltip-anchor">
            <button type="button" className="ad-iconbutton ad-iconbutton-tonal" aria-describedby="tooltip-preview"><Share2 size={18} /></button>
            {flags.open ? (
              <span className="ad-tooltip" id="tooltip-preview" role="tooltip">
                <strong>Share document</strong>
                <small>Invite people or copy a link</small>
                <span className="ad-tooltip-action">Manage access <ChevronRight size={13} /></span>
              </span>
            ) : null}
          </span>
          <button type="button" className="ad-iconbutton"><MoreHorizontal size={19} /></button>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioDialog({ variant, state, compact, skin }: ScenarioProps) {
  const flags = flagsFromState(state)
  const full = variant === 'fullscreen'
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Project" leading="menu" />
        <ContentRows count={compact ? 2 : 3} compact={compact} />
        {flags.open ? (
          full ? (
            <div className="ad-fullscreen-dialog">
              <div className="ad-appbar-row">
                <button className="ad-iconbutton" type="button"><X size={19} /></button>
                <strong>New brief</strong>
                <button className="ad-text-action" type="button">{flags.loading ? 'Saving…' : 'Save'}</button>
              </div>
              <div className="ad-form">
                <label className="ad-field"><span>Project name</span><div className="ad-field-box"><input value="Quiet interfaces" readOnly /></div></label>
                <label className="ad-field"><span>Description</span><div className="ad-field-box ad-field-area"><textarea value="A small system for calmer product surfaces." readOnly /></div></label>
              </div>
            </div>
          ) : (
            <>
              <div className={`ad-scrim ad-scrim-${skin}`} />
              <div
                className={`ad-dialog ad-vendor-dialog ad-dialog-${skin}`}
                role="dialog"
                aria-modal="true"
                aria-label="Delete project"
              >
                {skin === 'hyperos' ? <span className="ad-dialog-softlight" aria-hidden /> : null}
                {skin === 'coloros' ? <span className="ad-dialog-halo" aria-hidden /> : null}
                <span className="ad-dialog-icon">
                  <VendorGlyph size="md" tone="warm"><Trash2 size={22} /></VendorGlyph>
                </span>
                <strong>Delete this project?</strong>
                <p>All 12 files and comments will be removed. This cannot be undone.</p>
                <div className={`ad-dialog-actions ad-dialog-actions-${skin}`}>
                  <button type="button">Cancel</button>
                  <button type="button" data-danger>{flags.loading ? <span className="ad-spinner" /> : null}Delete</button>
                </div>
              </div>
            </>
          )
        ) : null}
      </HomeBackground>
    </Screen>
  )
}

function scenarioBottomSheet({ state, compact, skin }: ScenarioProps) {
  const flags = flagsFromState(state)
  const actions = [
    ['Copy link', <Copy size={20} />],
    ['Message', <Send size={20} />],
    ['Save', <Bookmark size={20} />],
    ['More', <MoreHorizontal size={20} />],
  ] as const
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Share" leading="back" />
        <ContentRows count={compact ? 2 : 3} compact={compact} />
        {flags.open ? (
          <>
            <div className="ad-scrim ad-scrim-soft" />
            <div
              className={`ad-sheet ad-vendor-sheet ad-sheet-${skin}`}
              data-expanded={state === 'expanded' || undefined}
            >
              {skin === 'hyperos' ? <span className="ad-sheet-softlight" aria-hidden /> : null}
              {skin === 'coloros' ? <span className="ad-sheet-fluid-edge" aria-hidden /> : null}
              <span className="ad-sheet-handle" />
              <div className="ad-sheet-head">
                <span>
                  {skin === 'hyperos' ? <small>SHARE</small> : null}
                  {skin === 'coloros' ? <small>SHARE</small> : null}
                  <strong>Share project</strong>
                </span>
                <button type="button" className="ad-iconbutton">
                  <VendorGlyph size="xs"><X size={18} /></VendorGlyph>
                </button>
              </div>
              <div className="ad-share-grid">
                {actions.map(([label, icon]) => (
                  <button type="button" key={label}>
                    <span><VendorGlyph size="md">{icon}</VendorGlyph></span>
                    <small>{label}</small>
                  </button>
                ))}
              </div>
              <div className="ad-sheet-row">
                <span className="ad-avatar" data-tone="1">MP</span>
                <span><strong>Mina Park</strong><small>Can edit</small></span>
                <ChevronDown size={16} />
              </div>
              <div className="ad-sheet-row">
                <span className="ad-avatar" data-tone="2">TM</span>
                <span><strong>Theo Martins</strong><small>Can view</small></span>
                <ChevronDown size={16} />
              </div>
            </div>
          </>
        ) : null}
      </HomeBackground>
    </Screen>
  )
}

function scenarioSideSheet({ state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Filters" leading="back" />
        <ContentRows count={compact ? 2 : 4} compact={compact} />
        {flags.open ? (
          <>
            <div className="ad-scrim ad-scrim-soft" />
            <aside className="ad-side-sheet" aria-label="Filter side sheet">
              <div className="ad-side-sheet-head">
                <strong>Filters</strong>
                <button type="button" className="ad-iconbutton" aria-label="Close"><X size={18} /></button>
              </div>
              <span className="ad-eyebrow">CONTENT TYPE</span>
              <label className="ad-check-row"><span className="ad-checkbox" data-checked><Check size={13} /></span><span>Components</span></label>
              <label className="ad-check-row"><span className="ad-checkbox" data-checked><Check size={13} /></span><span>Patterns</span></label>
              <label className="ad-check-row"><span className="ad-checkbox"><Check size={13} /></span><span>System surfaces</span></label>
              <span className="ad-divider" />
              <span className="ad-eyebrow">PLATFORM</span>
              <div className="ad-side-chips">
                <span data-active>Android</span>
                <span>HarmonyOS</span>
                <span>iOS</span>
              </div>
              <div className="ad-side-sheet-actions">
                <button type="button">Reset</button>
                <button type="button">Apply</button>
              </div>
            </aside>
          </>
        ) : null}
      </HomeBackground>
    </Screen>
  )
}

function scenarioMenu({ state, compact, skin }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Library" leading="back" />
        <div className="ad-card-feed">
          <article className="ad-card ad-card-horizontal">
            <span className="ad-avatar ad-avatar-square" data-tone="0"><Layers3 size={18} /></span>
            <div className="ad-card-copy"><strong>Motion tokens</strong><p>12 components</p></div>
            <span className="ad-menu-anchor">
              <button type="button" className="ad-iconbutton"><MoreHorizontal size={19} /></button>
              {flags.open ? (
                <div className={`ad-menu ad-menu-${skin}`} role="menu">
                  <button type="button" role="menuitem">
                    <VendorGlyph size="xs"><Star size={16} /></VendorGlyph>
                    Add to favorites
                  </button>
                  <button type="button" role="menuitem">
                    <VendorGlyph size="xs"><Share2 size={16} /></VendorGlyph>
                    Share
                  </button>
                  <span className="ad-divider" />
                  <button type="button" role="menuitem" data-danger>
                    <VendorGlyph size="xs" tone="warm"><Trash2 size={16} /></VendorGlyph>
                    Delete
                  </button>
                </div>
              ) : null}
            </span>
          </article>
          <article className="ad-card ad-card-horizontal">
            <span className="ad-avatar ad-avatar-square" data-tone="1"><Palette size={18} /></span>
            <div className="ad-card-copy"><strong>Color roles</strong><p>28 tokens</p></div>
            <ChevronRight size={16} className="ad-muted" />
          </article>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioSnackbar({ state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Files" leading="menu" />
        <ContentRows count={compact ? 2 : 4} compact={compact} />
        {flags.open || state === 'visible' ? (
          <div className="ad-snackbar" role="status">
            <span>Draft moved to trash</span>
            <button type="button">Undo</button>
            <button type="button" aria-label="Dismiss"><X size={16} /></button>
          </div>
        ) : null}
      </HomeBackground>
    </Screen>
  )
}

function scenarioToast({ state, compact }: ScenarioProps) {
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Library" leading="back" />
        <div className="ad-document-page">
          <span className="ad-eyebrow">SHARED LINK</span>
          <strong>One component is ready to paste.</strong>
          <p>Use the copy action to place the term and implementation name on your clipboard.</p>
        </div>
        <div className="ad-showcase">
          <RippleButton icon={<Copy size={17} />}>Copy term</RippleButton>
        </div>
        {state === 'shown' || state === 'default' ? (
          <div className="ad-toast" role="status">Copied to clipboard</div>
        ) : null}
      </HomeBackground>
    </Screen>
  )
}

function scenarioStatusBar({ variant, state }: ScenarioProps) {
  const dark = variant === 'dark'
  return (
    <Screen className="ad-screen-edge" dark={dark} cutout>
      <div className="ad-edge-content">
        <div className="ad-edge-image" data-dark={dark || undefined}>
          <span className="ad-eyebrow">EDGE-TO-EDGE</span>
          <strong>Content can go anywhere.<br />Interactions stay safe.</strong>
        </div>
        <div className="ad-edge-sheet">
          <span className="ad-sheet-handle" />
          <strong>Insets define the usable area</strong>
          <p>Status bar, navigation bar, keyboard, and cutout each contribute a different inset.</p>
          <div className="ad-inset-diagram">
            <span className="ad-inset-top">statusBars</span>
            <span className="ad-inset-safe">safeDrawing</span>
            <span className="ad-inset-ime">ime</span>
          </div>
          {state === 'irc' ? null : <span className="ad-caption">Preview: {state.replace(/-/g, ' ')}</span>}
        </div>
      </div>
    </Screen>
  )
}

function scenarioNotification({ variant, state, skin }: ScenarioProps) {
  const flags = flagsFromState(state)
  const expanded = flags.open
  return (
    <div className={`ad-notification-screen ad-notification-screen-${skin}`}>
      {skin === 'hyperos' ? <span className="ad-hyperos-notification-light" aria-hidden /> : null}
      {skin === 'coloros' ? <span className="ad-coloros-notification-orb" aria-hidden /> : null}
      <div className="ad-system-backdrop">
        <div className="ad-backdrop-time">10:24</div>
        <div className="ad-backdrop-date">Wednesday, December 16</div>
        <div className={`ad-notification-stack ad-notification-stack-${skin}`}>
          <article className="ad-notification ad-vendor-notification" data-expanded={expanded || undefined} data-variant={variant}>
            <span className="ad-notification-vendor-edge" aria-hidden />
            <div className="ad-notification-head">
              <span className="ad-notification-icon">
                <VendorGlyph size="xs"><Sparkles size={16} /></VendorGlyph>
              </span>
              <span className="ad-notification-app">iOSHUB</span>
              <span className="ad-notification-time">now</span>
              <MoreHorizontal size={16} className="ad-muted" />
            </div>
            <strong>{variant === 'progress' ? 'Export is almost ready' : variant === 'media' ? 'Ambient focus' : 'A calmer component index'}</strong>
            <p>{variant === 'big-picture' ? 'A visual guide to Android, HarmonyOS, and the surfaces in between.' : variant === 'big-text' ? 'Five new Material surfaces were added to the dictionary. Tap to compare states and tokens.' : variant === 'progress' ? 'Preparing 1 of 3 files · 68%' : 'Mina Park · Design systems'}</p>
            {variant === 'big-picture' ? <div className="ad-notification-image"><span className="ad-media-orb"><Sparkles size={24} /></span></div> : null}
            {variant === 'progress' ? <div className="ad-notification-progress"><i style={{ width: '68%' }} /></div> : null}
            {variant === 'media' ? (
              <div className="ad-notification-media">
                <span className="ad-notification-art"><Music2 size={22} /></span>
                <span><strong>Drift / Sora Field</strong><small>Focus sessions</small></span>
                <button type="button"><Play size={18} /></button>
                <button type="button"><Pause size={18} /></button>
              </div>
            ) : null}
            {skin === 'hyperos' && variant !== 'media' ? (
              <div className="ad-hyperos-notification-actions">
                <span><Bell size={12} /> Focus</span>
                <span><Bookmark size={12} /> Keep</span>
              </div>
            ) : null}
            {expanded && variant !== 'media' ? (
              <div className="ad-notification-actions">
                <button type="button">Open</button>
                <button type="button">Mark read</button>
              </div>
            ) : null}
          </article>
          <article className="ad-notification ad-notification-compact ad-vendor-notification">
            <span className="ad-notification-vendor-edge" aria-hidden />
            <div className="ad-notification-head">
              <span className="ad-notification-icon" data-tone="green">
                <VendorGlyph size="xs" tone="success"><Check size={16} /></VendorGlyph>
              </span>
              <span className="ad-notification-app">Calendar</span>
              <span className="ad-notification-time">8 min</span>
            </div>
            <strong>Design review starts in 15 minutes</strong>
            <p>Studio 4 · 6 attendees</p>
          </article>
        </div>
        <div className="ad-quick-settings">
          <span><Wifi size={16} /> Wi-Fi</span>
          <span><Signal size={16} /> 5G</span>
          <span><BatteryFull size={16} /> 82%</span>
        </div>
      </div>
    </div>
  )
}

function scenarioWidget({ variant, skin }: ScenarioProps) {
  return (
    <Screen className={`ad-widget-screen ad-widget-screen-${skin}`} cutout>
      <div className="ad-widget-wallpaper" aria-hidden />
      {skin === 'hyperos' ? (
        <>
          <span className="ad-hyperos-widget-stack" aria-hidden />
          <span className="ad-hyperos-widget-stack" data-back aria-hidden />
        </>
      ) : null}
      {skin === 'coloros' ? <span className="ad-coloros-widget-orb" aria-hidden /> : null}
      {skin === 'originos' ? <span className="ad-origin-widget-ring" aria-hidden /> : null}
      <div className={`ad-widget-grid ad-widget-grid-${skin}`}>
        <article className="ad-home-widget" data-size={variant}>
          {skin === 'hyperos' ? <span className="ad-widget-vendor-label">WEATHER</span> : null}
          {skin === 'coloros' ? <span className="ad-widget-vendor-label">WEATHER</span> : null}
          {skin === 'originos' ? <span className="ad-widget-vendor-label">WEATHER</span> : null}
          <div className="ad-widget-head">
            <span><CloudSun size={19} /><strong>Shanghai</strong></span>
            <span className="ad-widget-app">Weather</span>
          </div>
          <div className="ad-widget-temp">24°</div>
          <span className="ad-widget-caption">Partly cloudy · H 26° L 18°</span>
          <div className="ad-widget-hours">
            {['10', '11', '12', '13'].map((hour, index) => (
              <span key={hour}><small>{hour}</small><i style={{ height: `${22 + index * 6}px` }} /><b>{24 + index}°</b></span>
            ))}
          </div>
        </article>
        <article className="ad-home-widget ad-home-widget-small" data-size="2x2">
          {skin === 'originos' ? <span className="ad-widget-vendor-label">TASKS</span> : null}
          <span className="ad-widget-app">Tasks</span>
          <strong>3 due today</strong>
          <div className="ad-widget-task"><Check size={13} /> Review motion tokens</div>
          <div className="ad-widget-task"><Check size={13} /> Publish Android index</div>
        </article>
      </div>
      <div className="ad-home-apps" aria-hidden>
        {[Camera, CalendarDays, Music2, Settings].map((Icon, index) => (
          <span key={index}><Icon size={21} /></span>
        ))}
      </div>
    </Screen>
  )
}

function scenarioPredictiveBack({ state, compact }: ScenarioProps) {
  const progress = state === 'preview' || state === 'committed' ? 42 : state === 'tracking' ? 24 : 0
  return (
    <div className="ad-back-screen">
      <div className="ad-back-previous">
        <AppBar title="Library" leading="menu" />
        <ContentRows count={compact ? 2 : 4} compact={compact} />
      </div>
      <div className="ad-back-current" style={{ transform: `translateX(${progress * 1.5}px) scale(${1 - progress / 600})` }}>
        <Screen>
          <AppBar title="Motion tokens" leading="back" />
          <div className="ad-document-page">
            <span className="ad-eyebrow">DETAIL</span>
            <strong>Spring, shape, and hierarchy</strong>
            <p>Swipe from the left edge to preview the destination.</p>
          </div>
          {progress ? <span className="ad-back-edge" style={{ opacity: Math.min(1, progress / 30) }} /> : null}
        </Screen>
      </div>
      <div className="ad-back-hint"><ArrowLeft size={15} /><span>Predictive back {progress ? `· ${progress}%` : ''}</span></div>
    </div>
  )
}

function scenarioDynamicColor({ state, compact }: ScenarioProps) {
  const dark = state === 'dynamic-dark'
  return (
    <Screen dark={dark}>
      <HomeBackground compact={compact}>
        <AppBar title="Wallpaper color" leading="back" />
        <div className="ad-palette-page">
          <div className="ad-wallpaper-swatch">
            <span className="ad-wallpaper-sun" />
            <span className="ad-wallpaper-hill" />
            <span className="ad-wallpaper-hill" data-front />
          </div>
          <div className="ad-role-grid">
            {[
              ['primary', '#6750A4'],
              ['secondary-container', '#E8DEF8'],
              ['tertiary', '#7D5260'],
              ['surface', '#FFFBFE'],
              ['error', '#B3261E'],
            ].map(([name, color]) => (
              <span key={name}><i style={{ background: color }} /><small>{name}</small></span>
            ))}
          </div>
          <div className="ad-palette-actions">
            <RippleButton>Apply theme</RippleButton>
            <RippleButton variant="outlined">Compare</RippleButton>
          </div>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioAdaptive({ state }: ScenarioProps) {
  const expanded = state === 'expanded' || state === 'multi-window' || state === 'tabletop'
  return (
    <Screen className="ad-adaptive-screen">
      <div className="ad-window-frame">
        <div className="ad-window-toolbar">
          <span className="ad-window-dots"><i /><i /><i /></span>
          <strong>Window size class</strong>
          <span className="ad-window-state">{expanded ? 'expanded' : state}</span>
        </div>
        <div className="ad-adaptive-preview" data-expanded={expanded || undefined}>
          {expanded ? (
            <aside className="ad-adaptive-rail">
              <span data-active><Home size={18} /></span>
              <span><Compass size={18} /></span>
              <span><Bell size={18} /></span>
            </aside>
          ) : null}
          <div className="ad-adaptive-list">
            <div className="ad-adaptive-list-head"><strong>Inbox</strong><Search size={16} /></div>
            <ContentRows count={3} compact />
          </div>
          {expanded ? (
            <div className="ad-adaptive-detail">
              <span className="ad-eyebrow">DETAIL PANE</span>
              <strong>List-detail layout</strong>
              <p>Wider windows can keep context visible instead of pushing a new route.</p>
            </div>
          ) : null}
        </div>
        {!expanded ? <NavigationBar variant="three" /> : null}
      </div>
    </Screen>
  )
}

function scenarioMotion({ variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Motion" leading="back" />
        <div className="ad-motion-page">
          <span className="ad-eyebrow">MOTION SCHEME / {variant.toUpperCase()}</span>
          <strong>Space, shape, and feedback<br />move as one.</strong>
          <div className="ad-motion-stage" data-pressed={flags.selected || undefined}>
            <span className="ad-motion-shape" data-index="0"><Sparkles size={19} /></span>
            <span className="ad-motion-shape" data-index="1"><Layers3 size={19} /></span>
            <span className="ad-motion-shape" data-index="2"><Palette size={19} /></span>
            <span className="ad-motion-shape" data-index="3"><Smartphone size={19} /></span>
          </div>
          <div className="ad-motion-bars"><i /><i /><i /></div>
          <p className="ad-caption">Springs carry continuity. Reduced motion removes the travel.</p>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioSuperIsland({ state, variant }: ScenarioProps) {
  const flags = flagsFromState(state)
  const expanded =
    flags.open || variant === 'expanded' || variant === 'progress'
  return (
    <div className="ad-island-screen">
      <div className="ad-island-wallpaper">
        <div className="ad-island-time">10:24</div>
        <div className="ad-island-date">Wed, Dec 16</div>
        <span className="ad-island-lock"><LockKeyhole size={18} /></span>
      </div>
      <StatusBar dark />
      <div className="ad-super-island" data-expanded={expanded || undefined}>
        <span className="ad-super-island-icon"><Music2 size={16} /></span>
        <span className="ad-super-island-copy">
          <strong>Ambient focus</strong>
          {expanded ? <small>Now playing · 24 min left</small> : null}
        </span>
        {expanded ? <button type="button" aria-label="Pause"><Pause size={17} /></button> : <span className="ad-super-island-wave" aria-hidden><i /><i /><i /></span>}
      </div>
      {expanded ? (
        <div className="ad-super-island-panel">
          <span className="ad-super-island-art"><Music2 size={23} /></span>
          <span><strong>Sora Field</strong><small>Drift · 3:48</small></span>
          <div className="ad-super-island-controls">
            <button type="button"><Play size={16} /></button>
            <button type="button"><Pause size={17} /></button>
            <button type="button"><ArrowRight size={16} /></button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

function scenarioLockScreen({ compact }: ScenarioProps) {
  return (
    <div className="ad-lock-screen">
      <div className="ad-lock-wallpaper" aria-hidden />
      <StatusBar dark />
      <div className="ad-lock-content">
        <span className="ad-lock-date">Wednesday, December 16</span>
        <strong className="ad-lock-time">10:24</strong>
        <span className="ad-lock-weather"><CloudSun size={16} /> 24° Shanghai</span>
        {!compact ? (
          <div className="ad-lock-widget">
            <span className="ad-eyebrow">TODAY</span>
            <div className="ad-lock-event"><span>10:30</span><strong>Design review</strong><small>Studio 4</small></div>
            <div className="ad-lock-event"><span>14:00</span><strong>Motion sync</strong><small>Remote</small></div>
          </div>
        ) : null}
        <div className="ad-lock-media">
          <span className="ad-lock-art"><Music2 size={21} /></span>
          <span><strong>Ambient focus</strong><small>Sora Field</small></span>
          <button type="button"><Play size={17} /></button>
        </div>
        <span className="ad-lock-unlock"><LockKeyhole size={17} /></span>
      </div>
    </div>
  )
}

function scenarioJoviCard({ state }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen className="ad-jovi-screen">
      <div className="ad-jovi-wallpaper" aria-hidden />
      <div className="ad-jovi-appbar">
        <span className="ad-jovi-brand">Jovi</span>
        <span className="ad-jovi-actions"><Search size={17} /><MoreHorizontal size={19} /></span>
      </div>
      <article className="ad-jovi-card" data-expanded={flags.open || undefined}>
        <div className="ad-jovi-card-head">
          <span className="ad-jovi-icon"><MapPin size={17} /></span>
          <span><small>TRIP CARD</small><strong>West Lake weekend</strong></span>
          <ChevronDown size={17} />
        </div>
        <div className="ad-jovi-map">
          <span className="ad-jovi-route" />
          <span className="ad-jovi-pin" data-start>1</span>
          <span className="ad-jovi-pin" data-end>2</span>
        </div>
        <div className="ad-jovi-stats">
          <span><small>Depart</small><strong>08:20</strong></span>
          <span><small>Weather</small><strong>24° clear</strong></span>
          <span><small>Route</small><strong>1h 12m</strong></span>
        </div>
        {flags.open ? <p className="ad-jovi-note">Traffic is lighter than usual. Leave 10 minutes later.</p> : null}
        <div className="ad-jovi-actions">
          <button type="button">Navigate</button>
          <button type="button">Details</button>
          <button type="button">Share</button>
          <button type="button">More</button>
        </div>
      </article>
      <div className="ad-jovi-dock" aria-hidden>
        {[Home, CalendarDays, Camera, Settings].map((Icon, index) => <span key={index}><Icon size={20} /></span>)}
      </div>
    </Screen>
  )
}

function scenarioHdsNavigation({ variant, state }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen className="ad-harmony-screen">
      <div className="ad-harmony-appbar" data-large={!flags.scrolled || undefined}>
        <span className="ad-harmony-back"><ArrowLeft size={19} /></span>
        <strong>{variant === 'dialog' ? 'Settings' : 'Discover'}</strong>
        <span className="ad-harmony-actions"><Star size={18} /><MoreHorizontal size={19} /></span>
      </div>
      <div className="ad-harmony-content">
        {variant === 'dialog' ? (
          <>
            <div className="ad-settings-list ad-harmony-list">
              {['Account', 'Notifications', 'Privacy'].map((item) => (
                <div className="ad-list-row" key={item}><span className="ad-avatar" data-tone="3"><Settings size={17} /></span><span className="ad-row-copy"><strong>{item}</strong><small>Open preferences</small></span><ChevronRight size={16} /></div>
              ))}
            </div>
            <div className="ad-scrim ad-scrim-soft" />
            <div className="ad-harmony-dialog">
              <strong>Clear local cache?</strong>
              <p>This removes downloaded previews, but keeps your saved terms.</p>
              <div><button type="button">Cancel</button><button type="button">Clear</button></div>
            </div>
          </>
        ) : (
          <>
            <div className="ad-harmony-hero">
              <span className="ad-eyebrow">HARMONYOS DESIGN</span>
              <strong>Content leads.<br />Chrome follows.</strong>
              <div className="ad-harmony-pills"><span>Native</span><span>Adaptive</span><span>Immersive</span></div>
            </div>
            <div className="ad-harmony-card-grid">
              <article><span><Sparkles size={20} /></span><strong>HDS navigation</strong><small>Scroll-linked title</small></article>
              <article><span><Layers3 size={20} /></span><strong>HdsTabs</strong><small>Peer views</small></article>
            </div>
          </>
        )}
      </div>
    </Screen>
  )
}

function scenarioHdsTabs({ variant, state }: ScenarioProps) {
  const flags = flagsFromState(state)
  const tabIcons = [Sparkles, Palette, Play]
  if (variant === 'button') {
    return (
      <Screen className="ad-harmony-screen">
        <div className="ad-harmony-appbar"><strong>Buttons</strong><span className="ad-harmony-actions"><MoreHorizontal size={19} /></span></div>
        <div className="ad-harmony-button-page">
          <span className="ad-eyebrow">ARKUI / BUTTON</span>
          <button type="button" className="ad-harmony-button" data-variant="capsule"><Sparkles size={17} /> Continue</button>
          <button type="button" className="ad-harmony-button" data-variant="filled"><Star size={17} /> Save</button>
          <button type="button" className="ad-harmony-button" data-variant="ghost">Secondary</button>
          <button type="button" className="ad-harmony-button" data-variant="circle" aria-label="Add"><Plus size={19} /></button>
        </div>
      </Screen>
    )
  }
  if (variant === 'list') {
    return (
      <Screen className="ad-harmony-screen">
        <div className="ad-harmony-appbar"><strong>Library</strong><span className="ad-harmony-actions"><Search size={18} /><MoreHorizontal size={19} /></span></div>
        <div className="ad-harmony-content">
          <div className="ad-settings-list ad-harmony-list">
            {['Motion tokens', 'Color roles', 'Navigation'].map((item, index) => (
              <div className="ad-list-row" key={item}><span className="ad-avatar" data-tone={String(index)}><Layers3 size={17} /></span><span className="ad-row-copy"><strong>{item}</strong><small>Material / Harmony mapping</small></span><ChevronRight size={16} /></div>
            ))}
          </div>
        </div>
      </Screen>
    )
  }
  return (
    <Screen className="ad-harmony-screen">
      <div className="ad-harmony-appbar"><strong>Discover</strong><span className="ad-harmony-actions"><Search size={18} /><MoreHorizontal size={19} /></span></div>
      {variant === 'segmented' ? (
        <div className="ad-harmony-tabs" data-segmented>
          {['Featured', 'Design', 'Motion'].map((tab, index) => (
            <span key={tab} data-active={index === (flags.selected ? 1 : 0) || undefined}>{tab}</span>
          ))}
        </div>
      ) : null}
      <div className="ad-harmony-content">
        <div className="ad-harmony-hero ad-harmony-hero-small">
          <span className="ad-eyebrow">TODAY</span>
          <strong>Designed for flow.</strong>
          <p>One system from large screens to foldables.</p>
        </div>
        <div className="ad-harmony-card-grid">
          <article><span><Sparkles size={20} /></span><strong>Expressive</strong><small>Motion with purpose</small></article>
          <article><span><Palette size={20} /></span><strong>Color</strong><small>Clear hierarchy</small></article>
        </div>
      </div>
      {variant !== 'segmented' ? (
        <div className="ad-harmony-tabs">
          {['Featured', 'Design', 'Motion'].map((tab, index) => {
            const Icon = tabIcons[index]
            return (
              <span key={tab} data-active={index === (flags.selected ? 1 : 0) || undefined}>
                <Icon size={18} />
                {tab}
              </span>
            )
          })}
        </div>
      ) : null}
    </Screen>
  )
}

function scenarioHarmonyInput({ variant }: ScenarioProps) {
  const sheet = variant === 'sheet'
  return (
    <Screen className="ad-harmony-screen">
      <div className="ad-harmony-appbar"><ArrowLeft size={19} /><strong>{sheet ? 'New note' : 'Profile'}</strong><span className="ad-harmony-actions"><Check size={19} /></span></div>
      <div className="ad-harmony-content">
        <div className="ad-form ad-harmony-form">
          <label className="ad-field" data-variant="filled">
            <span>Name</span>
            <div className="ad-field-box"><input value="Alex Chen" readOnly /></div>
          </label>
          <label className="ad-field" data-variant="filled">
            <span>Email</span>
            <div className="ad-field-box"><input value="alex@studio.co" readOnly /><Check size={17} /></div>
          </label>
          {variant === 'area' || sheet ? (
            <label className="ad-field" data-variant="filled">
              <span>Note</span>
              <div className="ad-field-box ad-field-area"><textarea value="A short note for the design review." readOnly /></div>
            </label>
          ) : null}
        </div>
        {sheet ? (
          <>
            <div className="ad-scrim ad-scrim-soft" />
            <div className="ad-harmony-sheet">
              <span className="ad-sheet-handle" />
              <strong>Keyboard options</strong>
              <div className="ad-harmony-sheet-actions"><button type="button"><CalendarDays size={18} /> Date</button><button type="button"><ImageIcon size={18} /> Image</button><button type="button"><Mic size={18} /> Voice</button></div>
            </div>
          </>
        ) : null}
      </div>
    </Screen>
  )
}

function scenarioControlCenter({ compact, variant }: ScenarioProps) {
  const mediaMode = variant === 'media'
  const condensed = compact || variant === 'compact' || mediaMode
  const toggleCount = compact ? 12 : condensed ? 8 : 16
  const toggles: Array<[string, ReactNode, boolean]> = [
    ['Bluetooth', <Bluetooth size={16} />, true],
    ['Airplane', <Plane size={16} />, false],
    ['DND', <Moon size={16} />, false],
    ['Alerts', <Bell size={16} />, true],
    ['Wi-Fi', <Wifi size={16} />, true],
    ['Battery', <BatteryFull size={16} />, false],
    ['Flashlight', <Sun size={16} />, false],
    ['Volume', <Volume2 size={16} />, true],
    ['Lock', <LockKeyhole size={16} />, true],
    ['Camera', <Camera size={16} />, false],
    ['Power', <Power size={16} />, false],
    ['Devices', <Smartphone size={16} />, true],
    ['Music', <Music2 size={16} />, true],
    ['Settings', <Settings size={16} />, false],
    ['Play', <Play size={16} />, true],
    ['Signal', <Signal size={16} />, true],
  ]
  return (
    <div className="ad-hyperos-cc">
      <div className="ad-hyperos-cc-wallpaper" aria-hidden />
      <span className="ad-hyperos-cc-orb" aria-hidden />
      <StatusBar dark />
      <div className="ad-hyperos-cc-content">
        <div className="ad-hyperos-cc-heading">
          <span>CONTROL CENTER</span>
          <small>MULTI-DEVICE</small>
        </div>
        <div className="ad-hyperos-cc-devices">
          <span className="ad-hyperos-cc-device-icon"><Sparkles size={14} /></span>
          <span><strong>融合设备中心</strong><small>Phone · Pad · Buds</small></span>
          <ChevronRight size={15} />
        </div>
        <div className="ad-hyperos-cc-grid">
          {toggles.slice(0, toggleCount).map(([label, icon, active]) => (
            <span className="ad-hyperos-cc-toggle" data-on={active || undefined} key={label}>
              <i>{icon}</i>
              <small>{label}</small>
            </span>
          ))}
        </div>
        {compact ? null : (
          <div className="ad-hyperos-cc-media" data-large={mediaMode || undefined}>
            <span className="ad-hyperos-cc-art"><Music2 size={18} /></span>
            <span><small>NOW PLAYING</small><strong>Lumina</strong><span>KORN-Z / Fluid sessions</span></span>
            <button type="button" aria-label="Play"><Play size={17} /></button>
          </div>
        )}
        {compact || variant === 'compact' ? null : (
          <div className="ad-hyperos-cc-slider">
            <Sun size={14} />
            <span><i /></span>
            <strong>64%</strong>
          </div>
        )}
      </div>
      <div className="ad-hyperos-cc-expand" aria-hidden><ChevronUp size={16} /></div>
    </div>
  )
}

function scenarioFluidCloud({ state, compact, variant }: ScenarioProps) {
  const flags = flagsFromState(state)
  const expanded = flags.open || state === 'expanded'
  const navigation = variant === 'navigation'
  const progress = variant === 'progress'
  const title = navigation ? 'Navigate home' : progress ? 'Exporting notes' : 'Lumina'
  const subtitle = navigation
    ? '18 min · Jian Guo Rd'
    : progress
      ? '3 of 5 files · 68%'
      : 'KORN-Z · Fluid sessions'
  const cardTitle = navigation ? 'West Lake' : progress ? 'Notes export' : 'Lumina'
  const cardSub = navigation
    ? 'Fastest route · arrives 08:34'
    : progress
      ? 'Preparing your library'
      : 'KORN-Z / Fluid Sessions'
  return (
    <div className="ad-fluid-screen">
      <div className="ad-fluid-wallpaper" aria-hidden />
      <StatusBar dark />
      <div className="ad-fluid-ambient" aria-hidden />
      <div className="ad-fluid-vendor-caption">
        <span>FLUID CLOUD</span>
        <small>COLOROS 17 / LIVE ACTIVITY</small>
      </div>
      <div className="ad-fluid-cloud" data-expanded={expanded || undefined}>
        <span className="ad-fluid-icon">
          {navigation ? <MapPin size={15} /> : progress ? <Layers3 size={15} /> : <Play size={15} />}
        </span>
        <span className="ad-fluid-copy">
          <strong>{title}</strong>
          {expanded ? <small>{subtitle}</small> : null}
        </span>
        <span className="ad-fluid-wave" aria-hidden><i /><i /><i /><i /></span>
      </div>
      {expanded ? (
        <div className="ad-fluid-card">
          <span className="ad-fluid-card-rail" aria-hidden />
          <div className="ad-fluid-art">
            {navigation ? <MapPin size={24} /> : progress ? <Layers3 size={24} /> : <Music2 size={24} />}
          </div>
          <div className="ad-fluid-card-copy">
            <small>{navigation ? 'LIVE ROUTE · 18 MIN' : progress ? 'TASK · RUNNING' : 'NOW PLAYING · 02:18'}</small>
            <strong>{cardTitle}</strong>
            <span>{cardSub}</span>
          </div>
          <div className="ad-fluid-progress">
            <span style={{ width: navigation ? '38%' : progress ? '68%' : '46%' }} />
          </div>
          <div className="ad-fluid-controls">
            <button type="button" aria-label="Back"><ArrowLeft size={17} /></button>
            <button type="button" aria-label={progress ? 'Pause' : 'Open'}>
              {progress ? <Pause size={19} /> : navigation ? <MapPin size={19} /> : <Pause size={19} />}
            </button>
            <button type="button" aria-label="Next"><ArrowRight size={17} /></button>
          </div>
          {!compact ? (
            <div className="ad-fluid-card-actions">
              <span><Wifi size={13} /> Living room</span>
              <span><Sparkles size={13} /> Adaptive light</span>
            </div>
          ) : null}
        </div>
      ) : null}
      <div className="ad-fluid-dock" aria-hidden>
        <span><Sun size={18} /></span>
        <span><Camera size={18} /></span>
        <span><Mic size={18} /></span>
        <span><Settings size={18} /></span>
      </div>
    </div>
  )
}

function scenarioAtomicWorkbench({ state }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <div className="ad-atomic-screen">
      <div className="ad-atomic-wallpaper" aria-hidden />
      <StatusBar dark />
      <div className="ad-atomic-heading">
        <div>
          <small>FRIDAY · DEC 18</small>
          <strong>08:16</strong>
        </div>
        <span className="ad-atomic-orbit" aria-hidden><i /><i /></span>
        <span className="ad-atomic-weather"><Sun size={17} /> 26°</span>
      </div>
      <div className="ad-atomic-grid">
        <article className="ad-atomic-card" data-span="2">
          <span className="ad-atomic-optical-mark" aria-hidden />
          <span className="ad-atomic-label">WEATHER</span>
          <strong>26°</strong>
          <small>Haidian · Clear</small>
          <div className="ad-atomic-bars" aria-hidden><i /><i /><i /><i /><i /></div>
        </article>
        <article className="ad-atomic-card" data-span="2">
          <span className="ad-atomic-optical-mark" aria-hidden />
          <span className="ad-atomic-label">CALENDAR</span>
          <strong>18</strong>
          <small>3 events today</small>
          <div className="ad-atomic-event"><i /> 10:30 Design review</div>
        </article>
        <article className="ad-atomic-card" data-span="4" data-glow>
          <span className="ad-atomic-optical-mark" aria-hidden />
          <span className="ad-atomic-label">JOVI</span>
          <strong>{flags.open ? 'Your focus window starts in 12 min.' : 'A calmer day is ready.'}</strong>
          <small>{flags.open ? 'Jovi moved one low-priority task to tomorrow.' : 'Jovi balanced your calendar around deep work.'}</small>
          <div className="ad-atomic-actions">
            <span><Sparkles size={13} /> Accept</span>
            <span>Review</span>
          </div>
        </article>
      </div>
      <div className="ad-atomic-dock" aria-hidden>
        {[Sun, CalendarDays, Music2, Settings].map((Icon, index) => (
          <span key={index}><Icon size={19} /></span>
        ))}
      </div>
    </div>
  )
}

function scenarioHdsActionbar({ variant, state }: ScenarioProps) {
  const flags = flagsFromState(state)
  const expanded = flags.open || variant === 'expanded'
  return (
    <Screen className="ad-harmony-screen">
      <div className="ad-harmony-appbar">
        <span className="ad-harmony-back"><ArrowLeft size={19} /></span>
        <strong>Notes</strong>
        <span className="ad-harmony-actions"><Share2 size={18} /></span>
      </div>
      <div className="ad-harmony-content">
        <div className="ad-harmony-hero ad-harmony-hero-small">
          <span className="ad-eyebrow">HDS ACTION BAR</span>
          <strong>Actions that stay within reach.</strong>
          <p>A floating material panel groups the primary action and its secondary tools.</p>
        </div>
        <div className="ad-harmony-list">
          {['Design review', 'Motion tokens', 'Adaptive layout'].map((item, index) => (
            <div className="ad-list-row" key={item}>
              <span className="ad-avatar" data-tone={String(index)}><Layers3 size={17} /></span>
              <span className="ad-row-copy"><strong>{item}</strong><small>HDS list item · {64 + index * 8}vp row</small></span>
              <ChevronRight size={16} className="ad-muted" />
            </div>
          ))}
        </div>
      </div>
      <div className="ad-hds-actionbar" data-expanded={expanded || undefined}>
        {expanded ? (
          <div className="ad-hds-actionbar-group">
            <button type="button" aria-label="Share"><Share2 size={18} /></button>
            <button type="button" aria-label="Favorite"><Star size={18} /></button>
            <button type="button" aria-label="Edit"><Palette size={18} /></button>
          </div>
        ) : null}
        <button className="ad-hds-actionbar-primary" type="button" aria-label={expanded ? 'Close actions' : 'Add'}>
          {expanded ? <X size={22} /> : <Plus size={22} />}
        </button>
        <div className="ad-hds-actionbar-group">
          <button type="button" aria-label="Search"><Search size={18} /></button>
          <button type="button" aria-label="More"><MoreHorizontal size={19} /></button>
        </div>
      </div>
    </Screen>
  )
}

export function AndroidScenario(props: ScenarioProps) {
  const { entry, variant, state } = props
  const scenario = entry.demo.scenario
  let content: ReactNode

  switch (scenario) {
    case 'status-bar':
      content = scenarioStatusBar(props)
      break
    case 'app-bar':
      content = scenarioAppBar(props)
      break
    case 'navigation':
      content = scenarioNavigation(props)
      break
    case 'rail-drawer':
      content = scenarioRailDrawer(props)
      break
    case 'tabs':
      content = scenarioTabs(props)
      break
    case 'floating-toolbar':
      content = scenarioFloatingToolbar(props)
      break
    case 'docked-toolbar':
      content = scenarioDockedToolbar(props)
      break
    case 'search':
      content = scenarioSearch(props)
      break
    case 'button':
      content = scenarioButton(props)
      break
    case 'icon-button':
      content = scenarioIconButton(props)
      break
    case 'fab':
      content = scenarioFAB(props)
      break
    case 'fab-menu':
      content = scenarioFABMenu(props)
      break
    case 'button-group':
      content = scenarioButtonGroup(props)
      break
    case 'toggle-buttons':
      content = scenarioToggleButtons(props)
      break
    case 'split-button':
      content = scenarioSplitButton(props)
      break
    case 'segmented':
      content = scenarioSegmented(props)
      break
    case 'chip':
      content = scenarioChip(props)
      break
    case 'text-field':
      content = scenarioTextField(props)
      break
    case 'checkbox':
      content = scenarioCheckbox(props)
      break
    case 'radio':
      content = scenarioRadio(props)
      break
    case 'switch':
      content = scenarioSwitch(props)
      break
    case 'slider':
      content = scenarioSlider(props)
      break
    case 'stepper':
      content = scenarioStepper(props)
      break
    case 'picker':
      content = scenarioPicker(props)
      break
    case 'card':
      content = scenarioCard(props)
      break
    case 'pull-refresh':
      content = scenarioPullRefresh(props)
      break
    case 'list':
      content = scenarioList(props)
      break
    case 'divider':
      content = scenarioDivider(props)
      break
    case 'badge':
      content = scenarioBadge(props)
      break
    case 'avatar':
      content = scenarioAvatar(props)
      break
    case 'carousel':
      content = scenarioCarousel(props)
      break
    case 'empty':
      content = scenarioEmpty(props)
      break
    case 'skeleton':
      content = scenarioSkeleton(props)
      break
    case 'progress':
      content = scenarioProgress(props)
      break
    case 'wavy-progress':
      content = scenarioWavyProgress(props)
      break
    case 'loading':
      content = scenarioLoading(props)
      break
    case 'tooltip':
      content = scenarioTooltip(props)
      break
    case 'dialog':
      content = scenarioDialog(props)
      break
    case 'bottom-sheet':
      content = scenarioBottomSheet(props)
      break
    case 'side-sheet':
      content = scenarioSideSheet(props)
      break
    case 'menu':
      content = scenarioMenu(props)
      break
    case 'snackbar':
      content = scenarioSnackbar(props)
      break
    case 'toast':
      content = scenarioToast(props)
      break
    case 'notification':
      content = scenarioNotification(props)
      break
    case 'widget':
      content = scenarioWidget(props)
      break
    case 'predictive-back':
      content = scenarioPredictiveBack(props)
      break
    case 'dynamic-color':
      content = scenarioDynamicColor(props)
      break
    case 'adaptive':
      content = scenarioAdaptive(props)
      break
    case 'motion':
      content = scenarioMotion(props)
      break
    case 'super-island':
      content = scenarioSuperIsland(props)
      break
    case 'lock-screen':
      content = scenarioLockScreen(props)
      break
    case 'jovi-card':
      content = scenarioJoviCard(props)
      break
    case 'hds-navigation':
      content = scenarioHdsNavigation(props)
      break
    case 'hds-tabs':
      content = scenarioHdsTabs(props)
      break
    case 'harmony-input':
      content = scenarioHarmonyInput(props)
      break
    case 'control-center':
      content = scenarioControlCenter(props)
      break
    case 'fluid-cloud':
      content = scenarioFluidCloud(props)
      break
    case 'atomic-workbench':
      content = scenarioAtomicWorkbench(props)
      break
    case 'hds-actionbar':
      content = scenarioHdsActionbar(props)
      break
    default:
      content = scenarioActionPreview(props)
      break
  }

  return (
    <SkinContext.Provider value={props.skin}>
      <div className="ad-root" data-skin={props.skin} data-variant={variant} data-state={state}>
        {content}
      </div>
    </SkinContext.Provider>
  )
}

/* Placeholder fallback; replaced by the scenario-specific renderers below. */
function scenarioActionPreview({ variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title={state || variant || 'Android'} leading="back" />
        <div className="ad-preview-placeholder">
          <RippleButton
            variant={variant}
            loading={flags.loading}
            disabled={flags.disabled}
            icon={<Check size={17} />}
          >
            {variant || 'Button'}
          </RippleButton>
        </div>
      </HomeBackground>
    </Screen>
  )
}
