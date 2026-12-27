import {
  ArrowLeft,
  BatteryFull,
  Bell,
  Bookmark,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  Compass,
  Heart,
  Home,
  Image as ImageIcon,
  Layers3,
  Menu,
  Mic,
  MoreHorizontal,
  Palette,
  Play,
  Plus,
  Search,
  Send,
  Settings,
  Share2,
  Signal,
  Smartphone,
  Sparkles,
  Star,
  Sun,
  Trash2,
  User,
  Volume2,
  Wifi,
  X,
} from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { useLocale } from '../../../lib/useLocale'
import type {
  LocalizedPlatformEntry,
  PlatformDemoScenario,
} from '../../../platforms/types'

type HarmonyScenarioProps = {
  entry: LocalizedPlatformEntry
  variant: string
  state: string
  compact: boolean
}

type NavMode = 'mini' | 'full' | 'subtitle' | 'modal'

function HpStatusBar() {
  return (
    <div className="hp-status" aria-hidden>
      <span>9:41</span>
      <i className="hp-status-cutout" />
      <span className="hp-status-icons">
        <Signal size={11} strokeWidth={2.5} />
        <Wifi size={12} strokeWidth={2.4} />
        <BatteryFull size={14} strokeWidth={2.2} />
      </span>
    </div>
  )
}

function HpScreen({
  children,
  scene,
  label,
  compact,
  className = '',
  overlay,
}: {
  children: ReactNode
  scene: PlatformDemoScenario
  label: string
  compact: boolean
  className?: string
  overlay?: ReactNode
}) {
  return (
    <div
      className={`hp-root ${className}`.trim()}
      data-scene={scene}
      data-compact={compact || undefined}
      aria-label={label}
    >
      <HpStatusBar />
      <div className="hp-stage">{children}</div>
      {overlay}
      <div className="hp-gesture" aria-hidden>
        <span />
      </div>
    </div>
  )
}

function HpNav({
  title,
  subtitle,
  mode = 'mini',
  back = false,
  actions = 'both',
  scrolled = false,
  className = '',
}: {
  title: string
  subtitle?: string
  mode?: NavMode
  back?: boolean
  actions?: 'none' | 'search' | 'more' | 'both'
  scrolled?: boolean
  className?: string
}) {
  return (
    <header
      className={`hp-nav ${className}`.trim()}
      data-mode={mode}
      data-scrolled={scrolled || undefined}
    >
      <div className="hp-nav-row">
        {back ? (
          <span className="hp-icon-button" aria-hidden>
            <ArrowLeft size={21} strokeWidth={1.9} />
          </span>
        ) : null}
        {mode === 'mini' || mode === 'modal' ? (
          <strong className="hp-nav-mini-title">{title}</strong>
        ) : (
          <span />
        )}
        <span className="hp-nav-actions" aria-hidden>
          {actions === 'search' || actions === 'both' ? (
            <span className="hp-icon-button">
              <Search size={21} strokeWidth={1.9} />
            </span>
          ) : null}
          {actions === 'more' || actions === 'both' ? (
            <span className="hp-icon-button">
              <MoreHorizontal size={22} strokeWidth={1.9} />
            </span>
          ) : null}
        </span>
      </div>
      {mode === 'full' || mode === 'subtitle' ? (
        <div className="hp-nav-display">
          <h1>{title}</h1>
          {mode === 'subtitle' && subtitle ? <p>{subtitle}</p> : null}
        </div>
      ) : null}
    </header>
  )
}

function HpSectionHeader({
  eyebrow,
  title,
  copy,
  action,
}: {
  eyebrow?: string
  title: string
  copy?: string
  action?: string
}) {
  return (
    <div className="hp-section-header">
      <div>
        {eyebrow ? <span>{eyebrow}</span> : null}
        <h2>{title}</h2>
        {copy ? <p>{copy}</p> : null}
      </div>
      {action ? <small>{action}</small> : null}
    </div>
  )
}

const appTabs = [
  { label: 'Home', icon: <Home size={24} strokeWidth={1.75} /> },
  { label: 'Explore', icon: <Compass size={24} strokeWidth={1.75} /> },
  { label: 'Alerts', icon: <Bell size={24} strokeWidth={1.75} /> },
  { label: 'Profile', icon: <User size={24} strokeWidth={1.75} /> },
] as const

function HpTabs({
  variant = 'floating',
  selected = 1,
  state = 'default',
}: {
  variant?: string
  selected?: number
  state?: string
}) {
  return (
    <nav
      className="hp-tabs"
      data-variant={variant}
      data-state={state}
      aria-label="HDS tabs"
    >
      <div className="hp-tabs-veil" aria-hidden />
      <div
        className="hp-tabs-bar"
        style={{ '--hp-tab-index': selected } as CSSProperties}
      >
        <span className="hp-tabs-indicator" aria-hidden />
        {appTabs.map((item, index) => (
          <span
            key={item.label}
            className="hp-tab"
            data-active={index === selected || undefined}
          >
            <span className="hp-tab-icon">
              {item.icon}
              {item.label === 'Alerts' ? <i className="hp-tab-badge">3</i> : null}
            </span>
            <small>{item.label}</small>
          </span>
        ))}
      </div>
      {variant === 'mini' ? (
        <span className="hp-tabs-player"><Play size={21} fill="currentColor" /></span>
      ) : null}
    </nav>
  )
}

function HpActionBar({
  expanded,
  alternate,
  state = 'normal',
}: {
  expanded: boolean
  alternate: boolean
  state?: string
}) {
  return (
    <div
      className="hp-actionbar"
      data-expanded={expanded || undefined}
      data-state={state}
    >
      <div className="hp-action-aux" data-visible={expanded || undefined}>
        <span>
          <Share2 size={19} strokeWidth={1.9} />
        </span>
        <span>
          <Bookmark size={19} strokeWidth={1.9} />
        </span>
      </div>
      <span className="hp-actionbar-primary">
        {alternate ? <Check size={24} strokeWidth={2.3} /> : <Plus size={25} strokeWidth={2.2} />}
      </span>
      <div className="hp-action-aux" data-visible={expanded || undefined}>
        <span>
          <Heart size={19} strokeWidth={1.9} />
        </span>
        <span>
          <MoreHorizontal size={21} strokeWidth={1.9} />
        </span>
      </div>
    </div>
  )
}

function HpButton({
  children,
  variant = 'normal',
  state = 'normal',
  icon,
  tone = 'brand',
}: {
  children: string
  variant?: string
  state?: string
  icon?: ReactNode
  tone?: 'brand' | 'normal'
}) {
  return (
    <button
      type="button"
      className="hp-button"
      data-variant={variant}
      data-state={state}
      data-tone={tone}
      disabled={state === 'disabled'}
    >
      {state === 'loading' ? <i className="hp-spinner hp-spinner--small" /> : icon}
      <span>{children}</span>
    </button>
  )
}

function HpField({
  label,
  value,
  placeholder,
  helper,
  state = 'normal',
  multiline = false,
  password = false,
  unit,
}: {
  label: string
  value?: string
  placeholder?: string
  helper?: string
  state?: string
  multiline?: boolean
  password?: boolean
  unit?: string
}) {
  return (
    <label className="hp-field" data-state={state} data-multiline={multiline || undefined}>
      <span className="hp-field-label">{label}</span>
      <span className="hp-field-box">
        <strong data-placeholder={!value || undefined}>
          {value || placeholder}
          {value && password ? <i className="hp-password-dots">••••••</i> : null}
          {value && !password && !multiline ? <i className="hp-caret" /> : null}
        </strong>
        {unit ? <small>{unit}</small> : null}
        {value ? (
          <span className="hp-field-clear" aria-hidden>
            <X size={15} />
          </span>
        ) : null}
      </span>
      {helper ? <span className="hp-field-helper">{helper}</span> : null}
    </label>
  )
}

function HpSearchField({ focused = false, value = '' }: { focused?: boolean; value?: string }) {
  return (
    <div className="hp-search" data-focused={focused || undefined}>
      <Search size={18} strokeWidth={2} />
      <span data-placeholder={!value || undefined}>{value || 'Search apps, files, settings'}</span>
      {value ? (
        <X size={15} />
      ) : (
        <span className="hp-search-mic">
          <Mic size={17} strokeWidth={1.9} />
        </span>
      )}
    </div>
  )
}

function HpSwitch({
  on,
  disabled = false,
  label,
}: {
  on: boolean
  disabled?: boolean
  label: string
}) {
  return (
    <span className="hp-switch-row" data-disabled={disabled || undefined}>
      <span>{label}</span>
      <i className="hp-switch" data-on={on || undefined}>
        <b />
      </i>
    </span>
  )
}

function HpCheckbox({
  checked,
  label,
  description,
}: {
  checked: boolean
  label: string
  description?: string
}) {
  return (
    <span className="hp-choice">
      <i className="hp-checkbox" data-checked={checked || undefined}>
        {checked ? <Check size={14} strokeWidth={2.6} /> : null}
      </i>
      <span className="hp-choice-copy">
        <strong>{label}</strong>
        {description ? <small>{description}</small> : null}
      </span>
    </span>
  )
}

function HpRadio({
  checked,
  label,
  description,
}: {
  checked: boolean
  label: string
  description?: string
}) {
  return (
    <span className="hp-choice">
      <i className="hp-radio" data-checked={checked || undefined}>
        <b />
      </i>
      <span className="hp-choice-copy">
        <strong>{label}</strong>
        {description ? <small>{description}</small> : null}
      </span>
    </span>
  )
}

function HpSlider({ variant, state }: { variant: string; state: string }) {
  const stepped = variant === 'stepped'
  const start = variant === 'range' ? 24 : 0
  const value = stepped ? 70 : start ? 82 : 68
  return (
    <div className="hp-slider" data-state={state}>
      <div className="hp-slider-track">
        <i style={{ marginLeft: `${start}%`, width: `${value - start}%` }} />
        {stepped ? (
          <span className="hp-slider-ticks" aria-hidden>
            {Array.from({ length: 11 }, (_, index) => <i key={index} />)}
          </span>
        ) : null}
        {start > 0 ? <b style={{ left: `${start}%` }} /> : null}
        <b style={{ left: `${value}%` }} />
      </div>
      <div className="hp-slider-labels">
        <small>Dim</small>
        <strong>{start ? `${start}–${value}%` : `${value}%`}</strong>
        <small>Bright</small>
      </div>
    </div>
  )
}

function HpAvatar({
  initials,
  tone = 0,
  size = 'md',
}: {
  initials: string
  tone?: number
  size?: 'sm' | 'md' | 'lg'
}) {
  return (
    <span className="hp-avatar" data-tone={tone} data-size={size} aria-hidden>
      {initials}
    </span>
  )
}

function HpPhoto({ tone = 0, className = '' }: { tone?: number; className?: string }) {
  return (
    <span className={`hp-photo ${className}`.trim()} data-tone={tone} aria-hidden />
  )
}

function HpListItem({
  icon,
  title,
  description,
  trailing = 'chevron',
  selected = false,
  swipe = false,
}: {
  icon?: ReactNode
  title: string
  description?: string
  trailing?: 'chevron' | 'switch' | 'badge' | 'text' | 'none'
  selected?: boolean
  swipe?: boolean
}) {
  return (
    <div className="hp-listitem-wrap" data-swipe={swipe || undefined}>
      {swipe ? (
        <span className="hp-swipe-actions" aria-hidden>
          <i>
            <Star size={16} />
          </i>
          <b>
            <Trash2 size={17} />
          </b>
        </span>
      ) : null}
      <div className="hp-list-row" data-selected={selected || undefined}>
        {icon ? <span className="hp-list-icon">{icon}</span> : null}
        <span className="hp-list-copy">
          <strong>{title}</strong>
          {description ? <small>{description}</small> : null}
        </span>
        {trailing === 'chevron' ? <ChevronRight size={16} strokeWidth={1.9} /> : null}
        {trailing === 'switch' ? (
          <i className="hp-switch hp-switch--compact" data-on={selected || undefined}>
            <b />
          </i>
        ) : null}
        {trailing === 'badge' ? <i className="hp-mini-badge">8</i> : null}
        {trailing === 'text' ? <small className="hp-trailing-text">Edit</small> : null}
      </div>
    </div>
  )
}

function HpAlertDialog({
  variant,
  open,
}: {
  variant: string
  open: boolean
}) {
  return (
    <div className="hp-scrim" data-open={open || undefined}>
      <section className="hp-dialog" aria-label="AlertDialog">
        <span className="hp-dialog-icon" data-danger={variant === 'destructive' || undefined}>
          {variant === 'destructive' ? <Trash2 size={24} /> : <Sparkles size={24} />}
        </span>
        <h2>{variant === 'destructive' ? 'Delete this draft?' : 'Turn on sync?'}</h2>
        <p>
          {variant === 'destructive'
            ? 'This draft will be removed from all signed-in devices.'
            : 'Keep your notes and settings consistent across HarmonyOS devices.'}
        </p>
        <div className="hp-dialog-actions" data-stacked={variant === 'two-action' || undefined}>
          <button type="button">Cancel</button>
          <button type="button" data-primary>
            {variant === 'destructive' ? 'Delete' : 'Turn on'}
          </button>
        </div>
      </section>
    </div>
  )
}

function HpSheet({
  variant,
  open,
  state = open ? 'open' : 'closed',
}: {
  variant: string
  open: boolean
  state?: string
}) {
  return (
    <div className="hp-sheet-scrim" data-open={open || undefined}>
      <section
        className="hp-sheet"
        data-size={variant}
        data-state={state}
        aria-label="bindSheet"
      >
        <div className="hp-sheet-grabber" aria-hidden>
          <span />
        </div>
        <header className="hp-sheet-head">
          <div>
            <span>PLAYBACK</span>
            <h2>Audio quality</h2>
          </div>
          <span className="hp-icon-button">
            <X size={19} />
          </span>
        </header>
        <div className="hp-sheet-body">
          <HpRadio checked label="High fidelity" description="Up to 24-bit / 96 kHz" />
          <HpRadio checked={false} label="Automatic" description="Adapts to network and device" />
          <HpRadio checked={false} label="Data saver" description="Uses compressed audio" />
          <div className="hp-sheet-note">
            <span>
              <Sparkles size={16} />
            </span>
            <p>High fidelity uses more power when connected to supported headphones.</p>
          </div>
          <HpButton variant="normal">Apply</HpButton>
        </div>
      </section>
    </div>
  )
}

function HpWheel({
  columns,
  active,
}: {
  columns: Array<{ values: string[]; unit?: string }>
  active: number
}) {
  return (
    <div className="hp-wheel-picker">
      <i className="hp-wheel-highlight" aria-hidden />
      <div className="hp-wheel-columns">
        {columns.map((column, columnIndex) => (
          <div className="hp-wheel-column" key={`${columnIndex}-${column.unit ?? ''}`}>
            {column.values.map((value, index) => (
              <span key={index} data-active={index === active || undefined}>
                {value}
                {index === active && column.unit ? <small>{column.unit}</small> : null}
              </span>
            ))}
          </div>
        ))}
      </div>
      <i className="hp-wheel-fade hp-wheel-fade--top" aria-hidden />
      <i className="hp-wheel-fade hp-wheel-fade--bottom" aria-hidden />
    </div>
  )
}

function HpProgressBar({ value, ring = false }: { value: number; ring?: boolean }) {
  if (ring) {
    return (
      <div className="hp-ring-progress" style={{ background: `conic-gradient(var(--hp-brand) ${value}%, var(--hp-track) 0)` }}>
        <span>
          <strong>{value}%</strong>
          <small>Sync</small>
        </span>
      </div>
    )
  }
  return (
    <div className="hp-linear-progress">
      <div>
        <i style={{ width: `${value}%` }} />
      </div>
      <span>
        <small>Uploading 18 items</small>
        <strong>{value}%</strong>
      </span>
    </div>
  )
}

function HpSpinner({ variant = 'ring', label = 'Loading' }: { variant?: string; label?: string }) {
  return (
    <div className="hp-loading" data-variant={variant}>
      <i className="hp-spinner" />
      <strong>{label}</strong>
      <small>Preparing your workspace</small>
    </div>
  )
}

function HpMenuPopover({
  state,
  submenu = false,
  overlay = false,
}: {
  state: string
  submenu?: boolean
  overlay?: boolean
}) {
  const open = state === 'open' || state === 'opening'
  if (!open) return null
  return (
    <div className="hp-menu-popover" data-overlay={overlay || undefined}>
      <span>
        <Share2 size={17} /> Share
      </span>
      <span>
        <Bookmark size={17} /> Save
      </span>
      <span>
        <Star size={17} /> Add to favorites
        {submenu ? <ChevronRight size={15} /> : null}
      </span>
      <i />
      <span data-danger>
        <Trash2 size={17} /> Delete
      </span>
    </div>
  )
}

function HpContentHero() {
  return (
    <div className="hp-hero-card">
      <HpPhoto tone={0} />
      <div className="hp-hero-card-copy">
        <span>FIELD NOTES</span>
        <h2>Light across the valley</h2>
        <p>Slow travel, spatial design, and a quiet weekend outside the city.</p>
      </div>
    </div>
  )
}

function HpDiscoveryCopy() {
  return (
    <div className="hp-discovery-copy">
      <HpSectionHeader
        eyebrow="FOR YOU"
        title="A quieter kind of momentum"
        copy="Curated stories for the way you move between devices."
        action="See all"
      />
      <div className="hp-story-row">
        <div>
          <HpPhoto tone={1} />
          <strong>Designing with light</strong>
          <small>6 min read</small>
        </div>
        <div>
          <HpPhoto tone={2} />
          <strong>A room that listens</strong>
          <small>4 min read</small>
        </div>
      </div>
    </div>
  )
}

function NavigationScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  const scrolled = state === 'scrolled'
  const mode: NavMode =
    scrolled || variant === 'mini'
      ? 'mini'
      : variant === 'subtitle'
        ? 'subtitle'
        : 'full'
  return (
    <HpScreen scene="hds-navigation" label={label} compact={compact}>
      <HpNav
        title="Discovery"
        subtitle="Fresh perspectives for a connected weekend"
        mode={mode}
        actions="both"
        scrolled={scrolled}
      />
      <div className="hp-scroll hp-screen-with-tabs">
        <HpContentHero />
        <HpDiscoveryCopy />
      </div>
      {compact ? null : <HpTabs variant="floating" selected={1} />}
    </HpScreen>
  )
}

function SplitDestinationPreview() {
  return (
    <div className="hp-destination-split">
      <div className="hp-destination-rail">
        <span className="hp-rail-brand">
          <Settings size={20} />
        </span>
        <span className="hp-rail-item" data-active>
          <User size={18} />
          Account
        </span>
        <span className="hp-rail-item">
          <Bell size={18} />
          Notifications
        </span>
        <span className="hp-rail-item">
          <Layers3 size={18} />
          Storage
        </span>
      </div>
      <div className="hp-destination-content">
        <HpSectionHeader eyebrow="ACCOUNT" title="Profile & security" copy="3 settings need review." />
        <div className="hp-group-card">
          <HpListItem icon={<User size={18} />} title="Personal information" description="Name, avatar, region" />
          <HpListItem icon={<Smartphone size={18} />} title="Devices" description="2 active" trailing="badge" />
          <HpListItem icon={<Settings size={18} />} title="Security" description="Passcode and keys" />
        </div>
      </div>
    </div>
  )
}

function DestinationScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  return (
    <HpScreen scene="hds-nav-destination" label={label} compact={compact}>
      <HpNav
        title="Settings"
        mode="mini"
        back
        actions="more"
        scrolled={state === 'scrolled'}
        className="hp-nav--soft"
      />
      {variant === 'split' ? (
        <SplitDestinationPreview />
      ) : (
        <div className="hp-scroll hp-settings-page">
          <div className="hp-profile-strip">
            <HpAvatar initials="L" size="lg" tone={0} />
            <div>
              <h2>Lin Chen</h2>
              <p>lin.chen@example.com</p>
            </div>
            <ChevronRight size={17} />
          </div>
          <div className="hp-group-card">
            <HpListItem icon={<User size={18} />} title="Account" description="Profile, region, privacy" />
            <HpListItem icon={<Bell size={18} />} title="Notifications" description="Alerts and quiet hours" />
            <HpListItem icon={<Layers3 size={18} />} title="Storage" description="18.4 GB of 64 GB" trailing="badge" />
            <HpListItem icon={<Settings size={18} />} title="System" description="Language and input" />
          </div>
          <div className="hp-group-card">
            <HpListItem icon={<Sparkles size={18} />} title="Personalization" description="Color, motion, and material" />
          </div>
        </div>
      )}
      {variant === 'modal' ? (
        <div className="hp-modal-caption">
          <span>MODAL</span>
          <strong>64 / 80vp backplate</strong>
        </div>
      ) : null}
      <div className="hp-toolbar">
        <span>
          <Share2 size={20} />
          Share
        </span>
        <span>
          <Bookmark size={20} />
          Save
        </span>
        <span>
          <Search size={20} />
          Find
        </span>
      </div>
    </HpScreen>
  )
}

function TabsScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  const selected = state === 'selected' ? 1 : 0
  return (
    <HpScreen scene="hds-tabs" label={label} compact={compact}>
      <HpNav title="Home" mode="mini" actions="both" className="hp-nav--soft" />
      <div className="hp-scroll hp-screen-with-tabs">
        <div className="hp-home-topline">
          <div>
            <span>SUNDAY, 13 DEC</span>
            <h2>Good morning, Lin</h2>
          </div>
          <HpAvatar initials="L" />
        </div>
        <div className="hp-weather-card">
          <div>
            <span>Hangzhou</span>
            <strong>18°</strong>
            <small>Clear · H 21° L 12°</small>
          </div>
          <i>
            <Sun size={35} strokeWidth={1.6} />
          </i>
        </div>
        <HpSectionHeader eyebrow="CONTINUE" title="Recent activity" action="Manage" />
        <div className="hp-group-card">
          <HpListItem icon={<Play size={17} />} title="Ambient focus" description="Playlist · 42 min" trailing="chevron" />
          <HpListItem icon={<ImageIcon size={17} />} title="Weekend roll" description="24 photos" trailing="chevron" />
        </div>
      </div>
      <HpTabs variant={variant} selected={selected} state={state} />
    </HpScreen>
  )
}

const sideMenuItems = [
  { label: 'Home', icon: <Home size={18} /> },
  { label: 'Library', icon: <Bookmark size={18} />, badge: '8' },
  { label: 'Explore', icon: <Compass size={18} /> },
  { label: 'Activity', icon: <Bell size={18} />, badge: '3' },
  { label: 'Settings', icon: <Settings size={18} /> },
] as const

function SidebarScene({
  variant,
  compact,
  label,
}: {
  variant: string
  compact: boolean
  label: string
}) {
  const collapsed = variant === 'compact'
  return (
    <HpScreen scene="hds-sidebar" label={label} compact={compact} className="hp-sidebar-screen">
      <div className="hp-side-layout" data-collapsed={collapsed || undefined} data-overlay={variant === 'overlay' || undefined}>
        <aside className="hp-sidebar">
          <header>
            <span className="hp-avatar" data-size="sm" data-tone={1}>L</span>
            {collapsed ? null : (
              <span>
                <strong>Collection</strong>
                <small>Personal space</small>
              </span>
            )}
          </header>
          <nav>
            {sideMenuItems.map((item, index) => (
              <span key={item.label} data-active={index === 1 || undefined}>
                {item.icon}
                {collapsed ? null : <b>{item.label}</b>}
                {!collapsed && 'badge' in item ? <i>{item.badge}</i> : null}
              </span>
            ))}
          </nav>
          {collapsed ? null : (
            <div className="hp-sidebar-foot">
              <span>
                <Sparkles size={16} />
                Immersive light
              </span>
              <small>Adaptive material is on</small>
            </div>
          )}
        </aside>
        <main className="hp-side-content">
          <HpNav title="Library" mode="mini" actions="search" />
          <div className="hp-scroll">
            <HpSectionHeader eyebrow="SAVED" title="Your quiet corners" copy="18 items synced" />
            <div className="hp-library-stack">
              <HpPhoto tone={0} />
              <div className="hp-floating-note">
                <span>READING LIST</span>
                <strong>Designing space for attention</strong>
              </div>
            </div>
            <div className="hp-story-row hp-story-row--compact">
              <div>
                <HpPhoto tone={2} />
                <strong>Night walks</strong>
              </div>
              <div>
                <HpPhoto tone={3} />
                <strong>Field notes</strong>
              </div>
            </div>
          </div>
        </main>
      </div>
      {variant === 'overlay' ? <div className="hp-side-scrim" aria-hidden /> : null}
    </HpScreen>
  )
}

function SideMenuScene({
  variant,
  compact,
  label,
}: {
  variant: string
  compact: boolean
  label: string
}) {
  return (
    <HpScreen
      scene="hds-sidemenu"
      label={label}
      compact={compact}
      overlay={
        <>
          <div className="hp-drawer-scrim" aria-hidden />
          <aside className="hp-side-menu">
            <header>
              <span className="hp-avatar" data-tone={2}>L</span>
              <span>
                <strong>Lin Chen</strong>
                <small>lin.chen@example.com</small>
              </span>
            </header>
            <nav>
              <span>
                <Menu size={19} />
                Inbox
                <i>3</i>
              </span>
              <span data-active>
                <Bookmark size={19} />
                Saved
                <ChevronRight size={16} />
              </span>
              {variant === 'nested' ? (
                <div className="hp-side-submenu">
                  <span data-active>Reading list</span>
                  <span>Field notes</span>
                  <span>Weekend plans</span>
                </div>
              ) : null}
              <span>
                <Compass size={19} />
                Explore
              </span>
              <span>
                <Layers3 size={19} />
                Collections
                {variant === 'badges' ? <i>99+</i> : null}
              </span>
              <span>
                <Settings size={19} />
                Settings
              </span>
            </nav>
            <div className="hp-side-menu-foot">
              <span>
                <Sparkles size={18} />
              </span>
              <div>
                <strong>Your space</strong>
                <small>Color and material follow the system</small>
              </div>
            </div>
          </aside>
        </>
      }
    >
      <HpNav title="Saved" mode="mini" actions="search" />
      <div className="hp-scroll">
        <HpContentHero />
        <HpDiscoveryCopy />
      </div>
    </HpScreen>
  )
}

function ToolbarScene({
  variant,
  compact,
  label,
}: {
  variant: string
  compact: boolean
  label: string
}) {
  return (
    <HpScreen scene="hds-toolbar" label={label} compact={compact}>
      <HpNav title="Field notes" mode="mini" back actions="more" className="hp-nav--soft" />
      <div className="hp-scroll hp-document">
        <span className="hp-document-kicker">TRAVEL · 6 MIN</span>
        <h2>Light across the valley</h2>
        <p>
          The morning train leaves before the city wakes. By the time the valley opens,
          the whole landscape has become a soft lightbox.
        </p>
        <HpPhoto tone={0} className="hp-document-photo" />
        <p>
          There is a kind of interface in the way the horizon changes: foreground,
          atmosphere, then depth. Nothing asks to be tapped.
        </p>
      </div>
      <div className="hp-toolbar" data-blur={variant === 'blur' || undefined} data-hidden={variant === 'hidden' || undefined}>
        <span>
          <Share2 size={20} />
          Share
        </span>
        <span>
          <Bookmark size={20} />
          Save
        </span>
        <span>
          <Search size={20} />
          Find
        </span>
        <span>
          <MoreHorizontal size={20} />
          More
        </span>
      </div>
    </HpScreen>
  )
}

function ActionBarScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  return (
    <HpScreen scene="hds-actionbar" label={label} compact={compact}>
      <HpNav title="Now playing" mode="mini" back actions="more" className="hp-nav--soft" />
      <div className="hp-scroll hp-player-page">
        <HpPhoto tone={1} className="hp-player-art" />
        <div className="hp-player-copy">
          <span>AMBIENT COLLECTION</span>
          <h2>Light through moving glass</h2>
          <p>North Window · 2026</p>
        </div>
        <div className="hp-player-progress">
          <span>
            <i />
          </span>
          <div>
            <small>1:42</small>
            <small>4:08</small>
          </div>
        </div>
        <div className="hp-player-meta">
          <span>Lossless · 24-bit / 96 kHz</span>
          <small>Spatial audio</small>
        </div>
      </div>
      <div className="hp-bottom-veil" aria-hidden />
      <HpActionBar
        expanded={state === 'expanded' || state === 'alternate' || variant === 'expanded'}
        alternate={state === 'alternate' || variant === 'alternate'}
        state={state}
      />
    </HpScreen>
  )
}

function ButtonScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  return (
    <HpScreen scene="button" label={label} compact={compact}>
      <HpNav title="Buttons" mode="mini" actions="none" className="hp-nav--soft" />
      <div className="hp-scroll hp-control-page">
        <div className="hp-button-stage">
          <HpButton variant={variant} state={state} icon={<Plus size={18} />}>
            Continue
          </HpButton>
          <HpButton variant={variant} state={state === 'disabled' ? 'normal' : state} tone="normal">
            Save draft
          </HpButton>
          <HpButton variant="text" state={state === 'disabled' ? 'disabled' : 'normal'}>
            Not now
          </HpButton>
        </div>
      </div>
    </HpScreen>
  )
}

function MenuScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  const open = state === 'open' || state === 'opening'
  return (
    <HpScreen scene="menu" label={label} compact={compact}>
      <HpNav title="Message" mode="mini" back actions="more" className="hp-nav--soft" />
      <div className="hp-scroll hp-message-page">
        <div className="hp-message-author">
          <HpAvatar initials="MC" tone={1} />
          <div>
            <strong>Mina Cho</strong>
            <small>Design systems · 10:24</small>
          </div>
        </div>
        <div className="hp-message-bubble">
          <p>
            The new navigation feels calmer already. I sent the light study and the
            list card variants for review.
          </p>
          <span>10:24</span>
        </div>
        <div className="hp-attachment">
          <HpPhoto tone={2} />
          <div>
            <strong>light-study.png</strong>
            <small>2.8 MB</small>
          </div>
        </div>
      </div>
      <div className="hp-composer">
        <Plus size={19} />
        <span>Message</span>
        <Send size={18} />
      </div>
      {open ? (
        <div className="hp-menu-anchor">
          <HpMenuPopover state={state} submenu={variant === 'contextual'} />
        </div>
      ) : null}
    </HpScreen>
  )
}

function TextInputScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  return (
    <HpScreen scene="harmony-input" label={label} compact={compact}>
      <HpNav title="Create profile" mode="mini" back actions="none" className="hp-nav--soft" />
      <div className="hp-scroll hp-form-page">
        <HpSectionHeader title="Tell us about you" copy="Your profile is only visible to people you choose." />
        <div className="hp-form-stack">
          <HpField
            label="DISPLAY NAME"
            value="Lin Chen"
            state={state}
            helper={state === 'error' ? 'Use at least two characters.' : 'Shown beside your activity.'}
          />
          <HpField
            label="PASSWORD"
            value={variant === 'password' ? 'harmonyos' : ''}
            placeholder="Enter password"
            password={variant === 'password'}
            state={state}
          />
          <HpField
            label={variant === 'with-unit' ? 'HEIGHT' : 'EMAIL'}
            value={variant === 'with-unit' ? '172' : 'lin.chen@example.com'}
            unit={variant === 'with-unit' ? 'cm' : undefined}
            state={state}
          />
        </div>
        <HpButton state={state === 'disabled' ? 'disabled' : 'normal'}>Continue</HpButton>
      </div>
    </HpScreen>
  )
}

function TextAreaScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  return (
    <HpScreen scene="arkui-textarea" label={label} compact={compact}>
      <HpNav title="Feedback" mode="mini" back actions="none" className="hp-nav--soft" />
      <div className="hp-scroll hp-form-page">
        <HpSectionHeader title="What could be better?" copy="Your note goes directly to the product team." />
        <label className="hp-field" data-multiline data-state={state}>
          <span className="hp-field-label">YOUR NOTE</span>
          <span className="hp-field-box hp-textarea-box">
            <strong>
              The new floating tabs feel much easier to reach. I would love a quieter
              animation when switching back to the current tab.
            </strong>
            <i className="hp-caret" />
          </span>
          <span className="hp-field-helper hp-char-count">
            <span>{variant === 'inline' ? 'Inline edit enabled' : '12 / 300'}</span>
            <span>Auto height</span>
          </span>
        </label>
        <HpButton state={state === 'disabled' ? 'disabled' : 'normal'}>Send feedback</HpButton>
      </div>
    </HpScreen>
  )
}

function SearchScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  const focused = state === 'focused' || state === 'filled'
  return (
    <HpScreen scene="search" label={label} compact={compact}>
      {variant === 'compact' ? (
        <div className="hp-search-compact-head">
          <ArrowLeft size={20} />
          <HpSearchField focused={focused} value="light" />
        </div>
      ) : (
        <>
          <HpNav title="Search" mode="mini" back actions="none" className="hp-nav--soft" />
          <div className="hp-search-head">
            <HpSearchField focused={focused} value={focused ? 'light' : ''} />
            <span>Cancel</span>
          </div>
        </>
      )}
      <div className="hp-scroll">
        {(variant === 'suggestions' || focused) && (
          <div className="hp-search-suggestions">
            <span>
              <Search size={16} />
              light across the valley
            </span>
            <span>
              <Search size={16} />
              immersive light
            </span>
          </div>
        )}
        <HpSectionHeader eyebrow="RESULTS" title="Light" action="12 items" />
        <div className="hp-group-card">
          <HpListItem icon={<ImageIcon size={17} />} title="Light across the valley" description="Field notes · 6 min" />
          <HpListItem icon={<Sparkles size={17} />} title="Immersive light" description="Design guidance · Featured" />
          <HpListItem icon={<Bookmark size={17} />} title="Lighting studies" description="Collection · 18 items" />
        </div>
      </div>
    </HpScreen>
  )
}

function ToggleScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  const selected = ['selected', 'on', 'checked'].includes(state)
  return (
    <HpScreen scene="arkui-toggle" label={label} compact={compact}>
      <HpNav title="Quiet hours" mode="mini" back actions="none" className="hp-nav--soft" />
      <div className="hp-scroll hp-settings-page">
        <HpSectionHeader
          eyebrow="FOCUS"
          title="Make space for quiet"
          copy="Reduce interruptions while your attention is elsewhere."
        />
        <div className="hp-toggle-hero" data-on={selected || undefined}>
          <span>
            <Sparkles size={28} />
          </span>
          <div>
            <strong>Quiet hours</strong>
            <small>22:30–07:00 · Every day</small>
          </div>
          <i className="hp-switch" data-on={selected || undefined}>
            <b />
          </i>
        </div>
        <div className="hp-group-card">
          <HpSwitch on={selected} label="Silence notifications" />
          <HpSwitch on={variant === 'split' || selected} label="Dim the screen" />
          <HpSwitch on={false} label="Allow favorite contacts" />
        </div>
        {variant === 'button' ? (
          <div className="hp-toggle-buttons">
            <span data-active={selected || undefined}>Focus</span>
            <span>Personal</span>
            <span>Sleep</span>
          </div>
        ) : null}
      </div>
    </HpScreen>
  )
}

function CheckboxScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  const selected = ['selected', 'checked'].includes(state)
  return (
    <HpScreen scene="checkbox" label={label} compact={compact}>
      <HpNav title="Download" mode="mini" back actions="none" className="hp-nav--soft" />
      <div className="hp-scroll hp-settings-page">
        <HpSectionHeader eyebrow="OFFLINE" title="Choose what to keep" copy="12 items selected · 284 MB" />
        <div className="hp-group-card hp-choice-group">
          <HpCheckbox checked label="Field notes" description="6 articles · 42 MB" />
          <HpCheckbox checked={selected} label="Lighting studies" description="18 images · 126 MB" />
          <HpCheckbox checked={false} label="Audio sessions" description="4 tracks · 116 MB" />
        </div>
        {variant === 'card' ? (
          <div className="hp-check-card" data-checked={selected || undefined}>
            <HpPhoto tone={2} />
            <div>
              <strong>The quiet hours collection</strong>
              <small>24 items · recommended</small>
            </div>
            <HpCheckbox checked={selected} label="" />
          </div>
        ) : (
          <div className="hp-select-all">
            <HpCheckbox checked={false} label="Select all in this collection" />
            <span>Offline only</span>
          </div>
        )}
        <HpButton>Download selected</HpButton>
      </div>
    </HpScreen>
  )
}

function RadioScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  return (
    <HpScreen scene="radio" label={label} compact={compact}>
      <HpNav title="Delivery" mode="mini" back actions="none" className="hp-nav--soft" />
      <div className="hp-scroll hp-settings-page">
        <HpSectionHeader eyebrow="SHIPPING" title="How should we send it?" copy="You can change this before the item ships." />
        {variant === 'horizontal' ? (
          <div className="hp-radio-segments">
            <span data-active={state === 'selected'}>
              <HpRadio checked={state === 'selected'} label="Standard" />
            </span>
            <span>
              <HpRadio checked={false} label="Express" />
            </span>
          </div>
        ) : (
          <div className="hp-group-card hp-choice-group">
            <HpRadio checked={state === 'selected'} label="Standard delivery" description="Free · Arrives 16–18 Dec" />
            <HpRadio checked={false} label="Express delivery" description="¥12 · Arrives tomorrow" />
            <HpRadio checked={false} label="Pickup point" description="Free · Ready in 2 hours" />
          </div>
        )}
        {variant === 'buttons' ? (
          <div className="hp-toggle-buttons">
            <span data-active>Standard</span>
            <span>Express</span>
            <span>Pickup</span>
          </div>
        ) : null}
        <div className="hp-control-note">
          <span>
            <Clock3 size={17} />
          </span>
          <p>Delivery estimates update with your selected address and nearby stock.</p>
        </div>
      </div>
    </HpScreen>
  )
}

function SliderScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  return (
    <HpScreen scene="slider" label={label} compact={compact}>
      <HpNav title="Display" mode="mini" back actions="none" className="hp-nav--soft" />
      <div className="hp-scroll hp-settings-page">
        <HpSectionHeader eyebrow="ADAPTIVE" title="Brightness" copy="The screen also responds to the light around you." />
        <div className="hp-slider-panel">
          <div className="hp-brightness-orb">
            <Sun size={46} strokeWidth={1.4} />
          </div>
          <HpSlider variant={variant} state={state} />
        </div>
        <div className="hp-group-card">
          <HpSwitch on label="Adaptive brightness" />
          <HpSwitch on={false} label="Sunset warm tone" />
        </div>
      </div>
    </HpScreen>
  )
}

function SelectScene({
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  const open = state === 'focused' || state === 'filled'
  return (
    <HpScreen scene="arkui-select" label={label} compact={compact}>
      <HpNav title="Region" mode="mini" back actions="none" className="hp-nav--soft" />
      <div className="hp-scroll hp-settings-page">
        <HpSectionHeader eyebrow="PREFERENCES" title="Choose a locale" copy="Language, units, and content follow this region." />
        <div className="hp-select-field" data-open={open || undefined}>
          <span>
            <small>REGION</small>
            <strong>China Mainland</strong>
          </span>
          <ChevronDown size={18} />
        </div>
        {open ? (
          <div className="hp-select-menu">
            <span data-active>
              China Mainland
              <Check size={16} />
            </span>
            <span>Hong Kong, China</span>
            <span>Singapore</span>
            <span>Japan</span>
            <span>United Kingdom</span>
          </div>
        ) : null}
        <div className="hp-group-card">
          <HpListItem icon={<Clock3 size={18} />} title="Time format" description="24-hour" />
          <HpListItem icon={<CalendarDays size={18} />} title="First day of week" description="Monday" />
        </div>
      </div>
    </HpScreen>
  )
}

function PickerScene({
  kind,
  state,
  variant,
  compact,
  label,
}: {
  state: string
  kind: 'date' | 'time'
  variant: string
  compact: boolean
  label: string
}) {
  const { locale } = useLocale()
  const zh = locale === 'zh'
  const isDate = kind === 'date'
  const title = isDate ? (zh ? '选择日期' : 'Choose date') : (zh ? '选择时间' : 'Choose time')
  const columns = isDate
    ? [
        { values: ['2024', '2025', '2026', '2027', '2028'], unit: zh ? '年' : undefined },
        { values: ['10', '11', '12', '01', '02'], unit: zh ? '月' : undefined },
        { values: ['14', '15', '16', '17', '18'], unit: zh ? '日' : undefined },
      ]
    : [
        { values: ['06', '07', '08', '09', '10'], unit: zh ? '时' : 'h' },
        { values: ['00', '15', '30', '45', '00'], unit: zh ? '分' : 'min' },
      ]
  const weekdays = zh ? ['一', '二', '三', '四', '五', '六', '日'] : ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  const picker = (
    <div className="hp-picker-card" data-variant={variant} data-state={state}>
      {variant === 'inline' && isDate ? (
        <div className="hp-inline-calendar">
          <strong>{zh ? '2026年12月' : 'December 2026'}</strong>
          {weekdays.map((day, index) => <small key={index}>{day}</small>)}
          {Array.from({ length: 31 }, (_, index) => (
            <span key={index} data-active={index === 15 || undefined}>{index + 1}</span>
          ))}
        </div>
      ) : <HpWheel active={2} columns={columns} />}
    </div>
  )
  const actions = (
    <div className="hp-picker-actions">
      <button type="button">{zh ? '取消' : 'Cancel'}</button>
      <button type="button" data-primary>{zh ? '确定' : 'Confirm'}</button>
    </div>
  )
  return (
    <HpScreen
      scene={isDate ? 'arkui-datepicker' : 'arkui-timepicker'}
      label={label}
      compact={compact}
      overlay={variant === 'dialog' ? (
        <div className="hp-scrim" data-open>
          <section className="hp-dialog hp-picker-dialog">
            <h2>{title}</h2>
            {picker}
            {actions}
          </section>
        </div>
      ) : null}
    >
      <HpNav title={title} mode="mini" back actions="none" className="hp-nav--soft" />
      <div className="hp-scroll hp-picker-page">
        <div className="hp-picker-summary">
          {isDate ? (
            <>
              <span>{zh ? '送达日期' : 'ARRIVAL DATE'}</span>
              <strong>{zh ? '12月16日 星期三' : 'Wed, 16 December'}</strong>
              <small>{zh ? '标准配送' : 'Standard delivery'}</small>
            </>
          ) : (
            <>
              <span>{zh ? '提醒时间' : 'REMINDER TIME'}</span>
              <strong>08:30</strong>
              <small>{zh ? '24 小时制' : '24-hour clock'} · UTC+8</small>
            </>
          )}
        </div>
        {variant !== 'dialog' ? picker : null}
        {variant === 'wheel' ? actions : null}
      </div>
    </HpScreen>
  )
}

function ListScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  return (
    <HpScreen scene="list" label={label} compact={compact}>
      <HpNav title="Library" mode="mini" actions="search" className="hp-nav--soft" />
      <div className="hp-scroll hp-library-page">
        <div className="hp-segment-filter">
          <span data-active>All</span>
          <span>Articles</span>
          <span>Media</span>
        </div>
        {variant === 'sticky' ? (
          <div className="hp-sticky-label">
            <span>PINNED</span>
            <small>2</small>
          </div>
        ) : null}
        <div className="hp-native-list" data-grouped={variant !== 'plain' || undefined}>
          <HpListItem
            icon={<ImageIcon size={18} />}
            title="Light across the valley"
            description="Field notes · 6 min"
            selected={state === 'selected'}
          />
          <HpListItem icon={<Sparkles size={18} />} title="Designing with light" description="Design · 4 min" />
          <HpListItem icon={<Play size={18} />} title="Ambient focus" description="Audio · 42 min" />
        </div>
        <div className="hp-list-group-title">
          <span>COLLECTIONS</span>
          <small>3</small>
        </div>
        <div className="hp-native-list" data-grouped>
          <HpListItem icon={<Bookmark size={18} />} title="Weekend reading" description="18 saved items" trailing="badge" />
          <HpListItem icon={<Heart size={18} />} title="Quiet inspiration" description="32 saved items" />
        </div>
      </div>
    </HpScreen>
  )
}

function HdsListItemScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  const selected = state === 'selected'
  const expanded = state === 'expanded' || variant === 'swipe'
  return (
    <HpScreen scene="hds-list-item" label={label} compact={compact}>
      <HpNav title="Downloads" mode="mini" back actions="more" className="hp-nav--soft" />
      <div className="hp-scroll hp-download-page">
        <HpSectionHeader eyebrow="DEVICE" title="Available offline" copy="Synced to MatePad Pro" action="Edit" />
        <div className="hp-hds-list">
          <HpListItem
            icon={<ImageIcon size={18} />}
            title="Lighting studies"
            description="18 images · 126 MB"
            selected={selected}
            swipe={expanded}
          />
          <HpListItem
            icon={<Play size={18} />}
            title="Ambient focus"
            description="Audio · 42 min"
            selected={false}
            swipe={variant === 'action'}
          />
          <HpListItem
            icon={<Bookmark size={18} />}
            title="Weekend reading"
            description="12 articles · 34 MB"
            selected={false}
          />
        </div>
        <div className="hp-swipe-hint">
          <span>
            <ArrowLeft size={16} />
          </span>
          <p>Swipe slowly to preview actions. Deleting never requires the longest gesture.</p>
        </div>
      </div>
    </HpScreen>
  )
}

function ListItemCardScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  const selected = state === 'selected'
  return (
    <HpScreen scene="hds-list-item-card" label={label} compact={compact}>
      <HpNav title="Saved" mode="mini" actions="search" className="hp-nav--soft" />
      <div className="hp-scroll hp-saved-page">
        <HpSectionHeader eyebrow="YOUR LIBRARY" title="Saved for later" copy="18 items · updated just now" />
        <div className="hp-hds-card-list">
          <div className="hp-list-card" data-selected={selected || undefined}>
            <span className="hp-zone-a">
              <HpPhoto tone={0} />
            </span>
            <span className="hp-zone-b">
              <strong>Light across the valley</strong>
              <small>Field notes · 6 min read</small>
              <span>Travel / Light</span>
            </span>
            <span className="hp-zone-c">
              <Bookmark size={18} fill="currentColor" />
            </span>
          </div>
          <div className="hp-list-card">
            <span className="hp-zone-a">
              <HpAvatar initials="MC" tone={1} size="lg" />
            </span>
            <span className="hp-zone-b">
              <strong>Notes from Mina</strong>
              <small>Shared with you · 2 min ago</small>
              <span>Design systems</span>
            </span>
            <span className="hp-zone-c">
              <ChevronRight size={17} />
            </span>
          </div>
          <div className="hp-list-card">
            <span className="hp-zone-a" data-icon>
              <Play size={20} />
            </span>
            <span className="hp-zone-b">
              <strong>Ambient focus</strong>
              <small>Audio · 42 min</small>
              <span>Continue at 18:32</span>
            </span>
            <span className="hp-zone-c">
              <i className="hp-switch hp-switch--compact" data-on>
                <b />
              </i>
            </span>
          </div>
        </div>
        {variant === 'action' ? (
          <div className="hp-list-swipe-preview">
            <span>
              <Star size={17} />
            </span>
            <span>
              <Share2 size={17} />
            </span>
            <span data-danger>
              <Trash2 size={17} />
            </span>
          </div>
        ) : null}
        <div className="hp-abc-legend">
          <span><i>A</i> media</span>
          <span><i>B</i> copy</span>
          <span><i>C</i> action</span>
        </div>
      </div>
    </HpScreen>
  )
}

function GridScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  const items = [
    ['Notes', <Bookmark size={21} />],
    ['Photos', <ImageIcon size={21} />],
    ['Music', <Play size={21} />],
    ['Files', <Layers3 size={21} />],
    ['Weather', <Sun size={21} />],
    ['Devices', <Smartphone size={21} />],
    ['Settings', <Settings size={21} />],
    ['Search', <Search size={21} />],
    ['Saved', <Star size={21} />],
  ] as const
  return (
    <HpScreen scene="arkui-grid" label={label} compact={compact}>
      <HpNav title="Tools" mode="mini" actions="search" className="hp-nav--soft" />
      <div className="hp-scroll hp-grid-page">
        <HpSectionHeader eyebrow="QUICK ACCESS" title="Your space" copy="Sort by recent use" />
        <div className="hp-app-grid" data-columns={variant}>
          {items.map(([itemLabel, icon], index) => (
            <span key={itemLabel} data-active={state === 'selected' && index === 0 || undefined}>
              <i data-tone={index % 5}>{icon}</i>
              <small>{itemLabel}</small>
            </span>
          ))}
        </div>
        <div className="hp-grid-wide-card">
          <span>
            <Sparkles size={23} />
          </span>
          <div>
            <strong>Continue your light study</strong>
            <small>12 of 18 images reviewed</small>
          </div>
          <ChevronRight size={17} />
        </div>
      </div>
    </HpScreen>
  )
}

function WaterFlowScene({
  variant,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  const cards = [
    { tone: 0, title: 'Valley light', meta: '6 min read', height: 'tall' },
    { tone: 1, title: 'Quiet forms', meta: '4 min read', height: 'short' },
    { tone: 2, title: 'A room for attention', meta: '8 min read', height: 'medium' },
    { tone: 3, title: 'Night walks', meta: 'Photo essay', height: 'short' },
    { tone: 4, title: 'Material studies', meta: '12 images', height: 'tall' },
    { tone: 0, title: 'Offline notes', meta: '3 min read', height: 'medium' },
  ]
  return (
    <HpScreen scene="arkui-waterflow" label={label} compact={compact}>
      <HpNav title="Discover" mode="mini" actions="search" className="hp-nav--soft" />
      <div className="hp-scroll hp-flow-page">
        <div className="hp-segment-filter">
          <span data-active>For you</span>
          <span>Following</span>
          <span>Nearby</span>
        </div>
        <div className="hp-waterflow" data-variant={variant}>
          {cards.map((card) => (
            <article key={`${card.title}-${card.tone}`} data-size={card.height}>
              <HpPhoto tone={card.tone} />
              <div>
                <strong>{card.title}</strong>
                <small>{card.meta}</small>
              </div>
            </article>
          ))}
        </div>
      </div>
    </HpScreen>
  )
}

function SwiperScene({
  variant,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  return (
    <HpScreen scene="arkui-swiper" label={label} compact={compact}>
      <HpNav title="Featured" mode="mini" actions="more" className="hp-nav--soft" />
      <div className="hp-scroll hp-swiper-page">
        <HpSectionHeader eyebrow="WEEKEND EDIT" title="Three quiet places" action="1 / 3" />
        <div className="hp-swiper-stage" data-variant={variant}>
          <div className="hp-swiper-card hp-swiper-card--left">
            <HpPhoto tone={2} />
          </div>
          <article className="hp-swiper-card hp-swiper-card--main">
            <HpPhoto tone={0} />
            <div>
              <span>FIELD NOTES</span>
              <h2>Light across the valley</h2>
              <p>An hour outside the city, the horizon becomes the interface.</p>
            </div>
          </article>
          <div className="hp-swiper-card hp-swiper-card--right">
            <HpPhoto tone={1} />
          </div>
        </div>
        <div className="hp-swiper-dots">
          <i data-active />
          <i />
          <i />
        </div>
        <div className="hp-swiper-meta">
          <span>
            <Clock3 size={16} /> 6 min
          </span>
          <span>
            <Bookmark size={16} /> Save
          </span>
          <span>
            <Share2 size={16} /> Share
          </span>
        </div>
      </div>
    </HpScreen>
  )
}

function BadgeScene({
  variant,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  return (
    <HpScreen scene="arkui-badge" label={label} compact={compact}>
      <HpNav title="Inbox" mode="mini" actions="search" className="hp-nav--soft" />
      <div className="hp-scroll hp-badge-page">
        <HpSectionHeader eyebrow="NOTIFICATIONS" title="Stay in the loop" copy="Counts collapse at the system limit." />
        <div className="hp-badge-showcase">
          <span>
            <i>
              <Bell size={25} />
              <b className="hp-badge-dot" />
            </i>
            <small>Dot</small>
          </span>
          <span>
            <i>
              <Bell size={25} />
              <b className="hp-count-badge">3</b>
            </i>
            <small>Count</small>
          </span>
          <span>
            <i>
              <Bell size={25} />
              <b className="hp-count-badge" data-wide>
                {variant === 'overflow' ? '99+' : '128'}
              </b>
            </i>
            <small>Overflow</small>
          </span>
        </div>
        <div className="hp-group-card">
          <HpListItem icon={<Bell size={18} />} title="Activity" description="3 unread updates" trailing="badge" />
          <HpListItem icon={<Bookmark size={18} />} title="Saved" description="1 item changed" trailing="badge" />
          <HpListItem icon={<Send size={18} />} title="Messages" description="All caught up" />
        </div>
      </div>
    </HpScreen>
  )
}

function AlertDialogScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  const open = ['open', 'opening'].includes(state)
  return (
    <HpScreen
      scene="arkui-alert-dialog"
      label={label}
      compact={compact}
      overlay={<HpAlertDialog variant={variant} open={open} />}
    >
      <HpNav title="Sync & backup" mode="mini" back actions="none" className="hp-nav--soft" />
      <div className="hp-scroll hp-settings-page">
        <HpSectionHeader eyebrow="HARMONYOS CLOUD" title="Keep everything together" copy="Choose what syncs across your signed-in devices." />
        <div className="hp-group-card">
          <HpListItem icon={<ImageIcon size={18} />} title="Photos" description="180.2 GB used" trailing="switch" selected />
          <HpListItem icon={<Bookmark size={18} />} title="Notes" description="1.4 GB used" trailing="switch" selected />
          <HpListItem icon={<Settings size={18} />} title="Settings" description="Sync app and system preferences" trailing="switch" />
        </div>
      </div>
    </HpScreen>
  )
}

function CustomDialogScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  const open = ['open', 'opening'].includes(state)
  return (
    <HpScreen
      scene="arkui-custom-dialog"
      label={label}
      compact={compact}
      overlay={
        <div className="hp-scrim" data-open={open || undefined}>
          <section className="hp-dialog hp-custom-dialog" aria-label="CustomDialog">
            <HpPhoto tone={1} className="hp-dialog-cover" />
            <span className="hp-dialog-eyebrow">NEW COLLECTION</span>
            <h2>Keep the weekend close</h2>
            <p>Save these 12 notes and images as a private collection you can revisit offline.</p>
            {variant === 'input' ? (
              <div className="hp-dialog-input">
                <span>Collection name</span>
                <strong>Quiet light</strong>
                <i className="hp-caret" />
              </div>
            ) : null}
            <div className="hp-dialog-actions" data-stacked={variant === 'vertical' || undefined}>
              <button type="button">Not now</button>
              <button type="button" data-primary>Create</button>
            </div>
          </section>
        </div>
      }
    >
      <HpNav title="Collection" mode="mini" back actions="more" className="hp-nav--soft" />
      <div className="hp-scroll hp-collection-page">
        <div className="hp-collection-grid">
          <HpPhoto tone={0} />
          <HpPhoto tone={1} />
          <HpPhoto tone={2} />
          <HpPhoto tone={3} />
        </div>
        <HpSectionHeader eyebrow="UNSAVED" title="A quiet weekend" copy="12 items selected" />
      </div>
    </HpScreen>
  )
}

function BindSheetScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  const open = ['open', 'opening', 'dragging', 'detent-changing'].includes(state)
  return (
    <HpScreen
      scene="arkui-bind-sheet"
      label={label}
      compact={compact}
      overlay={
        <HpSheet
          variant={variant}
          open={open}
          state={state}
        />
      }
    >
      <HpNav title="Playback" mode="mini" back actions="more" className="hp-nav--soft" />
      <div className="hp-scroll hp-player-page hp-player-page--sheet">
        <HpPhoto tone={1} className="hp-player-art" />
        <div className="hp-player-copy">
          <span>AUDIO SETTINGS</span>
          <h2>Light through moving glass</h2>
          <p>High fidelity · Spatial audio</p>
        </div>
        <div className="hp-group-card">
          <HpListItem icon={<Sparkles size={18} />} title="Audio quality" description="High fidelity" trailing="text" />
          <HpListItem icon={<Volume2 size={18} />} title="Spatial audio" description="Head tracked" trailing="switch" selected />
        </div>
      </div>
    </HpScreen>
  )
}

function BindMenuScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  return (
    <HpScreen
      scene="arkui-bind-menu"
      label={label}
      compact={compact}
      overlay={
        <>
          <div className="hp-menu-scrim" data-open={['open', 'opening'].includes(state) || undefined} />
          <div className="hp-bind-menu-anchor">
            <HpMenuPopover
              state={state}
              submenu={variant === 'submenu'}
              overlay
            />
          </div>
        </>
      }
    >
      <HpNav title="Downloads" mode="mini" back actions="more" className="hp-nav--soft" />
      <div className="hp-scroll hp-download-page">
        <HpSectionHeader eyebrow="LOCAL FILES" title="Recent downloads" copy="6 files · 284 MB" />
        <div className="hp-file-card">
          <span>
            <ImageIcon size={22} />
          </span>
          <div>
            <strong>light-study.png</strong>
            <small>2.8 MB · Today</small>
          </div>
          <MoreHorizontal size={19} />
        </div>
        <div className="hp-group-card">
          <HpListItem icon={<Layers3 size={18} />} title="Material-system.pdf" description="18.4 MB · Yesterday" />
          <HpListItem icon={<Bookmark size={18} />} title="field-notes.txt" description="24 KB · 11 Dec" />
        </div>
      </div>
    </HpScreen>
  )
}

function ToastScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  const shown = state === 'shown' || state === 'open'
  return (
    <HpScreen
      scene="arkui-toast"
      label={label}
      compact={compact}
      overlay={
        shown ? (
          <div className="hp-toast" data-variant={variant}>
            {variant === 'success' ? <Check size={17} /> : variant === 'warning' ? <Sparkles size={17} /> : null}
            <span>
              {variant === 'success'
                ? 'Saved to your library'
                : variant === 'warning'
                  ? 'Sync will resume when online'
                  : 'Link copied'}
            </span>
          </div>
        ) : null
      }
    >
      <HpNav title="Article" mode="mini" back actions="more" className="hp-nav--soft" />
      <div className="hp-scroll hp-document">
        <span className="hp-document-kicker">DESIGN · 6 MIN</span>
        <h2>Designing with light</h2>
        <p>
          A material can hold depth without becoming decoration. Light gives the
          surface a role: separate, focus, and quietly explain where you are.
        </p>
        <HpPhoto tone={0} className="hp-document-photo" />
        <div className="hp-article-actions">
          <span>
            <Bookmark size={17} /> Save
          </span>
          <span>
            <Share2 size={17} /> Share
          </span>
        </div>
      </div>
    </HpScreen>
  )
}

function SnackbarScene({
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  const shown = state === 'shown' || state === 'open'
  return (
    <HpScreen
      scene="hds-snackbar"
      label={label}
      compact={compact}
      overlay={
        shown ? (
          <div className="hp-snackbar">
            <span>Draft deleted</span>
            <button type="button">Undo</button>
            <X size={16} />
          </div>
        ) : null
      }
    >
      <HpNav title="Drafts" mode="mini" back actions="more" className="hp-nav--soft" />
      <div className="hp-scroll hp-download-page">
        <HpSectionHeader eyebrow="NOT PUBLISHED" title="Drafts" copy="3 drafts · autosaved" />
        <div className="hp-group-card">
          <HpListItem icon={<ImageIcon size={18} />} title="A room that listens" description="Edited 2 minutes ago" />
          <HpListItem icon={<Bookmark size={18} />} title="Notes on quiet interfaces" description="Edited yesterday" />
          <HpListItem icon={<Sparkles size={18} />} title="Light study 04" description="Edited 11 Dec" />
        </div>
      </div>
    </HpScreen>
  )
}

function ProgressScene({
  variant,
  state,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  const value = state === 'complete' ? 100 : state === 'error' ? 42 : 68
  return (
    <HpScreen scene="arkui-progress" label={label} compact={compact}>
      <HpNav title="Backup" mode="mini" back actions="none" className="hp-nav--soft" />
      <div className="hp-scroll hp-progress-page">
        <HpSectionHeader eyebrow="HARMONYOS CLOUD" title="Backing up your space" copy="Keep the screen on until this finishes." />
        <div className="hp-progress-card" data-variant={variant} data-error={state === 'error' || undefined}>
          <div className="hp-progress-visual">
            <HpProgressBar value={value} ring={variant === 'ring'} />
          </div>
          <div className="hp-progress-copy">
            <strong>
              {state === 'complete'
                ? 'Backup complete'
                : state === 'error'
                  ? 'Backup paused'
                  : 'Uploading 18 items'}
            </strong>
            <small>
              {state === 'error'
                ? 'Check your connection and try again.'
                : state === 'complete'
                  ? 'Everything is safely stored.'
                  : '3.2 GB of 4.7 GB · 2 min left'}
            </small>
          </div>
          {variant === 'capsule' ? (
            <div className="hp-capsule-progress">
              <i style={{ width: `${value}%` }} />
            </div>
          ) : null}
        </div>
        <div className="hp-group-card">
          <HpListItem icon={<ImageIcon size={18} />} title="Photos" description={state === 'complete' ? 'Complete' : 'Uploading'} trailing="text" />
          <HpListItem icon={<Bookmark size={18} />} title="Notes" description="Waiting" trailing="text" />
          <HpListItem icon={<Settings size={18} />} title="Settings" description="Waiting" trailing="text" />
        </div>
        {state === 'error' ? <HpButton>Retry backup</HpButton> : null}
      </div>
    </HpScreen>
  )
}

function LoadingScene({
  variant,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  return (
    <HpScreen scene="arkui-loading-progress" label={label} compact={compact}>
      <HpNav title="Workspace" mode="mini" actions="none" className="hp-nav--soft" />
      <div className="hp-scroll hp-loading-page">
        <HpSpinner variant={variant} label="Opening your workspace" />
        <div className="hp-skeleton-card">
          <span />
          <span />
          <span />
        </div>
      </div>
    </HpScreen>
  )
}

function ColorPickerScene({
  compact,
  label,
  state,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  return (
    <HpScreen scene="hds-color-picker" label={label} compact={compact}>
      <HpNav title="Accent color" mode="mini" back actions="none" className="hp-nav--soft" />
      <div className="hp-scroll hp-color-page">
        <HpSectionHeader eyebrow="PERSONALIZATION" title="Choose your accent" copy="System surfaces and icons adapt together." />
        <div className="hp-color-preview" data-selected={state === 'selected' || undefined}>
          <span>
            <Palette size={28} />
          </span>
          <div>
            <small>PREVIEW</small>
            <strong>Cosmic Blue</strong>
            <p>#0A59F7</p>
          </div>
          <Check size={18} />
        </div>
        <div className="hp-color-wheel">
          <div className="hp-color-wheel-disc" />
          <i className="hp-color-knob" />
        </div>
        <div className="hp-color-swatches">
          <i data-active style={{ background: '#0a59f7' }} />
          <i style={{ background: '#12a88a' }} />
          <i style={{ background: '#f2a93b' }} />
          <i style={{ background: '#e85c68' }} />
          <i style={{ background: '#8f6df2' }} />
          <i style={{ background: '#73777f' }} />
        </div>
        <div className="hp-alpha-slider">
          <span>
            <i />
          </span>
          <small>100%</small>
        </div>
      </div>
    </HpScreen>
  )
}

function MultiWindowScene({
  variant,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  return (
    <HpScreen scene="hds-multi-window" label={label} compact={compact} className="hp-multiwindow-screen">
      <div className="hp-window-stage" data-variant={variant}>
        <section className="hp-window hp-window--main">
          <header>
            <span className="hp-window-dots">
              <i />
              <i />
              <i />
            </span>
            <strong>Notes</strong>
            <Smartphone size={16} />
          </header>
          <div className="hp-window-note">
            <span>MATERIAL STUDY</span>
            <h2>Light is a structural material.</h2>
            <p>It separates layers without adding another opaque surface.</p>
            <div className="hp-window-lines">
              <i />
              <i />
              <i />
            </div>
          </div>
        </section>
        <section className="hp-window hp-window--float" data-visible={variant === 'float' || undefined}>
          <header>
            <span className="hp-window-dots">
              <i />
              <i />
              <i />
            </span>
            <strong>Photos</strong>
            <Layers3 size={16} />
          </header>
          <div className="hp-window-photos">
            <HpPhoto tone={0} />
            <HpPhoto tone={1} />
            <HpPhoto tone={2} />
            <HpPhoto tone={3} />
          </div>
        </section>
        <div className="hp-split-handle" data-hidden={variant === 'fullscreen' || undefined}>
          <i />
        </div>
      </div>
      <div className="hp-window-caption">
        <Smartphone size={16} />
        <span>{variant === 'float' ? 'Floating window' : variant === 'fullscreen' ? 'Full screen' : 'Split screen'}</span>
        <small>MultiWindowEntryInAPP</small>
      </div>
    </HpScreen>
  )
}

function VisualScene({
  variant,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  return (
    <HpScreen scene="hds-visual" label={label} compact={compact} className="hp-visual-screen">
      <div className="hp-visual-backdrop" aria-hidden>
        <i />
        <i />
        <i />
      </div>
      <div className="hp-visual-nav">
        <span className="hp-icon-button">
          <ArrowLeft size={21} />
        </span>
        <strong>Immersive light</strong>
        <span className="hp-icon-button">
          <MoreHorizontal size={21} />
        </span>
      </div>
      <div className="hp-visual-content">
        <span className="hp-visual-kicker">MATERIAL / LIGHT</span>
        <h2>Light becomes structure.</h2>
        <p>Depth without opacity. Focus without a hard edge.</p>
        <div className="hp-visual-material" data-thickness={variant}>
          <span className="hp-material-rim" />
          <div>
            <Sparkles size={23} />
            <strong>ULTRA_THIN</strong>
            <small>Gradual blur · adaptive performance</small>
          </div>
          <i className="hp-material-glint" />
        </div>
        <div className="hp-visual-stack">
          <article>
            <HpPhoto tone={2} />
            <div>
              <strong>Ambient focus</strong>
              <small>Content stays legible through the veil.</small>
            </div>
          </article>
          <article>
            <div className="hp-visual-orb" />
            <div>
              <strong>Dynamic inversion</strong>
              <small>Foreground adapts when the scene changes.</small>
            </div>
          </article>
        </div>
      </div>
    </HpScreen>
  )
}

function SafeAreaScene({
  variant,
  compact,
  label,
}: {
  variant: string
  state: string
  compact: boolean
  label: string
}) {
  return (
    <HpScreen scene="arkui-safe-area" label={label} compact={compact} className="hp-safe-screen">
      <div className="hp-safe-hero">
        <HpPhoto tone={0} />
        <div className="hp-safe-hero-copy">
          <span>EDGE TO EDGE</span>
          <h2>Into the valley</h2>
          <p>Media extends; interactions remain inside the safe line.</p>
        </div>
      </div>
      <div className="hp-safe-sheet">
        <div className="hp-safe-title">
          <span>
            <Sparkles size={19} />
          </span>
          <div>
            <strong>ExpandSafeArea</strong>
            <small>{variant === 'top' ? 'TOP + SYSTEM' : variant === 'bottom' ? 'BOTTOM + GESTURE' : 'ALL EDGES'}</small>
          </div>
          <span className="hp-safe-chip">ACTIVE</span>
        </div>
        <p>
          The immersive image can pass under system bars. The title, actions, and
          gesture-sensitive content stay in the protected area.
        </p>
        <div className="hp-safe-list">
          <span>
            <Check size={15} /> Background extended
          </span>
          <span>
            <Check size={15} /> Interactive content inset
          </span>
          <span>
            <Check size={15} /> Dynamic icon contrast
          </span>
        </div>
      </div>
      <div className="hp-safe-guide hp-safe-guide--top">
        <span>STATUS INSET</span>
      </div>
      <div className="hp-safe-guide hp-safe-guide--bottom">
        <span>GESTURE INSET</span>
      </div>
    </HpScreen>
  )
}

export function HarmonyScenario({
  entry,
  variant,
  state,
  compact,
}: HarmonyScenarioProps) {
  const label = `${entry.name} preview`
  switch (entry.demo.scenario) {
    case 'hds-navigation':
      return <NavigationScene variant={variant} state={state} compact={compact} label={label} />
    case 'hds-nav-destination':
      return <DestinationScene variant={variant} state={state} compact={compact} label={label} />
    case 'hds-tabs':
      return <TabsScene variant={variant} state={state} compact={compact} label={label} />
    case 'hds-sidebar':
      return <SidebarScene variant={variant} compact={compact} label={label} />
    case 'hds-sidemenu':
      return <SideMenuScene variant={variant} compact={compact} label={label} />
    case 'hds-toolbar':
      return <ToolbarScene variant={variant} compact={compact} label={label} />
    case 'hds-actionbar':
      return <ActionBarScene variant={variant} state={state} compact={compact} label={label} />
    case 'button':
      return <ButtonScene variant={variant} state={state} compact={compact} label={label} />
    case 'menu':
      return <MenuScene variant={variant} state={state} compact={compact} label={label} />
    case 'harmony-input':
      return <TextInputScene variant={variant} state={state} compact={compact} label={label} />
    case 'arkui-textarea':
      return <TextAreaScene variant={variant} state={state} compact={compact} label={label} />
    case 'search':
      return <SearchScene variant={variant} state={state} compact={compact} label={label} />
    case 'arkui-toggle':
      return <ToggleScene variant={variant} state={state} compact={compact} label={label} />
    case 'checkbox':
      return <CheckboxScene variant={variant} state={state} compact={compact} label={label} />
    case 'radio':
      return <RadioScene variant={variant} state={state} compact={compact} label={label} />
    case 'slider':
      return <SliderScene variant={variant} state={state} compact={compact} label={label} />
    case 'arkui-select':
      return <SelectScene variant={variant} state={state} compact={compact} label={label} />
    case 'arkui-datepicker':
      return <PickerScene state={state} kind="date" variant={variant} compact={compact} label={label} />
    case 'arkui-timepicker':
      return <PickerScene state={state} kind="time" variant={variant} compact={compact} label={label} />
    case 'list':
      return <ListScene variant={variant} state={state} compact={compact} label={label} />
    case 'hds-list-item':
      return <HdsListItemScene variant={variant} state={state} compact={compact} label={label} />
    case 'hds-list-item-card':
      return <ListItemCardScene variant={variant} state={state} compact={compact} label={label} />
    case 'arkui-grid':
      return <GridScene variant={variant} state={state} compact={compact} label={label} />
    case 'arkui-waterflow':
      return <WaterFlowScene variant={variant} state={state} compact={compact} label={label} />
    case 'arkui-swiper':
      return <SwiperScene variant={variant} state={state} compact={compact} label={label} />
    case 'arkui-badge':
      return <BadgeScene variant={variant} state={state} compact={compact} label={label} />
    case 'arkui-alert-dialog':
      return <AlertDialogScene variant={variant} state={state} compact={compact} label={label} />
    case 'arkui-custom-dialog':
      return <CustomDialogScene variant={variant} state={state} compact={compact} label={label} />
    case 'arkui-bind-sheet':
      return <BindSheetScene variant={variant} state={state} compact={compact} label={label} />
    case 'arkui-bind-menu':
      return <BindMenuScene variant={variant} state={state} compact={compact} label={label} />
    case 'arkui-toast':
      return <ToastScene variant={variant} state={state} compact={compact} label={label} />
    case 'hds-snackbar':
      return <SnackbarScene variant={variant} state={state} compact={compact} label={label} />
    case 'arkui-progress':
      return <ProgressScene variant={variant} state={state} compact={compact} label={label} />
    case 'arkui-loading-progress':
      return <LoadingScene variant={variant} state={state} compact={compact} label={label} />
    case 'hds-color-picker':
      return <ColorPickerScene variant={variant} state={state} compact={compact} label={label} />
    case 'hds-multi-window':
      return <MultiWindowScene variant={variant} state={state} compact={compact} label={label} />
    case 'hds-visual':
      return <VisualScene variant={variant} state={state} compact={compact} label={label} />
    case 'arkui-safe-area':
      return <SafeAreaScene variant={variant} state={state} compact={compact} label={label} />
    default:
      return (
        <HpScreen scene={entry.demo.scenario} label={label} compact={compact}>
          <HpNav title="HarmonyOS" mode="mini" actions="none" className="hp-nav--soft" />
          <div className="hp-scroll hp-settings-page">
            <HpSectionHeader eyebrow="HDS / ARKUI" title="Official component surface" />
          </div>
        </HpScreen>
      )
  }
}
