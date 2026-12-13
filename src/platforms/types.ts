export type Platform = 'android' | 'harmony'

export type AndroidSkin = 'material' | 'hyperos' | 'coloros' | 'originos'

export type PlatformCategoryId =
  | 'navigation'
  | 'actions'
  | 'inputs'
  | 'content'
  | 'feedback'
  | 'system'
  | 'vendor'

export type EvidenceLevel =
  | 'official-spec'
  | 'official-marketing'
  | 'screenshot-observed'
  | 'derived'

export type Confidence = 'high' | 'medium' | 'low'

export type Surface =
  | 'app'
  | 'notification'
  | 'widget'
  | 'lock-screen'
  | 'system'

export type ImplementationRuntime =
  | 'compose'
  | 'views'
  | 'arkui'
  | 'hds'
  | 'android-public-api'

export interface Bilingual {
  zh: string
  en: string
}

export interface PlatformCategory {
  id: PlatformCategoryId
  zh: string
  en: string
  short: Bilingual
  desc: Bilingual
  icon: string
}

export interface PlatformSource {
  label: string
  url: string
  checkedAt: string
}

export interface AnatomySlot {
  slot: string
  zh: string
  en: string
  required?: boolean
}

export interface PlatformVariant {
  id: string
  zh: string
  en: string
  note?: Bilingual
}

export interface PlatformState {
  id: string
  zh: string
  en: string
  trigger: Bilingual
}

export interface PlatformToken {
  name: string
  value: string
  layer: 'primitive' | 'semantic' | 'component' | 'platform' | 'observed'
  note?: Bilingual
}

export interface PlatformImplementation {
  runtime: ImplementationRuntime
  symbol: string
  since?: string
  note?: Bilingual
  source?: string
}

export type PlatformDemoScenario =
  | 'status-bar'
  | 'app-bar'
  | 'navigation'
  | 'rail-drawer'
  | 'tabs'
  | 'floating-toolbar'
  | 'search'
  | 'button'
  | 'icon-button'
  | 'fab'
  | 'fab-menu'
  | 'button-group'
  | 'split-button'
  | 'toggle-buttons'
  | 'segmented'
  | 'chip'
  | 'text-field'
  | 'checkbox'
  | 'radio'
  | 'switch'
  | 'slider'
  | 'stepper'
  | 'picker'
  | 'card'
  | 'list'
  | 'divider'
  | 'badge'
  | 'avatar'
  | 'carousel'
  | 'progress'
  | 'wavy-progress'
  | 'loading'
  | 'tooltip'
  | 'dialog'
  | 'bottom-sheet'
  | 'side-sheet'
  | 'menu'
  | 'docked-toolbar'
  | 'pull-refresh'
  | 'snackbar'
  | 'toast'
  | 'empty'
  | 'skeleton'
  | 'notification'
  | 'widget'
  | 'super-island'
  | 'lock-screen'
  | 'jovi-card'
  | 'predictive-back'
  | 'dynamic-color'
  | 'adaptive'
  | 'motion'
  | 'hds-navigation'
  | 'hds-nav-destination'
  | 'hds-tabs'
  | 'hds-sidebar'
  | 'hds-sidemenu'
  | 'hds-toolbar'
  | 'harmony-input'
  | 'arkui-textarea'
  | 'arkui-toggle'
  | 'arkui-select'
  | 'arkui-datepicker'
  | 'arkui-timepicker'
  | 'arkui-grid'
  | 'arkui-waterflow'
  | 'arkui-swiper'
  | 'arkui-badge'
  | 'arkui-progress'
  | 'arkui-loading-progress'
  | 'arkui-alert-dialog'
  | 'arkui-custom-dialog'
  | 'arkui-bind-sheet'
  | 'arkui-bind-menu'
  | 'arkui-toast'
  | 'hds-list-item'
  | 'hds-list-item-card'
  | 'hds-snackbar'
  | 'hds-color-picker'
  | 'hds-multi-window'
  | 'hds-visual'
  | 'arkui-safe-area'
  | 'control-center'
  | 'fluid-cloud'
  | 'atomic-workbench'
  | 'hds-actionbar'

export interface PlatformDemoSpec {
  renderer: 'material' | 'harmony' | 'hyperos' | 'coloros' | 'originos'
  scenario: PlatformDemoScenario
  initialVariant?: string
  initialState?: string
  initialTheme?: 'light' | 'dark'
}

export interface PlatformEntry {
  id: string
  platform: Platform
  /** 仅厂商专属词条声明；通用词条不填，表示适用于 Android 的四个外观预设 */
  skins?: AndroidSkin[]
  surface: Surface
  category: PlatformCategoryId
  sub: Bilingual
  family: string
  name: Bilingual
  aliases: string[]
  quote: Bilingual
  summary: Bilingual
  detail?: Bilingual[]
  anatomy: AnatomySlot[]
  variants: PlatformVariant[]
  states: PlatformState[]
  tokens?: PlatformToken[]
  implementation: PlatformImplementation[]
  evidence: EvidenceLevel
  confidence: Confidence
  sources: PlatformSource[]
  demo: PlatformDemoSpec
  related?: string[]
  pitfalls?: Bilingual[]
  prompt?: Bilingual
  tags: string[]
  tier: 'A' | 'B'
}

export interface LocalizedPlatformEntry
  extends Omit<
    PlatformEntry,
    | 'name'
    | 'quote'
    | 'summary'
    | 'detail'
    | 'anatomy'
    | 'variants'
    | 'states'
    | 'tokens'
    | 'implementation'
    | 'pitfalls'
    | 'prompt'
  > {
  name: string
  zhName: string
  enName: string
  quote: string
  summary: string
  detail: string[]
  anatomy: Array<{ slot: string; label: string; required?: boolean }>
  variants: Array<{ id: string; label: string; note?: string }>
  states: Array<{ id: string; label: string; trigger: string }>
  tokens: Array<{ name: string; value: string; layer: PlatformToken['layer']; note?: string }>
  implementation: Array<{
    runtime: ImplementationRuntime
    symbol: string
    since?: string
    note?: string
    source?: string
  }>
  pitfalls: string[]
  prompt?: string
}

export function text(value: Bilingual, locale: 'zh' | 'en') {
  return value[locale] || value.zh
}

export function localizePlatformEntry(
  entry: PlatformEntry,
  locale: 'zh' | 'en',
): LocalizedPlatformEntry {
  return {
    ...entry,
    name: text(entry.name, locale),
    zhName: entry.name.zh,
    enName: entry.name.en,
    quote: text(entry.quote, locale),
    summary: text(entry.summary, locale),
    detail: (entry.detail ?? []).map((item) => text(item, locale)),
    anatomy: entry.anatomy.map((item) => ({
      slot: item.slot,
      label: locale === 'zh' ? item.zh : item.en,
      required: item.required,
    })),
    variants: entry.variants.map((item) => ({
      id: item.id,
      label: locale === 'zh' ? item.zh : item.en,
      note: item.note ? text(item.note, locale) : undefined,
    })),
    states: entry.states.map((item) => ({
      id: item.id,
      label: locale === 'zh' ? item.zh : item.en,
      trigger: text(item.trigger, locale),
    })),
    tokens: (entry.tokens ?? []).map((item) => ({
      name: item.name,
      value: item.value,
      layer: item.layer,
      note: item.note ? text(item.note, locale) : undefined,
    })),
    implementation: entry.implementation.map((item) => ({
      runtime: item.runtime,
      symbol: item.symbol,
      since: item.since,
      note: item.note ? text(item.note, locale) : undefined,
      source: item.source,
    })),
    pitfalls: (entry.pitfalls ?? []).map((item) => text(item, locale)),
    prompt: entry.prompt ? text(entry.prompt, locale) : undefined,
  }
}
