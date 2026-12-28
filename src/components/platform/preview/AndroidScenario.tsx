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
  SkipBack,
  SkipForward,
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
import { useLocale } from '../../../lib/useLocale'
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
      <span>{skin === 'hyperos' ? '8:16' : '9:41'}</span>
      {cutout ? <span className="ad-statusbar-punch" aria-hidden /> : null}
      <span className="ad-statusbar-icons" aria-hidden>
        {skin === 'coloros' || skin === 'originos' ? (
          <span className="ad-statusbar-net">5G</span>
        ) : null}
        <Signal size={12} strokeWidth={2.3} />
        <Wifi size={12} strokeWidth={2.3} />
        {skin === 'hyperos' || skin === 'coloros' ? (
          <span className="ad-statusbar-pct">100</span>
        ) : (
          <BatteryFull size={16} strokeWidth={2.1} />
        )}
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

function AppBarAction({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <button className="ad-iconbutton ad-state-target" type="button" aria-label={label}>
      {children}
    </button>
  )
}

function AppBar({
  title = 'Project Atlas',
  large = false,
  leading = 'menu',
  centered = false,
}: {
  title?: string
  large?: boolean
  leading?: 'menu' | 'back' | 'none'
  centered?: boolean
}) {
  const action = leading === 'back' ? <ArrowLeft size={22} /> : <Menu size={22} />
  return (
    <header className="ad-appbar" data-large={large || undefined} data-centered={centered || undefined}>
      <div className="ad-appbar-row">
        {leading !== 'none' ? (
          <AppBarAction label="Open navigation">{action}</AppBarAction>
        ) : null}
        <div className="ad-appbar-title">
          <strong>{title}</strong>
        </div>
        <AppBarAction label="Search"><Search size={21} /></AppBarAction>
        <AppBarAction label="More"><MoreHorizontal size={22} /></AppBarAction>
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
  full = false,
}: {
  children: ReactNode
  variant?: string
  loading?: boolean
  disabled?: boolean
  icon?: ReactNode
  full?: boolean
}) {
  const skin = usePreviewSkin()
  return (
    <button
      type="button"
      className={`ad-button ad-state-target${full ? ' ad-button-full' : ''}`}
      data-variant={variant}
      data-vendor-button={skin === 'material' ? undefined : skin}
      disabled={disabled}
      aria-busy={loading || undefined}
    >
      {loading ? <span className="ad-spinner" aria-hidden /> : icon}
      <span>{children}</span>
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
    ['Home', <Home size={22} />],
    ['Explore', <Compass size={22} />],
    ['Alerts', <Bell size={22} />],
    ['Profile', <User size={22} />],
  ] as const
  const visible =
    variant === 'three' ? items.slice(0, 3) : variant === 'five' ? [...items, ['Saved', <Bookmark size={22} />] as const] : items

  const bar = (
    <nav className={`ad-navbar ad-navbar-${skin}`} aria-label="Bottom navigation">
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
  if (skin === 'hyperos') {
    return (
      <div className="ad-hyperos-dock">
        {bar}
        {visible.length < 5 ? <span className="ad-hyperos-dock-action"><Search size={23} /></span> : null}
      </div>
    )
  }
  if (skin === 'coloros') return <div className="ad-coloros-dock">{bar}</div>
  return bar
}

function ContentRows({ count = 3, compact = false }: { count?: number; compact?: boolean }) {
  const skin = usePreviewSkin()
  const rows = Array.from({ length: count }).map((_, index) => ({
    title: ['Design review', 'Weekend forecast', 'Now playing', 'Travel plans'][index % 4],
    meta: ['Mina · 10:24', '24° / 18°', 'Ambient focus', 'Saturday · 16:30'][index % 4],
    icon: index === 3 ? <MapPin size={17} /> : index === 1 ? <CloudSun size={17} /> : index === 2 ? <Music2 size={17} /> : <Layers3 size={17} />,
    tone: index % 3,
  }))

  if (skin === 'hyperos') {
    return (
      <div className="ad-content-rows ad-hyperos-content-list">
        {rows.map((row, index) => (
          <div className="ad-list-row ad-state-target ad-hyperos-list-row" key={index}>
            <span className="ad-avatar" data-tone={row.tone}>
              {row.icon}
            </span>
            <span className="ad-row-copy">
              <strong>{row.title}</strong>
              {!compact ? <small>{row.meta}</small> : null}
            </span>
            <ChevronRight size={15} className="ad-muted" />
          </div>
        ))}
      </div>
    )
  }

  if (skin === 'coloros') {
    return (
      <div className="ad-coloros-list-group">
        <div className="ad-content-rows ad-coloros-content-list">
          {rows.map((row, index) => (
            <div className="ad-list-row ad-state-target ad-coloros-list-card" key={index}>
              <span className="ad-avatar" data-tone={row.tone}>
                {row.icon}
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

  if (skin === 'originos') {
    return (
      <div className="ad-origin-list-module">
        <div className="ad-content-rows ad-origin-content-list">
          {rows.map((row, index) => (
            <div className="ad-list-row ad-state-target ad-origin-list-row" key={index}>
              <span className="ad-avatar" data-tone={row.tone}>
                {row.icon}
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
  return (
    <button
      className="ad-fab ad-state-target"
      data-extended={extended || undefined}
      data-size={size}
      data-vendor-fab={skin === 'material' ? undefined : skin}
      type="button"
    >
      {icon}
      {extended ? <span>{label}</span> : null}
    </button>
  )
}

function VendorSwitch({ on, icon, loading }: { on: boolean; icon: boolean; loading: boolean }) {
  const skin = usePreviewSkin()
  return (
    <span className={`ad-switch ad-switch-${skin}`} data-on={on || undefined} data-icon={icon || undefined}>
      <i>
        {loading ? <span className="ad-spinner" /> : icon && (on ? <Check size={14} /> : <X size={13} />)}
      </i>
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
      {children}
    </div>
  )
}

function AlbumCover({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="ad-album-cover">
      <strong>{title}</strong>
      <span>{subtitle}</span>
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
        {tabs.map((tab, index) => (
          <span key={tab} className="ad-hyperos-tab" data-active={index === active || undefined}>
            {tab}
          </span>
        ))}
      </div>
    )
  }
  if (skin === 'coloros') {
    return (
      <div className="ad-coloros-tabbar" data-variant={variant}>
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
        <div className="ad-bottom-appbar-content">
          <ContentRows count={compact ? 2 : 4} compact={compact} />
        </div>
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
          title="Albums"
          large={large}
          leading="back"
          centered={variant === 'centered'}
        />
        <div className="ad-scroll-content">
          <AlbumCover title="Lake Braies" subtitle="Weekend album · 24 photos" />
          {!compact ? <ContentRows /> : null}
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
          <AlbumCover title="Mountain trails" subtitle="Dolomites · Italy" />
          {!compact ? <ContentRows /> : null}
        </div>
        <NavigationBar
          variant={variant}
          selected={flags.selected ? 1 : 0}
        />
      </HomeBackground>
    </Screen>
  )
}

function scenarioRailDrawer({ entry, variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  const drawer = entry.id === 'android-navigation-drawer'
  const modal = variant === 'modal'
  const visible = drawer && (!modal || (state !== 'closed' && state !== 'dismissed'))
  return (
    <Screen>
      <div className="ad-adaptive-shell" data-pinned={visible && !modal || undefined}>
        {!drawer ? (
          <aside className="ad-rail" aria-label="Navigation rail">
            <button className="ad-iconbutton" type="button"><Menu size={18} /></button>
            {variant === 'fab' ? <FAB size="small" /> : null}
            <span className="ad-rail-item" data-active={!flags.selected || undefined}><Home size={19} /><small>Home</small></span>
            <span className="ad-rail-item" data-active={flags.selected || undefined}><Compass size={19} /><small>Explore</small></span>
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
      {visible ? (
        <>
          {modal ? <div className="ad-scrim" /> : null}
          <aside className="ad-drawer">
            <div className="ad-drawer-head">
              <span className="ad-avatar" data-tone="0"><User size={18} /></span>
              <span><strong>Alex Chen</strong><small>alex@studio.co</small></span>
            </div>
            <span className="ad-drawer-label">WORKSPACE</span>
            <span className="ad-drawer-item" data-active={!flags.selected || undefined}><Home size={18} /> Overview</span>
            <span className="ad-drawer-item" data-active={flags.selected || undefined}><Compass size={18} /> Explore</span>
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
          <AlbumCover title="Along the coast" subtitle="Travel · 4 min read" />
          {!compact ? <ContentRows /> : null}
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioFloatingToolbar({ state, variant, compact }: ScenarioProps) {
  const expanded = variant === 'expanded' || state === 'expanded'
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
        {state !== 'hidden' ? (
          <div className="ad-floating-toolbar">
            <button type="button"><Copy size={18} /></button>
            <button type="button"><Share2 size={18} /></button>
            <button type="button"><Star size={18} /></button>
            {expanded ? <button type="button"><Bookmark size={18} /></button> : null}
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

function scenarioButton({ entry, variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  const activeVariant = entry.id.slice('android-'.length, -'-button'.length)
  const withIcon = variant === 'icon'
  const full = variant === 'full'
  const label = flags.loading ? 'Saving…' : flags.error ? 'Retry' : state === 'success' ? 'Saved' : 'Save'
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Actions" leading="back" />
        <div className="ad-showcase ad-button-example">
          <div className="ad-button-stack">
            <RippleButton
              variant={activeVariant}
              loading={flags.loading}
              disabled={flags.disabled}
              icon={withIcon || state === 'success' ? <Check size={19} /> : undefined}
              full={full}
            >
              {label}
            </RippleButton>
            {!full && !withIcon ? (
              <RippleButton variant={activeVariant} disabled={flags.disabled} icon={<Share2 size={18} />}>
                Share
              </RippleButton>
            ) : null}
          </div>
          {!compact ? (
            <div className="ad-button-scale">
              {['filled', 'tonal', 'outlined', 'text', 'elevated'].filter((item) => item !== activeVariant).map((item) => (
                <RippleButton key={item} variant={item}>{item}</RippleButton>
              ))}
            </div>
          ) : null}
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
                {icon}
              </button>
            ))}
          </div>
          <div className="ad-icon-row">
            <button className="ad-iconbutton ad-state-target" type="button" aria-label="Search">
              <Search size={18} />
            </button>
            <button className="ad-iconbutton ad-state-target" type="button" aria-label="More">
              <MoreHorizontal size={19} />
            </button>
            <button className="ad-iconbutton ad-state-target" type="button" aria-label="Settings">
              <Settings size={18} />
            </button>
          </div>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioFAB({ entry, variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  const extended = entry.id === 'android-extended-fab' && variant !== 'collapsed' && state !== 'collapsed'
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
  const password = variant === 'password'
  const multiline = variant === 'multiline'
  const focused = state === 'focused'
  const label = password ? 'Password' : multiline ? 'Bio' : 'Display name'
  const example = password ? '••••••••' : multiline ? 'Product designer based in Shanghai.' : 'Alex Chen'
  const value = state === 'default' || focused ? '' : example
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Profile" leading="back" />
        <div className="ad-form" data-vendor-form={skin === 'material' ? undefined : skin}>
          <label className="ad-field" data-variant={variant} data-focused={focused || undefined} data-disabled={flags.disabled || undefined}>
            <span>{label}</span>
            <div className="ad-field-box">
              {multiline ? <textarea value={value} readOnly aria-label={label} /> : <input value={value} readOnly aria-label={label} />}
              {flags.loading ? <span className="ad-spinner" /> : null}
              {state === 'readonly' ? <LockKeyhole size={18} /> : null}
              {state === 'filled' ? <Check size={18} className="ad-field-icon" /> : null}
            </div>
            <small>{multiline ? `${value.length} / 120` : password ? 'At least 8 characters' : 'Visible to your workspace'}</small>
          </label>
          <label className="ad-field" data-variant={variant} data-error={flags.error || undefined} data-disabled={flags.disabled || undefined}>
            <span>Email</span>
            <div className="ad-field-box">
              <input value={flags.error ? 'alex@' : 'alex@studio.co'} readOnly aria-label="Email" />
            </div>
            <small>{flags.error ? 'Enter a complete email address.' : 'Used for sign-in'}</small>
          </label>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioCheckbox({ state, variant, compact, skin }: ScenarioProps) {
  const choice = state === 'error' ? 'unchecked' : variant
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Notifications" leading="back" />
        <div className={`ad-settings-list ad-settings-list-${skin}`}>
          {['Product updates', 'Weekly digest', 'Research invitations'].map((item, index) => (
            <label className="ad-check-row ad-vendor-settings-row" key={item} data-control={index === 0 || undefined}>
              <span className="ad-checkbox" data-checked={(index === 0 ? choice === 'checked' : index === 1) || undefined} data-indeterminate={(index === 0 && choice === 'indeterminate') || undefined}>
                <Check size={14} />
              </span>
              <span><strong>{item}</strong><small>{['Major changes only', 'A short Friday summary', 'Occasional studies'][index]}</small></span>
            </label>
          ))}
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

function scenarioSwitch({ state, compact, skin, variant }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Settings" leading="back" />
        <div className={`ad-settings-list ad-settings-list-${skin}`}>
          {['Wi-Fi', 'Bluetooth', 'Do not disturb'].map((item, index) => (
            <div className="ad-switch-row ad-vendor-settings-row" key={item} data-control={index === 0 || undefined}>
              <span className="ad-switch-copy">
                <span className="ad-setting-icon">
                  {index === 0 ? <Wifi size={17} /> : index === 1 ? <Bluetooth size={17} /> : <Moon size={17} />}
                </span>
                <span><strong>{item}</strong><small>{['Studio 5G', 'No devices', 'Priority only'][index]}</small></span>
              </span>
              <VendorSwitch
                on={index === 0 ? flags.selected || flags.loading : index === 1}
                icon={variant === 'icon'}
                loading={index === 0 && flags.loading}
              />
            </div>
          ))}
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioSlider({ entry, variant, state, compact }: ScenarioProps) {
  const range = entry.id === 'android-range-slider'
  const discrete = variant === 'discrete'
  const centered = variant === 'centered'
  const start = range ? (discrete ? 20 : 24) : centered ? 50 : 0
  const end = range ? (discrete ? 80 : 76) : discrete ? 60 : 64
  const handles = range ? [start, end] : [end]
  const dragging = state.startsWith('dragged')
  const activeHandle = state === 'dragged-end' ? end : handles[0]
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title={range ? 'Price range' : 'Volume'} leading="back" />
        <div className="ad-showcase ad-volume">
          <strong className="ad-value-display">{range ? `$${start} – $${end}` : end}</strong>
          <div className="ad-slider" data-range={range || undefined}>
            <span className="ad-slider-track" />
            <span className="ad-slider-active" style={{ left: `${start}%`, right: `${100 - end}%` }} />
            {discrete ? (
              <span className="ad-slider-steps">
                {Array.from({ length: 11 }, (_, i) => (
                  <b key={i} data-active={(i * 10 >= start && i * 10 <= end) || undefined} />
                ))}
              </span>
            ) : null}
            {handles.map((value) => (
              <i
                key={value}
                className="ad-slider-thumb"
                data-dragging={(dragging && value === activeHandle) || undefined}
                style={{ left: `${value}%` }}
              >
                {dragging && value === activeHandle ? <span>{value}</span> : null}
              </i>
            ))}
          </div>
          <div className="ad-slider-labels"><span>0</span><span>100</span></div>
          {!range ? <div className="ad-volume-row"><Minus size={18} /><span>Media volume</span><Plus size={18} /></div> : null}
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

function scenarioPicker({ entry, variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  const time = entry.id === 'android-time-picker'
  const range = variant === 'range' || state === 'range'
  const value = time ? (variant === '24h' ? '22:30' : '10:30') : range ? 'Dec 16 – 19' : 'Wed, Dec 16'
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title={time ? 'Select time' : 'Select date'} leading="back" />
        <div className="ad-picker">
          <div className="ad-picker-head">
            <span>{time ? 'Enter time' : 'Select date'}</span>
            <strong>{value}</strong>
          </div>
          {variant === 'input' ? (
            <div className="ad-field-box">{time ? value : '16 / 12 / 2026'}</div>
          ) : time ? (
            <div className="ad-clock">
              <span className="ad-clock-hand" />
              {Array.from({ length: 12 }).map((_, index) => (
                <i key={index} style={{ transform: `rotate(${index * 30}deg) translateY(-72px) rotate(${-index * 30}deg)` }}>
                  {index === 10 ? 10 : index === 11 ? 11 : index === 0 ? 12 : index}
                </i>
              ))}
              <span className="ad-clock-center" />
            </div>
          ) : (
            <div className="ad-calendar">
              <div className="ad-calendar-head">
                <ChevronDown size={17} /><strong>December 2026</strong><ChevronRight size={17} />
              </div>
              <div className="ad-weekdays">{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <span key={`${d}${i}`}>{d}</span>)}</div>
              <div className="ad-days">
                {Array.from({ length: 35 }).map((_, index) => {
                  const day = index - 1
                  const active = day === 16 || (range && day === 19)
                  return <span key={index} data-range={(range && day > 16 && day < 19) || undefined} data-muted={day < 1 || day > 31 || undefined} data-active={active || undefined}>{day < 1 || day > 31 ? '' : day}</span>
                })}
              </div>
            </div>
          )}
          <div className="ad-picker-actions">
            <button type="button">Cancel</button>
            <button type="button" data-primary>{flags.selected ? 'Selected' : 'OK'}</button>
          </div>
        </div>
      </HomeBackground>
    </Screen>
  )
}

function scenarioCard({ variant, state, compact }: ScenarioProps) {
  const flags = flagsFromState(state)
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="For you" leading="menu" />
        <div className="ad-card-feed">
          <article className="ad-card ad-state-target" data-variant={variant} data-selected={flags.selected || undefined}>
            <div className="ad-card-media" />
            <div className="ad-card-copy">
              <strong>Weekend by the lake</strong>
              <p>Dolomites, Italy · 24 photos</p>
              {!compact ? <span className="ad-card-meta">View album <ArrowRight size={16} /></span> : null}
            </div>
            <button type="button" className="ad-iconbutton ad-card-save" aria-label="Save">
              {flags.loading ? <span className="ad-spinner" /> : <Bookmark size={19} />}
            </button>
          </article>
          {!compact ? (
            <article className="ad-card ad-card-horizontal" data-variant={variant}>
              <span className="ad-avatar ad-avatar-square" data-tone="1"><Layers3 size={20} /></span>
              <div className="ad-card-copy">
                <strong>Shared albums</strong>
                <p>3 new photos</p>
              </div>
              <ChevronRight size={18} className="ad-muted" />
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
          {!compact ? (
            <>
              <div className="ad-divider ad-divider-inset" />
              <div className="ad-list-row ad-state-target ad-vendor-settings-row">
                <span className="ad-avatar" data-tone="3"><Plus size={18} /></span>
                <span className="ad-row-copy"><strong>Invite teammate</strong><small>Send an email invitation</small></span>
              </div>
            </>
          ) : null}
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
                <span className="ad-dialog-icon">
                  <Trash2 size={22} />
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
              <span className="ad-sheet-handle" />
              <div className="ad-sheet-head">
                <span>
                  {skin === 'hyperos' ? <small>SHARE</small> : null}
                  {skin === 'coloros' ? <small>SHARE</small> : null}
                  <strong>Share project</strong>
                </span>
                <button type="button" className="ad-iconbutton">
                  <X size={18} />
                </button>
              </div>
              <div className="ad-share-grid">
                {actions.map(([label, icon]) => (
                  <button type="button" key={label}>
                    <span>{icon}</span>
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
                    <Star size={16} />
                    Add to favorites
                  </button>
                  <button type="button" role="menuitem">
                    <Share2 size={16} />
                    Share
                  </button>
                  <span className="ad-divider" />
                  <button type="button" role="menuitem" data-danger>
                    <Trash2 size={16} />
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

function scenarioStatusBar({ entry, variant, state }: ScenarioProps) {
  const edge = entry.id === 'android-edge-to-edge'
  const immersive = state === 'immersive' || variant === 'immersive'
  const lightIcons = state === 'light-icons' || (state !== 'dark-icons' && variant !== 'dark')
  return (
    <Screen className="ad-screen-edge" dark={lightIcons}>
      <div className="ad-edge-content" data-immersive={immersive || undefined}>
        <div className="ad-edge-image" data-dark={lightIcons || undefined}>
          <strong>Mountain trails</strong>
          <span>Dolomites · Italy</span>
        </div>
        {edge && !immersive ? (
          <div className="ad-edge-sheet">
            <span className="ad-sheet-handle" />
            <strong>{variant === 'manual' ? 'WindowInsets' : 'Scaffold'}</strong>
            <div className="ad-inset-diagram">
              <span className="ad-inset-top">{state === 'cutout' ? 'displayCutout' : 'statusBars'}</span>
              <span className="ad-inset-safe">safeDrawing</span>
              <span className="ad-inset-ime">{state === 'ime' ? 'ime' : 'navigationBars'}</span>
            </div>
          </div>
        ) : null}
      </div>
    </Screen>
  )
}

function scenarioNotification({ variant, state, skin, compact }: ScenarioProps) {
  const expanded = state === 'expanded'
  const progress = state === 'updated' ? 92 : 68
  const media = variant === 'media'
  const picture = variant === 'big-picture'
  const message = variant === 'progress' ? 'Exporting 3 files' : picture ? 'Shared album' : 'Design review'
  const hidden = state === 'dismissed' || state === 'blocked'
  return (
    <div className={`ad-notification-screen ad-notification-screen-${skin}`}>
      <StatusBar dark />
      <div className="ad-system-backdrop">
        <div className="ad-backdrop-date">Wednesday, December 16</div>
        <div className="ad-backdrop-time">{skin === 'hyperos' ? '8:16' : '9:41'}</div>
        <div className="ad-notification-stack" data-grouped={state === 'grouped' || undefined}>
          {!hidden ? (
            <article className="ad-notification" data-expanded={expanded || undefined}>
              <div className="ad-notification-head">
                <span className="ad-notification-icon">{media ? <Music2 size={16} /> : <Sparkles size={16} />}</span>
                <span className="ad-notification-app">{media ? 'Music' : 'iOSHUB'}</span>
                <span>{state === 'grouped' ? '3 messages' : 'now'}</span>
                {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
              {media ? <NowPlaying /> : (
                <>
                  {picture && !expanded ? <span className="ad-notification-thumb" /> : null}
                  <strong>{message}</strong>
                  {variant === 'progress' ? (
                    <div className="ad-transfer"><progress value={progress} max={100} />{progress}%</div>
                  ) : (
                    <p>{picture ? 'Mina added 8 photos to Weekend trips.' : variant === 'big-text' || variant === 'long-text'
                      ? 'Mina Park shared the new layouts. Review the navigation and leave a comment before the meeting.'
                      : 'Mina Park shared a file with you.'}</p>
                  )}
                  {picture && expanded ? <div className="ad-notification-image" /> : null}
                  {expanded ? (
                    <div className="ad-notification-actions">
                      <button type="button">Open</button>
                      <button type="button">Mark read</button>
                    </div>
                  ) : null}
                </>
              )}
            </article>
          ) : null}
          {!compact || hidden ? (
            <article className="ad-notification">
              <div className="ad-notification-head">
                <span className="ad-notification-icon"><CalendarDays size={16} /></span>
                <span className="ad-notification-app">Calendar</span>
                <span>8 min</span>
              </div>
              <strong>Team meeting in 15 minutes</strong>
              <p>Studio 4 · 6 attendees</p>
            </article>
          ) : null}
        </div>
      </div>
    </div>
  )
}

function Forecast({ size, state }: { size: string; state: string }) {
  const unavailable = ['unavailable', 'disabled', 'error'].includes(state)
  const summary = unavailable ? 'Weather unavailable' : state === 'stale' ? 'Updated 3h ago' : 'H 26°  L 18°'
  return (
    <article className="ad-home-widget ad-weather" data-size={size}>
      <div className="ad-weather-now">
        <div>
          <span>Shanghai</span>
          <strong>{unavailable ? '–' : '24°'}</strong>
          <small>{state === 'loading' ? 'Updating…' : summary}</small>
        </div>
        <CloudSun size={size === '2x2' ? 35 : 54} />
      </div>
      {size !== '2x2' && !unavailable ? (
        <div className="ad-widget-hours">
          {[24, 25, 26, 25, 23].map((temp, index) => (
            <span key={index}>
              <small>{10 + index}:00</small>
              {index < 2 ? <CloudSun size={19} /> : <Sun size={19} />}
              <b>{temp}°</b>
            </span>
          ))}
        </div>
      ) : null}
      {size === '4x4' && !unavailable ? (
        <div className="ad-widget-days">
          {['Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
            <span key={day}>{day}<Sun size={18} /><small>{17 + index}°</small>{25 + index}°</span>
          ))}
        </div>
      ) : null}
    </article>
  )
}

function CalendarWidget() {
  return (
    <article className="ad-home-widget ad-calendar-widget">
      <span>Wednesday</span>
      <strong>16</strong>
      <div>Design review<small>10:30 – 11:00</small></div>
    </article>
  )
}

function HomeDock() {
  return (
    <div className="ad-home-apps" aria-hidden>
      {[Camera, CalendarDays, Music2, Settings].map((Icon, index) => (
        <span key={index}><Icon size={23} /></span>
      ))}
    </div>
  )
}

function scenarioWidget({ variant, skin, state }: ScenarioProps) {
  return (
    <Screen className={`ad-widget-screen ad-widget-screen-${skin}`} dark>
      <div className="ad-widget-grid" data-resized={state === 'resized' || undefined}>
        <Forecast size={variant} state={state} />
        {variant === '2x2' ? <CalendarWidget /> : null}
      </div>
      <HomeDock />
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

function scenarioDynamicColor({ compact }: ScenarioProps) {
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title="Wallpaper color" leading="back" />
        <div className="ad-palette-page">
          <div className="ad-wallpaper-swatch" />
          <div className="ad-role-grid">
            {['primary', 'secondary', 'tertiary', 'surface', 'error'].map((name) => (
              <span key={name}><i style={{ background: `var(--ad-${name})` }} /><small>{name}</small></span>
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

function scenarioMotion({ entry, variant, state, compact }: ScenarioProps) {
  const morph = entry.id === 'android-shape-morph'
  const changed = state === 'pressed' || state === 'selected'
  return (
    <Screen>
      <HomeBackground compact={compact}>
        <AppBar title={morph ? 'Shape' : 'Motion'} leading="back" />
        <div className="ad-motion-page">
          {morph ? (
            <div className="ad-morph-stage">
              <div className="ad-morph" data-shape={variant} data-changed={changed || undefined}>
                {variant === 'card' ? <Layers3 size={32} /> : variant === 'toggle' ? <Heart size={24} /> : 'Continue'}
              </div>
            </div>
          ) : (
            <div className="ad-motion-stage" data-motion={variant}>
              <span className="ad-motion-shape" data-index="0"><Sparkles size={19} /></span>
              <span className="ad-motion-shape" data-index="1"><Layers3 size={19} /></span>
              <span className="ad-motion-shape" data-index="2"><Palette size={19} /></span>
              <span className="ad-motion-shape" data-index="3"><Smartphone size={19} /></span>
            </div>
          )}
        </div>
      </HomeBackground>
    </Screen>
  )
}

function NowPlaying({ playing = false, controls = true }: { playing?: boolean; controls?: boolean }) {
  return (
    <div className="ad-now-playing">
      <span className="ad-album-art" />
      <span><strong>Drift</strong><small>Sora Field</small></span>
      {controls ? (
        <button type="button" aria-label={playing ? 'Pause' : 'Play'}>
          {playing ? <Pause size={20} /> : <Play size={20} />}
        </button>
      ) : null}
    </div>
  )
}

function scenarioSuperIsland({ state, variant }: ScenarioProps) {
  const expanded = state === 'expanded' || variant === 'expanded'
  const progress = state === 'finished' ? 100 : state === 'updated' ? 92 : 68
  const transfer = variant === 'progress' || state === 'finished'
  return (
    <div className="ad-island-screen">
      <StatusBar dark cutout={state === 'idle' || expanded} />
      {state !== 'idle' ? (
        <div className="ad-super-island" data-expanded={expanded || undefined}>
          {transfer ? (
            <div className="ad-transfer">
              {state === 'finished' ? <Check size={17} /> : <ArrowRight size={17} />}
              {expanded ? 'Quick Share' : null}
              <progress value={progress} max={100} />{progress}%
            </div>
          ) : expanded ? <NowPlaying playing /> : (
            <>
              <span className="ad-album-art" />
              <span className="ad-super-island-wave" aria-hidden><i /><i /><i /><i /></span>
            </>
          )}
          {expanded && !transfer ? <progress value={progress} max={100} /> : null}
        </div>
      ) : null}
      <div className="ad-island-time">8:16</div>
      <span>Wed, Dec 16</span>
      <span className="ad-lock-unlock"><LockKeyhole size={20} /></span>
    </div>
  )
}

function scenarioLockScreen({ state, variant }: ScenarioProps) {
  return (
    <div className="ad-lock-screen">
      <StatusBar dark />
      <div className="ad-lock-content">
        <span className="ad-lock-date">Wednesday, December 16</span>
        <strong className="ad-lock-time">09:41</strong>
        <span className="ad-lock-weather"><CloudSun size={18} /> 24° Shanghai</span>
        {variant === 'media' ? <div className="ad-lock-media"><NowPlaying playing={state === 'pressed'} /></div> : null}
        <div className="ad-lock-shortcuts">
          <span><Sun size={20} /></span>
          {variant === 'slider' ? (
            <div className="ad-lock-slider"><ChevronRight size={21} /></div>
          ) : variant === 'unlock' ? (
            <span className="ad-lock-unlock">{state === 'reached' ? <Check size={21} /> : <LockKeyhole size={21} />}</span>
          ) : (
            <div className="ad-lock-pill"><span className="ad-album-art" />Drift<Play size={16} /></div>
          )}
          <span><Camera size={21} /></span>
        </div>
      </div>
    </div>
  )
}

function scenarioJoviCard({ state, variant, compact }: ScenarioProps) {
  const expanded = state === 'expanded' || variant === 'expanded'
  const loading = state === 'loading'
  const media = variant === 'media'
  const title = state === 'error' ? 'Route unavailable' : loading ? 'Updating…' : 'West Lake weekend'
  return (
    <Screen className="ad-jovi-screen">
      <div className="ad-jovi-wallpaper" aria-hidden />
      <div className="ad-jovi-appbar">
        <span className="ad-jovi-brand">Jovi</span>
        <span><Search size={19} /><MoreHorizontal size={21} /></span>
      </div>
      <article className="ad-jovi-card" data-expanded={expanded || undefined}>
        {media ? <NowPlaying playing={expanded} /> : (
          <>
            <div className="ad-jovi-card-head">
              <span className="ad-jovi-icon"><MapPin size={19} /></span>
              <span><small>Upcoming trip</small><strong>{title}</strong></span>
              {expanded ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
            </div>
            {state !== 'error' && !loading ? (
              <>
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
                {expanded ? <p className="ad-jovi-note">Traffic is light. Leave 10 minutes later.</p> : null}
              </>
            ) : null}
          </>
        )}
        {!compact ? (
          <div className="ad-jovi-actions">
            <button type="button">{media ? 'Open' : 'Navigate'}</button>
            <button type="button">Details</button>
            <button type="button">Share</button>
          </div>
        ) : null}
      </article>
      <HomeDock />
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

function ControlCenter({ compact, variant, state }: ScenarioProps) {
  const { locale } = useLocale()
  const mediaMode = variant === 'media'
  const toggleCount = compact ? 12 : variant === 'expanded' && state !== 'default' ? 16 : 8
  const toggles: Array<[string, ReactNode, boolean]> = [
    ['Bluetooth', <Bluetooth size={24} />, true],
    ['Airplane', <Plane size={24} />, false],
    ['DND', <Moon size={24} />, false],
    ['Alerts', <Bell size={24} />, false],
    ['Wi-Fi', <Wifi size={24} />, true],
    ['Battery', <BatteryFull size={24} />, false],
    ['Flashlight', <Sun size={24} />, false],
    ['Volume', <Volume2 size={24} />, false],
    ['Lock', <LockKeyhole size={24} />, false],
    ['Camera', <Camera size={24} />, false],
    ['Power', <Power size={24} />, false],
    ['Devices', <Smartphone size={24} />, false],
    ['Music', <Music2 size={24} />, false],
    ['Settings', <Settings size={24} />, false],
    ['Play', <Play size={24} />, false],
    ['Signal', <Signal size={24} />, false],
  ]
  return (
    <div className="ad-hyperos-cc">
      <StatusBar dark />
      <div className="ad-hyperos-cc-content">
        <div className="ad-hyperos-cc-devices">
          <span>{locale === 'zh' ? '融合设备中心' : 'Device center'}</span>
          <Smartphone size={18} /><Music2 size={18} /><ChevronRight size={18} />
        </div>
        <div className="ad-hyperos-cc-grid">
          {toggles.slice(0, toggleCount).map(([label, icon, active]) => {
            const on = state === 'off' ? false : active || (state === 'on' && label === 'DND')
            return (
              <span className="ad-hyperos-cc-toggle" data-on={on || undefined} key={label} aria-label={label}>
                {icon}
              </span>
            )
          })}
        </div>
        {!compact ? (
          <div className="ad-hyperos-cc-media" data-large={mediaMode || undefined}>
            <NowPlaying playing={mediaMode} />
            {mediaMode ? <progress value={42} max={100} /> : null}
          </div>
        ) : null}
        {!compact && variant !== 'compact' ? (
          <div className="ad-hyperos-cc-slider"><Sun size={20} /></div>
        ) : null}
      </div>
      <GestureBar dark />
    </div>
  )
}

function scenarioFluidCloud({ state, variant }: ScenarioProps) {
  const expanded = state === 'expanded' || state === 'updated'
  const navigation = variant === 'navigation'
  const media = variant === 'media'
  const progress = state === 'updated' ? 92 : 68
  const summary = navigation ? 'West Lake' : 'Exporting notes'
  return (
    <div className="ad-fluid-screen">
      <StatusBar dark cutout={state !== 'compact'} />
      <div className="ad-fluid-cloud" data-expanded={expanded || undefined} hidden={state === 'dismissed'}>
        {media && expanded ? <NowPlaying playing controls={false} /> : (
          <div className="ad-fluid-copy">
            {navigation ? <MapPin size={19} /> : media ? <span className="ad-album-art" /> : <Layers3 size={19} />}
            {expanded ? <strong>{summary}</strong> : null}
            <span>{navigation ? (state === 'updated' ? '4 min' : '18 min') : media ? 'Drift' : `${progress}%`}</span>
          </div>
        )}
        {expanded ? (
          <>
            <progress value={progress} max={100} />
            {media ? (
              <div className="ad-fluid-controls">
                <SkipBack size={19} /><Pause size={22} /><SkipForward size={19} />
              </div>
            ) : <small>{navigation ? 'Turn right on Jian Guo Rd' : 'Preparing your library'}</small>}
          </>
        ) : null}
      </div>
      <HomeDock />
    </div>
  )
}

function scenarioAtomicWorkbench({ state, variant, compact }: ScenarioProps) {
  const expanded = state === 'expanded'
  return (
    <Screen className="ad-widget-screen ad-widget-screen-originos" dark>
      <div className="ad-widget-grid ad-atomic-grid">
        <Forecast size={variant} state={state} />
        {variant === '2x2' ? <CalendarWidget /> : null}
        {!compact && variant !== '4x4' ? (
          <article className="ad-home-widget ad-atomic-assistant">
            <span><Sparkles size={18} /> Jovi</span>
            <strong>{expanded ? 'Focus starts in 12 minutes' : 'Design review at 10:30'}</strong>
            <small>{expanded ? 'Mute alerts until 11:00' : 'Studio 4 · 6 attendees'}</small>
            {expanded ? <button type="button">Start focus</button> : null}
          </article>
        ) : null}
      </div>
      <HomeDock />
    </Screen>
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
      content = <ControlCenter {...props} />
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
      <div className="android-preview-root" data-scene={scenario} data-skin={props.skin} data-variant={variant} data-state={state}>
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
