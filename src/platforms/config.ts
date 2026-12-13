import type {
  AndroidSkin,
  PlatformCategory,
  PlatformCategoryId,
  PlatformSource,
} from './types'

export const checkedAt = '2026-12-14'

export const platformCategories: PlatformCategory[] = [
  {
    id: 'navigation',
    zh: '导航与外壳',
    en: 'Navigation & shell',
    short: { zh: '导航', en: 'Navigation' },
    desc: {
      zh: '应用栏、底栏、侧栏、页签与工具栏：先把页面骨架说清楚。',
      en: 'App bars, bottom navigation, rails, tabs, drawers, and toolbars.',
    },
    icon: 'Navigation',
  },
  {
    id: 'actions',
    zh: '操作控件',
    en: 'Actions',
    short: { zh: '操作', en: 'Actions' },
    desc: {
      zh: '按钮、图标按钮、FAB、按钮组与分段操作，覆盖 M3 Expressive。',
      en: 'Buttons, icon buttons, FABs, button groups, and split actions.',
    },
    icon: 'MousePointerClick',
  },
  {
    id: 'inputs',
    zh: '输入与选择',
    en: 'Inputs & selection',
    short: { zh: '输入', en: 'Inputs' },
    desc: {
      zh: '文本框、搜索、复选、单选、开关、滑杆、步进器与日期时间。',
      en: 'Text fields, search, toggles, sliders, steppers, dates, and times.',
    },
    icon: 'TextCursorInput',
  },
  {
    id: 'content',
    zh: '内容容器',
    en: 'Content',
    short: { zh: '内容', en: 'Content' },
    desc: {
      zh: '列表、卡片、分隔线、徽标、头像、轮播与空状态。',
      en: 'Lists, cards, dividers, badges, avatars, carousels, and empty states.',
    },
    icon: 'Rows3',
  },
  {
    id: 'feedback',
    zh: '反馈与浮层',
    en: 'Feedback & overlays',
    short: { zh: '反馈', en: 'Feedback' },
    desc: {
      zh: '进度、加载、Tooltip、Dialog、Bottom sheet、菜单与 Snackbar。',
      en: 'Progress, loading, tooltips, dialogs, sheets, menus, and snackbars.',
    },
    icon: 'MessageSquare',
  },
  {
    id: 'system',
    zh: '系统与适配',
    en: 'System & adaptive',
    short: { zh: '系统', en: 'System' },
    desc: {
      zh: '通知、小部件、预测性返回、动态色、窗口尺寸与 Material Motion。',
      en: 'Notifications, widgets, predictive back, dynamic color, and adaptive UI.',
    },
    icon: 'Smartphone',
  },
  {
    id: 'vendor',
    zh: '厂商系统表面',
    en: 'Vendor surfaces',
    short: { zh: '厂商', en: 'Vendor' },
    desc: {
      zh: '只收录有公开文档的 HyperOS、ColorOS、OriginOS 系统表面。',
      en: 'Documented HyperOS, ColorOS, and OriginOS surfaces only.',
    },
    icon: 'Blocks',
  },
]

export const platformCategoryMap = Object.fromEntries(
  platformCategories.map((category) => [category.id, category]),
) as Record<PlatformCategoryId, PlatformCategory>

export const androidSkins: Array<{
  id: AndroidSkin
  name: string
  zh: string
  vendor: { zh: string; en: string }
  note: { zh: string; en: string }
}> = [
  {
    id: 'material',
    name: 'Material',
    zh: '原生 Material',
    vendor: { zh: 'Google', en: 'Google' },
    note: {
      zh: 'Compose Material 3 / M3 Expressive 的官方语义与交互。',
      en: 'Official Compose Material 3 and M3 Expressive semantics.',
    },
  },
  {
    id: 'hyperos',
    name: 'HyperOS',
    zh: '小米 HyperOS',
    vendor: { zh: '小米', en: 'Xiaomi' },
    note: {
      zh: 'HyperOS 4 生命感美学：柔光玻璃、悬浮 dock、MiSans 大标题。',
      en: 'HyperOS 4 living aesthetic: soft-light glass, floating dock, MiSans display type.',
    },
  },
  {
    id: 'coloros',
    name: 'ColorOS',
    zh: 'OPPO ColorOS',
    vendor: { zh: 'OPPO', en: 'OPPO' },
    note: {
      zh: 'ColorOS 17 流体设计：凝光视效、浮岛导航、烟玻璃卡片。',
      en: 'ColorOS 17 fluid design: luminous materials, island navigation, smoke glass.',
    },
  },
  {
    id: 'originos',
    name: 'OriginOS',
    zh: 'vivo OriginOS',
    vendor: { zh: 'vivo', en: 'vivo' },
    note: {
      zh: 'OriginOS 7 光影美学：动态透彩、原子组件、液态弹性动效。',
      en: 'OriginOS 7 optical aesthetic: dynamic material, atomic cards, liquid motion.',
    },
  },
]

export const androidSkinMap = Object.fromEntries(
  androidSkins.map((skin) => [skin.id, skin]),
) as Record<AndroidSkin, (typeof androidSkins)[number]>

export function isAndroidSkin(value: string | null): value is AndroidSkin {
  return value === 'material' || value === 'hyperos' || value === 'coloros' || value === 'originos'
}

export const source = {
  m3Components: {
    label: 'Material 3 — Components',
    url: 'https://m3.material.io/components',
    checkedAt,
  },
  m3Expressive: {
    label: 'Material 3 Expressive — Building with M3 Expressive',
    url: 'https://m3.material.io/blog/building-with-m3-expressive',
    checkedAt,
  },
  m3States: {
    label: 'Material 3 — Interaction states',
    url: 'https://m3.material.io/foundations/interaction/states/overview',
    checkedAt,
  },
  m3Tokens: {
    label: 'Material 3 — Design tokens',
    url: 'https://m3.material.io/foundations/design-tokens/overview',
    checkedAt,
  },
  m3Motion: {
    label: 'Material 3 — Motion',
    url: 'https://m3.material.io/styles/motion/overview/specs',
    checkedAt,
  },
  composeM3: {
    label: 'Android Developers — Compose Material 3',
    url: 'https://developer.android.com/develop/ui/compose/designsystems/material3',
    checkedAt,
  },
  composeReleases: {
    label: 'Compose Material 3 releases',
    url: 'https://developer.android.com/jetpack/androidx/releases/compose-material3',
    checkedAt,
  },
  views: {
    label: 'Material Components for Android',
    url: 'https://github.com/material-components/material-components-android',
    checkedAt,
  },
  android17: {
    label: 'Android 17 release notes',
    url: 'https://developer.android.com/about/versions/17/release-notes',
    checkedAt,
  },
  dynamicColor: {
    label: 'Android Developers — Dynamic color',
    url: 'https://developer.android.com/develop/ui/views/theming/dynamic-colors',
    checkedAt,
  },
  edgeToEdge: {
    label: 'Android Developers — Edge-to-edge',
    url: 'https://developer.android.com/develop/ui/views/layout/edge-to-edge',
    checkedAt,
  },
  predictiveBack: {
    label: 'Android Developers — Predictive back',
    url: 'https://developer.android.com/guide/navigation/custom-back/predictive-back-gesture',
    checkedAt,
  },
  adaptive: {
    label: 'Android Developers — Adaptive layouts',
    url: 'https://developer.android.com/develop/ui/compose/layouts/adaptive',
    checkedAt,
  },
  notifications: {
    label: 'Android Developers — Notifications',
    url: 'https://developer.android.com/develop/ui/views/notifications',
    checkedAt,
  },
  appWidgets: {
    label: 'Android Developers — App widgets',
    url: 'https://developer.android.com/develop/ui/views/appwidgets/overview',
    checkedAt,
  },
  glance: {
    label: 'Android Developers — Glance for app widgets',
    url: 'https://developer.android.com/develop/ui/compose/glance',
    checkedAt,
  },
  harmonyDesign: {
    label: 'HarmonyOS Design',
    url: 'https://developer.huawei.com/consumer/cn/design/',
    checkedAt,
  },
  hdsNavigation: {
    label: 'HdsNavigation API',
    url: 'https://developer.huawei.com/consumer/en/doc/harmonyos-references/ui-design-hdsnavigation/',
    checkedAt,
  },
  hdsApi: {
    label: 'UI Design Kit API',
    url: 'https://developer.huawei.com/consumer/cn/doc/harmonyos-references/ui-design-api',
    checkedAt,
  },
  arkui: {
    label: 'ArkUI overview',
    url: 'https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/arkui-overview',
    checkedAt,
  },
  arkuiStates: {
    label: 'ArkUI polymorphic state attributes',
    url: 'https://developer.huawei.com/consumer/cn/doc/harmonyos-references/ts-universal-attributes-polymorphic-style',
    checkedAt,
  },
  hyperosWidgetDesign: {
    label: 'Xiaomi HyperOS — Widget design',
    url: 'https://dev.mi.com/xiaomihyperos/documentation/detail?pId=1664',
    checkedAt,
  },
  hyperos4: {
    label: 'Xiaomi HyperOS 4',
    url: 'https://hyperos.mi.com/',
    checkedAt,
  },
  hyperosWidgetDev: {
    label: 'Xiaomi HyperOS — Widget development',
    url: 'https://dev.mi.com/xiaomihyperos/documentation/detail?pId=1584',
    checkedAt,
  },
  hyperosIsland: {
    label: 'Xiaomi HyperOS — Super Island',
    url: 'https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2131',
    checkedAt,
  },
  hyperosCompose: {
    label: 'Xiaomi HyperOS — Compose guidance',
    url: 'https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2047',
    checkedAt,
  },
  coloros17: {
    label: 'ColorOS 17',
    url: 'https://www.coloros.com/version/coloros17/',
    checkedAt,
  },
  colorosPush: {
    label: 'OPPO PUSH — notification messages',
    url: 'https://open.oppomobile.com/documentation/page/info?id=11236',
    checkedAt,
  },
  colorosTheme: {
    label: 'OPPO theme engine',
    url: 'https://open.oppomobile.com/documentation/page/info?id=11134',
    checkedAt,
  },
  colorosFluidCloud: {
    label: 'ColorOS 17 — 流体云',
    url: 'https://www.coloros.com/manual/17/DTO004244.html',
    checkedAt,
  },
  originos7: {
    label: 'OriginOS 7',
    url: 'https://www.vivo.com.cn/originos',
    checkedAt,
  },
  originosNotification: {
    label: 'OriginOS notification style',
    url: 'https://developers.vivo.com/doc/d/a40d4af1a40348659495ee30d67b7ae4',
    checkedAt,
  },
  originosChannels: {
    label: 'OriginOS notification channels',
    url: 'https://developers.vivo.com/doc/d/a48e381369a24fb48b2512ffa3f49d47',
    checkedAt,
  },
  originosAtomic: {
    label: 'vivo — 原子组件视觉规范',
    url: 'https://dev.vivo.com.cn/documentCenter/doc/835',
    checkedAt,
  },
  hdsActionbar: {
    label: 'HdsActionBar API',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-hdsactionbar',
    checkedAt,
  },
  hdsNavDestination: {
    label: 'HdsNavDestination API',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-hdsnavdestination',
    checkedAt,
  },
  hdsTabs: {
    label: 'HdsTabs API',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-hdstabs',
    checkedAt,
  },
  hdsSideBar: {
    label: 'HdsSideBar API',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-hdssidebar',
    checkedAt,
  },
  hdsSideMenu: {
    label: 'HdsSideMenu API',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-hdssidemenu',
    checkedAt,
  },
  hdsListItem: {
    label: 'HdsListItem API',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-hdslistitem',
    checkedAt,
  },
  hdsListItemCard: {
    label: 'HdsListItemCard API',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-hdslistitemcard',
    checkedAt,
  },
  hdsSnackBar: {
    label: 'HdsSnackBar API',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-hdssnackbar',
    checkedAt,
  },
  hdsColorPicker: {
    label: 'HdsColorPicker API',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-hdscolorpicker',
    checkedAt,
  },
  hdsMultiWindow: {
    label: 'MultiWindowEntryInAPP API',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-multiwindowentryinapp-api',
    checkedAt,
  },
  hdsVisualComponent: {
    label: 'HdsVisualComponent API',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-hds-visual-component',
    checkedAt,
  },
  hdsMaterial: {
    label: 'HDS immersive material API',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ui-design-hdsmaterial',
    checkedAt,
  },
  hdsDesignTitlebar: {
    label: 'HarmonyOS Design — Title bar',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/titlebar-0000001929628982',
    checkedAt,
  },
  hdsDesignTabs: {
    label: 'HarmonyOS Design — Bottom tabs',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/bottomtab-0000001956787789',
    checkedAt,
  },
  hdsDesignRadius: {
    label: 'HarmonyOS Design — Corner radius',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/corner-radius-parameter-0000002556468705',
    checkedAt,
  },
  hdsDesignSpacing: {
    label: 'HarmonyOS Design — Spacing',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/interval-parameter-0000002562577161',
    checkedAt,
  },
  hdsDesignType: {
    label: 'HarmonyOS Design — Typography',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/typography-0000002622688363',
    checkedAt,
  },
  hdsDesignColor: {
    label: 'HarmonyOS Design — Color',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/color-0000001776857164',
    checkedAt,
  },
  hdsDesignImmersive: {
    label: 'HarmonyOS Design — Immersive light',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-ux-design/immersivelight-0000002612101053',
    checkedAt,
  },
  arkuiNavigation: {
    label: 'ArkUI Navigation / ToolbarItem',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-basic-components-navigation',
    checkedAt,
  },
  arkuiButton: {
    label: 'ArkUI Button',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-basic-components-button',
    checkedAt,
  },
  arkuiTextInput: {
    label: 'ArkUI TextInput',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-basic-components-textinput',
    checkedAt,
  },
  arkuiTextArea: {
    label: 'ArkUI TextArea',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-basic-components-textarea',
    checkedAt,
  },
  arkuiSearch: {
    label: 'ArkUI Search',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-basic-components-search',
    checkedAt,
  },
  arkuiToggle: {
    label: 'ArkUI Toggle',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-basic-components-toggle',
    checkedAt,
  },
  arkuiCheckbox: {
    label: 'ArkUI Checkbox',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-basic-components-checkbox',
    checkedAt,
  },
  arkuiRadio: {
    label: 'ArkUI Radio',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-basic-components-radio',
    checkedAt,
  },
  arkuiSlider: {
    label: 'ArkUI Slider',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-basic-components-slider',
    checkedAt,
  },
  arkuiSelect: {
    label: 'ArkUI Select',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-basic-components-select',
    checkedAt,
  },
  arkuiDatePicker: {
    label: 'ArkUI DatePicker',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-basic-components-datepicker',
    checkedAt,
  },
  arkuiTimePicker: {
    label: 'ArkUI TimePicker',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-basic-components-timepicker',
    checkedAt,
  },
  arkuiList: {
    label: 'ArkUI List',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-container-list',
    checkedAt,
  },
  arkuiGrid: {
    label: 'ArkUI Grid',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-container-grid',
    checkedAt,
  },
  arkuiWaterFlow: {
    label: 'ArkUI WaterFlow',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-container-waterflow',
    checkedAt,
  },
  arkuiSwiper: {
    label: 'ArkUI Swiper',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-container-swiper',
    checkedAt,
  },
  arkuiBadge: {
    label: 'ArkUI Badge',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-basic-components-badge',
    checkedAt,
  },
  arkuiProgress: {
    label: 'ArkUI Progress',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-basic-components-progress',
    checkedAt,
  },
  arkuiLoadingProgress: {
    label: 'ArkUI LoadingProgress',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-basic-components-loadingprogress',
    checkedAt,
  },
  arkuiAlertDialog: {
    label: 'ArkUI AlertDialog',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-methods-alert-dialog-box',
    checkedAt,
  },
  arkuiCustomDialog: {
    label: 'ArkUI CustomDialog',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-methods-custom-dialog-box',
    checkedAt,
  },
  arkuiBindSheet: {
    label: 'ArkUI bindSheet',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-sheet-page',
    checkedAt,
  },
  arkuiBindMenu: {
    label: 'ArkUI bindMenu / Menu',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-universal-attributes-menu',
    checkedAt,
  },
  arkuiToast: {
    label: 'ArkUI promptAction.openToast',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/arkts-apis-uicontext-promptaction',
    checkedAt,
  },
  arkuiSafeArea: {
    label: 'ArkUI ExpandSafeArea',
    url: 'https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-universal-attributes-expand-safe-area',
    checkedAt,
  },
  joviCard: {
    label: 'vivo Jovi card UX',
    url: 'https://developers.vivo.com/doc/d/d0d58aa71780896702ccdfffe461e731',
    checkedAt,
  },
  joviCardDev: {
    label: 'vivo Jovi card development',
    url: 'https://developers.vivo.com/doc/d/91ccb59d2a384d59892afacc88eb0c59',
    checkedAt,
  },
} satisfies Record<string, PlatformSource>
